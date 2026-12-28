// Small DOM helpers shared by the Verbs and Words screens.
export const $ = (id) => document.getElementById(id);

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/** Accuracy bar for the stats screen. b = { n, ok } */
export function bar(label, b) {
  const pct = b.n ? Math.round((100 * b.ok) / b.n) : 0;
  return `<div class="bar"><span>${esc(label)}</span><div class="track"><div class="fill" style="width:${pct}%"></div></div><span class="num">${b.n ? pct + "%" : "–"} · ${b.n}</span></div>`;
}

export const tiles = (rows) => rows.map(([n, l]) => `<div class="tile"><b>${n}</b><span>${l}</span></div>`).join("");

/** Fill a row of accent buttons that type into `input`. */
export function accentKeys(box, input) {
  box.innerHTML = "á à â ã ç é ê í ó ô õ ú".split(" ").map((c) => `<button type="button">${c}</button>`).join("");
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const pos = input.selectionStart ?? input.value.length;
    input.value = input.value.slice(0, pos) + b.textContent + input.value.slice(input.selectionEnd ?? pos);
    input.focus();
    input.setSelectionRange(pos + 1, pos + 1);
  });
}
