/* Side color customizer: presets + pickers, persisted locally. */
(() => {
  const KEY = "prime-preview-colors-brand1";
  const fields = [
    ["primary", "اللون الأساسي", "#0a6b57"],
    ["accent", "لون التمييز", "#ff7a2e"],
    ["bg", "خلفية الموقع", "#ffffff"],
    ["surface", "الكروت والأسطح", "#ffffff"],
    ["text", "لون النص", "#111827"],
    ["header", "الشريط العلوي", "#07332f"],
    ["logo", "لون اللوجو", "#07332f"],
  ];
  const presets = [
    ["هوية زون", ["#0a6b57","#ff7a2e","#ffffff","#ffffff","#111827","#07332f","#07332f"]],
    ["أخضر سمارت", ["#059669","#f59e0b","#f6fbf8","#ffffff","#10231c","#047857","#059669"]],
    ["بنفسجي", ["#7c3aed","#ec4899","#faf7ff","#ffffff","#21143d","#6d28d9","#7c3aed"]],
    ["أسود وذهبي", ["#111827","#d4a017","#f7f5ef","#ffffff","#171717","#111827","#111827"]],
    ["برتقالي", ["#ea580c","#0284c7","#fffaf5","#ffffff","#2a1608","#c2410c","#ea580c"]],
    ["ليلي", ["#12836a","#f59e0b","#0f172a","#182035","#f8fafc","#052723","#84d641"]],
  ];
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch {}
  const state = {};
  fields.forEach(([k,,d]) => state[k] = saved[k] || d);
  const hasSaved = Object.keys(saved).length > 0;

  const btn = document.createElement("button");
  btn.className = "color-panel-btn"; btn.type = "button";
  btn.title = "ألوان الموقع"; btn.setAttribute("aria-label", "فتح لوحة ألوان الموقع");
  btn.textContent = "🎨";
  const scrim = document.createElement("div"); scrim.className = "color-scrim";
  const panel = document.createElement("aside");
  panel.className = "color-panel"; panel.setAttribute("aria-label", "لوحة ألوان الموقع");
  panel.innerHTML = `<div class="color-panel-head"><div><h2>ألوان الموقع</h2><p>اختار لوحة جاهزة أو غيّر كل لون بنفسك. التغيير بيتحفظ على الجهاز.</p></div><button class="color-panel-close" type="button" aria-label="إغلاق">×</button></div>
    <div class="color-presets">${presets.map((p,i)=>`<button class="color-preset" type="button" data-preset="${i}"><i style="background:linear-gradient(135deg,${p[1][0]} 0 55%,${p[1][1]} 55%)"></i>${p[0]}</button>`).join("")}</div>
    ${fields.map(([k,label])=>`<label class="color-field"><span>${label}</span><input type="color" data-color="${k}"></label>`).join("")}
    <button class="color-reset" type="button">رجوع للألوان الأصلية</button>`;
  document.body.append(btn, scrim, panel);

  const inputs = [...panel.querySelectorAll("[data-color]")];
  function apply(save = true) {
    fields.forEach(([k]) => document.documentElement.style.setProperty(`--cp-${k}`, state[k]));
    document.documentElement.dataset.colorCustom = "1";
    inputs.forEach(i => i.value = state[i.dataset.color]);
    if (save) localStorage.setItem(KEY, JSON.stringify(state));
  }
  if (hasSaved) apply(false); else inputs.forEach(i => i.value = state[i.dataset.color]);
  inputs.forEach(i => i.addEventListener("input", () => { state[i.dataset.color] = i.value; apply(); }));
  panel.querySelectorAll("[data-preset]").forEach(b => b.addEventListener("click", () => {
    presets[+b.dataset.preset][1].forEach((v,i) => state[fields[i][0]] = v); apply();
  }));
  panel.querySelector(".color-reset").addEventListener("click", () => {
    fields.forEach(([k,,d]) => state[k] = d);
    localStorage.removeItem(KEY);
    delete document.documentElement.dataset.colorCustom;
    fields.forEach(([k]) => document.documentElement.style.removeProperty(`--cp-${k}`));
    inputs.forEach(i => i.value = state[i.dataset.color]);
  });
  const open = v => { panel.classList.toggle("open", v); scrim.classList.toggle("open", v); };
  btn.addEventListener("click", () => open(true));
  scrim.addEventListener("click", () => open(false));
  panel.querySelector(".color-panel-close").addEventListener("click", () => open(false));
  addEventListener("keydown", e => { if (e.key === "Escape") open(false); });
})();
