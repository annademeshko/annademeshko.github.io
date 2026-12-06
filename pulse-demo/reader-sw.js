// Only documents in this demo's directory are controlled by this worker.
// The open tab owns the decrypted bytes. The worker does not cache them.
const scope = new URL(self.registration.scope);
const viewPath = scope.pathname + "view/";

self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

function isGate(client) {
  if (!client || client.type !== "window") return false;
  const url = new URL(client.url);
  return url.origin === scope.origin &&
    (url.pathname === scope.pathname || url.pathname === scope.pathname + "index.html");
}

self.addEventListener("message", event => {
  if (event.data?.type === "identify" && isGate(event.source)) {
    event.ports[0]?.postMessage(event.source.id);
  }
});

function readFromTab(owner, session, path) {
  return new Promise(resolve => {
    const channel = new MessageChannel();
    const finish = result => {
      clearTimeout(timer);
      channel.port1.close();
      resolve(result);
    };
    const timer = setTimeout(() => finish(null), 8000);
    channel.port1.onmessage = event => finish(event.data);
    owner.postMessage({ type: "read", session, path }, [channel.port2]);
  });
}

async function serve(request, url) {
  const headers = {
    "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex, nofollow, noarchive"
  };
  const missing = () => new Response(null, { status: 404, headers });
  if (request.method !== "GET" && request.method !== "HEAD") return missing();
  const [encodedId, session, ...parts] = url.pathname.slice(viewPath.length).split("/");
  if (!/^[a-zA-Z0-9._%~-]{1,160}$/.test(encodedId) || !/^[\da-f]{32}$/i.test(session)) return missing();
  let ownerId;
  try { ownerId = decodeURIComponent(encodedId); } catch { return missing(); }
  const owner = await self.clients.get(ownerId);
  if (!isGate(owner)) return missing();
  const file = await readFromTab(owner, session, parts.join("/"));
  if (!file) return missing();
  headers["Content-Type"] = file.type;
  if (file.type.startsWith("text/html")) {
    headers["Content-Security-Policy"] = "default-src 'none'; script-src 'self' 'sha256-9RwrlgNp1jyQZCx42HXREDm/4v9+XonW7uWZZP9aMgw='; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; frame-src 'self'; frame-ancestors 'self'; base-uri 'none'; form-action 'none'; object-src 'none'";
  }
  return new Response(request.method === "HEAD" ? null : file.body, { headers });
}

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (url.origin === scope.origin && url.pathname.startsWith(viewPath)) {
    event.respondWith(serve(event.request, url));
  }
});
