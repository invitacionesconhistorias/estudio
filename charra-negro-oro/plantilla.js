/* Plantilla "Charra Negro y Oro" — basada en la invitación de Dana Duarte */
(function () {
  const S = {"ORN": "<svg class=\"orn\" viewBox=\"0 0 190 22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"><path d=\"M4 11h64M122 11h64\"/><circle cx=\"72\" cy=\"11\" r=\"1.6\" fill=\"currentColor\"/><circle cx=\"118\" cy=\"11\" r=\"1.6\" fill=\"currentColor\"/><path d=\"M84 15l-2-8 6 4 7-7 7 7 6-4-2 8z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M84 18h22\"/></svg>", "DRESS": "<div class=\"dc-ico\">\n      <svg viewBox=\"0 0 64 84\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M24 4c0 5 3 9 8 9s8-4 8-9\"/><path d=\"M24 4l-3 14c3 3 4 7 4 11h14c0-4 1-8 4-11L40 4\"/><path d=\"M25 29c-6 14-15 30-17 51h48c-2-21-11-37-17-51\"/></svg>\n      <svg viewBox=\"0 0 64 84\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M22 4h20l10 8 6 30-8 2-2-18v54H16V26l-2 18-8-2 6-30z\"/><path d=\"M22 4l10 22 10-22\"/><path d=\"M28 9l4 4 4-4-4-1z\"/><path d=\"M32 30v40\"/></svg>\n    </div>", "SOBRES": "<svg viewBox=\"0 0 80 80\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><rect x=\"10\" y=\"26\" width=\"60\" height=\"40\" rx=\"3\"/><path d=\"M10 28l30 20 30-20\"/><path d=\"M10 64l22-18M70 64L48 46\"/></svg>", "REGALO": "<svg viewBox=\"0 0 80 80\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><rect x=\"12\" y=\"30\" width=\"56\" height=\"40\" rx=\"2\"/><rect x=\"8\" y=\"22\" width=\"64\" height=\"10\" rx=\"2\"/><path d=\"M40 22v48\"/><path d=\"M40 22c-6-12-20-10-16-2 3 4 16 2 16 2zM40 22c6-12 20-10 16-2-3 4-16 2-16 2z\"/></svg>", "CROWN": "<svg class=\"crown\" viewBox=\"0 0 84 54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><path d=\"M10 44L6 14l18 14L42 6l18 22 18-14-4 30z\"/><path d=\"M10 50h64\"/><circle cx=\"6\" cy=\"12\" r=\"3\" fill=\"currentColor\"/><circle cx=\"42\" cy=\"5\" r=\"3\" fill=\"currentColor\"/><circle cx=\"78\" cy=\"12\" r=\"3\" fill=\"currentColor\"/><circle cx=\"42\" cy=\"34\" r=\"3.5\"/></svg>", "IGQ": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><circle cx=\"17.4\" cy=\"6.6\" r=\"1\" fill=\"currentColor\"/></svg>", "PIN": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z\"/></svg>", "CAL": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg>", "WA": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z\"/></svg>", "IG_BRAND": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><circle cx=\"17.4\" cy=\"6.6\" r=\"1\" fill=\"currentColor\"/></svg>", "WA_BRAND": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.700.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z\"/></svg>"};
  const CSS = "\n@font-face{font-family:'Amoresa';src:url(__B__../_fuentes/abec0c0d1c.woff2) format('woff2');font-display:swap}\n:root{--oro:#a8823a;--oro-cla:#8c6526;--rosa:#c46f86;--rosa-cla:#e7b3bf;--texto:#5b3b40;--suave:#8a6b6f;--fondo:#f8ebe7;--script:'Amoresa','Great Vibes',cursive}\n*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{background:var(--fondo);color:var(--texto);font-family:'Cormorant Garamond',Georgia,serif;overflow-x:hidden}\nbody.locked{overflow:hidden;height:100%}\nimg{display:block;max-width:100%}\n\n/* ===== PORTADA: SOBRE QUE SE ABRE ===== */\n#cover{position:fixed;inset:0;z-index:100;overflow:hidden;background:#3a2318;cursor:pointer;transition:opacity 1s ease, visibility 1s ease}\n#cover.gone{opacity:0;visibility:hidden;pointer-events:none}\n.stage{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100vw, calc(100vh * 0.5631));height:max(100vh, calc(100vw * 1.7758));container-type:inline-size;overflow:hidden}\n@supports (height:100svh){.stage{width:max(100vw, calc(100svh * 0.5631));height:max(100svh, calc(100vw * 1.7758))}}\n.lay{position:absolute;inset:0}\n.pimg{background-image:url(__B__assets/portada.webp);background-size:100% 100%;background-repeat:no-repeat}\n.base{animation:breathe 9s ease-in-out infinite}\n@keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.012)}}\n#cover.opening .base,#cover.opening .flap,#cover.opening .pocket{animation:none}\n/* interior del sobre (visible cuando sube la solapa) */\n.inside{clip-path:polygon(11.44% 39.88%,89.83% 40.06%,50.64% 57.36%);background:linear-gradient(180deg,#120d08 0%,#2a1f12 55%,#3d2c18 100%);opacity:0;z-index:1}\n#cover.opening .inside{opacity:1;transition:opacity .2s ease .35s}\n/* tarjeta que sale */\n.card{position:absolute;left:23%;width:54%;top:42%;height:16%;padding:2cqw;z-index:3;border-radius:1.2cqw;opacity:0;\n  background:linear-gradient(160deg,#fffaf3,#f8e6e2 60%,#f3d9d6);box-shadow:0 2cqw 5cqw rgba(80,30,30,.35), inset 0 0 0 .8cqw #fffaf3, inset 0 0 0 1.05cqw #c9a35a;\n  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}\n.card .ck{font-family:'Cinzel',serif;letter-spacing:.3em;padding-left:.3em;font-size:2.6cqw;color:#a8823a}\n.card .cn{font-family:var(--script);font-size:10.5cqw;line-height:1.5;padding:.1em .3em 0;color:#b08a3e;text-shadow:0 1px 0 #e9cf8f,0 .4cqw 1.2cqw rgba(168,130,58,.25)}\n.card .cd2{font-family:'Cinzel',serif;letter-spacing:.2em;font-size:2.4cqw;color:#8c6526;margin-top:.6cqw}\n#cover.opening .card{animation:rise 1.5s cubic-bezier(.3,.7,.25,1) 1.45s forwards}\n@keyframes rise{0%{opacity:1;transform:translateY(0)}100%{opacity:1;transform:translateY(-33cqw) scale(1.06)}}\n/* frente del sobre (bolsillo) */\n.pocket{position:absolute;left:10.593%;top:39.640%;width:80.508%;height:37.237%;z-index:4;\n  background:url(__B__assets/solapa.webp) center/100% 100% no-repeat;\n  clip-path:polygon(0.00% 0.65%,1.05% 0.65%,49.74% 47.58%,98.42% 1.13%,100.00% 1.13%,100.00% 100.00%,0.00% 100.00%)}\n.pocket::after{content:'';position:absolute;inset:0;opacity:0;background:radial-gradient(60% 40% at 50% 50%,rgba(240,200,120,.18),rgba(240,200,120,0) 100%),linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,0) 55%)}\n#cover.opening .pocket::after{opacity:1;transition:opacity .5s ease .6s}\n/* solapa con el sello */\n.flap{z-index:5;transform-origin:50% 39.94%;transform:perspective(1300px) rotateX(0deg)}\n.flap>div{position:absolute;inset:0;clip-path:polygon(11.44% 39.88%,89.83% 40.06%,67.80% 50.57%,70.76% 56.16%,69.92% 62.46%,64.62% 67.27%,59.32% 72.37%,40.25% 72.37%,33.90% 66.67%,30.19% 61.86%,30.19% 55.86%,31.78% 50.75%)}\n.flap .fb{clip-path:polygon(11.44% 39.88%,89.83% 40.06%,50.64% 57.36%);background:linear-gradient(0deg,#1a140d,#2b2116 55%,#3a2c1b)}\n#cover.opening .flap{animation:flapUp 1.15s cubic-bezier(.5,.05,.3,1) .35s forwards}\n#cover.opening .flap .ff{animation:ffHide 1.15s linear .35s forwards}\n#cover.flipped .flap{z-index:2}\n@keyframes flapUp{0%{transform:perspective(1300px) rotateX(0)}100%{transform:perspective(1300px) rotateX(178deg)}}\n@keyframes ffHide{0%,49%{opacity:1}50%,100%{opacity:0}}\n/* brillo del sello */\n.seal{position:absolute;left:50.85%;top:57.54%;width:24%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;mix-blend-mode:screen;z-index:6;\n  background:radial-gradient(circle, rgba(255,236,200,.85) 0%, rgba(255,205,160,.32) 38%, rgba(255,205,160,0) 68%);animation:pulse 2.2s ease-in-out infinite}\n@keyframes pulse{0%,100%{opacity:.2;transform:translate(-50%,-50%) scale(.8)}50%{opacity:.85;transform:translate(-50%,-50%) scale(1.08)}}\n#cover.opening .seal{animation:burst 1s ease-out forwards}\n@keyframes burst{0%{opacity:.6;transform:translate(-50%,-50%) scale(1)}35%{opacity:1;transform:translate(-50%,-50%) scale(1.7)}100%{opacity:0;transform:translate(-50%,-50%) scale(3.2)}}\n.shine{position:absolute;left:11.65%;top:40.12%;width:78.39%;height:36.04%;overflow:hidden;pointer-events:none;z-index:6;clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}\n.shine::after{content:'';position:absolute;top:-20%;left:-60%;width:30%;height:140%;transform:skewX(-18deg);\n  background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,248,240,.5),rgba(255,255,255,0));animation:sweep 5s ease-in-out infinite 1s}\n@keyframes sweep{0%{left:-60%}45%,100%{left:130%}}\n#cover.opening .shine{opacity:0;transition:opacity .2s}\n.tap{position:absolute;left:50%;top:93%;transform:translate(-50%,-50%);white-space:nowrap;z-index:7;font-family:'Cinzel',serif;font-weight:500;letter-spacing:.22em;font-size:13px;font-size:3cqw;\n  color:#f3d892;padding:.7em 1.5em;border-radius:40px;background:rgba(20,14,8,.85);border:1px solid rgba(255,235,215,.9);animation:glow 2.2s ease-in-out infinite}\n@keyframes glow{0%,100%{box-shadow:0 0 10px rgba(240,200,140,.3)}50%{box-shadow:0 0 28px rgba(240,200,140,.85)}}\n#cover.opening .tap{opacity:0;animation:none;transition:opacity .3s}\n.flash{position:absolute;inset:0;z-index:9;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 45%,#fff 0%,#fff6ea 45%,rgba(255,240,225,.9) 100%)}\n#cover.opening .flash{animation:flash 1.3s ease 3s forwards}\n@keyframes flash{0%{opacity:0}55%{opacity:1}100%{opacity:1}}\n.burstp{position:absolute;left:50.85%;top:57.54%;z-index:8;pointer-events:none;color:#fff3cf;line-height:1;text-shadow:0 0 6px #ffe7b0,0 0 14px #e8c06a;transform:translate(-50%,-50%);animation:fly 1.4s cubic-bezier(.2,.7,.3,1) forwards}\n@keyframes fly{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}15%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1) rotate(180deg)}}\n.spark{position:absolute;pointer-events:none;z-index:7;color:#fff3d0;text-shadow:0 0 6px #ffe2a0,0 0 14px #d9b060;line-height:1;animation:tw var(--d,2.6s) ease-in-out infinite;animation-delay:var(--dl,0s);transform:translate(-50%,-50%)}\n@keyframes tw{0%,100%{opacity:0;transform:translate(-50%,-50%) scale(.4) rotate(0)}50%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(45deg)}}\n\n/* ===== CONTENIDO ===== */\n#content{opacity:0;transition:opacity 1.3s ease;max-width:560px;margin:0 auto;\n  background:radial-gradient(120% 60% at 50% 0%,#fdf4f1 0%,rgba(253,244,241,0) 70%),linear-gradient(180deg,#f9ece8,#f5e0dc 50%,#f9ece8)}\n#content.show{opacity:1}\n#fx{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden;opacity:0;transition:opacity 2s ease}\n#fx.show{opacity:1}\n.dust{position:absolute;top:-10px;border-radius:50%;background:#d4ae62;box-shadow:0 0 5px 1px rgba(212,174,98,.5);animation:fall linear infinite}\n.dust.p{background:#eaa9b8;box-shadow:0 0 5px 1px rgba(234,169,184,.5)}\n@keyframes fall{0%{transform:translate(0,0);opacity:0}10%{opacity:.9}90%{opacity:.9}100%{transform:translate(var(--dx),105vh);opacity:0}}\nsection.sec{position:relative;padding:3.8rem 1.4rem;text-align:center;max-width:540px;margin:0 auto}\n.kicker{font-family:'Cinzel',serif;letter-spacing:.34em;padding-left:.34em;font-size:.76rem;color:var(--oro)}\n.title{font-family:'Cinzel',serif;font-weight:400;letter-spacing:.24em;padding-left:.24em;font-size:1.3rem;color:var(--oro-cla);line-height:1.5}\n.script{font-family:var(--script);font-weight:normal;color:var(--rosa);font-size:3.2rem;line-height:1.3;padding-top:.1em}\n.orn{display:block;width:190px;height:22px;margin:.8rem auto 1.3rem;color:var(--oro)}\n.lead{font-size:1.25rem;line-height:1.6;color:var(--texto)}\n.it{font-style:italic}\n\n/* hero */\n.heroimg{position:relative;width:100%;aspect-ratio:941/1672;overflow:hidden}\n.heroimg img{width:100%;height:100%;object-fit:cover;animation:kb 18s ease-in-out infinite alternate}\n@keyframes kb{0%{transform:scale(1)}100%{transform:scale(1.05)}}\n.heroimg::after{content:'';position:absolute;left:0;right:0;bottom:0;height:16%;background:linear-gradient(180deg,rgba(249,236,232,0),var(--fondo))}\n.hdate{display:flex;align-items:center;justify-content:center;gap:1rem;margin-top:.4rem}\n.hdate span{font-family:'Cinzel',serif;letter-spacing:.2em;font-size:.82rem;color:var(--oro-cla);border-top:1px solid rgba(168,130,58,.5);border-bottom:1px solid rgba(168,130,58,.5);padding:.45rem .5rem;min-width:6.2rem}\n.hdate b{font-family:'Cinzel',serif;font-weight:400;font-size:3.4rem;color:var(--rosa);line-height:1}\n.hy{font-family:'Cinzel',serif;letter-spacing:.4em;padding-left:.4em;color:var(--oro);margin-top:.5rem}\n\n/* tarjeta */\n.card2{position:relative;background:rgba(255,250,248,.7);border:1px solid rgba(168,130,58,.45);border-radius:14px;padding:2rem 1.2rem 1.8rem;box-shadow:0 14px 30px rgba(150,80,90,.13)}\n.card2::before{content:'';position:absolute;inset:6px;border:1px solid rgba(196,111,134,.25);border-radius:10px;pointer-events:none}\n.cal-month{font-family:var(--script);font-size:3rem;color:var(--rosa);line-height:1.2;padding-top:.1em}\n.cal-y{font-family:'Cinzel',serif;letter-spacing:.4em;font-size:.85rem;color:var(--oro);margin-bottom:1rem}\n.cg{display:grid;grid-template-columns:repeat(7,1fr);row-gap:.45rem}\n.cg .h{font-family:'Cinzel',serif;font-size:.7rem;color:var(--oro);padding-bottom:.35rem}\n.cg .d{font-size:1.1rem;height:38px;display:flex;align-items:center;justify-content:center;position:relative;color:var(--texto)}\n.cg .d.hl{color:#fff;font-weight:600}\n.cg .d.hl::before{content:'';position:absolute;left:50%;top:50%;width:36px;height:36px;transform:translate(-50%,-50%) scale(0);border-radius:50%;background:radial-gradient(circle at 35% 30%,#fbe7b4,#d4ae62 55%,#9b7330);box-shadow:0 0 0 2px #d9b468,0 0 16px rgba(196,111,134,.55);transition:transform .8s cubic-bezier(.3,1.6,.5,1) .3s}\n.card2.in .d.hl::before{transform:translate(-50%,-50%) scale(1)}\n.cg .d.hl span{position:relative;z-index:1}\n.cg .d.hl .st{position:absolute;right:-5px;top:-10px;font-size:.85rem;color:var(--oro);z-index:2}\n.cd{display:flex;justify-content:center;gap:.55rem;margin:.4rem 0 1.4rem}\n.cd-box{width:72px;padding:.8rem 0 .7rem;border:1px solid rgba(168,130,58,.55);border-radius:40px 40px 8px 8px;background:rgba(255,250,248,.7)}\n.cd-num{font-family:'Cinzel',serif;font-size:1.65rem;color:var(--rosa);line-height:1}\n.cd-lbl{font-family:'Cinzel',serif;font-size:.58rem;letter-spacing:.16em;color:var(--oro);margin-top:.35rem}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:.55rem;padding:.9rem 1.8rem;border-radius:40px;border:none;cursor:pointer;text-decoration:none;\n  font-family:'Cinzel',serif;font-size:.8rem;letter-spacing:.18em;color:#fff;background:linear-gradient(135deg,#d98ea2,#b25d77);box-shadow:0 8px 20px rgba(150,60,80,.3)}\n.btn:active{transform:scale(.97)}\n.btn:focus-visible{outline:2px solid var(--oro-cla);outline-offset:3px}\n.btn.ghost{background:transparent;color:var(--oro-cla);border:1px solid rgba(168,130,58,.7);box-shadow:none}\n.btn svg{width:18px;height:18px;flex-shrink:0}\n.ev{display:flex;gap:1rem;align-items:center;text-align:left;padding:1.1rem .2rem;border-top:1px solid rgba(168,130,58,.25)}\n.ev:last-of-type{border-bottom:1px solid rgba(168,130,58,.25)}\n.ev-ico{flex:0 0 58px;height:58px;border-radius:50%;border:1px solid rgba(168,130,58,.6);display:flex;align-items:center;justify-content:center;color:var(--oro)}\n.ev-ico svg{width:30px;height:30px}\n.ev-t{font-family:'Cinzel',serif;font-size:.74rem;letter-spacing:.18em;color:var(--oro);display:block;margin-bottom:.25rem}\n.ev-p{font-size:1.2rem;line-height:1.35;color:var(--texto)}\n.place{font-family:var(--script);font-size:2.6rem;line-height:1.2;color:var(--rosa);padding-top:.1em}\n.city{font-family:'Cinzel',serif;letter-spacing:.3em;padding-left:.3em;font-size:.85rem;color:var(--oro-cla);margin-top:.3rem}\n/* vestimenta */\n.dc-ico{display:flex;justify-content:center;align-items:flex-end;gap:1.8rem;margin:.4rem 0 1.1rem;color:var(--oro-cla)}\n.dc-ico svg{width:64px;height:84px}\n.dc-word{font-family:'Cinzel',serif;font-size:1.4rem;letter-spacing:.28em;padding-left:.28em;color:var(--oro-cla)}\n.fcal{max-width:none;padding:4.4rem 2.2rem 4.6rem;background:#f8efe2 var(--fcal) center/cover no-repeat;-webkit-mask-image:linear-gradient(180deg,transparent,#000 40px,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(180deg,transparent,#000 40px,#000 calc(100% - 40px),transparent)}\n.saten>section:first-of-type{padding-top:5.4rem;padding-bottom:1.6rem}\n.saten>section:last-of-type{padding-top:2rem}\n.fcal>*{position:relative;max-width:420px;margin-left:auto;margin-right:auto}\n.fcal .card2{background:rgba(255,252,248,.78);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}\n.fcal .cd-box{background:rgba(255,252,248,.8)}\n.frase{max-width:400px;margin:1rem auto 0}\n.frase .mx{font-style:normal;font-family:var(--script);font-size:2.2rem;color:var(--rosa);white-space:nowrap;line-height:1.3}\n.fam{display:grid;grid-template-columns:1fr;gap:1.6rem;margin-top:2.2rem}\n.fam .kicker{margin-bottom:.5rem}\n.fam .nom{font-family:var(--script);font-size:1.75rem;line-height:1.35;color:var(--rosa);padding-top:.2em}\n.fam .amp{font-family:var(--script);font-size:1.5rem;color:var(--oro);line-height:1}\n.evx{padding:1.5rem .3rem 1.6rem;border-top:1px solid rgba(168,130,58,.25)}\n.evx:last-of-type{padding-bottom:.4rem}\n.evx-ico{width:62px;height:62px;margin:0 auto .8rem;border-radius:50%;border:1px solid rgba(168,130,58,.6);display:flex;align-items:center;justify-content:center;color:var(--oro)}\n.evx-ico svg{width:34px;height:34px}\n.evx-h{font-family:'Cinzel',serif;font-size:1.35rem;letter-spacing:.08em;color:var(--oro-cla);margin:.1rem 0 .2rem}\n.evx .place{font-size:1.95rem;line-height:1.25;padding-top:.2em}\n.evx-n{font-style:italic;font-size:1.08rem;line-height:1.45;color:var(--suave);margin:.4rem auto 1.1rem;max-width:300px}\n.itin{list-style:none;position:relative;text-align:left;max-width:280px;margin:.6rem auto 0;padding:.2rem 0 0 2.4rem}\n.itin::before{content:'';position:absolute;left:.62rem;top:.7rem;bottom:.9rem;width:1px;background:var(--oro)}\n.itin li{position:relative;padding:0 0 1.5rem}.itin li:last-child{padding-bottom:.2rem}\n.itin li::before{content:'';position:absolute;left:-2.02rem;top:.35rem;width:9px;height:9px;transform:rotate(45deg);background:var(--oro);box-shadow:0 0 0 3px #fff,0 0 0 4px rgba(168,130,58,.5)}\n.it-h{display:block;font-family:'Cinzel',serif;font-size:.85rem;letter-spacing:.18em;color:var(--oro-cla)}\n.it-t{font-family:var(--script);font-size:2rem;line-height:1.2;color:var(--rosa);padding-top:.35em}\n.heroimg::before{display:none}\n.res{display:flex;align-items:center;gap:1rem;text-align:left;margin:1.6rem auto 0;max-width:330px;padding:1rem 1.1rem;border:1px dashed rgba(196,111,134,.55);border-radius:12px;background:rgba(255,250,248,.6)}\n.res .chip{flex:0 0 46px;height:46px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f7c9d5,#d98ea2 55%,#b25d77);box-shadow:0 0 0 2px #fff,0 0 0 3px #d9b468,0 6px 12px rgba(150,60,80,.3)}\n.res p{font-size:1.08rem;line-height:1.4;font-style:italic;color:var(--texto)}\n.res b{font-style:normal;font-family:'Cinzel',serif;font-weight:500;font-size:.78rem;letter-spacing:.14em;color:var(--rosa);display:block;margin-bottom:.15rem}\n/* fondo satén */\n.saten{background:#f8efe2 var(--fcal) center/cover no-repeat;padding:1.6rem 1.2rem;-webkit-mask-image:linear-gradient(180deg,transparent,#000 40px,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(180deg,transparent,#000 40px,#000 calc(100% - 40px),transparent)}\n.saten .res{background:rgba(255,250,248,.82)}\n.saten .lead{background:rgba(255,250,248,.72);border-radius:14px;padding:.9rem 1rem;box-shadow:0 6px 18px rgba(150,80,90,.1)}\n/* regalos */\n.gift-ico{width:82px;height:82px;margin:.4rem auto .6rem;color:var(--oro-cla)}\n/* galería */\n.gal{position:relative;margin-top:.6rem}\n.gal-track{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 12% 14px;scrollbar-width:none}\n.gal-track::-webkit-scrollbar{display:none}\n.gal-item{flex:0 0 76%;scroll-snap-align:center;aspect-ratio:4/5;overflow:hidden;border:2px solid #d4ae62;border-radius:8px;box-shadow:0 12px 26px rgba(150,70,80,.25);cursor:zoom-in;background:#3a2318}\n.gal-item img{width:100%;height:100%;object-fit:cover}\n.gal-nav{position:absolute;top:45%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;border:1px solid rgba(168,130,58,.7);background:rgba(255,250,248,.92);color:var(--oro-cla);font-size:1.5rem;cursor:pointer;z-index:2;line-height:1}\n.gal-prev{left:6px}.gal-next{right:6px}\n.gal-dots{display:flex;justify-content:center;gap:6px;margin-top:.4rem}\n.gal-dots span{width:7px;height:7px;border-radius:50%;background:rgba(196,111,134,.3);transition:all .3s}\n.gal-dots span.on{background:var(--rosa);width:18px;border-radius:4px}\n.lb{position:fixed;inset:0;z-index:210;background:rgba(20,8,10,.94);display:none;align-items:center;justify-content:center;padding:1rem}\n.lb.open{display:flex}\n.lb img{max-width:100%;max-height:86vh;border:2px solid #d4ae62}\n.lb-x,.lb-nav{position:absolute;border:none;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;cursor:pointer}\n.lb-x{top:14px;right:16px;width:42px;height:42px;font-size:1.7rem}\n.lb-nav{top:50%;transform:translateY(-50%);width:44px;height:44px;font-size:1.7rem}\n.lb-prev{left:8px}.lb-next{right:8px}\n/* confirmación */\n.limit{display:inline-block;margin-top:1.1rem;font-family:'Cinzel',serif;font-size:.74rem;letter-spacing:.16em;color:#fff;background:linear-gradient(135deg,#c9a35a,#a8782c);padding:.55rem 1.1rem;border-radius:30px;box-shadow:0 6px 14px rgba(140,100,40,.25)}\n.conf-intro{font-style:italic;font-size:1.08rem;color:var(--oro-cla);margin-top:1.2rem;line-height:1.45}\n.conf-form{width:100%;max-width:340px;margin:1.2rem auto 0;text-align:left}\n.conf-label{display:block;font-family:'Cinzel',serif;letter-spacing:.14em;font-size:.74rem;color:var(--oro);margin:1rem 0 .4rem}\n.conf-input{width:100%;padding:.8rem .9rem;border:1px solid rgba(196,111,134,.4);border-radius:8px;background:rgba(255,252,250,.9);font-family:inherit;font-size:1.12rem;color:var(--texto)}\n.conf-input::placeholder{color:#b39a9d}\n.conf-input:focus{outline:none;border-color:var(--rosa);box-shadow:0 0 0 3px rgba(196,111,134,.18)}\n.conf-textarea{min-height:84px;resize:vertical}\n.opt-row{display:flex;gap:.6rem}\n.opt{flex:1;padding:.75rem .4rem;border-radius:8px;border:1px solid rgba(196,111,134,.45);background:rgba(255,252,250,.9);cursor:pointer;font-family:inherit;font-size:1.1rem;color:var(--texto)}\n.opt.sel{background:linear-gradient(135deg,#d98ea2,#b25d77);color:#fff;font-weight:600;border-color:var(--rosa)}\n.conf-msg{min-height:1.2rem;margin-top:.6rem;font-style:italic;color:var(--rosa);text-align:center}\n.conf-send{width:100%;margin-top:.4rem}\n/* cierre */\n.closing{padding:4.2rem 1.4rem 4.6rem}\n.crown{width:84px;height:54px;margin:0 auto .4rem;color:var(--oro)}\n.closing .te{font-family:var(--script);font-size:clamp(2.8rem,13vw,3.8rem);color:var(--rosa);line-height:1.3;padding-top:.1em}\n.closing .firma{font-family:var(--script);font-size:2.6rem;margin-top:1rem;line-height:1.6;padding:.3em .3em .2em;color:#b08a3e;text-shadow:0 1px 0 #e9cf8f,0 2px 6px rgba(168,130,58,.25);overflow:visible}\n\n.reveal{opacity:0;transform:translateY(24px);transition:opacity 1s ease, transform 1s ease}\n.reveal.in{opacity:1;transform:none}\n.brand{position:relative;background:radial-gradient(80% 90% at 50% 50%,#2a1f12,#0f0b07);color:#d4ae62;text-align:center;padding:2.4rem 1rem 3rem;border-top:1px solid rgba(168,130,58,.45)}\n.brand::before{content:'';position:absolute;left:50%;top:50%;width:min(86%,380px);height:78%;transform:translate(-50%,-50%);background:none;pointer-events:none}\n.brand>*{position:relative}\n.brand small{display:block;font-family:'Cinzel',serif;letter-spacing:.28em;font-size:.7rem;color:#a8823a}\n.brand .bname{font-family:var(--script);font-size:2.4rem;color:#f3d892;margin:1rem 0;line-height:1.2}\n.brand-links{display:flex;justify-content:center;gap:1rem}\n.brand-links a{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid rgba(168,130,58,.7);color:#1a120a;background:linear-gradient(135deg,#f0d48e,#a87a2a);box-shadow:0 6px 14px rgba(0,0,0,.4)}\n.brand-links svg{width:22px;height:22px}\n#musicBar{position:fixed;right:16px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:90;opacity:0;pointer-events:none;transition:opacity .8s ease}\n#musicBar.show{opacity:1;pointer-events:auto}\n#musicBar .mbtn{width:54px;height:54px;border-radius:50%;border:1px solid rgba(255,250,235,.85);cursor:pointer;background:linear-gradient(135deg,#f0d48e,#a87a2a);color:#1a120a;font-size:1.05rem;font-weight:700;box-shadow:0 8px 22px rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center}\n#yt{position:absolute;width:1px;height:1px;left:-9999px;top:0}\n@media (prefers-reduced-motion: reduce){.base,.seal,.tap,.spark,.dust,.shine::after,.heroimg img{animation:none!important}#fx{display:none}.reveal{opacity:1;transform:none}}\n.heroimg::after{background:linear-gradient(180deg,rgba(15,11,7,0),#0f0b07)!important}\n:root{--oro:#d4ae62;--oro-cla:#e3c27e;--rosa:#e8c77d;--rosa-cla:#8a6a2c;--texto:#efe4cf;--suave:#c8b896;--fondo:#0f0b07}\nhtml,body{background:#0f0b07!important}\n#content{background:radial-gradient(120% 40% at 50% 0%,#241a0f 0%,rgba(36,26,15,0) 70%),linear-gradient(180deg,#0f0b07,#17110a 50%,#0f0b07)!important}\n.card2{background:linear-gradient(180deg,rgba(40,30,18,.85),rgba(22,16,10,.9))!important;border-color:rgba(212,174,98,.55)!important;box-shadow:0 14px 30px rgba(0,0,0,.5)!important}\n.card2::before{border-color:rgba(212,174,98,.25)!important}\n.cg .d{color:#e9dcc2}.cg .h{color:var(--oro)}\n.cg .d.hl{color:#0f0b07!important}\n.cd-box{background:rgba(25,18,11,.72)!important;border-color:rgba(212,174,98,.7)!important}\n.cd-num{color:#f3d892!important}.cd-lbl{color:#d9c08a!important}\n.btn{background:linear-gradient(135deg,#f0d48e 0%,#c9993f 45%,#a87a2a 100%)!important;color:#1a120a!important;border:1px solid rgba(255,235,190,.8)!important;box-shadow:0 8px 22px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,250,225,.7)!important;text-shadow:none!important}\n.btn.ghost{background:transparent!important;color:var(--oro)!important;border:1px solid rgba(212,174,98,.7)!important}\n.conf-input{background:rgba(255,250,240,.06)!important;border-color:rgba(212,174,98,.45)!important;color:#f3e7cf!important}\n.conf-input::placeholder{color:rgba(239,228,207,.45)}\n.opt{background:rgba(255,250,240,.05)!important;color:#efe4cf!important;border-color:rgba(212,174,98,.45)!important}\n.opt.sel{background:linear-gradient(135deg,#e3c27e,#b8893a)!important;color:#1a120a!important}\n.brand{border-top-color:rgba(212,174,98,.4)!important}\n.frase{max-width:400px;margin:1rem auto 0}\n.frase-s{font-family:var(--script);font-size:2.2rem;line-height:1.35;color:var(--rosa);margin-top:1.4rem;padding-top:.15em}\n.panel{position:relative;line-height:0;-webkit-mask-image:linear-gradient(180deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(180deg,transparent,#000 10%,#000 90%,transparent)}\n.panel img,.cdsec>img,.tesp>img{width:100%;height:auto}\n.cdsec{position:relative;line-height:0;container-type:inline-size}\n.cdsec>img{-webkit-mask-image:linear-gradient(180deg,transparent,#000 8%,#000 80%,transparent);mask-image:linear-gradient(180deg,transparent,#000 8%,#000 80%,transparent)}\n.cdx{position:relative;line-height:normal;text-align:center;padding:3.4rem 4% 2.4rem}\n.cdx .hs{width:13cqw;height:8cqw;color:#ffe2a8;filter:drop-shadow(0 1px 4px rgba(0,0,0,.6));margin:0 auto}\n.cdx .kicker{color:#fff3d6;text-shadow:0 1px 6px rgba(0,0,0,.7);margin:1cqw 0 3cqw}\n.cdx .cd{gap:2.4cqw}\n.cdx .cd-box{width:19cqw!important;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}\n.ev2{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin:1.4rem 0 1.4rem;border-top:1px solid rgba(212,174,98,.3);border-bottom:1px solid rgba(212,174,98,.3);padding:1rem 0}\n.ev2 span{display:block}.ev2 .ev-p{font-size:1.15rem;color:var(--texto);margin-top:.2rem}\n.place{color:#f3d892!important}\n.gifts{display:flex;justify-content:center;gap:2.2rem;margin:.6rem 0 1.2rem}\n.gifts div{display:flex;flex-direction:column;align-items:center;gap:.4rem;color:var(--oro)}\n.gifts svg{width:64px;height:64px}\n.gifts b{font-family:'Cinzel',serif;font-weight:500;font-size:.72rem;letter-spacing:.14em}\n.tesp{position:relative;line-height:0;container-type:inline-size;-webkit-mask-image:linear-gradient(180deg,transparent,#000 8%);mask-image:linear-gradient(180deg,transparent,#000 8%)}\n.tesp::after{content:'';position:absolute;left:0;right:0;bottom:0;height:52%;background:linear-gradient(180deg,rgba(15,11,7,0),rgba(15,11,7,.82) 45%,#0f0b07)}\n.tesp-tx{position:absolute;left:0;right:0;bottom:5%;z-index:1;line-height:normal;text-align:center;padding:0 7%}\n.tesp-tx .crown{width:64px;height:40px;color:var(--oro);margin:0 auto}\n.tesp-tx .te{font-family:var(--script);font-size:13cqw;line-height:1.3;color:#f3d892;padding-top:.1em;text-shadow:0 2px 12px rgba(0,0,0,.6)}\n.tesp-tx .firma{font-family:var(--script);font-size:9cqw;line-height:1.5;color:var(--oro);margin-top:.4rem;padding-top:.1em}\n.dcph{position:relative;line-height:0;container-type:inline-size;-webkit-mask-image:linear-gradient(180deg,transparent,#000 7%);mask-image:linear-gradient(180deg,transparent,#000 7%)}\n.dcph>img{width:100%;height:auto}\n.dcph::after{content:'';position:absolute;left:0;right:0;bottom:0;height:46%;background:linear-gradient(180deg,rgba(15,11,7,0),rgba(15,11,7,.8) 45%,#0f0b07)}\n.dcph-tx{position:absolute;left:0;right:0;bottom:5%;z-index:1;line-height:normal;text-align:center;padding:0 6%}\n.dcph-tx .title{color:#f3d892;text-shadow:0 2px 8px rgba(0,0,0,.7)}\n.dcph-tx .dc-ico{margin:.2rem 0 .6rem}\n.dcph-tx .dc-ico svg{width:52px;height:68px}\n.resv{padding-top:2.6rem;padding-bottom:2.6rem}\n.chips4{display:flex;justify-content:center;gap:1rem;margin:1rem 0 .7rem}\n.chips4 span{width:46px;height:46px;border-radius:50%;background:var(--c);box-shadow:0 0 0 2px #0f0b07,0 0 0 3.5px #d4ae62,0 6px 14px rgba(0,0,0,.5)}\n.chips-l{font-family:'Cinzel',serif;letter-spacing:.16em;font-size:.72rem;color:var(--oro);margin-bottom:1rem}\n.resv .lead{max-width:340px;margin:0 auto}\n.gal-item{border:2px solid #d4ae62!important;background:#1a130b!important;box-shadow:0 12px 26px rgba(0,0,0,.55)!important}\n.gal-nav{background:rgba(20,14,8,.85)!important;color:var(--oro)!important;border-color:rgba(212,174,98,.7)!important}\n.gal-dots span{background:rgba(212,174,98,.3)!important}.gal-dots span.on{background:var(--oro)!important}\n.gal-item{position:relative}\n.gal-item .tag{position:absolute;left:50%;top:10px;transform:translateX(-50%);z-index:2;font-family:'Cinzel',serif;font-size:.7rem;letter-spacing:.22em;padding:.35em 1em .35em 1.22em;border-radius:20px;color:#1a120a;background:linear-gradient(135deg,#f0d48e,#b8893a);box-shadow:0 3px 10px rgba(0,0,0,.5)}\n.gal-item .tag.a{background:rgba(15,11,7,.82);color:#f3d892;border:1px solid rgba(212,174,98,.8)}\n.ig{display:inline-flex;align-items:center;gap:.5rem;margin-top:.8rem;padding:.55rem 1.2rem;border-radius:40px;border:1px solid rgba(212,174,98,.75);background:rgba(15,11,7,.6);color:#f3d892;text-decoration:none;font-family:'Cinzel',serif;font-size:.78rem;letter-spacing:.1em}\n.ig svg{width:18px;height:18px}\n.sig{font-family:'Cinzel',serif;font-size:.68rem;letter-spacing:.26em;color:#e3c27e;margin-top:.9rem;text-transform:uppercase}\n.tesp-tx .ig{margin-top:.35rem}\n.brand{padding:.9rem 1rem 1.1rem!important}\n.brand small{font-size:.52rem!important;letter-spacing:.24em!important}\n.brand .bname{font-size:1.25rem!important;margin:.2rem 0 .45rem!important}\n.brand-links{gap:.6rem!important}\n.brand-links a{width:30px!important;height:30px!important}\n.brand-links svg{width:15px!important;height:15px!important}\n" + `
.signtxt{position:absolute;left:21%;right:21%;top:12.6%;z-index:1;text-align:center;pointer-events:none}
.signtxt .sn{font-family:var(--script,'Amoresa'),cursive;font-size:16cqw;line-height:1.35;padding-top:.1em;white-space:nowrap;color:#e7bf72;text-shadow:0 .3cqw 0 #6b4a17,0 0 2cqw rgba(255,200,110,.35)}
.signtxt .se{font-family:'Cormorant Garamond',serif;font-size:6.4cqw;color:#e7bf72;margin-top:-1.5cqw;text-shadow:0 .25cqw 0 #6b4a17}
#cover.opening .signtxt{opacity:0;transition:opacity .4s}
#hero{position:relative}
.hero-txt{position:absolute;left:0;right:0;bottom:7%;z-index:2;text-align:center;pointer-events:none;container-type:inline-size}
.hero-txt .hk{font-family:'Cormorant Garamond',serif;font-size:7cqw;color:#f1d08a;text-shadow:0 2px 10px rgba(0,0,0,.8)}
.hero-txt .hn{font-family:var(--script,'Amoresa'),cursive;font-size:15cqw;line-height:1.3;color:#f3d38e;text-shadow:0 3px 14px rgba(0,0,0,.85);white-space:nowrap}
`;

  const defaults = {
    nombre: 'Isabella',
    nombreCompleto: 'Isabella Martínez',
    evento: 'Mis XV Años',
    fotoPrincipal: '',
    frase: 'Como un sueño que galopa hacia mi corazón, llegó el día de convertir la ilusión en recuerdo.\n\nQuince años de amor, de risas y de bendiciones me han traído hasta aquí, y hoy quiero vivir esta noche mágica rodeada de las personas que hacen mi vida más bonita.',
    fraseCierre: 'Tu presencia será el regalo más hermoso.',
    fotoPanel: '',
    fecha: '2027-01-23T19:00',
    zona: 'America/Bogota',
    lugar: 'Salón de eventos',
    ciudad: 'Ciudad',
    maps: '',
    fotoVestimenta: '',
    dressTitulo: 'Elegante',
    reservadosColores: ['#0b0b0b', '#c1121f', '#5e0b1e', '#c9993f'],
    reservadosNombres: 'Negro · Rojo · Vinotinto · Dorado',
    reservadosTexto: 'Con mucho cariño, les pedimos evitar estos colores en sus atuendos, ya que están reservados para la quinceañera.',
    mostrarObsequios: true,
    regaloSobres: true,
    regaloObjetos: true,
    obsTexto: 'Tu presencia es mi mejor regalo. Si deseas tener un detalle conmigo, habrá lluvia de sobres y también podrás traer un regalo con mucho cariño.',
    confTexto: 'Será un honor contar con tu presencia en este día tan especial.',
    confIntro: 'Rellena la siguiente información para confirmar tu asistencia',
    confTelefono: '',
    mostrarGaleria: true,
    galeriaAntes: ['', '', ''],
    galeriaAhora: ['', '', ''],
    fotoCierre: '',
    teEspero: '¡Te espero!',
    cierreTxt: 'Gracias por ser parte de mi historia y acompañarme en esta noche tan especial.',
    igFestejada: '',
    cancion: 'https://www.youtube.com/watch?v=rtOvBOTyX00'
  };

  const secciones = [
    { titulo: 'Portada y nombre', icono: '🐴', ancla: '#hero', campos: [
      { k: 'nombre', label: 'Nombre (letrero de la portada y firma)', tipo: 'texto', req: true },
      { k: 'nombreCompleto', label: 'Nombre completo (sobre la foto)', tipo: 'texto' },
      { k: 'evento', label: 'Tipo de evento', tipo: 'texto' },
      { k: 'fotoPrincipal', label: 'Foto principal (horizontal o vertical)', tipo: 'foto', ayuda: 'El nombre se escribe solo en la parte de abajo de la foto' }
    ] },
    { titulo: 'Mensaje', icono: '💌', ancla: '.frase', campos: [
      { k: 'frase', label: 'Mensaje', tipo: 'parrafo', ayuda: 'Dejá un renglón vacío para separar párrafos' },
      { k: 'fraseCierre', label: 'Frase final', tipo: 'texto' },
      { k: 'fotoPanel', label: 'Foto después del mensaje (opcional)', tipo: 'foto' }
    ] },
    { titulo: 'Fecha y lugar', icono: '📍', ancla: '.place', campos: [
      { k: 'fecha', label: 'Fecha y hora de inicio', tipo: 'fechahora', req: true },
      { k: 'zona', label: 'País del evento (para la cuenta regresiva)', tipo: 'zona' },
      { k: 'lugar', label: 'Nombre del lugar', tipo: 'texto' },
      { k: 'ciudad', label: 'Tipo de lugar y ciudad', tipo: 'texto', ayuda: 'Ej.: Finca · Girardota, Antioquia' },
      { k: 'maps', label: 'Link de Google Maps', tipo: 'link' }
    ] },
    { titulo: 'Música', icono: '🎵', campos: [
      { k: 'cancion', label: 'Link de la canción en YouTube', tipo: 'link' }
    ] },
    { titulo: 'Código de vestimenta', icono: '👗', ancla: '.dcph', campos: [
      { k: 'fotoVestimenta', label: 'Foto de fondo (vertical)', tipo: 'foto' },
      { k: 'dressTitulo', label: 'Estilo', tipo: 'texto' },
      { k: 'reservadosColores', label: 'Colores reservados', tipo: 'colores', n: 4 },
      { k: 'reservadosNombres', label: 'Nombres de los colores', tipo: 'texto' },
      { k: 'reservadosTexto', label: 'Texto', tipo: 'parrafo' }
    ] },
    { titulo: 'Obsequios', icono: '🎁', toggle: 'mostrarObsequios', ancla: '.gifts', campos: [
      { k: 'regaloSobres', label: 'Mostrar "Lluvia de sobres"', tipo: 'si-no' },
      { k: 'regaloObjetos', label: 'Mostrar "Regalos"', tipo: 'si-no' },
      { k: 'obsTexto', label: 'Texto', tipo: 'parrafo' }
    ] },
    { titulo: 'Confirmación de asistencia', icono: '✅', ancla: '.conf-form', campos: [
      { k: 'confTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'confIntro', label: 'Indicación', tipo: 'texto' },
      { k: 'confTelefono', label: 'WhatsApp que recibe las confirmaciones', tipo: 'texto', ayuda: 'Con código de país, ej.: +57 304 292 4330' }
    ] },
    { titulo: 'Galería "Antes y ahora"', icono: '📸', toggle: 'mostrarGaleria', ancla: '.gal', campos: [
      { k: 'galeriaAntes', label: 'Fotos de cuando era niña (ANTES)', tipo: 'fotos', n: 4 },
      { k: 'galeriaAhora', label: 'Fotos de ahora (AHORA)', tipo: 'fotos', n: 4 }
    ] },
    { titulo: 'Cierre', icono: '♛', ancla: '.tesp', campos: [
      { k: 'fotoCierre', label: 'Foto de cierre (vertical)', tipo: 'foto' },
      { k: 'teEspero', label: 'Despedida', tipo: 'texto' },
      { k: 'cierreTxt', label: 'Agradecimiento', tipo: 'parrafo' },
      { k: 'igFestejada', label: 'Instagram de la quinceañera (opcional)', tipo: 'texto', ayuda: 'Ej.: @usuario' }
    ] }
  ];

  function html(d, B) {
    const F = window.F;
    const dia = +F.dia(d.fecha);
    const cal = F.semanas(d.fecha).flat().map((n) => n == null ? '<div class="d"></div>' : n === dia ? `<div class="d hl"><span>${n}</span><span class="st">♛</span></div>` : `<div class="d">${n}</div>`).join('');
    const cols = (Array.isArray(d.reservadosColores) ? d.reservadosColores : []).filter((c) => /^#[0-9a-f]{6}$/i.test(c));
    const antes = (d.galeriaAntes || []).filter(Boolean), ahora = (d.galeriaAhora || []).filter(Boolean);
    const gal = antes.map((u, i) => `<div class="gal-item">${i === 0 ? '<span class="tag a">ANTES</span>' : ''}<img src="${F.url(u)}" alt="" loading="lazy"></div>`).join('') +
      ahora.map((u, i) => `<div class="gal-item">${i === 0 ? '<span class="tag ">AHORA</span>' : ''}<img src="${F.url(u)}" alt="" loading="lazy"></div>`).join('');
    const m = d.marca || {};
    const panel = d.fotoPanel ? `<div class="panel reveal"><img src="${F.url(d.fotoPanel)}" alt=""></div>` : '';
    return `
<div id="cover" onclick="openInv()" role="button" tabindex="0" aria-label="Toca el sobre para abrir la invitación">
  <div class="stage" id="stage">
    <div class="lay pimg base"></div>
    <div class="signtxt"><p class="sn" data-ajustar>${F.esc(d.nombre)}</p><p class="se">${F.esc(d.evento)}</p></div>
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
  <div class="heroimg" id="hero">
    <img src="${F.foto(d.fotoPrincipal, B)}" alt="">
    <div class="hero-txt"><p class="hk">${F.esc(d.evento)}</p><p class="hn" data-ajustar>${F.esc(d.nombreCompleto || d.nombre)}</p></div>
  </div>

  <section class="sec reveal">
    <div class="hdate"><span>${F.diaSemana(d.fecha).toUpperCase()}</span><b>${F.dia(d.fecha)}</b><span>${F.mes(d.fecha).toUpperCase()}</span></div>
    <p class="hy">${F.anio(d.fecha)}</p>
    ${S.ORN}
    ${F.parrafos(d.frase, 'lead it frase')}
    ${d.fraseCierre ? `<p class="frase-s">${F.esc(d.fraseCierre)}</p>` : ''}
  </section>

  ${panel}

  <section class="cdsec reveal">
    <div class="cdx">
      <p class="kicker">SOLO FALTAN</p>
      <div class="cd">
        <div class="cd-box"><div class="cd-num" id="cd-d">0</div><div class="cd-lbl">DÍAS</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-h">00</div><div class="cd-lbl">HORAS</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-m">00</div><div class="cd-lbl">MIN</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-s">00</div><div class="cd-lbl">SEG</div></div>
      </div>
    </div>
  </section>

  <section class="sec reveal">
    <div class="card2 reveal" id="calcard">
      <p class="cal-month">${F.mes(d.fecha)}</p>
      <p class="cal-y">${F.anio(d.fecha)}</p>
      <div class="cg"><div class="h">L</div><div class="h">M</div><div class="h">M</div><div class="h">J</div><div class="h">V</div><div class="h">S</div><div class="h">D</div>${cal}</div>
    </div>
    <div style="margin-top:1.6rem"><button class="btn ghost" onclick="agregarCalendario()">${S.CAL}AGENDAR LA FECHA</button></div>
  </section>

  <section class="sec reveal">
    <div class="card2">
      <h2 class="title">LA<br>CELEBRACIÓN</h2>
      ${S.ORN}
      <p class="place">${F.esc(d.lugar)}</p>
      ${d.ciudad ? `<p class="city">${F.esc(d.ciudad.toUpperCase())}</p>` : ''}
      <div class="ev2">
        <div><span class="ev-t">FECHA</span><span class="ev-p">${F.diaSemana(d.fecha)} ${F.dia(d.fecha)} de ${F.mes(d.fecha).toLowerCase()} de ${F.anio(d.fecha)}</span></div>
        <div><span class="ev-t">HORA</span><span class="ev-p">${F.esc(F.hora(d.fecha))}</span></div>
      </div>
      ${d.maps ? `<a class="btn" href="${F.url(d.maps)}" target="_blank" rel="noopener">${S.PIN}CÓMO LLEGAR</a>` : ''}
    </div>
  </section>

  <section class="dcph reveal">
    <img src="${F.foto(d.fotoVestimenta, B)}" alt="">
    <div class="dcph-tx">
      <h2 class="title">CÓDIGO DE<br>VESTIMENTA</h2>
      ${S.ORN}
      ${S.DRESS}
      <p class="dc-word">${F.esc((d.dressTitulo || '').toUpperCase())}</p>
    </div>
  </section>

  ${cols.length || d.reservadosTexto ? `
  <section class="sec reveal resv">
    <p class="kicker">COLORES RESERVADOS</p>
    ${cols.length ? `<div class="chips4">${cols.map((c) => `<span style="--c:${c}"></span>`).join('')}</div>` : ''}
    ${d.reservadosNombres ? `<p class="chips-l">${F.esc(d.reservadosNombres.toUpperCase())}</p>` : ''}
    <p class="lead it">${F.br(d.reservadosTexto)}</p>
  </section>` : ''}

  ${d.mostrarObsequios ? `
  <section class="sec reveal">
    <h2 class="title">OBSEQUIOS</h2>
    ${S.ORN}
    ${d.regaloSobres || d.regaloObjetos ? `<div class="gifts">
      ${d.regaloSobres ? `<div>${S.SOBRES}<b>LLUVIA DE SOBRES</b></div>` : ''}
      ${d.regaloObjetos ? `<div>${S.REGALO}<b>REGALOS</b></div>` : ''}
    </div>` : ''}
    <p class="lead it">${F.br(d.obsTexto)}</p>
  </section>` : ''}

  <section class="sec reveal">
    <h2 class="title">CONFIRMA TU<br>ASISTENCIA</h2>
    ${S.ORN}
    <p class="lead">${F.br(d.confTexto)}</p>
    ${d.confIntro ? `<p class="conf-intro">${F.esc(d.confIntro)}</p>` : ''}
    <div class="conf-form">
      <label class="conf-label" for="confNombre">NOMBRE</label>
      <input type="text" id="confNombre" class="conf-input" placeholder="Tu nombre y apellido" autocomplete="name">
      <label class="conf-label">¿ASISTIRÁS?</label>
      <div class="opt-row" role="radiogroup">
        <button type="button" class="opt" data-v="Sí, asistiré" onclick="cnOpcion(this)">Sí, asistiré</button>
        <button type="button" class="opt" data-v="No podré asistir" onclick="cnOpcion(this)">No podré</button>
      </div>
      <label class="conf-label" for="confMensaje">MENSAJE PARA ${F.esc((d.nombre || '').toUpperCase())} (OPCIONAL)</label>
      <textarea id="confMensaje" class="conf-input conf-textarea" placeholder="Déjale unas palabras…"></textarea>
      <p class="conf-msg" id="confMsg"></p>
      <button class="btn conf-send" onclick="cnConfirmar()">${S.WA}CONFIRMAR POR WHATSAPP</button>
    </div>
  </section>

  ${d.mostrarGaleria && gal ? `
  <section class="sec reveal" style="padding-left:0;padding-right:0">
    <h2 class="title">MIS<br>MOMENTOS</h2>
    ${S.ORN}
    <div class="gal">
      <button class="gal-nav gal-prev" onclick="cnGal(-1)" aria-label="Anterior">‹</button>
      <div class="gal-track" id="galTrack">${gal}</div>
      <button class="gal-nav gal-next" onclick="cnGal(1)" aria-label="Siguiente">›</button>
      <div class="gal-dots" id="galDots"></div>
    </div>
  </section>` : ''}

  <section class="tesp reveal">
    <img src="${F.foto(d.fotoCierre, B)}" alt="">
    <div class="tesp-tx">
      ${S.CROWN}
      <p class="te">${F.esc(d.teEspero)}</p>
      <p class="lead it">${F.br(d.cierreTxt)}</p>
      <p class="firma">${F.esc(d.nombre)}</p>
      ${d.igFestejada ? `<p class="sig">Sígueme en</p><a class="ig" href="${F.url(F.linkIG(d.igFestejada))}" target="_blank" rel="noopener">${S.IGQ}${F.esc(d.igFestejada.replace(/^https?:\/\/(www\.)?instagram\.com\//, '@').replace(/\/$/, ''))}</a>` : ''}
    </div>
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

<div class="lb" id="lb" onclick="if(event.target===this)cnLbCerrar()">
  <button class="lb-x" onclick="cnLbCerrar()" aria-label="Cerrar">×</button>
  <button class="lb-nav lb-prev" onclick="cnLbPaso(-1)" aria-label="Anterior">‹</button>
  <img id="lbImg" alt="Foto">
  <button class="lb-nav lb-next" onclick="cnLbPaso(1)" aria-label="Siguiente">›</button>
</div>
<div id="musicBar" data-musica><button class="mbtn" onclick="toggleMusic()" aria-label="Música"><span data-musica-icono>♪</span></button></div>`;
  }

  const $ = (id) => document.getElementById(id);
  let gen = 0, asiste = '', io = null, galAuto = null, lbI = 0;
  const items = () => [...document.querySelectorAll('#galTrack .gal-item')];
  function galIndex() { const t = $('galTrack'); if (!t) return 0; const c = t.scrollLeft + t.clientWidth / 2; let best = 0, bd = 1e9; items().forEach((it, i) => { const dd = Math.abs(it.offsetLeft + it.offsetWidth / 2 - c); if (dd < bd) { bd = dd; best = i; } }); return best; }
  function galUpdate() { const i = galIndex(), dots = $('galDots'); if (dots) [...dots.children].forEach((x, k) => x.classList.toggle('on', k === i)); }
  window.cnGal = function (dir) { const t = $('galTrack'), its = items(); if (!t || !its.length) return; const it = its[Math.min(its.length - 1, Math.max(0, galIndex() + dir))]; t.scrollTo({ left: it.offsetLeft - (t.clientWidth - it.offsetWidth) / 2, behavior: 'smooth' }); };
  window.cnLbAbrir = (i) => { lbI = i; $('lbImg').src = items()[i].querySelector('img').src; $('lb').classList.add('open'); };
  window.cnLbCerrar = () => $('lb').classList.remove('open');
  window.cnLbPaso = (dd) => { const n = items().length; window.cnLbAbrir((lbI + dd + n) % n); };

  function init() {
    gen++; asiste = ''; clearInterval(galAuto);
    const st = $('stage');
    [[12, 12, 12, 2.8, 0], [88, 16, 14, 3, 1.1], [8, 46, 10, 2.4, .5], [93, 44, 12, 2.7, 1.6], [14, 92, 12, 2.5, .9], [86, 94, 10, 2.9, .3], [50, 6, 10, 2.6, 1.9], [30, 58, 9, 2.6, 1.3], [72, 57, 9, 2.4, .6]].forEach(([x, y, s, du, dl]) => { const e = document.createElement('span'); e.className = 'spark'; e.textContent = '✦'; e.style.left = x + '%'; e.style.top = y + '%'; e.style.fontSize = s + 'px'; e.style.setProperty('--d', du + 's'); e.style.setProperty('--dl', dl + 's'); st.appendChild(e); });
    const fx = $('fx'), n = innerWidth < 600 ? 18 : 28;
    for (let i = 0; i < n; i++) { const e = document.createElement('span'); e.className = 'dust' + (i % 3 === 0 ? ' p' : ''); e.style.left = Math.random() * 100 + '%'; const f = 11 + Math.random() * 10; e.style.animationDuration = f + 's'; e.style.animationDelay = (-Math.random() * f) + 's'; e.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px'); const s = 1.5 + Math.random() * 2.5; e.style.width = s + 'px'; e.style.height = s + 'px'; fx.appendChild(e); }
    const t = $('galTrack');
    if (t) {
      const dots = $('galDots');
      items().forEach((it, i) => { dots.appendChild(document.createElement('span')); it.addEventListener('click', () => window.cnLbAbrir(i)); });
      t.addEventListener('scroll', () => { clearTimeout(t._t); t._t = setTimeout(galUpdate, 80); }); galUpdate();
      galAuto = setInterval(() => { if ($('lb').classList.contains('open')) return; if (galIndex() >= items().length - 1) t.scrollTo({ left: 0, behavior: 'smooth' }); else window.cnGal(1); }, 4200);
      t.addEventListener('touchstart', () => clearInterval(galAuto), { passive: true });
    }
    if (io) io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  }
  function abrir() {
    const g = gen, c = $('cover'), st = $('stage'); c.classList.add('opening'); document.body.classList.add('locked');
    for (let i = 0; i < 24; i++) { const e = document.createElement('span'); e.className = 'burstp'; e.textContent = i % 3 ? '✦' : '✧'; const a = Math.random() * Math.PI * 2, r = 12 + Math.random() * 24; e.style.setProperty('--x', (Math.cos(a) * r) + 'cqw'); e.style.setProperty('--y', (Math.sin(a) * r) + 'cqw'); e.style.fontSize = (2 + Math.random() * 2.6) + 'cqw'; e.style.animationDelay = (Math.random() * .25) + 's'; st.appendChild(e); }
    setTimeout(() => { if (g === gen) c.classList.add('flipped'); }, 930);
    setTimeout(() => { if (g !== gen) return; document.body.classList.remove('locked'); window.scrollTo(0, 0); $('content').classList.add('show'); }, 3700);
    setTimeout(() => { if (g !== gen) return; $('fx').classList.add('show'); c.classList.add('gone'); }, 3900);
  }
  function yaAbierta() {
    $('cover').classList.add('opening', 'flipped', 'gone'); $('content').classList.add('show'); $('fx').classList.add('show');
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }
  window.cnOpcion = (b) => { document.querySelectorAll('.opt').forEach((o) => o.classList.remove('sel')); b.classList.add('sel'); asiste = b.dataset.v; };
  window.cnConfirmar = function () {
    const d = window.DATOS, nombre = $('confNombre').value.trim(), msj = $('confMensaje').value.trim(), out = $('confMsg');
    if (!nombre) { out.textContent = 'Escribe tu nombre para confirmar.'; return; }
    if (!asiste) { out.textContent = 'Elige si asistirás o no.'; return; }
    out.textContent = '';
    let t = `🐴✨ Confirmación de asistencia – ${d.evento || ''} de ${d.nombreCompleto || d.nombre || ''}\n\nNombre: ${nombre}\nRespuesta: ${asiste}`;
    if (msj) t += `\nMensaje: ${msj}`;
    const num = String(d.confTelefono || '').replace(/\D/g, '');
    window.open(num ? `https://api.whatsapp.com/send?phone=${num}&text=${encodeURIComponent(t)}` : `https://wa.me/?text=${encodeURIComponent(t)}`, '_blank');
  };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('lb')) window.cnLbCerrar(); });

  window.PLANTILLAS = window.PLANTILLAS || {};
  window.PLANTILLAS['charra-negro-oro'] = {
    nombre: 'Charra Negro y Oro', defaults, secciones,
    vaciar: ['lugar', 'ciudad', 'nombreCompleto', 'confTelefono', 'igFestejada'],
    css: (B) => CSS.split('__B__').join(B),
    html, init, abrir, yaAbierta
  };
})();
