// Building blocks for blog cover art. Every function returns an HTML string.
// Sizes use the --u unit (1% of the shorter canvas side) so one design works
// at every output size.

export const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const check = `<svg viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.2 4.2L19 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/** Browser window holding a real product screenshot. */
export function browser({ src, url = "app.example.com", style = "" }) {
  return `<div class="win browser" style="${style}">
    <div class="win-bar"><i></i><i></i><i></i><span class="url">${esc(url)}</span></div>
    <div class="win-body"><img src="${src}" alt=""></div>
    <div class="glare"></div>
  </div>`;
}

/** Phone with a real app screen. */
export function phone({ src, style = "" }) {
  return `<div class="phone" style="${style}"><div class="phone-screen"><img src="${src}" alt=""></div><div class="notch"></div><div class="glare"></div></div>`;
}

/** Price tiers as bars. rows: [label, value, pct] */
export function costCard({ title = "Typical budget", rows, style = "" }) {
  return `<div class="card glass cost" style="${style}">
    <p class="card-t">${esc(title)}</p>
    ${rows
      .map(
        ([l, v, p], i) => `<div class="cost-row"><div class="cost-l"><span>${esc(l)}</span><b>${esc(v)}</b></div><div class="bar"><span style="width:${p}%;animation-delay:${i * 0.1}s"></span></div></div>`,
      )
      .join("")}
  </div>`;
}

/** Gantt-style timeline. phases: [label, start, length] in weeks out of total. */
export function timeline({ title = "Project plan", phases, total = 12, style = "" }) {
  const ticks = Array.from({ length: total }, (_, i) => `<span>${i + 1}</span>`).join("");
  return `<div class="card glass tl" style="${style}">
    <p class="card-t">${esc(title)}</p>
    <div class="tl-ticks" style="grid-template-columns:repeat(${total},1fr)">${ticks}</div>
    ${phases
      .map(
        ([l, s, n], i) => `<div class="tl-row"><span class="tl-l">${esc(l)}</span><div class="tl-track" style="grid-template-columns:repeat(${total},1fr)"><span class="tl-bar ${i === phases.length - 1 ? "hot" : ""}" style="grid-column:${s + 1} / span ${n}"></span></div></div>`,
      )
      .join("")}
  </div>`;
}

/** Ticked list. items: string[]; done = how many are ticked. */
export function checklist({ title, items, done = items.length, style = "" }) {
  return `<div class="card glass check" style="${style}">
    ${title ? `<p class="card-t">${esc(title)}</p>` : ""}
    ${items.map((t, i) => `<div class="ck ${i < done ? "on" : ""}"><span class="box">${i < done ? check : ""}</span><span>${esc(t)}</span></div>`).join("")}
  </div>`;
}

/** Shield badge with a lock. */
export function shield({ label = "Secure", style = "" }) {
  return `<div class="shield" style="${style}">
    <svg viewBox="0 0 120 140"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3d6e"/><stop offset="1" stop-color="#8b0002"/></linearGradient></defs>
    <path d="M60 4l50 18v38c0 34-21 62-50 76C31 122 10 94 10 60V22z" fill="url(#sg)" stroke="rgba(255,255,255,.55)" stroke-width="2"/>
    <rect x="40" y="62" width="40" height="32" rx="6" fill="#fff"/><path d="M47 62v-9a13 13 0 0126 0v9" fill="none" stroke="#fff" stroke-width="7"/><circle cx="60" cy="76" r="5" fill="#8b0002"/><rect x="58" y="78" width="4" height="9" fill="#8b0002"/></svg>
    <span>${esc(label)}</span>
  </div>`;
}

/** Code editor window. lines: [[cls, text], ...] per line, cls in k|s|c|f|n|"" */
export function code({ title = "app.ts", lines, style = "" }) {
  return `<div class="win codewin" style="${style}">
    <div class="win-bar dark"><i></i><i></i><i></i><span class="url">${esc(title)}</span></div>
    <pre>${lines
      .map((ln, i) => `<span class="ln">${i + 1}</span>${(Array.isArray(ln[0]) ? ln : [ln]).map(([c, t]) => `<span class="${c}">${esc(t)}</span>`).join("")}`)
      .join("\n")}</pre>
    <div class="glare"></div>
  </div>`;
}

/** Document page with headings and text lines. */
export function doc({ title, sections, style = "" }) {
  return `<div class="docpage" style="${style}">
    <p class="doc-k">DOCUMENT</p>
    <p class="doc-t">${esc(title)}</p>
    ${sections
      .map(
        (s, i) => `<p class="doc-h"><b>${i + 1}.</b> ${esc(s)}</p><div class="doc-lines"><i style="width:94%"></i><i style="width:${70 + ((i * 13) % 24)}%"></i>${i % 2 ? "" : '<i style="width:58%"></i>'}</div>`,
      )
      .join("")}
  </div>`;
}

/** Chat thread. msgs: [who, text] with who "u" (user) or "a" (assistant). */
export function chat({ msgs, style = "" }) {
  return `<div class="card glass chat" style="${style}">
    ${msgs
      .map(([w, t]) => (w === "typing" ? `<div class="msg a typing"><i></i><i></i><i></i></div>` : `<div class="msg ${w}">${w === "a" ? '<span class="av">AI</span>' : ""}<p>${esc(t)}</p></div>`))
      .join("")}
  </div>`;
}

/** Pricing tiers. tiers: [name, price, per, featured?] */
export function pricing({ tiers, style = "" }) {
  return `<div class="pricing" style="${style}">
    ${tiers
      .map(
        ([n, p, per, f]) => `<div class="tier ${f ? "feat" : ""}">${f ? '<span class="pop">Most popular</span>' : ""}<p class="tier-n">${esc(n)}</p><p class="tier-p">${esc(p)}<small>${esc(per)}</small></p><i></i><i></i><i style="width:60%"></i><span class="tier-b">Choose</span></div>`,
      )
      .join("")}
  </div>`;
}

/** Line chart card. pts: numbers 0..100 */
export function chart({ title, value, delta, pts, style = "" }) {
  const w = 300,
    h = 110,
    step = w / (pts.length - 1);
  const xy = pts.map((p, i) => [i * step, h - (p / 100) * h]);
  const d = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const last = xy[xy.length - 1];
  return `<div class="card glass chart" style="${style}">
    <p class="card-t">${esc(title)}</p>
    <p class="chart-v">${esc(value)} <span>${esc(delta)}</span></p>
    <svg viewBox="-6 -10 ${w + 12} ${h + 20}" preserveAspectRatio="none"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f40040" stop-opacity=".45"/><stop offset="1" stop-color="#f40040" stop-opacity="0"/></linearGradient></defs>
    <path d="${d} L${w} ${h} L0 ${h}Z" fill="url(#cg)"/><path d="${d}" fill="none" stroke="#ff2a5c" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
    <circle cx="${last[0]}" cy="${last[1]}" r="6" fill="#fff" stroke="#f40040" stroke-width="3"/></svg>
  </div>`;
}

/** Delivery route map with stops. */
export function routeMap({ style = "" }) {
  return `<div class="card glass map" style="${style}">
    <svg viewBox="0 0 320 200">
      <defs><pattern id="mg" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="1"/></pattern></defs>
      <rect width="320" height="200" fill="url(#mg)"/>
      <path d="M10 150 C 60 140, 70 60, 130 70 S 200 160, 250 110 S 300 40, 312 30" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="10" stroke-linecap="round"/>
      <path d="M10 150 C 60 140, 70 60, 130 70 S 200 160, 250 110" fill="none" stroke="#ff2a5c" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 0"/>
      <circle cx="10" cy="150" r="8" fill="#fff"/><circle cx="130" cy="70" r="8" fill="#fff"/><circle cx="312" cy="30" r="8" fill="none" stroke="#fff" stroke-width="3"/>
      <g transform="translate(250 110)"><circle r="18" fill="#f40040" opacity=".25"/><circle r="10" fill="#f40040" stroke="#fff" stroke-width="3"/></g>
    </svg>
    <div class="map-foot"><span><b>Truck 14</b> · 3 of 5 stops</span><span class="pill-live">ETA 14:20</span></div>
  </div>`;
}

/** World clocks for distributed teams. zones: [city, time] */
export function clocks({ zones, style = "" }) {
  return `<div class="clocks" style="${style}">
    ${zones
      .map(([c, t], i) => {
        const [hh, mm] = t.split(":").map(Number);
        const ha = ((hh % 12) + mm / 60) * 30,
          ma = mm * 6;
        return `<div class="clock ${i === 1 ? "hot" : ""}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.35)" stroke-width="2"/>${Array.from({ length: 12 }, (_, k) => `<line x1="50" y1="8" x2="50" y2="${k % 3 ? 13 : 17}" stroke="rgba(255,255,255,.6)" stroke-width="${k % 3 ? 1.5 : 3}" transform="rotate(${k * 30} 50 50)"/>`).join("")}<line x1="50" y1="50" x2="50" y2="28" stroke="#fff" stroke-width="5" stroke-linecap="round" transform="rotate(${ha} 50 50)"/><line x1="50" y1="50" x2="50" y2="16" stroke="#ff2a5c" stroke-width="3" stroke-linecap="round" transform="rotate(${ma} 50 50)"/><circle cx="50" cy="50" r="4" fill="#fff"/></svg><p>${esc(c)}</p><b>${esc(t)}</b></div>`;
      })
      .join("")}
  </div>`;
}

/** Video call tile for telehealth. */
export function videoCall({ style = "" }) {
  return `<div class="card glass vcall" style="${style}">
    <div class="vc-main"><div class="vc-person"><span class="head"></span><span class="body"></span></div><span class="vc-live">● LIVE</span><span class="vc-name">Dr. Patel</span>
      <div class="vc-self"><div class="vc-person sm"><span class="head"></span><span class="body"></span></div></div></div>
    <div class="vc-bar"><i></i><i></i><i class="end"></i><i></i></div>
  </div>`;
}

/** Range of quotes from different vendors. quotes: [label, low, high] on a 0..100 scale */
export function quoteRange({ title, quotes, style = "" }) {
  return `<div class="card glass qr" style="${style}">
    <p class="card-t">${esc(title)}</p>
    ${quotes
      .map(([l, lo, hi, v], i) => `<div class="qr-row"><span class="qr-l">${esc(l)}</span><div class="qr-track"><span class="qr-bar ${i === 2 ? "hot" : ""}" style="left:${lo}%;width:${hi - lo}%"></span></div><b>${esc(v)}</b></div>`)
      .join("")}
  </div>`;
}

/** A floating chip with a small dot. */
export function chip(text, style = "", hot = false) {
  return `<span class="chip ${hot ? "hot" : ""}" style="${style}"><i></i>${esc(text)}</span>`;
}

/** Big stat badge, e.g. "30 days". */
export function stat({ big, small, style = "" }) {
  return `<div class="stat" style="${style}"><b>${esc(big)}</b><span>${esc(small)}</span></div>`;
}

/** Install prompt for PWAs. */
export function installPrompt({ name, style = "" }) {
  return `<div class="card glass install" style="${style}"><span class="app-ic">${esc(name[0])}</span><div><b>Install ${esc(name)}?</b><p>Add to home screen. Works offline.</p></div><span class="btn">Install</span></div>`;
}

/** Candidate profile card for hiring posts. */
export function profile({ name, role, skills, style = "" }) {
  return `<div class="card glass profile" style="${style}"><div class="pf-top"><span class="pf-av">${esc(
    name
      .split(" ")
      .map((x) => x[0])
      .join(""),
  )}</span><div><b>${esc(name)}</b><p>${esc(role)}</p></div><span class="pf-match">96% match</span></div><div class="pf-skills">${skills.map((s) => `<span>${esc(s)}</span>`).join("")}</div></div>`;
}

/** Content blocks flowing from a CMS to several screens. */
export function cmsFlow({ style = "" }) {
  return `<div class="card glass cms" style="${style}">
    <p class="card-t">Content API</p>
    <div class="cms-blocks"><i class="h"></i><i></i><i></i><i class="img"></i><i style="width:70%"></i></div>
    <div class="cms-out"><span>Web</span><span>App</span><span>Kiosk</span></div>
  </div>`;
}
