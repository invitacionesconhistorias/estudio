/* Plantilla "Mascarada Rose Gold" — basada en la invitación de Azul Ximena */
(function () {
  const S = {"ORN": "<svg class=\"orn\" viewBox=\"0 0 190 22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"><path d=\"M4 11h64M122 11h64\"/><circle cx=\"72\" cy=\"11\" r=\"1.6\" fill=\"currentColor\"/><circle cx=\"118\" cy=\"11\" r=\"1.6\" fill=\"currentColor\"/><path d=\"M84 15l-2-8 6 4 7-7 7 7 6-4-2 8z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M84 18h22\"/></svg>", "SCROLL": "<div class=\"scrollhint\" aria-hidden=\"true\"><span>DESLIZA PARA SEGUIR VIENDO</span><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 9l6 6 6-6\"/></svg><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 9l6 6 6-6\"/></svg></div>", "DRESS": "<div class=\"dc-ico\">\n      <svg viewBox=\"0 0 64 84\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M24 4c0 5 3 9 8 9s8-4 8-9\"/><path d=\"M24 4l-3 14c3 3 4 7 4 11h14c0-4 1-8 4-11L40 4\"/><path d=\"M25 29c-6 14-15 32-19 50h52c-4-18-13-36-19-50\"/><path d=\"M25 29h14\"/><path d=\"M18 58c6 3 22 3 28 0M13 70c10 3 28 3 38 0\" opacity=\".55\"/></svg>\n      <svg viewBox=\"0 0 64 84\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M22 4h20l10 8 6 30-8 2-2-18v54H16V26l-2 18-8-2 6-30z\"/><path d=\"M22 4l10 22 10-22\"/><path d=\"M28 9l4 4 4-4-4-1z\" fill=\"currentColor\"/><path d=\"M32 26v52\"/><circle cx=\"32\" cy=\"40\" r=\"1.2\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"50\" r=\"1.2\" fill=\"currentColor\"/><path d=\"M22 4l-2 18 8 6M42 4l2 18-8 6\"/></svg>\n    </div>", "GIFT": "<svg class=\"gift-ico\" viewBox=\"0 0 80 80\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><rect x=\"10\" y=\"26\" width=\"60\" height=\"40\" rx=\"3\"/><path d=\"M10 28l30 20 30-20\"/><path d=\"M10 64l22-18M70 64L48 46\"/><path d=\"M40 6c-3-4-9-3-9 2 0 5 9 10 9 10s9-5 9-10c0-5-6-6-9-2z\" fill=\"currentColor\" opacity=\".7\"/><path d=\"M20 18l2-4M60 18l-2-4M40 22v-2\" stroke-linecap=\"round\"/></svg>", "CROWN": "<svg class=\"crown\" viewBox=\"0 0 84 54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><path d=\"M10 44L6 14l18 14L42 6l18 22 18-14-4 30z\"/><path d=\"M10 50h64\"/><circle cx=\"6\" cy=\"12\" r=\"3\" fill=\"currentColor\"/><circle cx=\"42\" cy=\"5\" r=\"3\" fill=\"currentColor\"/><circle cx=\"78\" cy=\"12\" r=\"3\" fill=\"currentColor\"/><circle cx=\"42\" cy=\"34\" r=\"3.5\"/></svg>", "IGLESIA": "<div class=\"evx-ico\"><svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"><path d=\"M32 4v10M27 9h10\"/><path d=\"M20 26l12-12 12 12\"/><path d=\"M22 24v34h20V24\"/><path d=\"M10 58V36l12-8M54 58V36l-12-8\"/><path d=\"M28 58V46a4 4 0 0 1 8 0v12\"/></svg></div>", "COPAS": "<div class=\"evx-ico\"><svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"><path d=\"M18 8h12l-1 14a5 5 0 0 1-10 0z\"/><path d=\"M24 27v22M17 50h14\"/><path d=\"M34 8h12l-1 14a5 5 0 0 1-10 0z\"/><path d=\"M40 27v22M33 50h14\"/></svg></div>", "PIN": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z\"/></svg>", "WA": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z\"/></svg>", "CAL": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg>", "IG_BRAND": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><circle cx=\"17.4\" cy=\"6.6\" r=\"1\" fill=\"currentColor\"/></svg>", "WA_BRAND": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.700.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z\"/></svg>"};
  const CSS = "\n@font-face{font-family:'Amoresa';src:url(__B__../_fuentes/abec0c0d1c.woff2) format('woff2');font-display:swap}\n:root{--oro:#b0855a;--oro-cla:#8f603f;--rosa:#c46f86;--rosa-cla:#e7b3bf;--texto:#5b3b40;--suave:#8a6b6f;--fondo:#f8ebe7;--script:'Amoresa','Great Vibes',cursive}\n*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{background:var(--fondo);color:var(--texto);font-family:'Cormorant Garamond',Georgia,serif;overflow-x:hidden}\nbody.locked{overflow:hidden;height:100%}\nimg{display:block;max-width:100%}\n\n/* ===== PORTADA: SOBRE QUE SE ABRE ===== */\n#cover{position:fixed;inset:0;z-index:100;overflow:hidden;background:#3a2318;cursor:pointer;transition:opacity 1s ease, visibility 1s ease}\n#cover.gone{opacity:0;visibility:hidden;pointer-events:none}\n.stage{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100vw, calc(100vh * 0.5631));height:max(100vh, calc(100vw * 1.7758));container-type:inline-size;overflow:hidden}\n@supports (height:100svh){.stage{width:max(100vw, calc(100svh * 0.5631));height:max(100svh, calc(100vw * 1.7758))}}\n.lay{position:absolute;inset:0}\n.pimg{background-image:url(__B__assets/portada.webp);background-size:100% 100%;background-repeat:no-repeat}\n.base{animation:breathe 9s ease-in-out infinite}\n@keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.012)}}\n#cover.opening .base,#cover.opening .flap,#cover.opening .pocket{animation:none}\n/* interior del sobre (visible cuando sube la solapa) */\n.inside{clip-path:polygon(23.06% 26.47%,94.37% 26.23%,55.37% 47.66%);background:linear-gradient(180deg,#a4596a 0%,#c98390 55%,#e2aeb3 100%);opacity:0;z-index:1}\n#cover.opening .inside{opacity:1;transition:opacity .2s ease .35s}\n/* tarjeta que sale */\n.card{position:absolute;left:29%;width:59%;top:30%;height:21%;z-index:3;border-radius:1.2cqw;opacity:0;\n  background:linear-gradient(160deg,#fffaf3,#f8e6e2 60%,#f3d9d6);box-shadow:0 2cqw 5cqw rgba(80,30,30,.35), inset 0 0 0 .8cqw #fffaf3, inset 0 0 0 1.05cqw #c9a35a;\n  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}\n.card .ck{font-family:'Cinzel',serif;letter-spacing:.3em;padding-left:.3em;font-size:2.6cqw;color:#a8823a}\n.card .cn{font-family:var(--script);font-size:9.5cqw;line-height:1.5;padding:.1em .3em 0;color:#b08a3e;text-shadow:0 1px 0 #e9cf8f,0 .4cqw 1.2cqw rgba(168,130,58,.25)}\n.card .cd2{font-family:'Cinzel',serif;letter-spacing:.2em;font-size:2.4cqw;color:#8c6526;margin-top:.6cqw}\n#cover.opening .card{animation:rise 1.5s cubic-bezier(.3,.7,.25,1) 1.45s forwards}\n@keyframes rise{0%{opacity:1;transform:translateY(0)}100%{opacity:1;transform:translateY(-33cqw) scale(1.06)}}\n/* frente del sobre (bolsillo) */\n.pocket{position:absolute;left:21.254%;top:25.150%;width:74.920%;height:34.731%;z-index:4;\n  background:url(__B__assets/solapa.webp) center/100% 100% no-repeat;\n  clip-path:polygon(0.00% 3.79%,2.41% 3.79%,45.53% 64.83%,97.59% 3.10%,100.00% 3.10%,100.00% 100.00%,0.00% 100.00%)}\n.pocket::after{content:'';position:absolute;inset:0;opacity:0;background:radial-gradient(60% 40% at 50% 50%,rgba(205,140,140,.55),rgba(205,140,140,0) 100%),linear-gradient(180deg,rgba(150,70,80,.35),rgba(150,70,80,0) 55%)}\n#cover.opening .pocket::after{opacity:1;transition:opacity .5s ease .6s}\n/* solapa con el sello */\n.flap{z-index:5;transform-origin:50% 26.4%;transform:perspective(1300px) rotateX(0deg)}\n.flap>div{position:absolute;inset:0;clip-path:polygon(23.06% 26.47%,94.37% 26.23%,63.78% 40.24%,64.97% 41.32%,65.64% 42.53%,65.76% 43.80%,65.30% 45.04%,64.31% 46.18%,62.85% 47.14%,61.00% 47.87%,58.89% 48.31%,56.65% 48.44%,54.43% 48.25%,52.35% 47.76%,50.57% 46.98%,49.18% 45.98%,48.28% 44.82%,47.93% 43.57%,48.15% 42.31%,48.92% 41.11%,50.19% 40.07%)}\n.flap .fb{clip-path:polygon(23.06% 26.47%,94.37% 26.23%,55.37% 47.66%);background:linear-gradient(0deg,#f4d0c8,#ebb9b1 55%,#dca3a0)}\n#cover.opening .flap{animation:flapUp 1.15s cubic-bezier(.5,.05,.3,1) .35s forwards}\n#cover.opening .flap .ff{animation:ffHide 1.15s linear .35s forwards}\n#cover.flipped .flap{z-index:2}\n@keyframes flapUp{0%{transform:perspective(1300px) rotateX(0)}100%{transform:perspective(1300px) rotateX(178deg)}}\n@keyframes ffHide{0%,49%{opacity:1}50%,100%{opacity:0}}\n/* brillo del sello */\n.seal{position:absolute;left:56.85%;top:43.4%;width:19%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;mix-blend-mode:screen;z-index:6;\n  background:radial-gradient(circle, rgba(255,236,200,.85) 0%, rgba(255,205,160,.32) 38%, rgba(255,205,160,0) 68%);animation:pulse 2.2s ease-in-out infinite}\n@keyframes pulse{0%,100%{opacity:.2;transform:translate(-50%,-50%) scale(.8)}50%{opacity:.85;transform:translate(-50%,-50%) scale(1.08)}}\n#cover.opening .seal{animation:burst 1s ease-out forwards}\n@keyframes burst{0%{opacity:.6;transform:translate(-50%,-50%) scale(1)}35%{opacity:1;transform:translate(-50%,-50%) scale(1.7)}100%{opacity:0;transform:translate(-50%,-50%) scale(3.2)}}\n.shine{position:absolute;left:23.5%;top:26.5%;width:70.5%;height:33%;overflow:hidden;pointer-events:none;z-index:6;clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}\n.shine::after{content:'';position:absolute;top:-20%;left:-60%;width:30%;height:140%;transform:skewX(-18deg);\n  background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,248,240,.5),rgba(255,255,255,0));animation:sweep 5s ease-in-out infinite 1s}\n@keyframes sweep{0%{left:-60%}45%,100%{left:130%}}\n#cover.opening .shine{opacity:0;transition:opacity .2s}\n.tap{position:absolute;left:50%;top:90%;transform:translate(-50%,-50%);white-space:nowrap;z-index:7;font-family:'Cinzel',serif;font-weight:500;letter-spacing:.22em;font-size:13px;font-size:3cqw;\n  color:#fffaf3;padding:.7em 1.5em;border-radius:40px;background:rgba(120,50,60,.82);border:1px solid rgba(255,235,215,.9);animation:glow 2.2s ease-in-out infinite}\n@keyframes glow{0%,100%{box-shadow:0 0 10px rgba(240,200,140,.3)}50%{box-shadow:0 0 28px rgba(240,200,140,.85)}}\n#cover.opening .tap{opacity:0;animation:none;transition:opacity .3s}\n.flash{position:absolute;inset:0;z-index:9;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 45%,#fff 0%,#fff6ea 45%,rgba(255,240,225,.9) 100%)}\n#cover.opening .flash{animation:flash 1.3s ease 3s forwards}\n@keyframes flash{0%{opacity:0}55%{opacity:1}100%{opacity:1}}\n.burstp{position:absolute;left:56.85%;top:43.4%;z-index:8;pointer-events:none;color:#fff3cf;line-height:1;text-shadow:0 0 6px #ffe7b0,0 0 14px #e8c06a;transform:translate(-50%,-50%);animation:fly 1.4s cubic-bezier(.2,.7,.3,1) forwards}\n@keyframes fly{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}15%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1) rotate(180deg)}}\n.spark{position:absolute;pointer-events:none;z-index:7;color:#fff3d0;text-shadow:0 0 6px #ffe2a0,0 0 14px #d9b060;line-height:1;animation:tw var(--d,2.6s) ease-in-out infinite;animation-delay:var(--dl,0s);transform:translate(-50%,-50%)}\n@keyframes tw{0%,100%{opacity:0;transform:translate(-50%,-50%) scale(.4) rotate(0)}50%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(45deg)}}\n\n/* ===== CONTENIDO ===== */\n#content{opacity:0;transition:opacity 1.3s ease;max-width:560px;margin:0 auto;\n  background:transparent;position:relative;isolation:isolate}\n#content.show{opacity:1}\n#fx{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden;opacity:0;transition:opacity 2s ease}\n#fx.show{opacity:1}\n.dust{position:absolute;top:-10px;border-radius:50%;background:#d4ae62;box-shadow:0 0 5px 1px rgba(212,174,98,.5);animation:fall linear infinite}\n.dust.p{background:#eaa9b8;box-shadow:0 0 5px 1px rgba(234,169,184,.5)}\n@keyframes fall{0%{transform:translate(0,0);opacity:0}10%{opacity:.9}90%{opacity:.9}100%{transform:translate(var(--dx),105vh);opacity:0}}\n.bgfix{position:fixed;inset:0;z-index:-1;pointer-events:none;background:#d9a593 url(__B__assets/fondo-satin.webp) center/cover no-repeat}\nsection.sec.glass{background:rgba(255,247,243,.78);border:1px solid rgba(255,255,255,.7);border-radius:22px;margin:1.4rem 14px;padding:2.8rem 1.2rem;max-width:520px;\n  box-shadow:0 12px 30px rgba(120,60,50,.18);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}\n@media (min-width:560px){section.sec.glass{margin:1.6rem auto}}\n.glass .card2{background:rgba(255,252,250,.6)}\nsection.sec{position:relative;padding:3.8rem 1.4rem;text-align:center;max-width:540px;margin:0 auto}\n.kicker{font-family:'Cinzel',serif;letter-spacing:.34em;padding-left:.34em;font-size:.76rem;color:var(--oro)}\n.title{font-family:'Cinzel',serif;font-weight:400;letter-spacing:.24em;padding-left:.24em;font-size:1.3rem;color:var(--oro-cla);line-height:1.5}\n.script{font-family:var(--script);font-weight:normal;color:var(--rosa);font-size:3.2rem;line-height:1.3;padding-top:.1em}\n.orn{display:block;width:190px;height:22px;margin:.8rem auto 1.3rem;color:var(--oro)}\n.lead{font-size:1.25rem;line-height:1.6;color:var(--texto)}\n.it{font-style:italic}\n\n/* hero */\n.heroimg{position:relative;width:100%;aspect-ratio:941/1670;overflow:hidden;container-type:inline-size}\n.heroimg::before{display:none;content:'';position:absolute;left:0;right:0;top:0;height:46%;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(70,28,34,.82) 0%,rgba(70,28,34,.55) 50%,rgba(70,28,34,0) 100%)}\n.hero-tmp{position:absolute;inset:0;background-size:cover!important;background-position:50% 30%!important;animation:kb 18s ease-in-out infinite alternate}\n.htitle{position:absolute;left:0;right:0;top:5cqw;z-index:2;text-align:center;pointer-events:none}\n.htitle .mx{display:block;font-family:var(--script);font-size:9.5cqw;line-height:1.35;color:#e8c77d;text-shadow:0 2px 6px rgba(0,0,0,.55),0 0 18px rgba(232,199,125,.35);padding:0 4cqw}\n.htitle .nm{display:block;font-family:var(--script);font-size:17cqw;line-height:1.3;margin-top:1.5cqw;color:#f0d18a;text-shadow:0 3px 8px rgba(0,0,0,.6),0 0 24px rgba(240,209,138,.4);padding:0 4cqw}\n.htitle .ln{display:block;width:34cqw;height:1px;margin:1.5cqw auto 0;background:linear-gradient(90deg,transparent,#e8c77d,transparent)}\n.heroimg img{width:100%;height:100%;object-fit:cover;animation:kb 18s ease-in-out infinite alternate}\n@keyframes kb{0%{transform:scale(1)}100%{transform:scale(1.05)}}\n.heroimg::after{display:none}\n.heroimg{-webkit-mask-image:linear-gradient(180deg,#000 88%,transparent);mask-image:linear-gradient(180deg,#000 88%,transparent)}\n.hdate{display:flex;align-items:center;justify-content:center;gap:1rem;margin-top:.4rem}\n.hdate span{font-family:'Cinzel',serif;letter-spacing:.2em;font-size:.82rem;color:var(--oro-cla);border-top:1px solid rgba(168,130,58,.5);border-bottom:1px solid rgba(168,130,58,.5);padding:.45rem .5rem;min-width:6.2rem}\n.hdate b{font-family:'Cinzel',serif;font-weight:400;font-size:3.4rem;color:var(--rosa);line-height:1}\n.hy{font-family:'Cinzel',serif;letter-spacing:.4em;padding-left:.4em;color:var(--oro);margin-top:.5rem}\n\n/* tarjeta */\n.card2{position:relative;background:rgba(255,250,248,.7);border:1px solid rgba(168,130,58,.45);border-radius:14px;padding:2rem 1.2rem 1.8rem;box-shadow:0 14px 30px rgba(150,80,90,.13)}\n.card2::before{content:'';position:absolute;inset:6px;border:1px solid rgba(196,111,134,.25);border-radius:10px;pointer-events:none}\n.cal-month{font-family:var(--script);font-size:3rem;color:var(--rosa);line-height:1.2;padding-top:.1em}\n.cal-y{font-family:'Cinzel',serif;letter-spacing:.4em;font-size:.85rem;color:var(--oro);margin-bottom:1rem}\n.cg{display:grid;grid-template-columns:repeat(7,1fr);row-gap:.45rem}\n.cg .h{font-family:'Cinzel',serif;font-size:.7rem;color:var(--oro);padding-bottom:.35rem}\n.cg .d{font-size:1.1rem;height:38px;display:flex;align-items:center;justify-content:center;position:relative;color:var(--texto)}\n.cg .d.hl{color:#fff;font-weight:600}\n.cg .d.hl::before{content:'';position:absolute;left:50%;top:50%;width:36px;height:36px;transform:translate(-50%,-50%) scale(0);border-radius:50%;background:radial-gradient(circle at 35% 30%,#f2bccb,#c46f86 60%,#9b4c62);box-shadow:0 0 0 2px #d9b468,0 0 16px rgba(196,111,134,.55);transition:transform .8s cubic-bezier(.3,1.6,.5,1) .3s}\n.card2.in .d.hl::before{transform:translate(-50%,-50%) scale(1)}\n.cg .d.hl span{position:relative;z-index:1}\n.cg .d.hl .st{position:absolute;right:-5px;top:-10px;font-size:.85rem;color:var(--oro);z-index:2}\n.cd{display:flex;justify-content:center;gap:.55rem;margin:.4rem 0 1.4rem}\n.cd-box{width:72px;padding:.8rem 0 .7rem;border:1px solid rgba(168,130,58,.55);border-radius:40px 40px 8px 8px;background:rgba(255,250,248,.7)}\n.cd-num{font-family:'Cinzel',serif;font-size:1.65rem;color:var(--rosa);line-height:1}\n.cd-lbl{font-family:'Cinzel',serif;font-size:.58rem;letter-spacing:.16em;color:var(--oro);margin-top:.35rem}\n.qr{width:min(62%,220px);margin:1.4rem auto .6rem;padding:12px;border-radius:16px;background:#fff;border:1px solid rgba(168,130,58,.55);box-shadow:0 0 0 5px rgba(255,255,255,.6),0 10px 26px rgba(150,80,90,.18)}\n.qr img{display:block;width:100%;height:auto;image-rendering:pixelated}\n.qr-cap{font-family:'Cinzel',serif;letter-spacing:.2em;font-size:.72rem;color:var(--suave);margin-bottom:1.3rem}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:.55rem;padding:.9rem 1.8rem;border-radius:40px;border:none;cursor:pointer;text-decoration:none;\n  font-family:'Cinzel',serif;font-size:.8rem;letter-spacing:.18em;color:#fff;background:linear-gradient(135deg,#d98ea2,#b25d77);box-shadow:0 8px 20px rgba(150,60,80,.3)}\n.btn:active{transform:scale(.97)}\n.btn:focus-visible{outline:2px solid var(--oro-cla);outline-offset:3px}\n.btn.ghost{background:transparent;color:var(--oro-cla);border:1px solid rgba(168,130,58,.7);box-shadow:none}\n.btn svg{width:18px;height:18px;flex-shrink:0}\n.ev{display:flex;gap:1rem;align-items:center;text-align:left;padding:1.1rem .2rem;border-top:1px solid rgba(168,130,58,.25)}\n.ev:last-of-type{border-bottom:1px solid rgba(168,130,58,.25)}\n.ev-ico{flex:0 0 58px;height:58px;border-radius:50%;border:1px solid rgba(168,130,58,.6);display:flex;align-items:center;justify-content:center;color:var(--oro)}\n.ev-ico svg{width:30px;height:30px}\n.ev-t{font-family:'Cinzel',serif;font-size:.74rem;letter-spacing:.18em;color:var(--oro);display:block;margin-bottom:.25rem}\n.ev-p{font-size:1.2rem;line-height:1.35;color:var(--texto)}\n.place{font-family:var(--script);font-size:2.6rem;line-height:1.2;color:var(--rosa);padding-top:.1em}\n.city{font-family:'Cinzel',serif;letter-spacing:.3em;padding-left:.3em;font-size:.85rem;color:var(--oro-cla);margin-top:.3rem}\n/* vestimenta */\n.dc-ico{display:flex;justify-content:center;align-items:flex-end;gap:1.8rem;margin:.4rem 0 1.1rem;color:var(--oro-cla)}\n.dc-ico svg{width:64px;height:84px}\n.dc-word{font-family:'Cinzel',serif;font-size:1.4rem;letter-spacing:.28em;padding-left:.28em;color:var(--oro-cla)}\n.scrollhint{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;color:#8f603f;margin:-.4rem auto .4rem;pointer-events:none}\n.scrollhint span{font-family:'Cinzel',serif;font-weight:500;font-size:.72rem;letter-spacing:.22em;padding:.6em 1.2em .6em 1.42em;border-radius:30px;background:rgba(255,250,248,.88);border:1px solid rgba(176,133,90,.55);white-space:nowrap;box-shadow:0 4px 14px rgba(120,60,50,.18)}\n.scrollhint svg{width:28px;height:28px;margin-top:-8px;filter:drop-shadow(0 1px 2px rgba(255,250,248,.9));animation:hintB 1.6s ease-in-out infinite}\n.scrollhint span+svg{margin-top:4px}\n.scrollhint svg:last-child{opacity:.6;animation-delay:.15s}\n@keyframes hintB{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n.cuartos{margin:1.6rem auto 0;padding:1.2rem 1rem 1.3rem;border:1px dashed rgba(196,111,134,.55);border-radius:14px;background:rgba(255,250,248,.75)}\n.cuartos .ci{font-size:1.9rem;line-height:1}\n.cuartos b{display:block;font-family:'Cinzel',serif;font-weight:500;font-size:.8rem;letter-spacing:.16em;color:var(--rosa);margin:.4rem 0 .35rem}\n.cuartos p{font-style:italic;font-size:1.1rem;line-height:1.45;color:var(--texto);margin-bottom:1rem}\n.frase-txt{max-width:420px;margin:0 auto}\n.evx{padding:1.5rem .3rem 1.6rem;border-top:1px solid rgba(168,130,58,.25)}\n.evx:last-of-type{padding-bottom:.4rem}\n.evx-ico{width:62px;height:62px;margin:0 auto .8rem;border-radius:50%;border:1px solid rgba(168,130,58,.6);display:flex;align-items:center;justify-content:center;color:var(--oro)}\n.evx-ico svg{width:34px;height:34px}\n.evx-h{font-family:'Cinzel',serif;font-size:1.35rem;letter-spacing:.08em;color:var(--oro-cla);margin:.1rem 0 .2rem}\n.evx-n{font-style:italic;font-size:1.1rem;line-height:1.45;color:var(--suave);margin:.4rem auto 1.1rem;max-width:300px}\n.maps-soon{display:block;margin-top:.6rem;font-style:italic;font-size:1rem;color:var(--rosa);min-height:1.2em}\n.dc-sub{font-family:'Cinzel',serif;letter-spacing:.3em;padding-left:.3em;font-size:.9rem;color:var(--rosa);margin-top:.2rem}\n.res .chips{display:flex;flex-direction:column;gap:8px;flex:0 0 40px}\n.res .chips .chip{flex:none;width:40px;height:40px}\n.res .chip.plata{background:radial-gradient(circle at 35% 30%,#ffffff,#d4d6db 50%,#9ea2aa)}\n.res{display:flex;align-items:center;gap:1rem;text-align:left;margin:1.6rem auto 0;max-width:330px;padding:1rem 1.1rem;border:1px dashed rgba(196,111,134,.55);border-radius:12px;background:rgba(255,250,248,.6)}\n.res .chip{flex:0 0 46px;height:46px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f7c9d5,#d98ea2 55%,#b25d77);box-shadow:0 0 0 2px #fff,0 0 0 3px #d9b468,0 6px 12px rgba(150,60,80,.3)}\n.res p{font-size:1.08rem;line-height:1.4;font-style:italic;color:var(--texto)}\n.res b{font-style:normal;font-family:'Cinzel',serif;font-weight:500;font-size:.78rem;letter-spacing:.14em;color:var(--rosa);display:block;margin-bottom:.15rem}\n/* fondo satén */\n.plumas{max-width:none;background:#f3d3c6 url(__B__assets/fondo-plumas.webp) center/cover no-repeat;padding:4.2rem 2.4rem;margin-top:1.4rem;margin-bottom:1.4rem;-webkit-mask-image:linear-gradient(180deg,transparent,#000 50px,#000 calc(100% - 50px),transparent);mask-image:linear-gradient(180deg,transparent,#000 50px,#000 calc(100% - 50px),transparent)}\n.plumas>*{max-width:420px;margin-left:auto;margin-right:auto}\n.plumas .res{background:rgba(255,250,248,.82)}\n.plumas .dc-sub{color:#000}\n.plumas .title,.plumas .dc-word,.plumas .dc-sub{text-shadow:0 0 10px rgba(255,245,240,.9),0 0 2px rgba(255,245,240,.9)}\n.plumas .title{color:#7a4b33}\n/* regalos */\n.gift-ico{width:82px;height:82px;margin:.4rem auto .6rem;color:var(--oro-cla)}\n/* galería */\n.gal{position:relative;margin-top:.6rem}\n.gal-track{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 12% 14px;scrollbar-width:none}\n.gal-track::-webkit-scrollbar{display:none}\n.gal-item{flex:0 0 76%;scroll-snap-align:center;aspect-ratio:4/5;overflow:hidden;border:2px solid #d4ae62;border-radius:8px;box-shadow:0 12px 26px rgba(150,70,80,.25);cursor:zoom-in;background:#3a2318}\n.gal-item img{width:100%;height:100%;object-fit:cover}\n.gal-nav{position:absolute;top:45%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;border:1px solid rgba(168,130,58,.7);background:rgba(255,250,248,.92);color:var(--oro-cla);font-size:1.5rem;cursor:pointer;z-index:2;line-height:1}\n.gal-prev{left:6px}.gal-next{right:6px}\n.gal-dots{display:flex;justify-content:center;gap:6px;margin-top:.4rem}\n.gal-dots span{width:7px;height:7px;border-radius:50%;background:rgba(196,111,134,.3);transition:all .3s}\n.gal-dots span.on{background:var(--rosa);width:18px;border-radius:4px}\n.lb{position:fixed;inset:0;z-index:210;background:rgba(20,8,10,.94);display:none;align-items:center;justify-content:center;padding:1rem}\n.lb.open{display:flex}\n.lb img{max-width:100%;max-height:86vh;border:2px solid #d4ae62}\n.lb-x,.lb-nav{position:absolute;border:none;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;cursor:pointer}\n.lb-x{top:14px;right:16px;width:42px;height:42px;font-size:1.7rem}\n.lb-nav{top:50%;transform:translateY(-50%);width:44px;height:44px;font-size:1.7rem}\n.lb-prev{left:8px}.lb-next{right:8px}\n/* confirmación */\n.limit{display:inline-block;margin-top:1.1rem;font-family:'Cinzel',serif;font-size:.74rem;letter-spacing:.16em;color:#fff;background:linear-gradient(135deg,#c9a35a,#a8782c);padding:.55rem 1.1rem;border-radius:30px;box-shadow:0 6px 14px rgba(140,100,40,.25)}\n.conf-intro{font-style:italic;font-size:1.08rem;color:var(--oro-cla);margin-top:1.2rem;line-height:1.45}\n.conf-form{width:100%;max-width:340px;margin:1.2rem auto 0;text-align:left}\n.conf-label{display:block;font-family:'Cinzel',serif;letter-spacing:.14em;font-size:.74rem;color:var(--oro);margin:1rem 0 .4rem}\n.conf-input{width:100%;padding:.8rem .9rem;border:1px solid rgba(196,111,134,.4);border-radius:8px;background:rgba(255,252,250,.9);font-family:inherit;font-size:1.12rem;color:var(--texto)}\n.conf-input::placeholder{color:#b39a9d}\n.conf-input:focus{outline:none;border-color:var(--rosa);box-shadow:0 0 0 3px rgba(196,111,134,.18)}\n.conf-textarea{min-height:84px;resize:vertical}\n.opt-row{display:flex;gap:.6rem}\n.opt{flex:1;padding:.75rem .4rem;border-radius:8px;border:1px solid rgba(196,111,134,.45);background:rgba(255,252,250,.9);cursor:pointer;font-family:inherit;font-size:1.1rem;color:var(--texto)}\n.opt.sel{background:linear-gradient(135deg,#d98ea2,#b25d77);color:#fff;font-weight:600;border-color:var(--rosa)}\n.conf-msg{min-height:1.2rem;margin-top:.6rem;font-style:italic;color:var(--rosa);text-align:center}\n.conf-send{width:100%;margin-top:.4rem}\n/* cierre */\n.closing{padding:4.2rem 1.4rem 4.6rem}\n.crown{width:84px;height:54px;margin:0 auto .4rem;color:var(--oro)}\n.closing .te{font-family:var(--script);font-size:clamp(2.8rem,13vw,3.8rem);color:var(--rosa);line-height:1.3;padding-top:.1em}\n.closing .firma{font-family:var(--script);font-size:2.6rem;margin-top:1rem;line-height:1.6;padding:.3em .3em .2em;color:#b08a3e;text-shadow:0 1px 0 #e9cf8f,0 2px 6px rgba(168,130,58,.25);overflow:visible}\n\n.reveal{opacity:0;transform:translateY(24px);transition:opacity 1s ease, transform 1s ease}\n.reveal.in{opacity:1;transform:none}\n.brand{position:relative;background:#fbf1ee url(__B__assets/fondo-marca.webp) center/cover no-repeat;color:#8c6526;text-align:center;padding:2.4rem 1rem 3rem;border-top:1px solid rgba(168,130,58,.45)}\n.brand::before{content:'';position:absolute;left:50%;top:50%;width:min(86%,380px);height:78%;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(255,250,247,.92),rgba(255,250,247,.75) 70%,rgba(255,250,247,0));pointer-events:none}\n.brand>*{position:relative}\n.brand small{display:block;font-family:'Cinzel',serif;letter-spacing:.28em;font-size:.7rem;color:#a8823a}\n.brand .bname{font-family:var(--script);font-size:2.4rem;color:#b25d77;margin:1rem 0;line-height:1.2}\n.brand-links{display:flex;justify-content:center;gap:1rem}\n.brand-links a{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid rgba(168,130,58,.7);color:#fff;background:linear-gradient(135deg,#d98ea2,#b25d77);box-shadow:0 6px 14px rgba(150,60,80,.25)}\n.brand-links svg{width:22px;height:22px}\n#musicBar{position:fixed;right:16px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:90;opacity:0;pointer-events:none;transition:opacity .8s ease}\n#musicBar.show{opacity:1;pointer-events:auto}\n#musicBar .mbtn{width:54px;height:54px;border-radius:50%;border:1px solid rgba(255,250,235,.85);cursor:pointer;background:linear-gradient(135deg,#d98ea2,#b25d77);color:#fff;font-size:1.05rem;font-weight:700;box-shadow:0 8px 22px rgba(120,40,60,.4);display:flex;align-items:center;justify-content:center}\n#yt{position:absolute;width:1px;height:1px;left:-9999px;top:0}\n@media (prefers-reduced-motion: reduce){.base,.seal,.tap,.spark,.dust,.shine::after,.heroimg img{animation:none!important}#fx{display:none}.reveal{opacity:1;transform:none}}\n" + `
.hero-txt{position:absolute;left:14%;right:14%;top:57.5%;z-index:2;text-align:center;pointer-events:none}
.hero-txt .hx-orn{color:#b08a3e;font-size:4cqw;letter-spacing:1.4em;padding-left:1.4em;opacity:.85}
.hero-txt .hx-k{font-family:'Cinzel',serif;letter-spacing:.12em;font-size:6.4cqw;color:#9c7330;margin:1.2cqw 0 .6cqw;text-shadow:0 1px 0 #f3dcb0}
.hero-txt .hx-n{font-family:var(--script);font-size:13cqw;line-height:1.35;padding-top:.1em;color:#a87f35;text-shadow:0 1px 0 #ecd29a,0 .5cqw 1.4cqw rgba(140,100,40,.25);white-space:nowrap}
.heroimg.con-foto .hero-txt{top:auto;bottom:9%}
.heroimg.con-foto .hero-txt .hx-k,.heroimg.con-foto .hero-txt .hx-n{color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.45)}
`;

  const defaults = {
    nombre: 'Isabella',
    evento: 'Mis XV Años',
    fotoPrincipal: '',
    fecha: '2027-11-14T17:00',
    zona: 'America/Mexico_City',
    frase: 'Gracias a mis padres, hermanos, tíos, padrinos y familiares por acompañarme y ser parte de este día tan especial.',
    eventos: [
      { titulo: 'Misa de acción de gracias', hora: '5:00 p. m.', lugar: 'Nombre de la iglesia', nota: 'Los esperamos a celebrar la misa de acción de gracias.', maps: '' },
      { titulo: 'Recepción', hora: '7:00 p. m.', lugar: 'Nombre del salón', nota: 'Después de misa los esperamos en la recepción.', maps: '' }
    ],
    mostrarHospedaje: false,
    hospedajeTexto: 'Para quienes vienen de lejos, el salón cuenta con cuartos disponibles. Si gustan, mándennos un mensaje para confirmar su habitación.',
    dressTitulo: 'Etiqueta',
    dressSub: 'Y con antifaz',
    reservadosColores: ['#d98ea2', '#d4d6db'],
    reservadosTexto: 'Con mucho cariño, les pedimos evitar los tonos rosa y plateado en sus outfits, ya que estarán reservados para la quinceañera.',
    mostrarObsequios: true,
    obsTitulo: 'Lluvia de sobres',
    obsTexto: 'Tu presencia es mi mejor regalo. Si deseas tener un detalle conmigo, el día de mi fiesta habrá lluvia de sobres.',
    confTexto: 'Será un honor contar con tu presencia en esta noche tan especial.',
    confIntro: 'Rellena la siguiente información para confirmar tu asistencia',
    confTelefono: '',
    teEspero: '¡Te espero!',
    cierreTxt: 'Gracias por ser parte de mi historia y acompañarme en esta noche tan especial.',
    cancion: 'https://www.youtube.com/watch?v=yIzyS9yrgag'
  };

  const secciones = [
    { titulo: 'Portada y nombre', icono: '🎭', ancla: '.heroimg', campos: [
      { k: 'nombre', label: 'Nombre', tipo: 'texto', req: true },
      { k: 'evento', label: 'Tipo de evento', tipo: 'texto' },
      { k: 'fotoPrincipal', label: 'Foto principal (opcional)', tipo: 'foto', ayuda: 'Si no subís foto, se muestra el antifaz rose gold con el nombre' }
    ] },
    { titulo: 'Fecha y mensaje', icono: '💌', ancla: '.hdate', campos: [
      { k: 'fecha', label: 'Fecha y hora de inicio', tipo: 'fechahora', req: true },
      { k: 'zona', label: 'País del evento (para la cuenta regresiva)', tipo: 'zona' },
      { k: 'frase', label: 'Mensaje', tipo: 'parrafo' }
    ] },
    { titulo: 'Dónde y cuándo', icono: '📍', ancla: '.evx', campos: [
      { k: 'eventos', label: 'Momentos (misa, recepción…)', tipo: 'lista', n: 4, campos: [
        { k: 'titulo', label: 'Momento', tipo: 'texto', ph: 'Recepción' },
        { k: 'hora', label: 'Hora', tipo: 'corto', ph: '7:00 p. m.' },
        { k: 'lugar', label: 'Lugar', tipo: 'texto', ph: 'Nombre del salón' },
        { k: 'nota', label: 'Nota', tipo: 'texto', ph: 'Los esperamos…' },
        { k: 'maps', label: 'Link de Maps', tipo: 'texto', ph: 'https://maps.app.goo.gl/…' }
      ], ayuda: 'Si el momento dice "misa", "iglesia" o "ceremonia" lleva el ícono de iglesia; si no, el de copas' },
      { k: 'mostrarHospedaje', label: 'Mostrar hospedaje', tipo: 'si-no' },
      { k: 'hospedajeTexto', label: 'Texto de hospedaje', tipo: 'parrafo', ayuda: 'El botón escribe al WhatsApp de confirmaciones' }
    ] },
    { titulo: 'Música', icono: '🎵', campos: [
      { k: 'cancion', label: 'Link de la canción en YouTube', tipo: 'link' }
    ] },
    { titulo: 'Código de vestimenta', icono: '👗', ancla: '.dc-word', campos: [
      { k: 'dressTitulo', label: 'Estilo', tipo: 'texto' },
      { k: 'dressSub', label: 'Detalle', tipo: 'texto' },
      { k: 'reservadosColores', label: 'Colores reservados', tipo: 'colores', n: 3 },
      { k: 'reservadosTexto', label: 'Texto de colores reservados', tipo: 'parrafo' }
    ] },
    { titulo: 'Regalos', icono: '🎁', toggle: 'mostrarObsequios', ancla: '.gift-ico', campos: [
      { k: 'obsTitulo', label: 'Título', tipo: 'texto' },
      { k: 'obsTexto', label: 'Texto', tipo: 'parrafo' }
    ] },
    { titulo: 'Confirmación de asistencia', icono: '✅', ancla: '.conf-form', campos: [
      { k: 'confTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'confIntro', label: 'Indicación', tipo: 'texto' },
      { k: 'confTelefono', label: 'WhatsApp que recibe las confirmaciones', tipo: 'texto', ayuda: 'Con código de país, ej.: +52 771 229 9226' }
    ] },
    { titulo: 'Cierre', icono: '♛', ancla: '.firma', campos: [
      { k: 'teEspero', label: 'Despedida', tipo: 'texto' },
      { k: 'cierreTxt', label: 'Agradecimiento', tipo: 'parrafo' }
    ] }
  ];

  const tel = (d) => String(d.confTelefono || '').replace(/\D/g, '');

  function html(d, B) {
    const F = window.F;
    const dia = +F.dia(d.fecha);
    const cal = F.semanas(d.fecha).flat().map((n) => n == null ? '<div class="d"></div>' : n === dia ? `<div class="d hl"><span>${n}</span><span class="st">♛</span></div>` : `<div class="d">${n}</div>`).join('');
    const cols = (Array.isArray(d.reservadosColores) ? d.reservadosColores : []).filter((c) => /^#[0-9a-f]{6}$/i.test(c));
    const evs = F.lista(d.eventos).map((e) => `
      <div class="evx">
        ${/misa|iglesia|ceremonia|templo|parroquia/i.test(e.titulo || '') ? S.IGLESIA : S.COPAS}
        <p class="ev-t">${F.esc((e.titulo || '').toUpperCase())}</p>
        <p class="evx-h">${F.esc(e.hora)}</p>
        <p class="place">${F.esc(e.lugar)}</p>
        ${e.nota ? `<p class="evx-n">${F.esc(e.nota)}</p>` : ''}
        ${e.maps ? `<a class="btn" href="${F.url(e.maps)}" target="_blank" rel="noopener">${S.PIN}CÓMO LLEGAR</a>` : ''}
      </div>`).join('');
    const m = d.marca || {};
    const fp = F.fechaPuntos(d.fecha).replace(/ · /g, ' · ');

    return `
<div id="cover" onclick="openInv()" role="button" tabindex="0" aria-label="Toca el sobre para abrir la invitación">
  <div class="stage" id="stage">
    <div class="lay pimg base"></div>
    <div class="lay inside"></div>
    <div class="card"><p class="ck">${F.esc((d.evento || '').toUpperCase())}</p><p class="cn">${F.esc(d.nombre)}</p><p class="cd2">${fp}</p></div>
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
  <div class="heroimg ${d.fotoPrincipal ? 'con-foto' : ''}" id="hero">
    <img src="${d.fotoPrincipal ? F.url(d.fotoPrincipal) : B + 'assets/antifaz.jpg'}" alt="">
    <div class="hero-txt">
      ${d.fotoPrincipal ? '' : '<div class="hx-orn">✦ ✦ ✦</div>'}
      <p class="hx-k">${F.esc(d.evento)}</p>
      <p class="hx-n" data-ajustar>${F.esc(d.nombre)}</p>
    </div>
  </div>
  ${S.SCROLL}

  <section class="sec reveal glass">
    <div class="hdate"><span>${F.diaSemana(d.fecha).toUpperCase()}</span><b>${F.dia(d.fecha)}</b><span>${F.mes(d.fecha).toUpperCase()}</span></div>
    <p class="hy">${F.anio(d.fecha)}</p>
    ${S.ORN}
    <p class="lead it frase-txt">${F.br(d.frase)}</p>
  </section>

  <section class="sec reveal glass">
    <div class="card2 reveal" id="calcard">
      <p class="cal-month">${F.mes(d.fecha)}</p>
      <p class="cal-y">${F.anio(d.fecha)}</p>
      <div class="cg"><div class="h">L</div><div class="h">M</div><div class="h">M</div><div class="h">J</div><div class="h">V</div><div class="h">S</div><div class="h">D</div>${cal}</div>
    </div>
    <p class="kicker" style="margin-top:2.6rem">SOLO FALTAN</p>
    ${S.ORN}
    <div class="cd">
      <div class="cd-box"><div class="cd-num" id="cd-d">0</div><div class="cd-lbl">DÍAS</div></div>
      <div class="cd-box"><div class="cd-num" id="cd-h">00</div><div class="cd-lbl">HORAS</div></div>
      <div class="cd-box"><div class="cd-num" id="cd-m">00</div><div class="cd-lbl">MIN</div></div>
      <div class="cd-box"><div class="cd-num" id="cd-s">00</div><div class="cd-lbl">SEG</div></div>
    </div>
    <button class="btn ghost" onclick="agregarCalendario()">${S.CAL}AGENDAR LA FECHA</button>
  </section>

  ${evs ? `
  <section class="sec reveal glass">
    <div class="card2">
      <h2 class="title">DÓNDE Y<br>CUÁNDO</h2>
      ${S.ORN}
      ${evs}
      ${d.mostrarHospedaje ? `<div class="cuartos">
        <div class="ci">🛏️</div>
        <b>HOSPEDAJE</b>
        <p>${F.br(d.hospedajeTexto)}</p>
        <a class="btn" href="#" onclick="rgCuarto();return false;" style="white-space:nowrap;padding:.9rem 1.3rem;letter-spacing:.12em">${S.WA}PEDIR HABITACIÓN</a>
      </div>` : ''}
    </div>
  </section>` : ''}

  <section class="sec reveal plumas">
    <h2 class="title">CÓDIGO DE<br>VESTIMENTA</h2>
    ${S.ORN}
    ${S.DRESS}
    <p class="dc-word">${F.esc((d.dressTitulo || '').toUpperCase())}</p>
    ${d.dressSub ? `<p class="dc-sub">${F.esc(d.dressSub.toUpperCase())}</p>` : ''}
    ${cols.length || d.reservadosTexto ? `<div class="res">${cols.length ? `<span class="chips">${cols.map((c) => `<span class="chip" style="background:radial-gradient(circle at 35% 30%,#ffffff55,${c} 55%,${c})"></span>`).join('')}</span>` : ''}<p><b>COLORES RESERVADOS</b>${F.br(d.reservadosTexto)}</p></div>` : ''}
  </section>

  ${d.mostrarObsequios ? `
  <section class="sec reveal glass">
    <h2 class="title">${F.esc((d.obsTitulo || '').toUpperCase())}</h2>
    ${S.ORN}
    ${S.GIFT}
    <p class="lead it">${F.br(d.obsTexto)}</p>
  </section>` : ''}

  <section class="sec reveal glass">
    <h2 class="title">CONFIRMA TU<br>ASISTENCIA</h2>
    ${S.ORN}
    <p class="lead">${F.br(d.confTexto)}</p>
    ${d.confIntro ? `<p class="conf-intro">${F.esc(d.confIntro)}</p>` : ''}
    <div class="conf-form">
      <label class="conf-label" for="confNombre">NOMBRE</label>
      <input type="text" id="confNombre" class="conf-input" placeholder="Tu nombre y apellido" autocomplete="name">
      <label class="conf-label">¿ASISTIRÁS?</label>
      <div class="opt-row" role="radiogroup">
        <button type="button" class="opt" data-v="Sí, asistiré" onclick="rgOpcion(this)">Sí, asistiré</button>
        <button type="button" class="opt" data-v="No podré asistir" onclick="rgOpcion(this)">No podré</button>
      </div>
      <label class="conf-label" for="confMensaje">MENSAJE PARA ${F.esc((d.nombre || '').toUpperCase())} (OPCIONAL)</label>
      <textarea id="confMensaje" class="conf-input conf-textarea" placeholder="Déjale unas palabras…"></textarea>
      <p class="conf-msg" id="confMsg"></p>
      <button class="btn conf-send" onclick="rgConfirmar()">${S.WA}CONFIRMAR POR WHATSAPP</button>
    </div>
  </section>

  <section class="sec closing reveal glass">
    ${S.CROWN}
    <p class="te">${F.esc(d.teEspero)}</p>
    ${S.ORN}
    <p class="lead it">${F.br(d.cierreTxt)}</p>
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
<div id="musicBar" data-musica><button class="mbtn" onclick="toggleMusic()" aria-label="Música"><span data-musica-icono>♪</span></button></div>`;
  }

  const $ = (id) => document.getElementById(id);
  let gen = 0, asiste = '', io = null;
  function chispas(el, list) {
    if (!el) return;
    list.forEach(([x, y, s, du, dl]) => { const e = document.createElement('span'); e.className = 'spark'; e.textContent = '✦'; e.style.left = x + '%'; e.style.top = y + '%'; e.style.fontSize = s + 'px'; e.style.setProperty('--d', du + 's'); e.style.setProperty('--dl', dl + 's'); el.appendChild(e); });
  }
  function init() {
    gen++; asiste = '';
    chispas($('stage'), [[12, 12, 12, 2.8, 0], [88, 16, 14, 3, 1.1], [8, 46, 10, 2.4, .5], [93, 44, 12, 2.7, 1.6], [14, 92, 12, 2.5, .9], [86, 94, 10, 2.9, .3], [50, 6, 10, 2.6, 1.9], [30, 58, 9, 2.6, 1.3], [72, 57, 9, 2.4, .6]]);
    const fx = $('fx'), n = innerWidth < 600 ? 18 : 28;
    for (let i = 0; i < n; i++) { const e = document.createElement('span'); e.className = 'dust' + (i % 3 === 0 ? ' p' : ''); e.style.left = Math.random() * 100 + '%'; const f = 11 + Math.random() * 10; e.style.animationDuration = f + 's'; e.style.animationDelay = (-Math.random() * f) + 's'; e.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px'); const s = 1.5 + Math.random() * 2.5; e.style.width = s + 'px'; e.style.height = s + 'px'; fx.appendChild(e); }
    if (io) io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  }
  function abrir() {
    const g = gen, c = $('cover'); c.classList.add('opening');
    const st = $('stage');
    for (let i = 0; i < 24; i++) { const e = document.createElement('span'); e.className = 'burstp'; e.textContent = i % 3 ? '✦' : '✧'; const a = Math.random() * Math.PI * 2, r = 12 + Math.random() * 24; e.style.setProperty('--x', (Math.cos(a) * r) + 'cqw'); e.style.setProperty('--y', (Math.sin(a) * r) + 'cqw'); e.style.fontSize = (2 + Math.random() * 2.6) + 'cqw'; e.style.animationDelay = (Math.random() * .25) + 's'; st.appendChild(e); }
    document.body.classList.add('locked');
    setTimeout(() => { if (g === gen) c.classList.add('flipped'); }, 930);
    setTimeout(() => { if (g === gen) { document.body.classList.remove('locked'); window.scrollTo(0, 0); $('content').classList.add('show'); } }, 3700);
    setTimeout(() => { if (g === gen) { $('fx').classList.add('show'); c.classList.add('gone'); } }, 3900);
  }
  function yaAbierta() {
    const c = $('cover'); c.classList.add('opening', 'flipped', 'gone');
    $('content').classList.add('show'); $('fx').classList.add('show');
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }
  window.rgOpcion = (b) => { document.querySelectorAll('.opt').forEach((o) => o.classList.remove('sel')); b.classList.add('sel'); asiste = b.dataset.v; };
  window.rgConfirmar = function () {
    const d = window.DATOS, nombre = $('confNombre').value.trim(), msj = $('confMensaje').value.trim(), out = $('confMsg');
    if (!nombre) { out.textContent = 'Escribe tu nombre para confirmar.'; return; }
    if (!asiste) { out.textContent = 'Elige si asistirás o no.'; return; }
    out.textContent = '';
    let t = `👑💗 Confirmación de asistencia – ${d.evento || ''} de ${d.nombre || ''}\n\nNombre: ${nombre}\nRespuesta: ${asiste}`;
    if (msj) t += `\nMensaje: ${msj}`;
    const n = tel(d);
    window.open(n ? `https://api.whatsapp.com/send?phone=${n}&text=${encodeURIComponent(t)}` : `https://wa.me/?text=${encodeURIComponent(t)}`, '_blank');
  };
  window.rgCuarto = function () {
    const d = window.DATOS, n = tel(d);
    const t = `🛏️ Hola, quisiera confirmar una habitación para ${d.evento || 'la celebración'} de ${d.nombre || ''}.\n\nNombre: \nNúmero de personas: `;
    window.open(n ? `https://api.whatsapp.com/send?phone=${n}&text=${encodeURIComponent(t)}` : `https://wa.me/?text=${encodeURIComponent(t)}`, '_blank');
  };

  window.PLANTILLAS = window.PLANTILLAS || {};
  window.PLANTILLAS['rose-gold'] = {
    nombre: 'Mascarada Rose Gold', defaults, secciones,
    vaciar: ['confTelefono'],
    css: (B) => CSS.split('__B__').join(B),
    html, init, abrir, yaAbierta
  };
})();
