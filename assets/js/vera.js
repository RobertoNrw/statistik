/**
 * VeRA-BI micro helpers (v1)
 * Keep it tiny: UI helpers only (toast, dom utils).
 */
export const $ = (id) => document.getElementById(id);

export function toast(message, { timeoutMs = 2400 } = {}){
  const el = $("veraToast");
  const txt = $("veraToastText");
  if (!el || !txt) return;
  txt.textContent = message;
  el.classList.add("vera-toast--show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("vera-toast--show"), timeoutMs);
}

/** Safe class toggle helper */
export function setClass(el, cls, on){
  if (!el) return;
  el.classList.toggle(cls, !!on);
}
