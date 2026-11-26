export {};
// Homepage behaviour: day scale tabs, header tone, bottom bar, cookie notice, order sheet, FutureLink notes, menu.
// Without scripting every panel is visible, tabs are anchors and «Замовити» leads to #kontakty.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Day scale (tablist) ---------- */
const scale = document.querySelector<HTMLElement>("[data-scale]");
const tabs = Array.from(document.querySelectorAll<HTMLAnchorElement>('[role="tab"][data-goal]'));
const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-panel]"));

panels.forEach((p) => { if (!p.classList.contains("is-active")) p.hidden = true; });

function select(index: number, focus = false): void {
  if (!scale) return;
  scale.style.setProperty("--active", String(index));
  tabs.forEach((t, i) => {
    const on = i === index;
    t.setAttribute("aria-selected", on ? "true" : "false");
    t.tabIndex = on ? 0 : -1;
  });
  panels.forEach((p, i) => {
    const on = i === index;
    if (on && !p.classList.contains("is-active")) {
      p.classList.add("is-active", "is-entering");
      p.hidden = false;
      p.addEventListener("animationend", () => p.classList.remove("is-entering"), { once: true });
    } else if (!on) {
      p.classList.remove("is-active", "is-entering");
      p.hidden = true;
    }
  });
  const tab = tabs[index];
  if (focus) tab.focus({ preventScroll: true });
  // on the phone ribbon, bring the chosen segment into view
  const track = scale;
  if (track.scrollWidth > track.clientWidth) {
    const left = tab.offsetLeft - (track.clientWidth - tab.offsetWidth) / 2;
    track.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", (e) => { e.preventDefault(); select(i); });
  tab.addEventListener("keydown", (e) => {
    const last = tabs.length - 1;
    let next = -1;
    if (e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else if (e.key === " ") { e.preventDefault(); select(i); return; }
    if (next >= 0) { e.preventDefault(); select(next, true); }
  });
});

/* ---------- Header tone, bottom bar ---------- */
const header = document.querySelector<HTMLElement>(".site-header");
const hero = document.getElementById("pidbir");
const night = document.querySelector<HTMLElement>("[data-night]");
const bar = document.querySelector<HTMLElement>("[data-bottom-bar]");
let ticking = false;

function update(): void {
  ticking = false;
  if (!header || !hero) return;
  const h = header.offsetHeight;
  const heroBottom = hero.getBoundingClientRect().bottom;
  const nightTop = night ? night.getBoundingClientRect().top : Infinity;
  const tone = nightTop <= h ? "night" : heroBottom > h ? "morning" : "day";
  if (header.dataset.tone !== tone) header.dataset.tone = tone;
  const showBar = heroBottom < 0;
  if (bar) {
    bar.classList.toggle("is-shown", showBar);
    document.body.classList.toggle("has-bar", showBar && window.innerWidth < 768);
  }
  // phone: the cookie line waits until the first screen is scrolled away, then sits above the bottom bar
  const cookieEl = document.querySelector<HTMLElement>("[data-cookie]");
  if (cookieEl) cookieEl.classList.toggle("is-waiting", window.innerWidth < 768 && !showBar);
}
window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
window.addEventListener("resize", update, { passive: true });
update();

/* ---------- Menu and catalogue popovers: close on choice ---------- */
const menu = document.getElementById("menu");
document.querySelectorAll<HTMLAnchorElement>("[data-close-menu]").forEach((a) => {
  a.addEventListener("click", () => { if (menu && "hidePopover" in menu) (menu as HTMLElement & { hidePopover(): void }).hidePopover(); });
});

/* ---------- FutureLink: note on tap / Enter ---------- */
document.querySelectorAll<HTMLElement>(".future-link").forEach((el) => {
  let timer = 0;
  const show = (): void => {
    document.querySelectorAll(".future-link.is-noted").forEach((o) => o !== el && o.classList.remove("is-noted"));
    el.classList.add("is-noted");
    window.clearTimeout(timer);
    timer = window.setTimeout(() => el.classList.remove("is-noted"), 1800);
  };
  el.addEventListener("click", show);
  el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); } });
  el.addEventListener("blur", () => el.classList.remove("is-noted"));
});

/* ---------- Cookie notice: one line, once ---------- */
const cookie = document.querySelector<HTMLElement>("[data-cookie]");
const KEY = "bh-cookie-ok";
let stored: string | null = null;
try { stored = localStorage.getItem(KEY); } catch { stored = "1"; }
if (cookie && !stored) {
  cookie.hidden = false;
  cookie.querySelector("[data-cookie-ok]")?.addEventListener("click", () => {
    cookie.hidden = true;
    try { localStorage.setItem(KEY, "1"); } catch { /* private mode: hide for this visit */ }
  });
}

/* ---------- Order sheet ---------- */
const sheet = document.querySelector<HTMLDialogElement>("[data-sheet]");
const sheetName = sheet?.querySelector<HTMLElement>("[data-sheet-name]");
const sheetPrice = sheet?.querySelector<HTMLElement>("[data-sheet-price]");
const copyBtn = sheet?.querySelector<HTMLButtonElement>("[data-copy]");
const copyLabel = sheet?.querySelector<HTMLElement>("[data-copy-label]");
let lastOpener: HTMLElement | null = null;

function resetCopy(): void {
  copyBtn?.classList.remove("is-done");
  if (copyLabel) copyLabel.textContent = "Скопіювати назву";
  sheetName?.classList.remove("is-selected");
}

if (sheet && typeof sheet.showModal === "function") {
  document.querySelectorAll<HTMLAnchorElement>("[data-order]").forEach((btn) => {
    btn.setAttribute("role", "button");
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      lastOpener = btn;
      if (sheetName) sheetName.textContent = btn.dataset.name ?? "";
      if (sheetPrice) sheetPrice.textContent = btn.dataset.price ?? "";
      resetCopy();
      sheet.showModal();
    });
  });
  sheet.querySelector("[data-sheet-close]")?.addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener("close", () => { lastOpener?.focus(); });

  copyBtn?.addEventListener("click", async () => {
    const text = sheetName?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.classList.add("is-done");
      if (copyLabel) copyLabel.textContent = "Скопійовано";
    } catch {
      // clipboard unavailable: select the name for manual copying
      if (sheetName) {
        sheetName.classList.add("is-selected");
        const range = document.createRange();
        range.selectNodeContents(sheetName);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
      if (copyLabel) copyLabel.textContent = "Виділено: скопіюйте вручну";
    }
  });
}
