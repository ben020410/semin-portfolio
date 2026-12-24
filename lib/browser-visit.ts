const key = "semin:home-session";
const ownerKey = "semin:exclude-browser";
const timeout = 30 * 60_000;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function excluded() {
  const flag = location.hash;
  if (flag === "#exclude-me" || flag === "#include-me") {
    const exclude = flag === "#exclude-me";
    document.cookie = "semin_excluded=1; Path=/; SameSite=Lax; Max-Age=" + (exclude ? 34560000 : 0)
      + (location.protocol === "https:" ? "; Secure" : "");
    if (exclude) localStorage.setItem(ownerKey, "1");
    else localStorage.removeItem(ownerKey);
    history.replaceState(history.state, "", location.pathname + location.search);
  }
  return localStorage.getItem(ownerKey) === "1" || /(?:^|;\s*)semin_excluded=1(?:;|$)/.test(document.cookie);
}

// All tabs share one short-lived ID. Only opening Home may start a session.
async function session(start: boolean) {
  const update = () => {
    if (excluded()) return;
    const now = Date.now();
    const [id, timestamp] = (localStorage.getItem(key) || "").split(":");
    const current = uuid.test(id) && now >= Number(timestamp) && now - Number(timestamp) < timeout;
    if (!current && !start) return;
    const next = current ? id : crypto.randomUUID();
    localStorage.setItem(key, next + ":" + now);
    return next;
  };
  try {
    return navigator.locks ? await navigator.locks.request(key, update) : update();
  } catch {
    // Storage blocked: never replace a missing durable session with a per-page increment.
    return;
  }
}

export function visitForHome() {
  return session(true);
}

export function trackActivity() {
  let last = 0;
  const touch = () => {
    if (document.hidden || Date.now() - last < 15_000) return;
    last = Date.now();
    void session(false);
  };
  const checkFlag = () => {
    if (location.hash === "#exclude-me" || location.hash === "#include-me") void session(false);
  };
  window.addEventListener("hashchange", checkFlag);
  const events = ["pointerdown", "keydown", "scroll", "pageshow", "focus"];
  events.forEach(event => window.addEventListener(event, touch, { passive: true }));
  touch();
  return () => {
    window.removeEventListener("hashchange", checkFlag);
    events.forEach(event => window.removeEventListener(event, touch));
  };
}
