"use strict";

const form = document.getElementById("unlock");
const password = document.getElementById("password");
const submit = form.querySelector("button");
const statusLine = document.getElementById("status");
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

function renderPreview(bytes) {
  const files = readBundle(bytes);
  const urls = new Map();
  const decoder = new TextDecoder();
  const newUrl = (parts, type) => URL.createObjectURL(new Blob(parts, { type }));
  const body = file => new Uint8Array(bytes, file.offset, file.size);
  const source = name => decoder.decode(body(files.get(name)));
  const resolve = value => {
    const name = value.split(/[?#]/, 1)[0];
    const url = urls.get(name);
    if (!url) throw new Error("В сборке отсутствует ресурс. Свяжитесь с автором.");
    return url;
  };

  // Images and fonts are only resolvable inside this browser document.
  for (const [name, file] of files) {
    if (!file.type.startsWith("text/")) urls.set(name, newUrl([body(file)], file.type));
  }
  const mediaUrls = Object.fromEntries(urls);
  const bindImage = "const media = " + JSON.stringify(mediaUrls) + "; window.PulseAssetUrl = value => media[value.split(/[?#]/, 1)[0]] || 'data:,';";
  const mediaScript = newUrl(["(() => {" + bindImage + "})();"], "text/javascript");
  for (const [name, file] of files) {
    if (file.type.startsWith("text/css")) {
      const css = source(name).replace(/url\(\s*(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|([^)"']*))\s*\)/gi, (all, double, single, bare) => {
        const path = (double ?? single ?? bare).trim();
        if (path.startsWith("#") || path.startsWith("data:")) return all;
        return 'url("' + resolve(path) + '")';
      });
      urls.set(name, newUrl([css], "text/css"));
    }
    if (file.type.startsWith("text/javascript") && name !== "viewer.js") {
      // The prototype also constructs image paths when a section is opened.
      const js = source(name)
        .replace(/(<img\b[^<>]*?\bsrc=")([^"\n]+)(")/g, (all, start, path, end) =>
          start + "'+window.PulseAssetUrl('" + path + "')+'" + end)
        .replace(/(\bimage\.src\s*=\s*)([^;\n]+);/g, "$1window.PulseAssetUrl($2);");
      urls.set(name, newUrl([js], "text/javascript"));
    }
  }

  const policy = "default-src 'none'; script-src blob:; style-src blob: 'unsafe-inline'; img-src blob: data:; font-src blob:; frame-src blob:; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'";
  const meta = '<meta http-equiv="Content-Security-Policy" content="' + policy + '"><meta name="referrer" content="no-referrer"><meta name="robots" content="noindex,nofollow,noarchive">';
  function page(name, headScript) {
    return source(name)
      .replace(/<script>\s*if\(window===window\.top[\s\S]*?<\/script>/, "")
      .replace(/\b(src|href)=(["'])([^"']*)\2/g, (all, attr, quote, ref) => {
        if (!ref || ref.startsWith("#") || ref.startsWith("data:")) return all;
        return attr + "=" + quote + resolve(ref) + quote;
      })
      .replace("<head>", "<head>" + meta + '<script src="' + headScript + '"></script>');
  }

  const app = newUrl([page("index.html", mediaScript)], "text/html;charset=utf-8");
  const viewerCode = source("viewer.js");
  const childRoute = /const entry=new URL\('index\.html',location\.href\);\s*entry\.search=location\.search;entry\.searchParams\.delete\('device'\);entry\.hash=location\.hash;/;
  if (!childRoute.test(viewerCode)) throw new Error("Сборка просмотрщика несовместима.");
  const viewer = viewerCode.replace(childRoute, "const entry=new URL(" + JSON.stringify(app) + ");entry.hash=location.hash;");
  urls.set("viewer.js", newUrl([viewer], "text/javascript"));
  const relock = newUrl([
    "addEventListener('pagehide',e=>{if(e.persisted)document.documentElement.style.visibility='hidden'});",
    "addEventListener('pageshow',e=>{if(e.persisted)location.reload()});"
  ], "text/javascript");
  const html = page("preview.html", relock).replace(/<title>[^<]*<\/title>/, "<title>Закрытый просмотр</title>");
  new Uint8Array(bytes).fill(0);
  document.open();
  document.write(html);
  document.close();
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (submit.disabled) return;
  if (!crypto.subtle) {
    statusLine.textContent = "Откройте ссылку по HTTPS в актуальной версии браузера.";
    return;
  }
  submit.disabled = true;
  statusLine.textContent = "Открываем прототип…";
  const value = password.value.trim();
  password.value = "";
  try {
    renderPreview(await decryptBundle(value));
  } catch (error) {
    submit.disabled = false;
    statusLine.textContent = error instanceof TypeError ? "Не удалось загрузить сборку. Обновите страницу." : error.message;
    password.focus();
  }
});
