// Cover stylesheet. Stage elements are sized in px inside a 1000 x 770 stage
// that is scaled to fit each output format.
export const css = (fontDir) => `
@font-face{font-family:Cabinet;src:url("${fontDir}/CabinetGrotesk-Variable.woff2") format("woff2");font-weight:100 900}
@font-face{font-family:General;src:url("${fontDir}/GeneralSans-Variable.woff2") format("woff2");font-weight:200 700}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:var(--W);height:var(--H);overflow:hidden}
body{font-family:General,sans-serif;-webkit-font-smoothing:antialiased;color:var(--fg)}

/* themes */
.t-dark{--bg:#04050c;--fg:#fff;--mut:rgba(255,255,255,.62);--g1:rgba(225,1,59,.75);--g2:rgba(139,0,2,.9);--hex:rgba(255,255,255,.055);
  --glass:linear-gradient(160deg,rgba(255,255,255,.14),rgba(255,255,255,.05));--gline:rgba(255,255,255,.22);--card-fg:#fff;--card-mut:rgba(255,255,255,.6);--track:rgba(255,255,255,.1)}
.t-red{--bg:#c4002f;--fg:#fff;--mut:rgba(255,255,255,.78);--g1:rgba(255,80,120,.9);--g2:rgba(70,0,5,.85);--hex:rgba(0,0,0,.09);
  --glass:linear-gradient(160deg,rgba(20,0,6,.55),rgba(20,0,6,.38));--gline:rgba(255,255,255,.25);--card-fg:#fff;--card-mut:rgba(255,255,255,.65);--track:rgba(255,255,255,.14)}
.t-light{--bg:#f1f1f4;--fg:#00020a;--mut:rgba(0,2,10,.6);--g1:rgba(244,0,64,.38);--g2:rgba(255,170,190,.55);--hex:rgba(0,2,10,.06);
  --glass:linear-gradient(160deg,rgba(255,255,255,.96),rgba(255,255,255,.82));--gline:rgba(0,2,10,.1);--card-fg:#00020a;--card-mut:rgba(0,2,10,.55);--track:rgba(0,2,10,.08)}

.canvas{position:relative;width:var(--W);height:var(--H);background:var(--bg);overflow:hidden;isolation:isolate}
.glow{position:absolute;border-radius:50%;filter:blur(calc(var(--H) * .09));z-index:-3}
.glow.a{width:calc(var(--H)*1.1);height:calc(var(--H)*1.1);background:radial-gradient(circle,var(--g1),transparent 68%)}
.glow.b{width:calc(var(--H)*.9);height:calc(var(--H)*.9);background:radial-gradient(circle,var(--g2),transparent 70%)}
.hex{position:absolute;inset:0;z-index:-2;opacity:1;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='97' viewBox='0 0 56 97'%3E%3Cpath d='M28 0l28 16v32L28 64 0 48V16zM28 64v33' fill='none' stroke='white' stroke-width='1.2'/%3E%3C/svg%3E");
  background-size:calc(var(--H)*.075) auto;-webkit-mask-image:radial-gradient(ellipse 70% 80% at var(--hx,70%) 45%,#000 10%,transparent 75%);mask-image:radial-gradient(ellipse 70% 80% at var(--hx,70%) 45%,#000 10%,transparent 75%)}
.t-dark .hex{opacity:.085}.t-red .hex{opacity:.14}.t-light .hex{opacity:.09;filter:invert(1)}
.grain{position:absolute;inset:-50%;z-index:5;pointer-events:none;opacity:.16;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.vign{position:absolute;inset:0;z-index:4;pointer-events:none;background:radial-gradient(ellipse 120% 100% at 50% 40%,transparent 55%,rgba(0,0,0,.45))}
.t-light .vign{background:radial-gradient(ellipse 120% 100% at 50% 40%,transparent 60%,rgba(0,2,10,.08))}
.rays{position:absolute;inset:0;z-index:-2;background:conic-gradient(from 200deg at var(--rx,78%) -10%,transparent 0deg,rgba(255,255,255,.05) 8deg,transparent 16deg,rgba(255,255,255,.04) 26deg,transparent 34deg)}

/* text */
.copy{position:absolute;z-index:3}
.brand{display:flex;align-items:center;gap:.6em;font:600 var(--fs-brand)/1 General;letter-spacing:.02em;color:var(--fg)}
.brand img{height:1.7em;width:auto}
.t-red .brand img{filter:brightness(0) invert(1)}
.brand small{color:var(--mut);font-weight:500}
.kicker{display:inline-flex;align-items:center;gap:.55em;margin-top:var(--gap1);font:600 var(--fs-kick)/1 General;letter-spacing:.16em;text-transform:uppercase;color:var(--fg);
  padding:.75em 1.1em;border:1px solid var(--gline);border-radius:99px;background:var(--glass);backdrop-filter:blur(10px)}
.kicker i{width:.55em;height:.55em;border-radius:50%;background:#ff2a5c;box-shadow:0 0 .8em #ff2a5c}
.t-red .kicker i{background:#fff;box-shadow:0 0 .8em #fff}
.hook{margin-top:var(--gap2);font:800 var(--fs-hook)/.92 Cabinet;letter-spacing:-.035em;color:var(--fg);text-wrap:balance}
.hook em{font-style:normal;background:linear-gradient(100deg,#ff2a5c,#ff7a9a 60%,#ffd0dc);-webkit-background-clip:text;background-clip:text;color:transparent}
.t-red .hook em{background:linear-gradient(100deg,#fff,#ffd6df);-webkit-background-clip:text;background-clip:text}
.t-light .hook em{background:linear-gradient(100deg,#e1013b,#ff3d6e);-webkit-background-clip:text;background-clip:text}
.sub{margin-top:var(--gap3);font:500 var(--fs-sub)/1.35 General;color:var(--mut);max-width:24em}
.title{margin-top:var(--gap2);font:800 var(--fs-title)/1.02 Cabinet;letter-spacing:-.025em;color:var(--fg);text-wrap:balance}
.url-foot{position:absolute;z-index:3;font:600 var(--fs-brand)/1 General;color:var(--mut);letter-spacing:.04em}

/* stage */
.stage-wrap{position:absolute;z-index:2}
.stage{position:absolute;left:0;top:0;width:1000px;height:770px;transform-origin:0 0;perspective:2200px}
.scene{position:absolute;inset:0;transform-style:preserve-3d;transform:var(--tilt,rotateY(-16deg) rotateX(7deg) rotateZ(1.5deg))}
.scene>*{position:absolute;transform:translateZ(var(--z,0px)) var(--rot,);}
.flat{transform:none!important}

/* shadows */
.win,.phone,.card,.docpage,.pricing .tier,.clock,.stat,.shield svg{box-shadow:0 50px 90px -20px rgba(0,0,0,.55),0 18px 36px -12px rgba(0,0,0,.35)}
.t-light .win,.t-light .phone,.t-light .card,.t-light .docpage,.t-light .pricing .tier,.t-light .stat{box-shadow:0 50px 90px -24px rgba(30,0,10,.28),0 16px 30px -14px rgba(30,0,10,.2)}

/* windows */
.win{border-radius:16px;overflow:hidden;background:#0c0e18;border:1px solid rgba(255,255,255,.16)}
.win-bar{height:38px;display:flex;align-items:center;gap:8px;padding:0 16px;background:linear-gradient(#f4f4f7,#e7e7ec);border-bottom:1px solid rgba(0,0,0,.08)}
.win-bar.dark{background:linear-gradient(#20232f,#191b25);border-bottom:1px solid rgba(255,255,255,.06)}
.win-bar i{width:12px;height:12px;border-radius:50%;background:#ff5f57}.win-bar i:nth-child(2){background:#febc2e}.win-bar i:nth-child(3){background:#28c840}
.url{margin-left:14px;flex:1;max-width:60%;height:22px;border-radius:6px;background:rgba(0,0,0,.06);font:500 12px/22px General;color:#55586a;padding:0 12px;white-space:nowrap;overflow:hidden}
.win-bar.dark .url{background:rgba(255,255,255,.06);color:#9aa0b5}
.win-body{position:relative;overflow:hidden;background:#fff}
.win-body img{display:block;width:100%;height:auto}
.glare{position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,rgba(255,255,255,.28) 0%,rgba(255,255,255,.06) 28%,transparent 42%)}
.phone{border-radius:44px;padding:11px;background:linear-gradient(145deg,#3a3d4a,#0d0e14 45%,#2a2c36);border:1px solid rgba(255,255,255,.25)}
.phone-screen{border-radius:34px;overflow:hidden;background:#000;aspect-ratio:600/1300}
.phone-screen img{display:block;width:100%;height:100%;object-fit:cover}
.notch{position:absolute;top:22px;left:50%;width:30%;height:22px;border-radius:12px;background:#000;transform:translateX(-50%)}
.phone .glare{border-radius:44px}

/* cards */
.card{border-radius:20px;padding:22px 24px;color:var(--card-fg);border:1px solid var(--gline)}
.glass{background:var(--glass);backdrop-filter:blur(18px) saturate(1.3)}
.t-red .glass,.t-red .chip:not(.hot),.t-red .tier:not(.feat),.t-red .clock:not(.hot){background:linear-gradient(160deg,rgba(52,4,16,.94),rgba(28,0,8,.92))}
.t-dark .glass{background:linear-gradient(160deg,rgba(40,42,58,.82),rgba(16,17,28,.78))}
.card-t{font:600 13px/1 General;letter-spacing:.14em;text-transform:uppercase;color:var(--card-mut);margin-bottom:16px}
.cost-row{margin-top:14px}.cost-l{display:flex;justify-content:space-between;font:500 16px/1 General}.cost-l b{font:800 20px/1 Cabinet}
.bar{margin-top:9px;height:12px;border-radius:9px;background:var(--track);overflow:hidden}.bar span{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#8b0002,#f40040 60%,#ff7a9a)}
.tl-ticks{display:grid;font:600 11px/1 General;color:var(--card-mut);margin:0 0 10px 108px;text-align:center}
.tl-row{display:flex;align-items:center;margin-top:10px}.tl-l{width:108px;font:600 14px/1 General}
.tl-track{flex:1;display:grid;height:26px;border-radius:8px;background:repeating-linear-gradient(90deg,var(--track) 0 1px,transparent 1px calc(100%/12))}
.tl-bar{border-radius:8px;background:linear-gradient(90deg,rgba(255,255,255,.4),rgba(255,255,255,.22));border:1px solid rgba(255,255,255,.35)}
.t-light .tl-bar{background:linear-gradient(90deg,#d8d9e0,#c9cad3);border-color:transparent}
.tl-bar.hot{background:linear-gradient(90deg,#c4002f,#ff2a5c);border-color:transparent;box-shadow:0 6px 20px rgba(244,0,64,.5)}
.ck{display:flex;align-items:center;gap:13px;margin-top:13px;font:500 17px/1.2 General}
.ck .box{flex:none;width:26px;height:26px;border-radius:8px;border:2px solid var(--gline);display:grid;place-items:center;color:#fff}
.ck.on .box{background:linear-gradient(135deg,#ff2a5c,#c4002f);border-color:transparent}
.ck .box svg{width:17px}
.ck:not(.on){color:var(--card-mut)}
.shield{display:flex;flex-direction:column;align-items:center;gap:12px}
.shield svg{width:100%;filter:drop-shadow(0 30px 40px rgba(139,0,2,.55));box-shadow:none}
.shield span{font:700 15px/1 General;letter-spacing:.14em;text-transform:uppercase;padding:10px 16px;border-radius:99px;background:var(--glass);border:1px solid var(--gline);color:var(--card-fg)}
.codewin{background:linear-gradient(170deg,#161826,#0b0c14)}
.codewin pre{padding:20px 22px 24px;font:500 17px/1.75 ui-monospace,Menlo,Consolas,monospace;color:#d6d9e6;white-space:pre}
.ln{display:inline-block;width:30px;color:#4d5266}
.k{color:#ff5c86}.s{color:#9be29b}.c{color:#6b7189;font-style:italic}.f{color:#7fc3ff}.n{color:#ffc46b}
.docpage{background:#fff;color:#00020a;border-radius:10px;padding:38px 40px}
.doc-k{font:700 11px/1 General;letter-spacing:.2em;color:#e1013b}.doc-t{margin-top:10px;font:800 30px/1.05 Cabinet;letter-spacing:-.02em}
.doc-h{margin-top:22px;font:700 16px/1 General}.doc-h b{color:#e1013b}
.doc-lines i{display:block;height:8px;border-radius:5px;background:#e9e9ee;margin-top:9px}
.chat{display:flex;flex-direction:column;gap:12px}
.msg{display:flex;gap:10px;align-items:flex-end;max-width:88%}.msg p{padding:13px 16px;border-radius:18px;font:500 16px/1.35 General}
.msg.u{align-self:flex-end}.msg.u p{background:linear-gradient(135deg,#ff2a5c,#c4002f);color:#fff;border-bottom-right-radius:5px}
.msg.a p{background:rgba(255,255,255,.12);border:1px solid var(--gline);border-bottom-left-radius:5px}
.t-light .msg.a p{background:#f1f1f5}
.av{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font:800 12px/1 Cabinet;background:#fff;color:#c4002f}
.typing{padding:14px 18px;border-radius:18px;background:rgba(255,255,255,.12);gap:6px;width:auto}.typing i{width:9px;height:9px;border-radius:50%;background:var(--card-mut)}
.pricing{display:flex;gap:16px;align-items:flex-end}
.tier{position:relative;flex:1;border-radius:20px;padding:24px 20px;background:var(--glass);border:1px solid var(--gline);color:var(--card-fg);backdrop-filter:blur(16px)}
.t-dark .tier{background:linear-gradient(160deg,rgba(40,42,58,.85),rgba(16,17,28,.8))}
.tier.feat{background:linear-gradient(160deg,#ff2a5c,#a8001f);border-color:transparent;padding-top:34px;padding-bottom:30px;color:#fff}
.tier-n{font:600 14px/1 General;letter-spacing:.12em;text-transform:uppercase;opacity:.75}.tier-p{margin-top:12px;font:800 40px/1 Cabinet;letter-spacing:-.02em}.tier-p small{font:500 14px General;opacity:.7;margin-left:4px}
.tier>i{display:block;height:8px;border-radius:4px;background:currentColor;opacity:.16;margin-top:12px}.tier>i:first-of-type{margin-top:20px}
.tier-b{display:block;margin-top:20px;text-align:center;padding:11px;border-radius:12px;font:700 14px/1 General;background:var(--track)}.feat .tier-b{background:#fff;color:#c4002f}
.pop{position:absolute;top:-13px;left:50%;transform:translateX(-50%);white-space:nowrap;padding:7px 12px;border-radius:99px;background:#fff;color:#c4002f;font:700 11px/1 General;letter-spacing:.08em;text-transform:uppercase}
.chart svg{width:100%;height:120px;display:block;margin-top:8px;overflow:visible}.chart-v{font:800 36px/1 Cabinet;letter-spacing:-.02em}.chart-v span{font:600 15px General;color:#3ddc84;margin-left:6px}
.map svg{width:100%;display:block;border-radius:12px;background:rgba(0,0,0,.25)}.map-foot{display:flex;justify-content:space-between;align-items:center;margin-top:14px;font:500 15px/1 General}
.t-light .map svg{background:linear-gradient(160deg,#eef0f5,#e2e5ee)}.t-light .map svg path[stroke="rgba(255,255,255,.18)"]{stroke:rgba(0,2,10,.10)}.t-light .map svg circle[fill="#fff"]{fill:#00020a}.t-light .map svg circle[stroke="#fff"]{stroke:#00020a}
.pill-live{padding:7px 11px;border-radius:99px;background:#f40040;color:#fff;font:700 12px/1 General}
.clocks{display:flex;gap:18px}.clock{flex:1;padding:18px;border-radius:20px;background:linear-gradient(160deg,rgba(40,42,58,.85),rgba(16,17,28,.8));border:1px solid var(--gline);text-align:center;color:#fff}
.clock.hot{background:linear-gradient(160deg,#ff2a5c,#a8001f)}.clock svg{width:100%}.clock p{margin-top:10px;font:600 13px/1 General;letter-spacing:.12em;text-transform:uppercase;opacity:.7}.clock b{display:block;margin-top:6px;font:800 26px/1 Cabinet}
.vcall{padding:12px}.vc-main{position:relative;height:300px;border-radius:14px;overflow:hidden;background:radial-gradient(circle at 50% 35%,#5a6274,#262a36 70%)}
.vc-person{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:190px;height:240px}.vc-person .head{position:absolute;left:50%;top:20px;width:92px;height:104px;border-radius:50%;background:linear-gradient(160deg,#e9c3a8,#b98c70);transform:translateX(-50%)}
.vc-person .body{position:absolute;left:0;right:0;bottom:0;height:110px;border-radius:95px 95px 0 0;background:linear-gradient(160deg,#f5f7fb,#cfd6e3)}
.vc-person .body::after{content:"";position:absolute;left:50%;top:0;width:26px;height:60px;transform:translateX(-50%);background:#3c8cff;clip-path:polygon(0 0,100% 0,50% 100%)}
.vc-self{position:absolute;right:12px;bottom:12px;width:110px;height:140px;border-radius:12px;overflow:hidden;background:radial-gradient(circle at 50% 35%,#8a6a5a,#3a2c28);border:2px solid rgba(255,255,255,.6)}
.vc-person.sm{width:90px;height:110px}.vc-person.sm .head{width:44px;height:50px;top:12px;background:linear-gradient(160deg,#a87a5c,#6e4a36)}.vc-person.sm .body{height:52px;background:linear-gradient(#e1013b,#8b0002)}.vc-person.sm .body::after{display:none}
.vc-live{position:absolute;left:14px;top:14px;padding:6px 10px;border-radius:8px;background:#f40040;color:#fff;font:700 12px/1 General}.vc-name{position:absolute;left:14px;bottom:14px;padding:7px 11px;border-radius:8px;background:rgba(0,0,0,.45);color:#fff;font:600 14px/1 General}
.vc-bar{display:flex;justify-content:center;gap:14px;padding:14px 0 4px}.vc-bar i{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.14)}.vc-bar i.end{background:#f40040;width:64px;border-radius:22px}
.qr-row{display:flex;align-items:center;gap:14px;margin-top:16px;font:600 15px/1 General}.qr-l{width:86px}.qr-track{position:relative;flex:1;height:16px;border-radius:9px;background:var(--track)}
.qr-bar{position:absolute;top:0;bottom:0;border-radius:9px;background:rgba(255,255,255,.45)}.t-light .qr-bar{background:#c8c9d2}.qr-bar.hot{background:linear-gradient(90deg,#c4002f,#ff2a5c)}.qr-row b{width:96px;text-align:right;font:800 17px/1 Cabinet}
.chip{display:inline-flex;align-items:center;gap:10px;white-space:nowrap;padding:13px 18px;border-radius:99px;font:600 17px/1 General;color:var(--card-fg);background:var(--glass);border:1px solid var(--gline);backdrop-filter:blur(14px);box-shadow:0 20px 40px -14px rgba(0,0,0,.45)}
.t-dark .chip{background:linear-gradient(160deg,rgba(48,50,68,.88),rgba(22,23,34,.85))}
.chip i{width:9px;height:9px;border-radius:50%;background:#3ddc84;box-shadow:0 0 10px #3ddc84}.chip.hot{background:linear-gradient(135deg,#ff2a5c,#b0001f);color:#fff;border-color:transparent}.chip.hot i{background:#fff;box-shadow:0 0 10px #fff}
.stat{padding:22px 26px;border-radius:22px;background:linear-gradient(150deg,#ff2a5c,#9c001c);color:#fff;text-align:left}.stat b{display:block;font:800 64px/.9 Cabinet;letter-spacing:-.03em}.stat span{display:block;margin-top:8px;font:600 14px/1 General;letter-spacing:.12em;text-transform:uppercase;opacity:.85}
.install{display:flex;align-items:center;gap:16px}.app-ic{flex:none;width:56px;height:56px;border-radius:15px;display:grid;place-items:center;background:linear-gradient(135deg,#ff2a5c,#a8001f);color:#fff;font:800 28px/1 Cabinet}
.install b{font:700 17px/1.2 General}.install p{margin-top:4px;font:500 14px/1.3 General;color:var(--card-mut)}.install .btn{margin-left:auto;padding:12px 18px;border-radius:12px;background:#f40040;color:#fff;font:700 14px/1 General}
.pf-top{display:flex;align-items:center;gap:14px}.pf-av{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#ffb199,#ff2a5c);color:#fff;font:800 20px/1 Cabinet}
.pf-top b{font:700 18px/1.2 General}.pf-top p{font:500 14px/1.3 General;color:var(--card-mut)}.pf-match{margin-left:auto;padding:8px 12px;border-radius:99px;background:rgba(61,220,132,.16);color:#3ddc84;font:700 13px/1 General}
.pf-skills{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.pf-skills span{padding:8px 12px;border-radius:10px;background:var(--track);font:600 14px/1 General}
.cms-blocks i{display:block;height:12px;border-radius:6px;background:var(--track);margin-top:10px}.cms-blocks i.h{height:20px;width:60%;background:linear-gradient(90deg,#ff2a5c,#c4002f)}.cms-blocks i.img{height:70px;background:linear-gradient(135deg,rgba(255,255,255,.18),rgba(255,255,255,.05))}
.cms-out{display:flex;gap:10px;margin-top:18px}.cms-out span{flex:1;text-align:center;padding:10px;border-radius:10px;border:1px solid var(--gline);font:700 14px/1 General}

/* versus */
.vs-tile{border-radius:26px;padding:30px;color:#fff;overflow:hidden;border:1px solid rgba(255,255,255,.18);box-shadow:0 50px 90px -20px rgba(0,0,0,.55)}
.vs-tile.a{background:linear-gradient(160deg,#2b2e3e,#11121c)}.vs-tile.b{background:linear-gradient(160deg,#ff2a5c,#8b0002)}
.t-light .vs-tile.a{background:linear-gradient(160deg,#ffffff,#e9e9ef);color:#00020a;border-color:rgba(0,2,10,.08)}
.vs-tile .vs-k{font:700 13px/1 General;letter-spacing:.16em;text-transform:uppercase;opacity:.7}.vs-tile .vs-n{margin-top:10px;font:800 46px/.95 Cabinet;letter-spacing:-.03em}
.vs-tile .vs-pts{margin-top:18px}.vs-tile .vs-pts p{display:flex;gap:10px;align-items:center;margin-top:10px;font:500 16px/1.2 General;opacity:.92}.vs-tile .vs-pts p::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor;opacity:.7}
.vs-mid{width:110px;height:110px;border-radius:50%;display:grid;place-items:center;background:#fff;color:#c4002f;font:800 40px/1 Cabinet;letter-spacing:-.03em;box-shadow:0 0 0 10px rgba(255,255,255,.12),0 30px 60px rgba(0,0,0,.5)}
.t-light .vs-mid{background:#00020a;color:#fff;box-shadow:0 0 0 10px rgba(0,2,10,.06),0 30px 60px rgba(0,0,0,.25)}
.vs-shot{margin-top:20px;border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,.2)}.vs-shot img{display:block;width:100%}
`;
