"use strict";

const form = document.getElementById("unlock");
const password = document.getElementById("password");
const submit = form.querySelector("button");
const statusLine = document.getElementById("status");
const gate = document.getElementById("gate");
const frame = document.getElementById("preview");
const workerUrl = new URL("./reader-sw.js", location.href);
let session = null;
let profileWindow = null;

function readBundle(plaintext) {
  const manifestLength = new DataView(plaintext).getUint32(0);
  const manifest = JSON.parse(new TextDecoder().decode(new Uint8Array(plaintext, 4, manifestLength)));
  const files = new Map();
  let offset = 4 + manifestLength;
  for (const [path, type, size] of manifest) {
    if (!Number.isSafeInteger(size) || size < 0 || offset + size > plaintext.byteLength) {
      throw new Error("Сборка повреждена. Обновите страницу.");
    }
    files.set(path, { type, offset, size });
    offset += size;
  }
  if (offset !== plaintext.byteLength) throw new Error("Сборка повреждена. Обновите страницу.");
  return files;
}

async function decryptBundle(value) {
  const response = await fetch("./payload.bin", { cache: "no-store", credentials: "omit" });
  if (!response.ok) throw new Error("Не удалось загрузить прототип. Попробуйте ещё раз.");
  const envelope = new Uint8Array(await response.arrayBuffer());
  if (new TextDecoder().decode(envelope.subarray(0, 4)) !== "PD01" || envelope.length < 48) {
    throw new Error("Не удалось прочитать сборку. Обновите страницу.");
  }
  const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(value), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: envelope.subarray(4, 20), iterations: 600000, hash: "SHA-256" },
    material, { name: "AES-GCM", length: 256 }, false, ["decrypt"]
  );
  try {
    return await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: envelope.subarray(20, 32), additionalData: envelope.subarray(0, 32) },
      key, envelope.subarray(32)
    );
  } catch {
    throw new Error("Не удалось открыть прототип. Проверьте пароль.");
  }
}

async function identifyTab() {
  await navigator.serviceWorker.register(workerUrl, { scope: "./", updateViaCache: "none" });
  await navigator.serviceWorker.ready;
  if (!navigator.serviceWorker.controller) {
    await new Promise((resolve, reject) => {
      const onControl = () => { clearTimeout(timer); resolve(); };
      const timer = setTimeout(() => {
        navigator.serviceWorker.removeEventListener("controllerchange", onControl);
        reject(new Error("Обновите страницу и введите пароль ещё раз."));
      }, 7000);
      navigator.serviceWorker.addEventListener("controllerchange", onControl, { once: true });
    });
  }
  return new Promise((resolve, reject) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => {
      channel.port1.close();
      reject(new Error("Не удалось открыть просмотр. Обновите страницу."));
    }, 7000);
    channel.port1.onmessage = event => {
      clearTimeout(timer);
      channel.port1.close();
      resolve(event.data);
    };
    navigator.serviceWorker.controller.postMessage({ type: "identify" }, [channel.port2]);
  });
}

navigator.serviceWorker?.addEventListener("message", event => {
  if (event.source?.scriptURL !== workerUrl.href || event.data?.type !== "read") return;
  const port = event.ports[0];
  if (!port) return;
  const file = session && session.secret === event.data.session && session.files.get(event.data.path);
  if (!file) {
    port.postMessage(null);
  } else {
    const body = session.bytes.slice(file.offset, file.offset + file.size);
    port.postMessage({ type: file.type, body }, [body]);
  }
  port.close();
});

function syncAddress() {
  if (!profileWindow) return;
  const url = new URL(location.href);
  url.hash = profileWindow.location.hash;
  const device = new URL(frame.contentWindow.location.href).searchParams.get("device");
  if (device) url.searchParams.set("device", device);
  else url.searchParams.delete("device");
  if (url.href !== location.href) history.replaceState(history.state, "", url);
}

function openPreview(url) {
  return new Promise((resolve, reject) => {
    const cleanup = () => { clearTimeout(timer); frame.removeEventListener("load", loaded); };
    const loaded = () => {
      if (frame.contentWindow.location.href === "about:blank") return;
      const innerFrame = frame.contentDocument.getElementById("device-screen");
      if (!innerFrame?.contentDocument?.getElementById("workspace")) {
        cleanup();
        reject(new Error("Не удалось открыть экран прототипа. Обновите страницу."));
        return;
      }
      cleanup();
      profileWindow = innerFrame.contentWindow;
      profileWindow.addEventListener("pulse-section", syncAddress);
      const picker = frame.contentDocument.querySelector(".device-picker");
      picker.addEventListener("click", syncAddress);
      picker.addEventListener("keydown", syncAddress);
      syncAddress();
      frame.removeAttribute("aria-busy");
      gate.hidden = true;
      frame.focus();
      resolve();
    };
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error("Просмотр не загрузился. Обновите страницу."));
    }, 25000);
    frame.addEventListener("load", loaded);
    frame.setAttribute("aria-busy", "true");
    frame.hidden = false;
    frame.src = url.href;
  });
}

function lock() {
  if (session) new Uint8Array(session.bytes).fill(0);
  session = null;
  profileWindow = null;
  frame.hidden = true;
  frame.removeAttribute("src");
  frame.removeAttribute("aria-busy");
  gate.hidden = false;
  form.reset();
  submit.disabled = false;
}

window.addEventListener("pagehide", lock);
window.addEventListener("hashchange", () => {
  if (profileWindow && frame.contentWindow.location.hash !== location.hash) {
    frame.contentWindow.location.hash = location.hash;
  }
});

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (submit.disabled) return;
  if (!crypto.subtle || !navigator.serviceWorker) {
    statusLine.textContent = "Откройте ссылку по HTTPS в актуальной версии браузера.";
    return;
  }
  submit.disabled = true;
  statusLine.textContent = "Открываем прототип…";
  const value = password.value.trim();
  password.value = "";
  try {
    const bytes = await decryptBundle(value);
    const files = readBundle(bytes);
    const owner = await identifyTab();
    const secret = Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, "0")).join("");
    session = { secret, bytes, files };
    const url = new URL("./view/" + encodeURIComponent(owner) + "/" + secret + "/preview.html", location.href);
    url.searchParams.set("v", "folio");
    const device = new URL(location.href).searchParams.get("device");
    if (["desktop", "iphone", "ipad-portrait", "ipad-landscape"].includes(device)) url.searchParams.set("device", device);
    url.hash = location.hash;
    await openPreview(url);
    statusLine.textContent = "";
  } catch (error) {
    lock();
    statusLine.textContent = error instanceof TypeError ? "Проверьте соединение и попробуйте ещё раз." : error.message;
    password.focus();
  }
});
