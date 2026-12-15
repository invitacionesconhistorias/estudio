/* Plantilla "Castillo Rosa" — basada en la invitación de Zoé */
(function () {
  const S = {"DEFS": "<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\"><defs>\n  <symbol id=\"rose\" viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-linecap=\"round\">\n    <path d=\"M24 14c-5 0-9 3.5-9 8.5S19 31 24 31s9-3.5 9-8.5\"/><path d=\"M24 18c-3 0-5 2-5 4.5s2 4.5 5 4.5 4.5-1.8 4.5-4.2-1.8-3.8-4-3.8c-1.6 0-2.6 1-2.6 2.3s1 2 2.2 2\"/>\n    <path d=\"M15 22.5c-3-1-5 1-4.5 3.5.6 3 4 5 8 5.5M33 22.5c3-1 5 1 4.5 3.5-.6 3-4 5-8 5.5\"/><path d=\"M24 31v12\"/>\n    <path d=\"M24 38c-3-3-7-3-9-1 3 2 6 2 9 1zM24 36c3-3 7-3.5 9-1.5-3 2-6 2.2-9 1.5z\" fill=\"currentColor\" fill-opacity=\".25\"/></g></symbol>\n  <symbol id=\"crown\" viewBox=\"0 0 64 44\"><path d=\"M6 36L2 10l16 12L32 2l14 20 16-12-4 26z\" fill=\"currentColor\"/><rect x=\"6\" y=\"37\" width=\"52\" height=\"5\" rx=\"2\" fill=\"currentColor\"/></symbol>\n  <symbol id=\"ornS\" viewBox=\"0 0 190 26\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"><path d=\"M4 13h68M118 13h68\"/><path d=\"M72 13c8-9 18-9 23 0 5-9 15-9 23 0-8 9-18 9-23 0-5 9-15 9-23 0z\"/></g><path d=\"M95 7l3 6-3 6-3-6z\" fill=\"currentColor\"/></symbol>\n</defs></svg>\n", "PIN": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><path d=\"M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z\"/><circle cx=\"12\" cy=\"9.5\" r=\"2.5\"/></svg>", "CAL": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg>", "WA": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z\"/></svg>", "IG_BRAND": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><circle cx=\"17.4\" cy=\"6.6\" r=\"1\" fill=\"currentColor\"/></svg>", "WA_BRAND": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z\"/></svg>"};
  const CSS = "\n@font-face{font-family:'Amoresa';src:url(__B__../_fuentes/e4ae6d8ef0.woff2) format('woff2');font-display:swap}\n@font-face{font-family:'Cinzel';src:url(__B__../_fuentes/38ed5e8510.woff2) format('woff2');font-display:swap}\n@font-face{font-family:'Cormorant Garamond';src:url(__B__../_fuentes/efeea72c7a.woff2) format('woff2');font-style:normal;font-display:swap}\n@font-face{font-family:'Cormorant Garamond';src:url(__B__../_fuentes/9b8a16c996.woff2) format('woff2');font-style:italic;font-display:swap}\n@font-face{font-family:'Playfair Display';src:url(__B__../_fuentes/90476fd147.woff2) format('woff2');font-display:swap}\n:root{--bg:#fbf3ef;--bg2:#f4e2dc;--rosa:#e3b7b2;--rosa2:#c98f8c;--champ:#ecd9bd;--oro:#b8894a;--oro-cla:#dcbc84;--texto:#5b3f45;--suave:#8a6a6f;--script:'Amoresa','Great Vibes',cursive}\n*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{background:var(--bg);color:var(--texto);font-family:'Cormorant Garamond',Georgia,serif;overflow-x:hidden}\nbody.locked{overflow:hidden;height:100%}\nimg{display:block;max-width:100%}\n\n/* ===== PORTADA: REJA DORADA ===== */\n#cover{position:fixed;inset:0;z-index:100;overflow:hidden;background:#f3d9d2;cursor:pointer;transition:opacity 1s ease, visibility 1s ease}\n#cover.gone{opacity:0;visibility:hidden;pointer-events:none}\n.stage{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100vw, calc(100vh * 0.5628));height:max(100vh, calc(100vw * 1.7768));\n  container-type:inline-size;perspective:1800px;animation:breathe 10s ease-in-out infinite;transform-origin:50% 60%}\n@supports (height:100svh){.stage{width:max(100vw, calc(100svh * 0.5628));height:max(100svh, calc(100vw * 1.7768))}}\n.stage>img{width:100%;height:100%;object-fit:cover}\n@keyframes breathe{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.02)}}\n#cover.opening .stage{animation:none;transform:translate(-50%,-50%) scale(1.03);transition:transform 1.6s ease}\n#cover.zoom .stage{transform:translate(-50%,-50%) scale(2.7);transition:transform 1.4s cubic-bezier(.55,0,.35,1)}\n.behind{position:absolute;left:26.35%;top:32.30%;width:49.31%;height:43.54%;opacity:0;transition:opacity .6s ease;background:url(__B__assets/arco.webp) center/100% 100% no-repeat;filter:drop-shadow(0 0 3cqw rgba(255,240,215,.9))}\n#cover.opening .behind{opacity:1}\n.door{position:absolute;top:32.30%;height:43.54%;transition:transform 2.1s cubic-bezier(.6,.04,.3,1) .3s, filter 2.1s ease .3s}\n.door.l{left:26.35%;width:24.45%;transform-origin:left center;background:url(__B__assets/reja-izq.webp) center/100% 100% no-repeat}\n.door.r{left:50.80%;width:24.87%;transform-origin:right center;background:url(__B__assets/reja-der.webp) center/100% 100% no-repeat}\n#cover.opening .door.l{transform:rotateY(-82deg);filter:brightness(.9)}\n#cover.opening .door.r{transform:rotateY(82deg);filter:brightness(.9)}\n.lock{position:absolute;left:50.8%;top:67.3%;width:14%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;\n  background:radial-gradient(circle, rgba(255,235,235,.85) 0%, rgba(255,190,190,.3) 40%, rgba(255,190,190,0) 70%);mix-blend-mode:screen;animation:pulse 2.4s ease-in-out infinite}\n@keyframes pulse{0%,100%{opacity:.35;transform:translate(-50%,-50%) scale(.85)}50%{opacity:1;transform:translate(-50%,-50%) scale(1.1)}}\n#cover.opening .lock{animation:burst .9s ease-out forwards}\n@keyframes burst{0%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-50%) scale(4)}}\n.lamp{position:absolute;width:9%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;mix-blend-mode:screen;\n  background:radial-gradient(circle, rgba(255,226,150,.9) 0%, rgba(255,200,110,.35) 35%, rgba(255,200,110,0) 70%);animation:flick 1.8s ease-in-out infinite}\n@keyframes flick{0%,100%{opacity:.55}30%{opacity:.95}55%{opacity:.7}75%{opacity:1}}\n.cname{position:absolute;left:50%;top:77.2%;transform:translateX(-50%);white-space:nowrap;text-align:center;pointer-events:none}\n.cname b{display:block;font-family:var(--script);font-weight:normal;font-size:15cqw;line-height:1.25;padding-top:.1em;color:#b0716c;text-shadow:0 0 1.2cqw #fff,0 0 3cqw #fff8f0,0 0 5cqw rgba(255,248,240,.9)}\n.cname i{display:block;font-style:normal;font-family:'Cinzel',serif;letter-spacing:.32em;font-size:3cqw;color:#9a6a52;margin-top:-1.2cqw;text-shadow:0 0 1cqw #fff,0 0 2.5cqw #fff8f0}\n.tap{position:absolute;left:50%;top:91.5%;transform:translateX(-50%);white-space:nowrap;font-family:'Cinzel',serif;letter-spacing:.24em;font-size:13px;font-size:3cqw;\n  color:#fff7ef;padding:.6em 1.3em;border-radius:40px;background:rgba(170,110,105,.82);border:1px solid rgba(255,240,225,.85);animation:glow 2.4s ease-in-out infinite}\n@keyframes glow{0%,100%{box-shadow:0 0 10px rgba(255,225,200,.35)}50%{box-shadow:0 0 26px rgba(255,225,200,.9)}}\n#cover.opening .tap,#cover.opening .cname{opacity:0;animation:none;transition:opacity .3s}\n.flash{position:absolute;inset:0;background:radial-gradient(circle at 50% 60%, #fffaf3 0%, #f7e2d6 50%, #f0cfc6 100%);opacity:0;pointer-events:none;transition:opacity 1s ease}\n#cover.zoom .flash{opacity:1}\n.spark{position:absolute;pointer-events:none;color:#fffaf0;text-shadow:0 0 6px #ffe6c8,0 0 14px #f5c6a8;line-height:1;animation:tw var(--d,2.6s) ease-in-out infinite;animation-delay:var(--dl,0s);transform:translate(-50%,-50%)}\n@keyframes tw{0%,100%{opacity:0;transform:translate(-50%,-50%) scale(.4) rotate(0)}50%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(45deg)}}\n\n/* pétalos y brillo */\n#fx{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden;opacity:0;transition:opacity 2s ease}\n#fx.show{opacity:1}\n.pet{position:absolute;top:-20px;border-radius:70% 0 70% 0;background:linear-gradient(135deg,#f6d0cc,#e7aaa6);opacity:.85;animation:fallp linear infinite}\n@keyframes fallp{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(var(--dx,40px),110vh) rotate(540deg)}}\n.dust{position:absolute;top:-10px;border-radius:50%;background:#fff1cf;box-shadow:0 0 6px 2px rgba(230,190,120,.6);animation:fall linear infinite}\n@keyframes fall{to{transform:translate(var(--dx,20px),110vh)}}\n\n/* ===== CONTENIDO ===== */\n#content{opacity:0;transition:opacity 1.4s ease;background:linear-gradient(180deg,#fbf3ef 0%,#f6e5df 30%,#fbf3ef 60%,#f4e2dc 100%)}\n#content.show{opacity:1}\n.panel{position:relative;line-height:0;container-type:inline-size;overflow:hidden;max-width:560px;margin:0 auto}\n.panel>img{width:100%;height:auto}\n.panel.fade::before,.panel.fade::after{content:'';position:absolute;left:0;right:0;height:10%;z-index:1;pointer-events:none}\n.panel.fade::before{top:0;background:linear-gradient(to bottom,var(--bg),rgba(251,243,239,0))}\n.panel.fade::after{bottom:0;background:linear-gradient(to top,var(--bg),rgba(251,243,239,0))}\n.ov{position:absolute;line-height:normal}\n#hero{max-width:none}\n@media (min-width:561px){#hero{max-width:560px}}\n\nsection.sec{position:relative;padding:3.6rem 1.5rem;text-align:center;max-width:560px;margin:0 auto}\n.kicker{font-family:'Cinzel',serif;letter-spacing:.32em;font-size:.76rem;color:var(--oro);margin-bottom:.8rem}\n.title{font-family:'Cinzel',serif;font-weight:400;letter-spacing:.2em;font-size:1.3rem;color:var(--texto);line-height:1.5}\n.script{font-family:var(--script);font-weight:normal;color:var(--rosa2);font-size:3.1rem;line-height:1.3;padding-top:.1em}\n.orn{display:block;width:190px;height:26px;margin:.6rem auto 1.4rem;color:var(--oro)}\n.lead{font-size:1.28rem;line-height:1.7}\n.card{position:relative;background:linear-gradient(160deg,rgba(255,255,255,.85),rgba(250,236,230,.85));border:1px solid rgba(184,137,74,.45);border-radius:8px;padding:2.4rem 1.5rem;box-shadow:0 16px 36px rgba(150,95,90,.16)}\n.card::before{content:'';position:absolute;inset:7px;border:1px solid rgba(184,137,74,.25);border-radius:5px;pointer-events:none}\n.card .rc{position:absolute;width:44px;height:44px;color:var(--oro);opacity:.9}\n.card .rc.tl{top:-16px;left:-12px}.card .rc.br{bottom:-16px;right:-12px;transform:rotate(180deg)}\n.btn{display:inline-flex;align-items:center;gap:.55rem;margin-top:1.1rem;padding:.85rem 1.9rem;border-radius:40px;border:1px solid rgba(255,250,240,.7);cursor:pointer;\n  background:linear-gradient(135deg,#e8c99a,#b8894a);color:#fff;text-decoration:none;font-family:'Cinzel',serif;font-weight:600;letter-spacing:.1em;font-size:.84rem;box-shadow:0 10px 22px rgba(150,100,60,.28);text-shadow:0 1px 2px rgba(110,70,30,.35)}\n.btn:active{transform:scale(.97)}\n.btn:focus-visible{outline:2px solid var(--oro);outline-offset:3px}\n.btn svg{width:18px;height:18px;flex-shrink:0}\n\n/* frase sobre foto */\n.frasep{padding-top:20cqw;background:linear-gradient(180deg,var(--bg) 0%,#eef0f6 45%,#cfe2f3 100%)}\n.frasep>img{-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 14%);mask-image:linear-gradient(to bottom,transparent 0,#000 14%)}\n.frase-ov{left:0;right:0;top:2cqw;text-align:center;white-space:nowrap}\n.frase-ov .k{font-family:'Cinzel',serif;letter-spacing:.34em;font-size:3.2cqw;color:var(--oro)}\n.frase-ov .s{font-family:var(--script);font-size:8.4cqw;line-height:1.3;padding-top:.1em;color:var(--rosa2)}\n.phrase p{font-size:1.32rem;line-height:1.75;font-style:italic}\n.phrase p+p{margin-top:.8rem}\n.fl{opacity:0;filter:blur(5px);transform:translateY(10px);transition:opacity 1.2s ease, filter 1.2s ease, transform 1.2s ease}\n.fl.in{opacity:1;filter:none;transform:none}\n\n/* detalles */\n.info-label{font-family:'Cinzel',serif;font-size:.78rem;letter-spacing:.22em;color:var(--oro);margin:1.3rem 0 .35rem}\n.info-text{font-size:1.32rem;line-height:1.45}\n.info-text strong{color:var(--rosa2);font-weight:600}\n\n/* calendario + conteo sobre foto */\n.calpanel{padding-bottom:40cqw;background:var(--bg)}\n.calpanel::before{content:'';position:absolute;left:0;right:0;top:0;height:8%;background:linear-gradient(to bottom,var(--bg),rgba(251,243,239,0));pointer-events:none}\n.calpanel::after{content:'';position:absolute;left:0;right:0;bottom:0;height:52cqw;background:linear-gradient(to bottom,rgba(251,243,239,0) 0%,rgba(251,243,239,.92) 42%,var(--bg) 70%);pointer-events:none}\n\n.calcard{left:12%;right:12%;top:6cqw;z-index:2;padding:3cqw 3.6cqw 2.8cqw;background:rgba(255,255,255,.7);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border:1px solid rgba(184,137,74,.5);border-radius:4cqw;text-align:center;box-shadow:0 10px 26px rgba(150,95,90,.18)}\n.calcard h3{font-family:'Cinzel',serif;font-weight:400;letter-spacing:.3em;font-size:3.8cqw;color:var(--texto)}\n.calcard .sub{font-family:var(--script);font-size:6cqw;color:var(--rosa2);line-height:1.3;margin:0 0 1.6cqw;padding-top:.1em}\n.cg{display:grid;grid-template-columns:repeat(7,1fr);row-gap:1cqw}\n.cg .h{font-family:'Cinzel',serif;font-size:2.6cqw;color:var(--oro);padding-bottom:1cqw}\n.cg .d{font-family:'Playfair Display',serif;font-size:3.3cqw;color:var(--texto);height:4.8cqw;display:flex;align-items:center;justify-content:center;position:relative}\n.cg .d.hl{color:var(--rosa2);font-weight:600}\n.cg .d.hl svg.c{position:absolute;left:50%;top:50%;width:7.6cqw;height:7.6cqw;transform:translate(-50%,-50%) rotate(-90deg);overflow:visible}\n.cg .d.hl circle{fill:none;stroke:var(--oro);stroke-width:1.8;stroke-dasharray:101;stroke-dashoffset:101;transition:stroke-dashoffset 1.6s ease .3s}\n.calcard.in .d.hl circle{stroke-dashoffset:0}\n.cg .d.hl svg.k{position:absolute;left:50%;top:-3cqw;width:4.4cqw;height:3cqw;z-index:1;transform:translateX(-50%);color:var(--oro);filter:drop-shadow(0 0 3px rgba(255,230,180,.9))}\n.calbtn{display:inline-flex;align-items:center;gap:1.6cqw;margin-top:2cqw;padding:1.5cqw 4cqw;border-radius:40px;border:none;background:linear-gradient(135deg,#e8c99a,#b8894a);color:#fff;\n  font-family:'Cinzel',serif;font-weight:600;font-size:2.5cqw;letter-spacing:.14em;cursor:pointer}\n.calbtn svg{width:3.4cqw;height:3.4cqw}\n.cdwrap{left:4%;right:4%;bottom:5cqw;z-index:2;text-align:center}\n.cdwrap .k{font-family:var(--script);font-size:8cqw;color:var(--rosa2);line-height:1.3;padding-top:.1em;margin-bottom:2cqw}\n.cd{display:flex;justify-content:center;gap:2.6cqw}\n.cd-box{width:19cqw;padding:3.4cqw 0 2.6cqw;border:1px solid rgba(184,137,74,.55);border-radius:3cqw;background:rgba(255,255,255,.72);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);box-shadow:0 8px 20px rgba(150,95,90,.14)}\n.cd-num{font-family:'Playfair Display',serif;font-size:8cqw;color:var(--texto);line-height:1.1}\n.cd-lbl{font-family:'Cinzel',serif;font-size:2.4cqw;letter-spacing:.14em;color:var(--oro);margin-top:1cqw}\n\n/* galería */\n.gal{position:relative;margin-top:.6rem}\n.gal-track{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 14% 14px;scrollbar-width:none}\n.gal-track::-webkit-scrollbar{display:none}\n.gal-item{flex:0 0 72%;scroll-snap-align:center;aspect-ratio:4/5;border-radius:10px;overflow:hidden;border:4px solid #fff;box-shadow:0 0 0 1px rgba(184,137,74,.5),0 12px 26px rgba(150,95,90,.25);cursor:zoom-in;background:#f1dcd6}\n.gal-item img{width:100%;height:100%;object-fit:cover}\n.gal-nav{position:absolute;top:45%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;border:1px solid rgba(184,137,74,.7);background:rgba(255,255,255,.9);color:var(--oro);font-size:1.5rem;cursor:pointer;z-index:2;line-height:1}\n.gal-prev{left:6px}.gal-next{right:6px}\n.gal-dots{display:flex;justify-content:center;gap:6px;margin-top:.4rem}\n.gal-dots span{width:7px;height:7px;border-radius:50%;background:rgba(184,137,74,.35);transition:all .3s}\n.gal-dots span.on{background:var(--oro);width:18px;border-radius:4px}\n.lb{position:fixed;inset:0;z-index:210;background:rgba(60,35,40,.92);display:none;align-items:center;justify-content:center;padding:1rem}\n.lb.open{display:flex}\n.lb img{max-width:100%;max-height:86vh;border-radius:8px;border:3px solid #fff}\n.lb-x,.lb-nav{position:absolute;border:none;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;cursor:pointer}\n.lb-x{top:14px;right:16px;width:42px;height:42px;font-size:1.7rem}\n.lb-nav{top:50%;transform:translateY(-50%);width:44px;height:44px;font-size:1.7rem}\n.lb-prev{left:8px}.lb-next{right:8px}\n\n/* confirmación */\n.rsvpbg{position:relative;background:linear-gradient(to bottom,var(--bg) 0,rgba(251,243,239,0) 70px),url(__B__assets/fondo-saten.webp) center/cover no-repeat;max-width:560px;margin:0 auto}\n.rsvpbg .script{color:#a5605e;text-shadow:0 0 14px rgba(255,255,255,.8)}\n.rsvpbg .conf-label,.rsvpbg .kicker{color:#9a6a3a}\n.conf-form{width:100%;max-width:340px;margin:1rem auto 0;text-align:left}\n.conf-label{display:block;font-family:'Cinzel',serif;letter-spacing:.12em;font-size:.76rem;color:var(--oro);margin:1rem 0 .4rem}\n.conf-input{width:100%;padding:.75rem .9rem;border:1px solid rgba(184,137,74,.45);border-radius:10px;background:#fff;font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:var(--texto)}\n.conf-input:focus{outline:none;border-color:var(--oro);box-shadow:0 0 0 3px rgba(184,137,74,.2)}\n.conf-textarea{min-height:84px;resize:vertical}\nselect.conf-input{appearance:none;-webkit-appearance:none;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23b8894a' stroke-width='1.6'/%3E%3C/svg%3E\") no-repeat right .9rem center}\n.opt-row{display:flex;gap:.6rem}\n.opt{flex:1;padding:.7rem .4rem;border-radius:10px;border:1px solid rgba(184,137,74,.45);background:#fff;cursor:pointer;font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:var(--texto)}\n.opt.sel{background:linear-gradient(135deg,#e8c99a,#b8894a);color:#fff;font-weight:600;border-color:var(--oro)}\n.conf-msg{min-height:1.2rem;margin-top:.6rem;font-style:italic;color:var(--rosa2);text-align:center}\n.conf-send{width:100%;justify-content:center;margin-top:.6rem}\n\n/* cierre */\n.closing2{padding:3.6rem 1.5rem 3.4rem;background:radial-gradient(ellipse at 50% 30%,#fffaf6 0%,rgba(255,250,246,0) 60%),linear-gradient(180deg,#f7e6e0,#f3dcd5 60%,#f7e6e0);max-width:560px}\n.ccrown{display:block;width:44px;height:30px;margin:0 auto .2rem;color:var(--oro);filter:drop-shadow(0 0 6px rgba(255,230,180,.8))}\n.closing2 .te{font-family:var(--script);font-size:4.4rem;line-height:1.2;color:var(--rosa2);padding-top:.1em}\n.closing2 .orn{margin:.2rem auto 1.6rem}\n.arch{position:relative;width:80%;margin:0 auto;padding:7px;background:#fff;border-radius:999px 999px 14px 14px;box-shadow:0 0 0 1px rgba(184,137,74,.55),0 0 0 7px rgba(255,255,255,.55),0 0 0 8px rgba(184,137,74,.35),0 20px 40px rgba(150,95,90,.25)}\n.arch img{width:100%;border-radius:999px 999px 9px 9px;aspect-ratio:3/4;object-fit:cover;object-position:50% 30%}\n.closing2 .gr{font-size:1.35rem;font-style:italic;line-height:1.5;margin:1.6rem 0 .4rem}\n.closing2 .firma{font-family:var(--script);font-size:3.4rem;line-height:1.25;color:var(--oro);padding-top:.1em}\n\n/* marca (pequeño) */\n.brand{background:linear-gradient(135deg,#5b3f45,#7a565c);color:#f7e8e3;text-align:center;padding:1.1rem 1rem 1.3rem}\n.brand small{display:block;font-family:'Cinzel',serif;letter-spacing:.25em;font-size:.58rem;opacity:.85}\n.brand .bname{font-family:var(--script);font-size:1.55rem;color:#f3d9b0;margin:.35rem 0 .55rem;line-height:1.2}\n.brand-links{display:flex;justify-content:center;gap:.8rem}\n.brand-links a{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid rgba(243,217,176,.6);color:#f3d9b0}\n.brand-links svg{width:18px;height:18px}\n\n/* música */\n#musicBar{position:fixed;right:16px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:90;opacity:0;pointer-events:none;transition:opacity .8s ease}\n#musicBar.show{opacity:1;pointer-events:auto}\n#musicBar .mbtn{width:52px;height:52px;border-radius:50%;border:1px solid rgba(255,250,240,.9);cursor:pointer;background:linear-gradient(135deg,#e8c99a,#b8894a);color:#fff;font-weight:700;font-size:1.05rem;box-shadow:0 8px 22px rgba(120,70,60,.35);display:flex;align-items:center;justify-content:center}\n#yt{position:absolute;width:1px;height:1px;left:-9999px;top:0}\n\n.reveal{opacity:0;transform:translateY(20px);transition:opacity 1s ease, transform 1s ease}\n.reveal.in{opacity:1;transform:none}\n@media (prefers-reduced-motion: reduce){.stage,.lock,.tap,.spark,.lamp{animation:none!important}#fx{display:none}.reveal,.fl{opacity:1;transform:none;filter:none}}\n" + `
#hero{position:relative}
.hero-txt{position:absolute;left:0;right:0;top:5%;z-index:2;text-align:center;line-height:normal;pointer-events:none}
.hero-txt svg{width:13cqw;height:9cqw;color:#e8c99a;filter:drop-shadow(0 1px 3px rgba(120,70,40,.5))}
.hero-txt .hk{font-family:var(--script);font-size:9cqw;color:#f3dfb7;text-shadow:0 2px 8px rgba(90,50,30,.55);line-height:1.2}
.hero-txt .hn{font-family:var(--script);font-size:17cqw;line-height:1.2;color:#f6e6c8;text-shadow:0 3px 14px rgba(90,50,30,.6),0 0 2px rgba(90,50,30,.4);white-space:nowrap}
`;

  const defaults = {
    nombre: 'Isabella',
    evento: 'Mis XV Años',
    fotoPrincipal: '',
    fraseTitulo: 'Un cuento\nde hadas real',
    frase: 'Desde niña soñé con este momento: un vestido de princesa, una noche llena de luz y las personas que más quiero a mi lado.\n\nHoy ese sueño se hace realidad. Cumplo quince años y le doy gracias a Dios y a mi familia por cada paso que me trajo hasta aquí.\n\nMe encantaría que fueras parte de esta noche mágica, porque los cuentos más bonitos se escriben junto a quienes amamos.',
    fotoPanel1: '',
    fecha: '2027-12-04T19:00',
    zona: 'America/Chicago',
    lugar: 'Salón de eventos',
    direccion: 'Dirección del lugar',
    maps: '',
    fotoCalendario: '',
    calSub: 'Una noche de cuento',
    faltanTexto: 'Faltan para el gran día',
    mostrarGaleria: true,
    galTitulo: 'Momentos mágicos',
    galKicker: 'Mi sesión de XV',
    galeria: ['', '', '', '', '', ''],
    fotoPanel2: '',
    confTexto: 'Tu presencia hará este cuento aún más especial.',
    confPersonas: true,
    confTelefono: '',
    teEspero: '¡Te espero!',
    fotoCierre: '',
    cierreTxt: 'Gracias por ser parte de\nmi cuento de hadas',
    cancion: 'https://www.youtube.com/watch?v=obBXhTwFsKQ'
  };

  const secciones = [
    { titulo: 'Portada y nombre', icono: '🏰', ancla: '#hero', campos: [
      { k: 'nombre', label: 'Nombre', tipo: 'texto', req: true },
      { k: 'evento', label: 'Tipo de evento', tipo: 'texto' },
      { k: 'fotoPrincipal', label: 'Foto principal (vertical)', tipo: 'foto', ayuda: 'El nombre se escribe solo arriba de la foto' }
    ] },
    { titulo: 'Mensaje', icono: '💌', ancla: '.phrase', campos: [
      { k: 'fraseTitulo', label: 'Título', tipo: 'parrafo' },
      { k: 'frase', label: 'Mensaje', tipo: 'parrafo', ayuda: 'Dejá un renglón vacío para separar párrafos' },
      { k: 'fotoPanel1', label: 'Foto después del mensaje (horizontal)', tipo: 'foto' }
    ] },
    { titulo: 'Fecha y lugar', icono: '📍', ancla: '.info-label', campos: [
      { k: 'fecha', label: 'Fecha y hora de inicio', tipo: 'fechahora', req: true },
      { k: 'zona', label: 'País del evento (para la cuenta regresiva)', tipo: 'zona' },
      { k: 'lugar', label: 'Nombre del lugar', tipo: 'texto' },
      { k: 'direccion', label: 'Dirección', tipo: 'parrafo' },
      { k: 'maps', label: 'Link de Google Maps', tipo: 'link' }
    ] },
    { titulo: 'Calendario y cuenta regresiva', icono: '🗓️', ancla: '.calcard', campos: [
      { k: 'fotoCalendario', label: 'Foto de fondo (vertical)', tipo: 'foto', ayuda: 'El mes y el día marcado con corona salen solos de la fecha' },
      { k: 'calSub', label: 'Frase del calendario', tipo: 'texto' },
      { k: 'faltanTexto', label: 'Texto de la cuenta regresiva', tipo: 'texto' }
    ] },
    { titulo: 'Música', icono: '🎵', campos: [
      { k: 'cancion', label: 'Link de la canción en YouTube', tipo: 'link' }
    ] },
    { titulo: 'Galería de fotos', icono: '📸', toggle: 'mostrarGaleria', ancla: '.gal', campos: [
      { k: 'galKicker', label: 'Título pequeño', tipo: 'texto' },
      { k: 'galTitulo', label: 'Título', tipo: 'texto' },
      { k: 'galeria', label: 'Fotos (hasta 6)', tipo: 'fotos', n: 6 },
      { k: 'fotoPanel2', label: 'Foto después de la galería (horizontal)', tipo: 'foto' }
    ] },
    { titulo: 'Confirmación de asistencia', icono: '✅', ancla: '.conf-form', campos: [
      { k: 'confTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'confPersonas', label: 'Preguntar cuántas personas asisten', tipo: 'si-no' },
      { k: 'confTelefono', label: 'WhatsApp que recibe las confirmaciones', tipo: 'texto', ayuda: 'Con código de país, ej.: +1 872 220 7110' }
    ] },
    { titulo: 'Cierre', icono: '♥', ancla: '.arch', campos: [
      { k: 'teEspero', label: 'Despedida', tipo: 'texto' },
      { k: 'fotoCierre', label: 'Foto de cierre (vertical)', tipo: 'foto' },
      { k: 'cierreTxt', label: 'Agradecimiento', tipo: 'parrafo' }
    ] }
  ];

  function html(d, B) {
    const F = window.F;
    const dia = +F.dia(d.fecha);
    const cal = F.semanas(d.fecha).flat().map((n) => n == null ? '<div class="d"></div>' : n === dia
      ? `<div class="d hl"><svg class="k"><use href="#crown"/></svg><svg class="c" viewBox="0 0 36 36"><circle cx="18" cy="18" r="16"/></svg><span>${n}</span></div>`
      : `<div class="d">${n}</div>`).join('');
    const gal = (d.galeria || []).filter(Boolean).map((u) => `<div class="gal-item"><img src="${F.url(u)}" alt=""></div>`).join('');
    const m = d.marca || {};
    const panel = (u, cls) => u ? `<div class="panel ${cls || ''}"><img src="${F.url(u)}" alt=""></div>` : '';
    return `
${S.DEFS}
<div id="cover" onclick="openInv()" role="button" tabindex="0" aria-label="Toca para abrir la invitación">
  <div class="stage" id="stage">
    <img src="${B}assets/portada.webp" alt="">
    <div class="behind"></div>
    <div class="door l"></div><div class="door r"></div>
    <div class="lock"></div>
    <div class="lamp" style="left:13.3%;top:82.4%"></div><div class="lamp" style="left:87.1%;top:82.4%"></div>
    <div class="lamp" style="left:29.4%;top:74.6%;width:6%"></div><div class="lamp" style="left:72.6%;top:74.6%;width:6%"></div>
    <div class="cname"><b>${F.esc(d.nombre)}</b><i>${F.esc((d.evento || '').toUpperCase())}</i></div>
    <div class="tap">TOCA PARA ABRIR</div>
    <div class="flash"></div>
  </div>
</div>
<div id="fx"></div>

<main id="content">
  <div class="panel" id="hero">
    <img src="${F.foto(d.fotoPrincipal, B)}" alt="">
    <div class="hero-txt"><svg><use href="#crown"/></svg><div class="hk">${F.esc(d.evento)}</div><div class="hn" data-ajustar>${F.esc(d.nombre)}</div></div>
  </div>

  <section class="sec" style="padding-top:2.6rem;padding-bottom:1.6rem">
    <div class="card phrase">
      <svg class="rc tl"><use href="#rose"/></svg><svg class="rc br"><use href="#rose"/></svg>
      <p class="script fl" style="font-size:2.7rem;line-height:1.2">${F.br(d.fraseTitulo)}</p>
      <svg class="orn" style="margin-bottom:1rem"><use href="#ornS"/></svg>
      ${F.parrafos(d.frase, 'fl')}
    </div>
  </section>
  ${panel(d.fotoPanel1, 'fade')}

  <section class="sec reveal" style="padding-top:1rem">
    <div class="card">
      <svg class="rc tl"><use href="#rose"/></svg><svg class="rc br"><use href="#rose"/></svg>
      <p class="kicker">LA CELEBRACIÓN</p>
      <h2 class="title">${F.esc((d.evento || '').toUpperCase())}</h2>
      <svg class="orn"><use href="#ornS"/></svg>
      <p class="info-label">FECHA</p>
      <p class="info-text"><strong>${F.diaSemana(d.fecha)} ${F.dia(d.fecha)} de ${F.mes(d.fecha).toLowerCase()}</strong><br>${F.anio(d.fecha)}</p>
      <p class="info-label">HORA</p>
      <p class="info-text">${F.esc(F.hora(d.fecha))}</p>
      <p class="info-label">LUGAR</p>
      <p class="info-text">${d.lugar ? `<strong>${F.esc(d.lugar)}</strong><br>` : ''}${F.br(d.direccion)}</p>
      ${d.maps ? `<a class="btn" href="${F.url(d.maps)}" target="_blank" rel="noopener">${S.PIN}VER UBICACIÓN</a>` : ''}
    </div>
  </section>

  <div class="panel calpanel">
    <img src="${F.foto(d.fotoCalendario, B)}" alt="">
    <div class="ov calcard" id="calcard">
      <h3>${F.mes(d.fecha).toUpperCase()} ${F.anio(d.fecha)}</h3>
      <p class="sub">${F.esc(d.calSub)}</p>
      <div class="cg"><div class="h">L</div><div class="h">M</div><div class="h">M</div><div class="h">J</div><div class="h">V</div><div class="h">S</div><div class="h">D</div>${cal}</div>
      <button class="calbtn" onclick="agregarCalendario()">${S.CAL}AGENDAR LA FECHA</button>
    </div>
    <div class="ov cdwrap">
      <div class="k">${F.esc(d.faltanTexto)}</div>
      <div class="cd">
        <div class="cd-box"><div class="cd-num" id="cd-d">0</div><div class="cd-lbl">DÍAS</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-h">00</div><div class="cd-lbl">HORAS</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-m">00</div><div class="cd-lbl">MIN</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-s">00</div><div class="cd-lbl">SEG</div></div>
      </div>
    </div>
  </div>

  ${d.mostrarGaleria && gal ? `
  <section class="sec reveal" style="padding-left:0;padding-right:0">
    <p class="kicker">${F.esc((d.galKicker || '').toUpperCase())}</p>
    <p class="script">${F.esc(d.galTitulo)}</p>
    <svg class="orn"><use href="#ornS"/></svg>
    <div class="gal">
      <button class="gal-nav gal-prev" onclick="crGal(-1)" aria-label="Foto anterior">‹</button>
      <div class="gal-track" id="galTrack">${gal}</div>
      <button class="gal-nav gal-next" onclick="crGal(1)" aria-label="Foto siguiente">›</button>
    </div>
    <div class="gal-dots" id="galDots"></div>
  </section>` : ''}
  ${d.mostrarGaleria ? panel(d.fotoPanel2, 'fade') : ''}

  <div class="rsvpbg">
  <section class="sec reveal" style="padding-top:5.5rem;padding-bottom:6.5rem">
    <p class="kicker">R.S.V.P.</p>
    <p class="script">Confirma tu asistencia</p>
    <svg class="orn"><use href="#ornS"/></svg>
    <p class="lead">${F.br(d.confTexto)}</p>
    <div class="conf-form">
      <label class="conf-label" for="confNombre">NOMBRE</label>
      <input type="text" id="confNombre" class="conf-input" placeholder="Tu nombre y apellido" autocomplete="name">
      <label class="conf-label">¿ASISTIRÁS?</label>
      <div class="opt-row" role="radiogroup">
        <button type="button" class="opt" data-v="Sí, asistiré" onclick="crOpcion(this)">Sí, asistiré</button>
        <button type="button" class="opt" data-v="No podré asistir" onclick="crOpcion(this)">No podré</button>
      </div>
      ${d.confPersonas ? `<div id="perWrap" style="display:none">
        <label class="conf-label" for="confPersonas">NÚMERO DE PERSONAS (INCLUYÉNDOTE)</label>
        <select id="confPersonas" class="conf-input"><option value="">Selecciona…</option>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<option>${n}</option>`).join('')}</select>
      </div>` : ''}
      <label class="conf-label" for="confMensaje">MENSAJE PARA ${F.esc((d.nombre || '').toUpperCase())} (OPCIONAL)</label>
      <textarea id="confMensaje" class="conf-input conf-textarea" placeholder="Déjale unas palabras…"></textarea>
      <p class="conf-msg" id="confMsg"></p>
      <button class="btn conf-send" onclick="crConfirmar()">${S.WA}CONFIRMAR POR WHATSAPP</button>
    </div>
  </section>
  </div>

  <section class="sec closing2 reveal" id="closing">
    <div class="te">${F.esc(d.teEspero)}</div>
    <svg class="orn"><use href="#ornS"/></svg>
    <div class="arch"><img src="${F.foto(d.fotoCierre, B)}" alt=""></div>
    <p class="gr">${F.br(d.cierreTxt)}</p>
    <div class="firma">${F.esc(d.nombre)}</div>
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

<div class="lb" id="lb" onclick="if(event.target===this)crLbCerrar()">
  <button class="lb-x" onclick="crLbCerrar()" aria-label="Cerrar">×</button>
  <button class="lb-nav lb-prev" onclick="crLbPaso(-1)" aria-label="Anterior">‹</button>
  <img id="lbImg" alt="Foto de la galería">
  <button class="lb-nav lb-next" onclick="crLbPaso(1)" aria-label="Siguiente">›</button>
</div>
<div id="musicBar" data-musica><button class="mbtn" onclick="toggleMusic()" aria-label="Música"><span data-musica-icono>♪</span></button></div>`;
  }

  const $ = (id) => document.getElementById(id);
  let gen = 0, asiste = '', obs = [], galAuto = null, lbI = 0;
  const items = () => [...document.querySelectorAll('#galTrack .gal-item')];
  function chispas(el, list) {
    if (!el) return;
    list.forEach(([x, y, s, du, dl]) => { const e = document.createElement('span'); e.className = 'spark'; e.textContent = '✦'; e.style.left = x + '%'; e.style.top = y + '%'; e.style.fontSize = s + 'px'; e.style.setProperty('--d', du + 's'); e.style.setProperty('--dl', dl + 's'); el.appendChild(e); });
  }
  function galIndex() { const t = $('galTrack'); if (!t) return 0; const c = t.scrollLeft + t.clientWidth / 2; let best = 0, bd = 1e9; items().forEach((it, i) => { const dd = Math.abs(it.offsetLeft + it.offsetWidth / 2 - c); if (dd < bd) { bd = dd; best = i; } }); return best; }
  function galUpdate() { const i = galIndex(), dots = $('galDots'); if (dots) [...dots.children].forEach((x, k) => x.classList.toggle('on', k === i)); }
  window.crGal = function (dir) { const t = $('galTrack'), its = items(); if (!t || !its.length) return; const it = its[Math.min(its.length - 1, Math.max(0, galIndex() + dir))]; t.scrollTo({ left: it.offsetLeft - (t.clientWidth - it.offsetWidth) / 2, behavior: 'smooth' }); };
  window.crLbAbrir = (i) => { const its = items(); lbI = i; $('lbImg').src = its[i].querySelector('img').src; $('lb').classList.add('open'); };
  window.crLbCerrar = () => $('lb').classList.remove('open');
  window.crLbPaso = (dd) => { const n = items().length; window.crLbAbrir((lbI + dd + n) % n); };

  function init() {
    gen++; asiste = '';
    obs.forEach((o) => o.disconnect()); obs = []; clearInterval(galAuto);
    chispas($('stage'), [[40, 52, 14, 2.6, 0], [60, 55, 12, 3, .8], [44, 60, 10, 2.4, 1.2], [57, 62, 12, 2.8, .4], [50.8, 35, 14, 2.5, 1.6], [20, 12, 10, 2.7, .6], [78, 9, 12, 2.3, 1], [50.8, 40, 10, 3, 1.4], [16.5, 29, 12, 2.6, .3], [82.5, 29, 12, 2.9, 1.1]]);
    chispas($('hero'), [[48, 3, 14, 2.8, 0], [63, 33, 12, 2.6, .9], [12, 8, 12, 3, 1.4], [52, 52, 10, 2.4, .5], [86, 90, 12, 2.7, 1.2], [30, 80, 10, 2.5, .3]]);
    chispas($('closing'), [[50, 4, 14, 2.8, 0], [20, 14, 10, 2.6, .9], [80, 14, 10, 3, 1.4], [14, 50, 12, 2.7, .5], [86, 55, 12, 2.5, 1.1], [50, 93, 12, 2.9, .7]]);
    const fx = $('fx'), n = innerWidth < 600 ? 12 : 20;
    for (let i = 0; i < n; i++) { const p = document.createElement('span'); p.className = 'pet'; p.style.left = Math.random() * 100 + '%'; const f = 11 + Math.random() * 9; p.style.animationDuration = f + 's'; p.style.animationDelay = (-Math.random() * f) + 's'; p.style.setProperty('--dx', (Math.random() * 120 - 40) + 'px'); const s = 8 + Math.random() * 7; p.style.width = s + 'px'; p.style.height = s * .8 + 'px'; fx.appendChild(p); }
    for (let i = 0; i < n; i++) { const e = document.createElement('span'); e.className = 'dust'; e.style.left = Math.random() * 100 + '%'; const f = 10 + Math.random() * 10; e.style.animationDuration = f + 's'; e.style.animationDelay = (-Math.random() * f) + 's'; e.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px'); const s = 2 + Math.random() * 2.5; e.style.width = s + 'px'; e.style.height = s + 'px'; fx.appendChild(e); }
    const t = $('galTrack');
    if (t) {
      const dots = $('galDots');
      items().forEach((it, i) => { dots.appendChild(document.createElement('span')); it.addEventListener('click', () => window.crLbAbrir(i)); });
      t.addEventListener('scroll', () => { clearTimeout(t._t); t._t = setTimeout(galUpdate, 80); }); galUpdate();
      galAuto = setInterval(() => { if ($('lb').classList.contains('open')) return; if (galIndex() >= items().length - 1) t.scrollTo({ left: 0, behavior: 'smooth' }); else window.crGal(1); }, 4200);
      t.addEventListener('touchstart', () => clearInterval(galAuto), { passive: true });
    }
    const vis = (sel, th) => { const o = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { threshold: th }); document.querySelectorAll(sel).forEach((el) => o.observe(el)); obs.push(o); };
    vis('.reveal', .15); vis('#calcard', .5);
    let queue = [], busy = false;
    const run = () => { if (busy || !queue.length) return; busy = true; queue.shift().classList.add('in'); setTimeout(() => { busy = false; run(); }, 600); };
    const o2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { queue.push(e.target); o2.unobserve(e.target); run(); } }), { threshold: .3 });
    document.querySelectorAll('.fl').forEach((el) => o2.observe(el)); obs.push(o2);
  }
  function abrir() {
    const g = gen, c = $('cover'); c.classList.add('opening'); document.body.classList.add('locked');
    setTimeout(() => { if (g === gen) c.classList.add('zoom'); }, 2000);
    setTimeout(() => { if (g !== gen) return; document.body.classList.remove('locked'); window.scrollTo(0, 0); $('content').classList.add('show'); $('fx').classList.add('show'); c.classList.add('gone'); }, 3100);
  }
  function yaAbierta() {
    const c = $('cover'); c.classList.add('opening', 'zoom', 'gone');
    $('content').classList.add('show'); $('fx').classList.add('show');
    document.querySelectorAll('.reveal,.fl,#calcard').forEach((el) => el.classList.add('in'));
  }
  window.crOpcion = (b) => { document.querySelectorAll('.opt').forEach((o) => o.classList.remove('sel')); b.classList.add('sel'); asiste = b.dataset.v; const w = $('perWrap'); if (w) w.style.display = asiste.startsWith('Sí') ? 'block' : 'none'; };
  window.crConfirmar = function () {
    const d = window.DATOS, nombre = $('confNombre').value.trim(), msj = $('confMensaje').value.trim(), out = $('confMsg');
    if (!nombre) { out.textContent = 'Escribe tu nombre para confirmar.'; return; }
    if (!asiste) { out.textContent = 'Elige si asistirás o no.'; return; }
    const per = $('confPersonas') ? $('confPersonas').value : '';
    if ($('confPersonas') && asiste.startsWith('Sí') && !per) { out.textContent = 'Indica cuántas personas asistirán.'; return; }
    out.textContent = '';
    let t = `👑 Confirmación de asistencia – ${d.evento || ''} de ${d.nombre || ''}\n\nNombre: ${nombre}\nRespuesta: ${asiste}`;
    if (per && asiste.startsWith('Sí')) t += `\nPersonas: ${per}`;
    if (msj) t += `\nMensaje: ${msj}`;
    const num = String(d.confTelefono || '').replace(/\D/g, '');
    window.open(num ? `https://api.whatsapp.com/send?phone=${num}&text=${encodeURIComponent(t)}` : `https://wa.me/?text=${encodeURIComponent(t)}`, '_blank');
  };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('lb')) window.crLbCerrar(); });

  window.PLANTILLAS = window.PLANTILLAS || {};
  window.PLANTILLAS['castillo-rosa'] = {
    nombre: 'Castillo Rosa', defaults, secciones,
    vaciar: ['lugar', 'direccion', 'confTelefono'],
    css: (B) => CSS.split('__B__').join(B),
    html, init, abrir, yaAbierta
  };
})();
