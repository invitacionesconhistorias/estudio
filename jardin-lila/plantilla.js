/* Plantilla "Jardín Lila" — basada en la invitación de Sara */
(function () {
  const S = {"IC_CAL": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg>", "IC_RELOJ": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7v5l3.5 2\"/></svg>", "IC_INV": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"7\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M3 8l9 6 9-6\"/><path d=\"M12 2.5l1 2 2 .3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2L9 4.8l2-.3z\"/></svg>", "IC_PIN": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 21s-7-7.6-7-12a7 7 0 0 1 14 0c0 4.4-7 12-7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.6\"/></svg>", "ORN": "<svg class=\"orn\" viewBox=\"0 0 190 22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"><path d=\"M4 11h64M122 11h64\"/><circle cx=\"72\" cy=\"11\" r=\"1.6\" fill=\"currentColor\"/><circle cx=\"118\" cy=\"11\" r=\"1.6\" fill=\"currentColor\"/><path d=\"M84 15l-2-8 6 4 7-7 7 7 6-4-2 8z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M84 18h22\"/></svg>", "GORN": "<svg class=\"gorn\" viewBox=\"0 0 160 14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"><path d=\"M4 7h58M98 7h58\"/><path d=\"M70 7c3-5 7-5 10 0 3 5 7 5 10 0-3-5-7-5-10 0-3 5-7 5-10 0z\" fill=\"currentColor\" fill-opacity=\".35\"/></svg>", "TIARA": "<svg class=\"tiara\" viewBox=\"0 0 84 40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linejoin=\"round\"><path d=\"M8 34c6-10 14-16 20-12 2-8 8-14 14-18 6 4 12 10 14 18 6-4 14 2 20 12\"/><path d=\"M6 36h72\"/><circle cx=\"42\" cy=\"4\" r=\"2.4\" fill=\"currentColor\"/><circle cx=\"28\" cy=\"20\" r=\"1.6\" fill=\"currentColor\"/><circle cx=\"56\" cy=\"20\" r=\"1.6\" fill=\"currentColor\"/></svg>", "PIN": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z\"/></svg>", "CAL": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg>", "WA": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z\"/></svg>", "IG_BRAND": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><circle cx=\"17.4\" cy=\"6.6\" r=\"1\" fill=\"currentColor\"/></svg>", "WA_BRAND": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.700.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z\"/></svg>", "TWK": "(function(){const cv=document.createElement('canvas');cv.id='twk';document.body.appendChild(cv);const x=cv.getContext('2d');\n  let W,H,D=Math.min(2,devicePixelRatio||1),stars=[],flares=[];const rnd=(a,b)=>a+Math.random()*(b-a);\n  function size(){W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);}\n  function mk(n){stars=[];for(let i=0;i<n;i++)stars.push({x:Math.random(),y:Math.random(),r:rnd(1.2,4.2),s:rnd(.6,1.8),p:Math.random()*6.28,c:Math.random()<.3?'255,214,226':'255,250,245'});}\n  function star(px,py,r,a,c){x.globalAlpha=a;const g=x.createRadialGradient(px,py,0,px,py,r*2.2);g.addColorStop(0,'rgba('+c+',1)');g.addColorStop(1,'rgba('+c+',0)');\n    x.fillStyle=g;x.beginPath();x.arc(px,py,r*2.2,0,6.28);x.fill();x.fillStyle='rgba('+c+',1)';\n    x.beginPath();x.moveTo(px,py-r*3);x.quadraticCurveTo(px,py,px+r*3,py);x.quadraticCurveTo(px,py,px,py+r*3);x.quadraticCurveTo(px,py,px-r*3,py);x.quadraticCurveTo(px,py,px,py-r*3);x.fill();}\n  function flare(f,t){const k=Math.sin(Math.min(1,(t-f.t0)/f.d)*Math.PI);if(k<=0)return;x.globalAlpha=k*.9;x.strokeStyle='rgba(255,250,245,.9)';x.lineWidth=1;\n    const L=f.L*k;x.beginPath();x.moveTo(f.x-L,f.y);x.lineTo(f.x+L,f.y);x.moveTo(f.x,f.y-L);x.lineTo(f.x,f.y+L);x.stroke();\n    x.globalAlpha=k*.5;x.beginPath();x.moveTo(f.x-L*.5,f.y-L*.5);x.lineTo(f.x+L*.5,f.y+L*.5);x.moveTo(f.x+L*.5,f.y-L*.5);x.lineTo(f.x-L*.5,f.y+L*.5);x.stroke();star(f.x,f.y,3.5*k,k,'255,252,248');}\n  let mode=1;window.twkMode=m=>{mode=m;mk(m?120:46);};size();mk(120);addEventListener('resize',size);\n  let last=0;function loop(t){t/=1000;x.clearRect(0,0,W,H);const amp=mode?1:.55;\n    for(const s of stars){const a=Math.max(0,Math.sin(t*s.s+s.p));if(a<.02)continue;star(s.x*W,s.y*H,s.r*(.5+.5*a),a*a*amp,s.c);}\n    if(t-last>(mode?1.1:2.4)){last=t;flares.push({x:rnd(.08,.92)*W,y:rnd(.05,.95)*H,L:rnd(18,38),t0:t,d:1.4});}\n    flares=flares.filter(f=>t-f.t0<f.d);flares.forEach(f=>flare(f,t));x.globalAlpha=1;requestAnimationFrame(loop);}\n  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(loop);})();"};
  const CSS = "\n@font-face{font-family:'Amoresa';src:url(__B__../_fuentes/abec0c0d1c.woff2) format('woff2');font-display:swap}\n:root{color-scheme:light only;--detimg:url(__B__assets/fondo-detalles.webp);--oro:#b8913f;--oro-cla:#8a6a2c;--rosa:#8a55b8;--rosa-cla:#cdb2e6;--texto:#4a3560;--suave:#7c6890;--fondo:#f3ecf8;--script:'Amoresa','Great Vibes',cursive}\n*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{background:var(--fondo);color:var(--texto);font-family:'Cormorant Garamond',Georgia,serif;overflow-x:hidden}\nbody.locked{overflow:hidden;height:100%}\nimg{display:block;max-width:100%}\n\n/* ===== PORTADA: SOBRE QUE SE ABRE ===== */\n#cover{position:fixed;inset:0;z-index:100;overflow:hidden;background:#2e2240;cursor:pointer;transition:opacity 1s ease, visibility 1s ease}\n#cover.gone{opacity:0;visibility:hidden;pointer-events:none}\n.stage{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100vw, calc(100vh * 0.5631));height:max(100vh, calc(100vw * 1.7758));container-type:inline-size;overflow:hidden}\n@supports (height:100svh){.stage{width:max(100vw, calc(100svh * 0.5631));height:max(100svh, calc(100vw * 1.7758))}}\n.lay{position:absolute;inset:0}\n.pimg{background-image:url(__B__assets/portada.webp);background-size:100% 100%;background-repeat:no-repeat}\n.base{animation:breathe 9s ease-in-out infinite}\n@keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.012)}}\n#cover.opening .base,#cover.opening .flap,#cover.opening .pocket{animation:none}\n/* interior del sobre (visible cuando sube la solapa) */\n.inside{clip-path:polygon(22.10% 61.24%,79.91% 61.24%,51.01% 77.15%);background:linear-gradient(180deg,#7d559e 0%,#a785c4 55%,#cdb5e0 100%);opacity:0;z-index:1}\n#cover.opening .inside{opacity:1;transition:opacity .2s ease .35s}\n/* tarjeta que sale */\n.card{position:absolute;left:25%;width:50%;top:62.5%;height:16.5%;padding:2.2cqw 2cqw 2cqw;gap:.4cqw;z-index:3;border-radius:1.2cqw;opacity:0;\n  background:linear-gradient(160deg,#fffaff,#efe4f7 60%,#e4d4f0);box-shadow:0 2cqw 5cqw rgba(70,40,100,.35), inset 0 0 0 .8cqw #fffaf3, inset 0 0 0 1.05cqw #c9a35a;\n  display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;text-align:center}\n.card .ck{font-family:'Cinzel',serif;font-weight:600;letter-spacing:.28em;padding-left:.28em;font-size:2.5cqw;line-height:1.2;color:#8a6a2c}\n.card .cn{font-family:var(--script);font-size:11cqw;line-height:1.2;padding:.28em .3em .05em;color:#b08a3e;text-shadow:0 1px 0 #e9cf8f,0 .4cqw 1.2cqw rgba(168,130,58,.25)}\n.card .cd2{font-family:'Cinzel',serif;font-weight:600;letter-spacing:.2em;font-size:2.4cqw;line-height:1.2;color:#7a5a22;margin-top:0}\n#cover.opening .card{animation:rise 1.5s cubic-bezier(.3,.7,.25,1) 1.45s forwards}\n@keyframes rise{0%{opacity:1;transform:translateY(0)}100%{opacity:1;transform:translateY(-33cqw) scale(1.06)}}\n/* frente del sobre (bolsillo) */\n.pocket{position:absolute;left:21.254%;top:60.706%;width:59.511%;height:23.923%;z-index:4;\n  background:url(__B__assets/solapa.webp) center/100% 100% no-repeat;\n  clip-path:polygon(0.00% 2.25%,1.43% 2.25%,50.00% 68.75%,98.57% 2.25%,100.00% 2.25%,100.00% 100.00%,0.00% 100.00%)}\n.pocket::after{content:'';position:absolute;inset:0;opacity:0;background:radial-gradient(60% 40% at 50% 50%,rgba(170,130,205,.55),rgba(170,130,205,0) 100%),linear-gradient(180deg,rgba(110,70,150,.35),rgba(110,70,150,0) 55%)}\n#cover.opening .pocket::after{opacity:1;transition:opacity .5s ease .6s}\n/* solapa con el sello */\n.flap{z-index:5;transform-origin:50% 61.24%;transform:perspective(1300px) rotateX(0deg)}\n.flap>div{position:absolute;inset:0;clip-path:polygon(22.10% 61.24%,79.91% 61.24%,58.36% 73.15%,58.64% 74.02%,58.60% 74.90%,58.24% 75.76%,57.57% 76.55%,56.64% 77.26%,55.46% 77.84%,54.10% 78.28%,52.61% 78.55%,51.06% 78.65%,49.50% 78.56%,48.00% 78.30%,46.64% 77.88%,45.45% 77.30%,44.50% 76.60%,43.82% 75.81%,43.44% 74.95%,43.37% 74.07%,43.63% 73.20%)}\n.flap .fb{clip-path:polygon(22.10% 61.24%,79.91% 61.24%,51.01% 77.15%);background:linear-gradient(0deg,#e2d2f0,#cdb5e3 55%,#b99bd6)}\n#cover.opening .flap{animation:flapUp 1.15s cubic-bezier(.5,.05,.3,1) .35s forwards}\n#cover.opening .flap .ff{animation:ffHide 1.15s linear .35s forwards}\n#cover.flipped .flap{z-index:2}\n@keyframes flapUp{0%{transform:perspective(1300px) rotateX(0)}100%{transform:perspective(1300px) rotateX(178deg)}}\n@keyframes ffHide{0%,49%{opacity:1}50%,100%{opacity:0}}\n/* brillo del sello */\n.seal{position:absolute;left:51.01%;top:74.34%;width:20%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;mix-blend-mode:screen;z-index:6;\n  background:radial-gradient(circle, rgba(255,236,200,.85) 0%, rgba(255,205,160,.32) 38%, rgba(255,205,160,0) 68%);animation:pulse 2.2s ease-in-out infinite}\n@keyframes pulse{0%,100%{opacity:.2;transform:translate(-50%,-50%) scale(.8)}50%{opacity:.85;transform:translate(-50%,-50%) scale(1.08)}}\n#cover.opening .seal{animation:burst 1s ease-out forwards}\n@keyframes burst{0%{opacity:.6;transform:translate(-50%,-50%) scale(1)}35%{opacity:1;transform:translate(-50%,-50%) scale(1.7)}100%{opacity:0;transform:translate(-50%,-50%) scale(3.2)}}\n.shine{position:absolute;left:22.10%;top:61.24%;width:57.81%;height:23.03%;overflow:hidden;pointer-events:none;z-index:6;clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}\n.shine::after{content:'';position:absolute;top:-20%;left:-60%;width:30%;height:140%;transform:skewX(-18deg);\n  background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,248,240,.5),rgba(255,255,255,0));animation:sweep 5s ease-in-out infinite 1s}\n@keyframes sweep{0%{left:-60%}45%,100%{left:130%}}\n#cover.opening .shine{opacity:0;transition:opacity .2s}\n.tap{position:absolute;left:50%;top:91.5%;transform:translate(-50%,-50%);white-space:nowrap;z-index:7;font-family:'Cinzel',serif;font-weight:500;letter-spacing:.22em;font-size:13px;font-size:3cqw;\n  color:#fffaf3;padding:.7em 1.5em;border-radius:40px;background:rgba(100,60,140,.82);border:1px solid rgba(255,235,215,.9);animation:glow 2.2s ease-in-out infinite}\n@keyframes glow{0%,100%{box-shadow:0 0 10px rgba(240,200,140,.3)}50%{box-shadow:0 0 28px rgba(240,200,140,.85)}}\n#cover.opening .tap{opacity:0;animation:none;transition:opacity .3s}\n.flash{position:absolute;inset:0;z-index:9;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 45%,#fff 0%,#f7f0fc 45%,rgba(236,224,246,.95) 100%)}\n#cover.opening .flash{animation:flash 1.3s ease 3s forwards}\n@keyframes flash{0%{opacity:0}55%{opacity:1}100%{opacity:1}}\n.burstp{position:absolute;left:51.01%;top:74.34%;z-index:8;pointer-events:none;color:#fff3cf;line-height:1;text-shadow:0 0 6px #ffe7b0,0 0 14px #e8c06a;transform:translate(-50%,-50%);animation:fly 1.4s cubic-bezier(.2,.7,.3,1) forwards}\n@keyframes fly{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}15%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1) rotate(180deg)}}\n.spark{position:absolute;pointer-events:none;z-index:7;color:#fff3d0;text-shadow:0 0 6px #ffe2a0,0 0 14px #d9b060;line-height:1;animation:tw var(--d,2.6s) ease-in-out infinite;animation-delay:var(--dl,0s);transform:translate(-50%,-50%)}\n@keyframes tw{0%,100%{opacity:0;transform:translate(-50%,-50%) scale(.4) rotate(0)}50%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(45deg)}}\n\n/* ===== CONTENIDO ===== */\n#twk{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:150}\n.bgfix{position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(90% 50% at 15% 10%,rgba(255,255,255,.75),rgba(255,255,255,0) 60%),radial-gradient(80% 50% at 90% 85%,rgba(255,240,215,.55),rgba(255,240,215,0) 60%),linear-gradient(180deg,#efe3f8 0%,#dcc6ef 45%,#e9dbf4 100%)}\n#content{background:transparent!important;position:relative;isolation:isolate}\n.s-hero{position:relative;line-height:0;-webkit-mask-image:linear-gradient(180deg,#000 88%,transparent);mask-image:linear-gradient(180deg,#000 88%,transparent)}\n.s-hero img{width:100%;height:auto}\n.s-frase{max-width:none;padding:4.5rem 1.6rem 4.8rem;background:#f3e6f5 url(__B__assets/fondo-frase.webp) center/cover no-repeat;-webkit-mask-image:linear-gradient(180deg,transparent,#000 40px,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(180deg,transparent,#000 40px,#000 calc(100% - 40px),transparent)}\n.s-frase .fr,.s-frase .mxv{position:relative;max-width:340px;margin-left:auto;margin-right:auto}\n.s-frase .fr{text-shadow:0 0 12px rgba(255,250,255,.95),0 0 4px rgba(255,250,255,.9)}\n.s-frase::before{content:'';position:absolute;left:50%;top:50%;width:min(88%,380px);height:76%;transform:translate(-50%,-50%);border-radius:28px;background:radial-gradient(closest-side,rgba(255,250,255,.8),rgba(255,250,255,.55) 70%,rgba(255,250,255,0));pointer-events:none}\n.fr{font-family:'Cormorant Garamond',serif;font-size:1.32rem;line-height:1.55;color:#6a3f97;max-width:340px;margin:0 auto}\n.mxv{font-family:var(--script);font-size:clamp(2.4rem,11.5vw,3.3rem);white-space:nowrap;line-height:1.3;color:#8a55b8;margin-top:1.4rem;padding-top:.15em;text-shadow:0 2px 10px rgba(255,255,255,.8)}\n.s-det{max-width:none;text-align:center;padding:4.4rem 1.4rem 9rem;background:#e6d3f0 var(--detimg) center bottom/cover no-repeat;-webkit-mask-image:linear-gradient(180deg,transparent,#000 40px,#000 calc(100% - 30px),transparent);mask-image:linear-gradient(180deg,transparent,#000 40px,#000 calc(100% - 30px),transparent)}\n.s-det>*{position:relative;max-width:360px;margin-left:auto;margin-right:auto}\n.dt{font-family:'Cinzel',serif;font-weight:500;letter-spacing:.14em;font-size:1rem;color:#fff;line-height:1.6;text-shadow:0 1px 6px rgba(80,40,120,.45)}\n.dl{list-style:none;margin:1.4rem auto 1.4rem!important;width:fit-content;max-width:100%}\n.dl li{text-shadow:0 0 8px rgba(255,255,255,.95),0 0 2px rgba(255,255,255,.9);display:flex;flex-direction:row;gap:1rem;align-items:center;text-align:left;padding:.65rem 0;font-style:italic;font-size:1.12rem;color:#4f2f78;line-height:1.35}\n.dl b{display:block;font-style:normal;font-family:'Cinzel',serif;font-weight:500;font-size:.78rem;letter-spacing:.1em;color:#5b3488}\n.di{flex:0 0 46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.85);display:flex;align-items:center;justify-content:center;color:#fff;background:rgba(255,255,255,.18)}\n.di svg{width:24px;height:24px}\n.dl .di{flex:none;width:46px;height:46px;color:#7a4aa8;border-color:rgba(138,85,184,.55);background:rgba(255,255,255,.55)}\n.s-det .dt{color:#6a3f97;text-shadow:0 0 10px rgba(255,255,255,.9)}\n.btn.sm{padding:.65rem 1.3rem;font-size:.7rem}\n.s-cd{position:relative;margin:1.6rem 0 0;background:#3c2a4f;overflow:hidden}\n.cdph{line-height:0}.cdph img{width:100%;height:auto;opacity:.95}\n.cdtx{position:absolute;left:0;right:0;bottom:0;padding:5rem 1.2rem 1.6rem;text-align:center;background:linear-gradient(180deg,rgba(40,25,60,0),rgba(40,25,60,.72) 35%,rgba(40,25,60,.88))}\n.cdf{font-style:italic;font-size:1.15rem;line-height:1.45;color:#fff;max-width:320px;margin:0 auto .8rem}\n.s-cd .kicker{color:#efe3fa}\n.s-cd .cd{margin:.6rem 0 .4rem}\n.s-cd .cd-box{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.75)}\n.s-cd .cd-num{color:#fff}.s-cd .cd-lbl{color:#e8dbf5}\n.cdd{font-family:'Cinzel',serif;letter-spacing:.3em;color:#fff;font-size:.85rem;margin-bottom:.4rem}\n.dt2{font-family:'Cinzel',serif;font-weight:500;letter-spacing:.16em;font-size:1.25rem;color:#6a3f97;line-height:1.5}\n.dc4{margin:1rem auto .6rem;max-width:360px}\n.dc4 img{width:100%;height:auto;filter:drop-shadow(0 6px 10px rgba(70,40,100,.22))}\n.s-dc{max-width:none;padding:4.4rem 1.4rem 4.6rem;background:#efe4f6 url(__B__assets/fondo-vestimenta.webp) center/cover no-repeat;-webkit-mask-image:linear-gradient(180deg,transparent,#000 40px,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(180deg,transparent,#000 40px,#000 calc(100% - 40px),transparent)}\n.s-dc>*{position:relative;max-width:420px;margin-left:auto;margin-right:auto}\n.s-dc .dcw,.s-dc .dcs,.s-dc .dt2{text-shadow:0 0 10px rgba(255,255,255,.95),0 0 3px rgba(255,255,255,.9)}\n.dcw{font-family:var(--script);font-size:2.6rem;line-height:1.15;color:#7a4aa8;padding-top:.1em}\n.dcs{font-family:'Cinzel',serif;letter-spacing:.08em;font-size:.82rem;color:#6a3f97;margin-top:.7rem;line-height:1.6}\n.s-conf .lead{color:#5b3488}\n.s-conf{max-width:none;padding:4.4rem 1.4rem 9rem;background:#efe2f3 url(__B__assets/fondo-confirmar.webp) center bottom/cover no-repeat;-webkit-mask-image:linear-gradient(180deg,transparent,#000 40px,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(180deg,transparent,#000 40px,#000 calc(100% - 40px),transparent)}\n.s-conf>*{position:relative;max-width:420px;margin-left:auto;margin-right:auto}\n.s-conf .dt2,.s-conf .lead{text-shadow:0 0 10px rgba(255,255,255,.95),0 0 3px rgba(255,255,255,.9)}\n.s-conf .conf-form{background:rgba(255,252,255,.72);border-radius:18px;padding:1.2rem 1rem 1.3rem;box-shadow:0 10px 26px rgba(110,60,160,.15);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}\n.galt{font-family:var(--script);font-size:2.6rem;color:#8a55b8;line-height:1.35;padding-top:.35em;margin-bottom:.4rem}\n.s-gal .kicker{color:#6a3f97;line-height:1.7}\n.s-fin{padding-bottom:4rem}\n.s-gal2{position:relative;padding:4rem 0 4.4rem;background:#eadcf4 var(--detimg) center top/cover no-repeat;-webkit-mask-image:linear-gradient(180deg,transparent,#000 40px,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(180deg,transparent,#000 40px,#000 calc(100% - 40px),transparent)}\n.gtit{max-width:300px;margin:0 auto 1.2rem;padding:1.6rem 1rem 1.4rem;text-align:center;background:linear-gradient(180deg,rgba(248,240,253,.92),rgba(236,222,248,.92));box-shadow:0 10px 24px rgba(110,60,160,.15);border-radius:4px}\n.gk{font-family:'Cinzel',serif;font-weight:600;letter-spacing:.12em;font-size:.86rem;line-height:1.75;color:#6a3f97}\n.gorn{display:block;width:150px;height:14px;margin:.7rem auto .5rem;color:#9a6cc6}\n.gt{font-family:var(--script);font-size:2.5rem;line-height:1.3;color:#7a4aa8;padding-top:.1em}\n.collage{max-width:520px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:12px}\n.ccol{display:flex;flex-direction:column;gap:12px}\n.ccol.r{padding-top:2.6rem}\n.col-item{margin:0;padding:5px;background:#fff;box-shadow:0 8px 20px rgba(70,40,100,.22);cursor:zoom-in;line-height:0;opacity:0;transform:translateY(18px);transition:opacity .8s ease,transform .8s ease}\n.col-item img{width:100%;height:auto;display:block}\n.col-item.wide{grid-column:1/-1;width:86%;justify-self:center;margin-top:.2rem}\n.s-gal2.in .col-item{opacity:1;transform:none}\n.s-gal2.in .ccol:first-child .col-item:nth-child(1){transition-delay:.1s}\n.s-gal2.in .ccol.r .col-item:nth-child(1){transition-delay:.3s}\n.s-gal2.in .ccol:first-child .col-item:nth-child(2){transition-delay:.5s}\n.s-gal2.in .ccol.r .col-item:nth-child(2){transition-delay:.7s}\n.s-gal2.in .col-item.wide{transition-delay:.9s}\n.tiara{width:84px;height:40px;color:#b8913f;margin:0 auto 1rem;display:block;filter:drop-shadow(0 0 6px rgba(255,235,190,.9))}\n.finq{font-family:'Cinzel',serif;letter-spacing:.08em;font-size:1rem;line-height:1.7;color:#6a3f97}\n.heart{color:#fff;font-size:1.4rem;margin:1rem 0 .6rem;text-shadow:0 0 8px rgba(138,85,184,.6)}\n.s-fin .firma{font-family:var(--script);font-size:2.8rem;color:#8a55b8;line-height:1.5;margin-top:0;padding-top:.2em}\n.btn{background:linear-gradient(135deg,#b48ad6,#8a55b8)!important;color:#fff!important;border:1px solid rgba(255,255,255,.8)!important;box-shadow:0 8px 20px rgba(110,60,160,.3)!important}\n\n#content{opacity:0;transition:opacity 1.3s ease;max-width:560px;margin:0 auto;\n  background:radial-gradient(120% 60% at 50% 0%,#fdf4f1 0%,rgba(253,244,241,0) 70%),linear-gradient(180deg,#f9ece8,#f5e0dc 50%,#f9ece8)}\n#content.show{opacity:1}\n#fx{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden;opacity:0;transition:opacity 2s ease}\n#fx.show{opacity:1}\n.dust{position:absolute;top:-10px;border-radius:50%;background:#d4ae62;box-shadow:0 0 5px 1px rgba(212,174,98,.5);animation:fall linear infinite}\n.dust.p{background:#eaa9b8;box-shadow:0 0 5px 1px rgba(234,169,184,.5)}\n@keyframes fall{0%{transform:translate(0,0);opacity:0}10%{opacity:.9}90%{opacity:.9}100%{transform:translate(var(--dx),105vh);opacity:0}}\nsection.sec{position:relative;padding:3.8rem 1.4rem;text-align:center;max-width:540px;margin:0 auto}\n.kicker{font-family:'Cinzel',serif;letter-spacing:.34em;padding-left:.34em;font-size:.76rem;color:var(--oro)}\n.title{font-family:'Cinzel',serif;font-weight:400;letter-spacing:.24em;padding-left:.24em;font-size:1.3rem;color:var(--oro-cla);line-height:1.5}\n.script{font-family:var(--script);font-weight:normal;color:var(--rosa);font-size:3.2rem;line-height:1.3;padding-top:.1em}\n.orn{display:block;width:190px;height:22px;margin:.8rem auto 1.3rem;color:var(--oro)}\n.lead{font-size:1.25rem;line-height:1.6;color:var(--texto)}\n.it{font-style:italic}\n\n/* hero */\n.heroimg{position:relative;width:100%;aspect-ratio:640/1136;overflow:hidden}\n.heroimg img{width:100%;height:100%;object-fit:cover;animation:kb 18s ease-in-out infinite alternate}\n@keyframes kb{0%{transform:scale(1)}100%{transform:scale(1.05)}}\n.heroimg::after{content:'';position:absolute;left:0;right:0;bottom:0;height:16%;background:linear-gradient(180deg,rgba(249,236,232,0),var(--fondo))}\n.hdate{display:flex;align-items:center;justify-content:center;gap:1rem;margin-top:.4rem}\n.hdate span{font-family:'Cinzel',serif;letter-spacing:.2em;font-size:.82rem;color:var(--oro-cla);border-top:1px solid rgba(168,130,58,.5);border-bottom:1px solid rgba(168,130,58,.5);padding:.45rem .5rem;min-width:6.2rem}\n.hdate b{font-family:'Cinzel',serif;font-weight:400;font-size:3.4rem;color:var(--rosa);line-height:1}\n.hy{font-family:'Cinzel',serif;letter-spacing:.4em;padding-left:.4em;color:var(--oro);margin-top:.5rem}\n\n/* tarjeta */\n.card2{position:relative;background:rgba(255,250,248,.7);border:1px solid rgba(168,130,58,.45);border-radius:14px;padding:2rem 1.2rem 1.8rem;box-shadow:0 14px 30px rgba(150,80,90,.13)}\n.card2::before{content:'';position:absolute;inset:6px;border:1px solid rgba(196,111,134,.25);border-radius:10px;pointer-events:none}\n.cal-month{font-family:var(--script);font-size:3rem;color:var(--rosa);line-height:1.2;padding-top:.1em}\n.cal-y{font-family:'Cinzel',serif;letter-spacing:.4em;font-size:.85rem;color:var(--oro);margin-bottom:1rem}\n.cg{display:grid;grid-template-columns:repeat(7,1fr);row-gap:.45rem}\n.cg .h{font-family:'Cinzel',serif;font-size:.7rem;color:var(--oro);padding-bottom:.35rem}\n.cg .d{font-size:1.1rem;height:38px;display:flex;align-items:center;justify-content:center;position:relative;color:var(--texto)}\n.cg .d.hl{color:#fff;font-weight:600}\n.cg .d.hl::before{content:'';position:absolute;left:50%;top:50%;width:36px;height:36px;transform:translate(-50%,-50%) scale(0);border-radius:50%;background:radial-gradient(circle at 35% 30%,#f2bccb,#c46f86 60%,#9b4c62);box-shadow:0 0 0 2px #d9b468,0 0 16px rgba(196,111,134,.55);transition:transform .8s cubic-bezier(.3,1.6,.5,1) .3s}\n.card2.in .d.hl::before{transform:translate(-50%,-50%) scale(1)}\n.cg .d.hl span{position:relative;z-index:1}\n.cg .d.hl .st{position:absolute;right:-5px;top:-10px;font-size:.85rem;color:var(--oro);z-index:2}\n.cd{display:flex;justify-content:center;gap:.55rem;margin:.4rem 0 1.4rem}\n.cd-box{width:72px;padding:.8rem 0 .7rem;border:1px solid rgba(168,130,58,.55);border-radius:40px 40px 8px 8px;background:rgba(255,250,248,.7)}\n.cd-num{font-family:'Cinzel',serif;font-size:1.65rem;color:var(--rosa);line-height:1}\n.cd-lbl{font-family:'Cinzel',serif;font-size:.58rem;letter-spacing:.16em;color:var(--oro);margin-top:.35rem}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:.55rem;padding:.9rem 1.8rem;border-radius:40px;border:none;cursor:pointer;text-decoration:none;\n  font-family:'Cinzel',serif;font-size:.8rem;letter-spacing:.18em;color:#fff;background:linear-gradient(135deg,#d98ea2,#b25d77);box-shadow:0 8px 20px rgba(150,60,80,.3)}\n.btn:active{transform:scale(.97)}\n.btn:focus-visible{outline:2px solid var(--oro-cla);outline-offset:3px}\n.btn.ghost{background:transparent;color:var(--oro-cla);border:1px solid rgba(168,130,58,.7);box-shadow:none}\n.btn svg{width:18px;height:18px;flex-shrink:0}\n.ev{display:flex;gap:1rem;align-items:center;text-align:left;padding:1.1rem .2rem;border-top:1px solid rgba(168,130,58,.25)}\n.ev:last-of-type{border-bottom:1px solid rgba(168,130,58,.25)}\n.ev-ico{flex:0 0 58px;height:58px;border-radius:50%;border:1px solid rgba(168,130,58,.6);display:flex;align-items:center;justify-content:center;color:var(--oro)}\n.ev-ico svg{width:30px;height:30px}\n.ev-t{font-family:'Cinzel',serif;font-size:.74rem;letter-spacing:.18em;color:var(--oro);display:block;margin-bottom:.25rem}\n.ev-p{font-size:1.2rem;line-height:1.35;color:var(--texto)}\n.place{font-family:var(--script);font-size:2.6rem;line-height:1.2;color:var(--rosa);padding-top:.1em}\n.city{font-family:'Cinzel',serif;letter-spacing:.3em;padding-left:.3em;font-size:.85rem;color:var(--oro-cla);margin-top:.3rem}\n/* vestimenta */\n.dc-ico{display:flex;justify-content:center;align-items:flex-end;gap:1.8rem;margin:.4rem 0 1.1rem;color:var(--oro-cla)}\n.dc-ico svg{width:64px;height:84px}\n.dc-word{font-family:'Cinzel',serif;font-size:1.4rem;letter-spacing:.28em;padding-left:.28em;color:var(--oro-cla)}\n.res{display:flex;align-items:center;gap:1rem;text-align:left;margin:1.6rem auto 0;max-width:330px;padding:1rem 1.1rem;border:1px dashed rgba(196,111,134,.55);border-radius:12px;background:rgba(255,250,248,.6)}\n.res .chip{flex:0 0 46px;height:46px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f7c9d5,#d98ea2 55%,#b25d77);box-shadow:0 0 0 2px #fff,0 0 0 3px #d9b468,0 6px 12px rgba(150,60,80,.3)}\n.res p{font-size:1.08rem;line-height:1.4;font-style:italic;color:var(--texto)}\n.res b{font-style:normal;font-family:'Cinzel',serif;font-weight:500;font-size:.78rem;letter-spacing:.14em;color:var(--rosa);display:block;margin-bottom:.15rem}\n/* fondo satén */\n/* regalos */\n.gift-ico{width:82px;height:82px;margin:.4rem auto .6rem;color:var(--oro-cla)}\n/* galería */\n.gal{position:relative;margin-top:.6rem}\n.gal-track{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 12% 14px;scrollbar-width:none}\n.gal-track::-webkit-scrollbar{display:none}\n.gal-item{flex:0 0 74%;scroll-snap-align:center;aspect-ratio:2/3;overflow:hidden;border:5px solid #fff;border-radius:4px;box-shadow:0 12px 26px rgba(110,70,150,.28);cursor:zoom-in;background:linear-gradient(180deg,#f3eafa,#e2d0f0)}\n.gal-item.h img{object-fit:contain}\n.gal-item img{width:100%;height:100%;object-fit:cover}\n.gal-nav{position:absolute;top:45%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;border:1px solid rgba(168,130,58,.7);background:rgba(255,250,248,.92);color:var(--oro-cla);font-size:1.5rem;cursor:pointer;z-index:2;line-height:1}\n.gal-prev{left:6px}.gal-next{right:6px}\n.gal-dots{display:flex;justify-content:center;gap:6px;margin-top:.4rem}\n.gal-dots span{width:7px;height:7px;border-radius:50%;background:rgba(196,111,134,.3);transition:all .3s}\n.gal-dots span{background:rgba(255,255,255,.7)!important}.gal-dots span.on{background:#8a55b8!important;width:18px;border-radius:4px}\n.lb{position:fixed;inset:0;z-index:210;background:rgba(20,8,10,.94);display:none;align-items:center;justify-content:center;padding:1rem}\n.lb.open{display:flex}\n.lb img{max-width:100%;max-height:86vh;border:2px solid #d4ae62}\n.lb-x,.lb-nav{position:absolute;border:none;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;cursor:pointer}\n.lb-x{top:14px;right:16px;width:42px;height:42px;font-size:1.7rem}\n.lb-nav{top:50%;transform:translateY(-50%);width:44px;height:44px;font-size:1.7rem}\n.lb-prev{left:8px}.lb-next{right:8px}\n/* confirmación */\n.limit{display:inline-block;margin-top:1.1rem;font-family:'Cinzel',serif;font-size:.74rem;letter-spacing:.16em;color:#fff;background:linear-gradient(135deg,#c9a35a,#a8782c);padding:.55rem 1.1rem;border-radius:30px;box-shadow:0 6px 14px rgba(140,100,40,.25)}\n.conf-intro{font-style:italic;font-size:1.08rem;color:var(--oro-cla);margin-top:1.2rem;line-height:1.45}\n.conf-form{width:100%;max-width:340px;margin:1.2rem auto 0;text-align:left}\n.conf-label{display:block;font-family:'Cinzel',serif;letter-spacing:.14em;font-size:.74rem;color:var(--oro);margin:1rem 0 .4rem}\n.conf-input{width:100%;padding:.8rem .9rem;border:1px solid rgba(196,111,134,.4);border-radius:8px;background:rgba(255,252,250,.9);font-family:inherit;font-size:1.12rem;color:var(--texto)}\n.conf-input::placeholder{color:#b39a9d}\n.conf-input:focus{outline:none;border-color:var(--rosa);box-shadow:0 0 0 3px rgba(196,111,134,.18)}\n.conf-textarea{min-height:84px;resize:vertical}\n.opt-row{display:flex;gap:.6rem}\n.opt{flex:1;padding:.75rem .4rem;border-radius:8px;border:1px solid rgba(196,111,134,.45);background:rgba(255,252,250,.9);cursor:pointer;font-family:inherit;font-size:1.1rem;color:var(--texto)}\n.opt.sel{background:linear-gradient(135deg,#d98ea2,#b25d77);color:#fff;font-weight:600;border-color:var(--rosa)}\n.conf-msg{min-height:1.2rem;margin-top:.6rem;font-style:italic;color:var(--rosa);text-align:center}\n.conf-send{width:100%;margin-top:.4rem}\n/* cierre */\n.closing{padding:4.2rem 1.4rem 4.6rem}\n.crown{width:84px;height:54px;margin:0 auto .4rem;color:var(--oro)}\n.closing .te{font-family:var(--script);font-size:clamp(2.8rem,13vw,3.8rem);color:var(--rosa);line-height:1.3;padding-top:.1em}\n.closing .firma{font-family:var(--script);font-size:2.6rem;margin-top:1rem;line-height:1.6;padding:.3em .3em .2em;color:#b08a3e;text-shadow:0 1px 0 #e9cf8f,0 2px 6px rgba(168,130,58,.25);overflow:visible}\n\n.reveal{opacity:0;transform:translateY(24px);transition:opacity 1s ease, transform 1s ease}\n.reveal.in{opacity:1;transform:none}\n.brand{position:relative;background:#f4eefa url(__B__assets/fondo-marca.webp) center/cover no-repeat;color:#8c6526;text-align:center;padding:2.4rem 1rem 3rem;border-top:1px solid rgba(168,130,58,.45)}\n.brand::before{content:'';position:absolute;left:50%;top:50%;width:min(86%,380px);height:78%;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(255,250,247,.92),rgba(255,250,247,.75) 70%,rgba(255,250,247,0));pointer-events:none}\n.brand>*{position:relative}\n.brand small{display:block;font-family:'Cinzel',serif;letter-spacing:.28em;font-size:.7rem;color:#a8823a}\n.brand .bname{font-family:var(--script);font-size:2.4rem;color:#7a4aa8;margin:1rem 0;line-height:1.2}\n.brand-links{display:flex;justify-content:center;gap:1rem}\n.brand-links a{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid rgba(168,130,58,.7);color:#fff;background:linear-gradient(135deg,#b48ad6,#8a55b8);box-shadow:0 6px 14px rgba(150,60,80,.25)}\n.brand-links svg{width:22px;height:22px}\n#musicBar{position:fixed;right:16px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:90;opacity:0;pointer-events:none;transition:opacity .8s ease}\n#musicBar.show{opacity:1;pointer-events:auto}\n#musicBar .mbtn{width:54px;height:54px;border-radius:50%;border:1px solid rgba(255,250,235,.85);cursor:pointer;background:linear-gradient(135deg,#d98ea2,#b25d77);color:#fff;font-size:1.05rem;font-weight:700;box-shadow:0 8px 22px rgba(120,40,60,.4);display:flex;align-items:center;justify-content:center}\n#yt{position:absolute;width:1px;height:1px;left:-9999px;top:0}\n@media (prefers-reduced-motion: reduce){.base,.seal,.tap,.spark,.dust,.shine::after,.heroimg img{animation:none!important}#fx{display:none}.reveal{opacity:1;transform:none}}\n" + `
.s-hero{container-type:inline-size}
.hero-txt{position:absolute;left:0;right:0;top:6%;z-index:2;text-align:center;line-height:normal;pointer-events:none}
.hero-txt .hn{font-family:var(--script,'Amoresa'),cursive;font-size:15cqw;line-height:1.25;color:#fff7ff;text-shadow:0 2px 14px rgba(90,40,110,.55);white-space:nowrap}
.hero-txt .hk{font-family:var(--script,'Amoresa'),cursive;font-size:8.5cqw;color:#fdeefe;text-shadow:0 2px 10px rgba(90,40,110,.55);margin-top:-1cqw}
.hero-txt .hd{font-family:'Cinzel',serif;letter-spacing:.3em;font-size:3.2cqw;color:#fff;text-shadow:0 1px 6px rgba(90,40,110,.6);margin-top:1.5cqw}
`;

  const defaults = {
    nombre: 'Isabella',
    nombreCompleto: 'Isabella Martínez',
    evento: 'Mis XV años',
    fotoPrincipal: '',
    frase: 'Con la bendición de Dios y el amor de mi familia, tengo la alegría de invitarte a celebrar conmigo una noche muy especial:',
    fecha: '2027-12-19T19:00',
    zona: 'America/Bogota',
    lugar: 'Salón de eventos',
    direccion: 'Dirección del lugar',
    maps: '',
    regaloCorto: 'Lluvia de sobres',
    fotoCuenta: '',
    fraseCuenta: 'Una noche soñada está por comenzar, y compartirla contigo la hará inolvidable.',
    mostrarVestimenta: true,
    dressTitulo: 'Semiformal en\nblanco o negro',
    dressSub: 'Elige tu tono y sé parte de este hermoso recuerdo.',
    confTexto: 'Nos alegrará contar con tu presencia.\nPor favor, confirma tu asistencia hasta el 30 de noviembre.',
    confTelefono: '',
    mostrarGaleria: true,
    galKicker: 'Recuerdos de una\nhistoria que\ncomienza',
    galeria: ['', '', '', '', '', ''],
    cierreTxt: 'Hay noches que\nno se cuentan,\nse guardan para siempre.',
    cierreGracias: 'Gracias por ser parte\nde la mía.',
    cancion: 'https://www.youtube.com/watch?v=RmccqNdev9U'
  };

  const secciones = [
    { titulo: 'Portada y nombre', icono: '🦋', ancla: '.s-hero', campos: [
      { k: 'nombre', label: 'Nombre (sobre y firma)', tipo: 'texto', req: true },
      { k: 'nombreCompleto', label: 'Nombre completo (sobre la foto)', tipo: 'texto' },
      { k: 'evento', label: 'Tipo de evento', tipo: 'texto' },
      { k: 'fotoPrincipal', label: 'Foto principal (vertical)', tipo: 'foto', ayuda: 'El nombre se escribe solo en la parte de arriba de la foto' }
    ] },
    { titulo: 'Mensaje', icono: '💌', ancla: '.s-frase', campos: [
      { k: 'frase', label: 'Mensaje', tipo: 'parrafo' }
    ] },
    { titulo: 'Fecha y lugar', icono: '📍', ancla: '.s-det', campos: [
      { k: 'fecha', label: 'Fecha y hora de inicio', tipo: 'fechahora', req: true },
      { k: 'zona', label: 'País del evento (para la cuenta regresiva)', tipo: 'zona' },
      { k: 'lugar', label: 'Nombre del lugar', tipo: 'texto' },
      { k: 'direccion', label: 'Dirección', tipo: 'texto' },
      { k: 'maps', label: 'Link de Google Maps', tipo: 'link' },
      { k: 'regaloCorto', label: 'Regalo (se muestra en los detalles)', tipo: 'texto', ayuda: 'Dejalo vacío si no querés mostrarlo' }
    ] },
    { titulo: 'Cuenta regresiva', icono: '⏳', ancla: '.s-cd', campos: [
      { k: 'fotoCuenta', label: 'Foto (vertical)', tipo: 'foto' },
      { k: 'fraseCuenta', label: 'Frase', tipo: 'parrafo' }
    ] },
    { titulo: 'Música', icono: '🎵', campos: [
      { k: 'cancion', label: 'Link de la canción en YouTube', tipo: 'link' }
    ] },
    { titulo: 'Código de vestimenta', icono: '👗', toggle: 'mostrarVestimenta', ancla: '.s-dc', campos: [
      { k: 'dressTitulo', label: 'Estilo', tipo: 'parrafo' },
      { k: 'dressSub', label: 'Detalle', tipo: 'texto' }
    ] },
    { titulo: 'Confirmación de asistencia', icono: '✅', ancla: '.conf-form', campos: [
      { k: 'confTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'confTelefono', label: 'WhatsApp que recibe las confirmaciones', tipo: 'texto', ayuda: 'Con código de país, ej.: +57 320 294 0787' }
    ] },
    { titulo: 'Galería de fotos', icono: '📸', toggle: 'mostrarGaleria', ancla: '.s-gal2', campos: [
      { k: 'galKicker', label: 'Título', tipo: 'parrafo' },
      { k: 'galeria', label: 'Fotos (hasta 6)', tipo: 'fotos', n: 6 }
    ] },
    { titulo: 'Cierre', icono: '♥', ancla: '.s-fin', campos: [
      { k: 'cierreTxt', label: 'Frase', tipo: 'parrafo' },
      { k: 'cierreGracias', label: 'Agradecimiento', tipo: 'parrafo' }
    ] }
  ];

  function html(d, B) {
    const F = window.F;
    const gal = (d.galeria || []).filter(Boolean).map((u) => `<div class="gal-item"><img src="${F.url(u)}" alt=""></div>`).join('');
    const m = d.marca || {};
    const hora = F.hora(d.fecha).toUpperCase().replace(/\s/g, '').replace('P.M.', ' P.M.').replace('A.M.', ' A.M.');
    return `
<div id="cover" onclick="openInv()" role="button" tabindex="0" aria-label="Toca el sobre para abrir la invitación">
  <div class="stage" id="stage">
    <div class="lay pimg base"></div>
    <div class="lay inside"></div>
    <div class="card"><p class="ck">${F.esc((d.evento || '').toUpperCase())}</p><p class="cn">${F.esc(d.nombre)}</p><p class="cd2">${F.fechaPuntos(d.fecha)}</p></div>
    <div class="pocket"></div>
    <div class="lay flap"><div class="fb"></div><div class="ff pimg"></div></div>
    <div class="seal"></div>
    <div class="shine"></div>
    <div class="tap">TOCA EL SOBRE PARA ABRIR</div>
    <div class="flash"></div>
  </div>
</div>
<div id="fx"></div>

<main id="content">
  <div class="bgfix" aria-hidden="true"></div>
  <section class="s-hero">
    <img src="${F.foto(d.fotoPrincipal, B)}" alt="">
    <div class="hero-txt"><div class="hn" data-ajustar>${F.esc(d.nombreCompleto || d.nombre)}</div><div class="hk">${F.esc(d.evento)}</div><div class="hd">${F.fechaPuntos(d.fecha)}</div></div>
  </section>

  <section class="sec reveal s-frase">
    <p class="fr">${F.br(d.frase)}</p>
    <p class="mxv">${F.esc((d.evento || '').toLowerCase())}</p>
  </section>

  <section class="sec reveal s-det">
    <h2 class="dt">DETALLES DE LA<br>CELEBRACIÓN</h2>
    <ul class="dl">
      <li><span class="di">${S.IC_CAL}</span><div><b>${F.diaSemana(d.fecha).toUpperCase()}</b>${F.dia(d.fecha)} de ${F.mes(d.fecha)}</div></li>
      <li><span class="di">${S.IC_RELOJ}</span><div>${F.esc(hora)}</div></li>
      ${d.regaloCorto ? `<li><span class="di">${S.IC_INV}</span><div>${F.esc(d.regaloCorto)}</div></li>` : ''}
      <li><span class="di">${S.IC_PIN}</span><div><b>${F.esc((d.lugar || '').toUpperCase())}</b>${F.esc(d.direccion)}</div></li>
    </ul>
    ${d.maps ? `<a class="btn sm" href="${F.url(d.maps)}" target="_blank" rel="noopener">${S.PIN}VER UBICACIÓN</a>` : ''}
  </section>

  <section class="s-cd reveal">
    <div class="cdph"><img src="${F.foto(d.fotoCuenta, B)}" alt=""></div>
    <div class="cdtx">
      <p class="cdf">${F.br(d.fraseCuenta)}</p>
      <p class="kicker">FALTAN</p>
      <div class="cd">
        <div class="cd-box"><div class="cd-num" id="cd-d">0</div><div class="cd-lbl">DÍAS</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-h">00</div><div class="cd-lbl">HORAS</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-m">00</div><div class="cd-lbl">MIN</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-s">00</div><div class="cd-lbl">SEG</div></div>
      </div>
      <p class="cdd">${F.fechaPuntos(d.fecha).replace(/ · /g, ' . ')}</p>
      <button class="btn sm" onclick="agregarCalendario()">${S.CAL}AGENDAR LA FECHA</button>
    </div>
  </section>

  ${d.mostrarVestimenta ? `
  <section class="sec reveal s-dc">
    <h2 class="dt2">CÓDIGO DE<br>VESTIMENTA</h2>
    ${S.ORN}
    <div class="dc4"><img src="${B}assets/vestimenta.webp" alt=""></div>
    <p class="dcw">${F.br(d.dressTitulo)}</p>
    ${d.dressSub ? `<p class="dcs">${F.esc(d.dressSub)}</p>` : ''}
  </section>` : ''}

  <section class="sec reveal s-conf">
    <h2 class="dt2">¿NOS ACOMPAÑAS?</h2>
    ${S.ORN}
    <p class="lead">${F.br(d.confTexto)}</p>
    <div class="conf-form">
      <label class="conf-label" for="confNombre">NOMBRE</label>
      <input type="text" id="confNombre" class="conf-input" placeholder="Tu nombre y apellido" autocomplete="name">
      <label class="conf-label">¿ASISTIRÁS?</label>
      <div class="opt-row" role="radiogroup">
        <button type="button" class="opt" data-v="Sí, asistiré" onclick="jlOpcion(this)">Sí, asistiré</button>
        <button type="button" class="opt" data-v="No podré asistir" onclick="jlOpcion(this)">No podré</button>
      </div>
      <label class="conf-label" for="confMensaje">MENSAJE PARA ${F.esc((d.nombre || '').toUpperCase())} (OPCIONAL)</label>
      <textarea id="confMensaje" class="conf-input conf-textarea" placeholder="Déjale unas palabras…"></textarea>
      <p class="conf-msg" id="confMsg"></p>
      <button class="btn conf-send" onclick="jlConfirmar()">${S.WA}CONFIRMAR ASISTENCIA</button>
    </div>
  </section>

  ${d.mostrarGaleria && gal ? `
  <section class="s-gal2 reveal">
    <div class="gtit">
      <p class="gk">${F.br((d.galKicker || '').toUpperCase())}</p>
      ${S.GORN}
      <p class="gt">Galería de<br>${F.esc(d.nombre)}</p>
    </div>
    <div class="gal">
      <button class="gal-nav gal-prev" onclick="jlGal(-1)" aria-label="Anterior">‹</button>
      <div class="gal-track" id="galTrack">${gal}</div>
      <button class="gal-nav gal-next" onclick="jlGal(1)" aria-label="Siguiente">›</button>
      <div class="gal-dots" id="galDots"></div>
    </div>
  </section>` : ''}

  <section class="sec reveal s-fin">
    ${S.TIARA}
    <p class="finq">${F.br(d.cierreTxt)}</p>
    ${d.cierreGracias ? `<p class="finq" style="margin-top:1.2rem">${F.br(d.cierreGracias)}</p>` : ''}
    <p class="heart">♥</p>
    <p class="firma">${F.esc(d.nombre)}</p>
  </section>

  ${m.nombre ? `<footer class="brand">
    <small>HECHO POR</small>
    <div class="bname">${F.esc(m.nombre)}</div>
    <div class="brand-links">
      ${m.instagram ? `<a href="${F.url(F.linkIG(m.instagram))}" target="_blank" rel="noopener" aria-label="Instagram">${S.IG_BRAND}</a>` : ''}
      ${m.whatsapp ? `<a href="${F.url(F.linkWA(m.whatsapp))}" target="_blank" rel="noopener" aria-label="WhatsApp">${S.WA_BRAND}</a>` : ''}
    </div>
  </footer>` : ''}
</main>

<div class="lb" id="lb" onclick="if(event.target===this)jlLbCerrar()">
  <button class="lb-x" onclick="jlLbCerrar()" aria-label="Cerrar">×</button>
  <button class="lb-nav lb-prev" onclick="jlLbPaso(-1)" aria-label="Anterior">‹</button>
  <img id="lbImg" alt="Foto">
  <button class="lb-nav lb-next" onclick="jlLbPaso(1)" aria-label="Siguiente">›</button>
</div>
<div id="musicBar" data-musica><button class="mbtn" onclick="toggleMusic()" aria-label="Música"><span data-musica-icono>♪</span></button></div>`;
  }

  const $ = (id) => document.getElementById(id);
  let gen = 0, asiste = '', io = null, galAuto = null, lbI = 0;
  const items = () => [...document.querySelectorAll('#galTrack .gal-item')];
  function galIndex() { const t = $('galTrack'); if (!t) return 0; const c = t.scrollLeft + t.clientWidth / 2; let best = 0, bd = 1e9; items().forEach((it, i) => { const dd = Math.abs(it.offsetLeft + it.offsetWidth / 2 - c); if (dd < bd) { bd = dd; best = i; } }); return best; }
  function galUpdate() { const i = galIndex(), dots = $('galDots'); if (dots) [...dots.children].forEach((x, k) => x.classList.toggle('on', k === i)); }
  window.jlGal = function (dir) { const t = $('galTrack'), its = items(); if (!t || !its.length) return; const it = its[Math.min(its.length - 1, Math.max(0, galIndex() + dir))]; t.scrollTo({ left: it.offsetLeft - (t.clientWidth - it.offsetWidth) / 2, behavior: 'smooth' }); };
  window.jlLbAbrir = (i) => { lbI = i; $('lbImg').src = items()[i].querySelector('img').src; $('lb').classList.add('open'); };
  window.jlLbCerrar = () => $('lb').classList.remove('open');
  window.jlLbPaso = (dd) => { const n = items().length; window.jlLbAbrir((lbI + dd + n) % n); };

  function efectos() { try { new Function(S.TWK)(); } catch (e) {} }
  function init() {
    gen++; asiste = ''; clearInterval(galAuto);
    const st = $('stage');
    [[12, 12, 12, 2.8, 0], [88, 16, 14, 3, 1.1], [8, 46, 10, 2.4, .5], [93, 44, 12, 2.7, 1.6], [14, 92, 12, 2.5, .9], [86, 94, 10, 2.9, .3], [50, 6, 10, 2.6, 1.9], [30, 58, 9, 2.6, 1.3], [72, 57, 9, 2.4, .6]].forEach(([x, y, s, du, dl]) => { const e = document.createElement('span'); e.className = 'spark'; e.textContent = '✦'; e.style.left = x + '%'; e.style.top = y + '%'; e.style.fontSize = s + 'px'; e.style.setProperty('--d', du + 's'); e.style.setProperty('--dl', dl + 's'); st.appendChild(e); });
    const fx = $('fx'), n = innerWidth < 600 ? 18 : 28;
    for (let i = 0; i < n; i++) { const e = document.createElement('span'); e.className = 'dust' + (i % 3 === 0 ? ' p' : ''); e.style.left = Math.random() * 100 + '%'; const f = 11 + Math.random() * 10; e.style.animationDuration = f + 's'; e.style.animationDelay = (-Math.random() * f) + 's'; e.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px'); const s = 1.5 + Math.random() * 2.5; e.style.width = s + 'px'; e.style.height = s + 'px'; fx.appendChild(e); }
    const t = $('galTrack');
    if (t) {
      const dots = $('galDots');
      items().forEach((it, i) => { dots.appendChild(document.createElement('span')); it.addEventListener('click', () => window.jlLbAbrir(i)); });
      t.addEventListener('scroll', () => { clearTimeout(t._t); t._t = setTimeout(galUpdate, 80); }); galUpdate();
      galAuto = setInterval(() => { if ($('lb').classList.contains('open')) return; if (galIndex() >= items().length - 1) t.scrollTo({ left: 0, behavior: 'smooth' }); else window.jlGal(1); }, 4200);
      t.addEventListener('touchstart', () => clearInterval(galAuto), { passive: true });
    }
    if (io) io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  }
  function abrir() {
    const g = gen, c = $('cover'); c.classList.add('opening'); document.body.classList.add('locked');
    const st = $('stage');
    for (let i = 0; i < 24; i++) { const e = document.createElement('span'); e.className = 'burstp'; e.textContent = i % 3 ? '✦' : '✧'; const a = Math.random() * Math.PI * 2, r = 12 + Math.random() * 24; e.style.setProperty('--x', (Math.cos(a) * r) + 'cqw'); e.style.setProperty('--y', (Math.sin(a) * r) + 'cqw'); e.style.fontSize = (2 + Math.random() * 2.6) + 'cqw'; e.style.animationDelay = (Math.random() * .25) + 's'; st.appendChild(e); }
    setTimeout(() => { if (g === gen) c.classList.add('flipped'); }, 930);
    setTimeout(() => { if (g !== gen) return; document.body.classList.remove('locked'); window.scrollTo(0, 0); $('content').classList.add('show'); }, 3700);
    setTimeout(() => { if (g !== gen) return; if (window.twkMode) window.twkMode(0); $('fx').classList.add('show'); c.classList.add('gone'); }, 3900);
  }
  function yaAbierta() {
    $('cover').classList.add('opening', 'flipped', 'gone'); $('content').classList.add('show'); $('fx').classList.add('show');
    if (window.twkMode) window.twkMode(0);
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }
  window.jlOpcion = (b) => { document.querySelectorAll('.opt').forEach((o) => o.classList.remove('sel')); b.classList.add('sel'); asiste = b.dataset.v; };
  window.jlConfirmar = function () {
    const d = window.DATOS, nombre = $('confNombre').value.trim(), msj = $('confMensaje').value.trim(), out = $('confMsg');
    if (!nombre) { out.textContent = 'Escribe tu nombre para confirmar.'; return; }
    if (!asiste) { out.textContent = 'Elige si asistirás o no.'; return; }
    out.textContent = '';
    let t = `👑💜 Confirmación de asistencia – ${d.evento || ''} de ${d.nombreCompleto || d.nombre || ''}\n\nNombre: ${nombre}\nRespuesta: ${asiste}`;
    if (msj) t += `\nMensaje: ${msj}`;
    const num = String(d.confTelefono || '').replace(/\D/g, '');
    window.open(num ? `https://api.whatsapp.com/send?phone=${num}&text=${encodeURIComponent(t)}` : `https://wa.me/?text=${encodeURIComponent(t)}`, '_blank');
  };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('lb')) window.jlLbCerrar(); });

  window.PLANTILLAS = window.PLANTILLAS || {};
  window.PLANTILLAS['jardin-lila'] = {
    nombre: 'Jardín Lila', defaults, secciones,
    vaciar: ['lugar', 'direccion', 'nombreCompleto', 'confTelefono'],
    css: (B) => CSS.split('__B__').join(B),
    html, init, abrir, yaAbierta, efectos
  };
})();
