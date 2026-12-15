/* Plantilla "Reina de Corazones" — basada en la invitación de María José (roja) */
(function () {
  const S = {"DEFS": "<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\"><defs>\n  <symbol id=\"pinI\" viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z\"/></symbol>\n</defs></svg>", "CAL": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg>", "CAM": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><rect x=\"3\" y=\"6\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/><path d=\"M8 6l1.5-2h5L16 6\"/></svg>", "WA": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z\"/></svg>", "IG_BRAND": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><circle cx=\"17.4\" cy=\"6.6\" r=\"1\" fill=\"currentColor\"/></svg>", "WA_BRAND": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z\"/></svg>"};
  const CSS = "\n@font-face{font-family:'Amoresa';src:url(__B__../_fuentes/f64bdf45c8.woff2) format('woff2');font-display:swap}\n@font-face{font-family:'Cinzel';src:url(__B__../_fuentes/38ed5e8510.woff2) format('woff2');font-display:swap}\n@font-face{font-family:'Cormorant Garamond';src:url(__B__../_fuentes/efeea72c7a.woff2) format('woff2');font-style:normal;font-display:swap}\n@font-face{font-family:'Cormorant Garamond';src:url(__B__../_fuentes/9b8a16c996.woff2) format('woff2');font-style:italic;font-display:swap}\n@font-face{font-family:'Playfair Display';src:url(__B__../_fuentes/5c100f259c.woff2) format('woff2');font-display:swap}\n:root{color-scheme:light only;--rojo:#b3142c;--rojo2:#7d0c1d;--negro:#140506;--oro:#d8b469;--oro2:#a9813a;--oro-cla:#f3dca0;--crema:#fbf3e6;--texto:#4a2a22;--script:'Amoresa','Great Vibes',cursive}\n*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{background:var(--negro);color:#f7ead8;font-family:'Cormorant Garamond',Georgia,serif;overflow-x:clip}\nbody.locked{overflow:hidden;height:100%}\nimg{display:block;max-width:100%}\n.gold{background:linear-gradient(180deg,#fff3c9 0%,#f0cf7c 45%,#b98a36 80%,#e9c877 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:#e6c172}\n.gold:not(.n){padding:.45em .5em .3em!important;margin:-.35em -.5em -.2em}\n\n/* ===== PORTADA ===== */\n#cover{position:fixed;inset:0;z-index:100;overflow:hidden;background:#1a0608;cursor:pointer;transition:opacity 1s ease,visibility 1s ease}\n#cover.gone{opacity:0;visibility:hidden;pointer-events:none}\n.stage{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100vw,calc(100vh * .5628));height:max(100vh,calc(100vw * 1.7768));container-type:inline-size;\n  background:url(__B__assets/fondo-camino.webp) center/cover no-repeat;transition:transform 1.5s cubic-bezier(.5,0,.3,1)}\n@supports (height:100svh){.stage{width:max(100vw,calc(100svh * .5628));height:max(100svh,calc(100vw * 1.7768))}}\n#cover.zoom .stage{transform:translate(-50%,-50%) scale(2.2);transform-origin:50% 30%}\n.seal{position:absolute;left:33.05%;top:42.22%;width:36.13%;aspect-ratio:340/364;z-index:4;animation:beat 2.2s ease-in-out infinite}\n.seal i{position:absolute;inset:0;background:url(__B__assets/sello.webp) center/100% 100% no-repeat;transition:transform 1.1s cubic-bezier(.3,.1,.3,1),opacity 1.1s ease}\n.seal i.l{clip-path:polygon(0 0,52% 0,46% 30%,54% 50%,45% 72%,50% 100%,0 100%)}\n.seal i.r{clip-path:polygon(52% 0,100% 0,100% 100%,50% 100%,45% 72%,54% 50%,46% 30%)}\n@keyframes beat{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}\n#cover.opening .seal{animation:none}\n#cover.opening .seal i.l{transform:translate(-26cqw,14cqw) rotate(-38deg);opacity:0;transition-delay:.45s}\n#cover.opening .seal i.r{transform:translate(26cqw,16cqw) rotate(34deg);opacity:0;transition-delay:.45s}\n.sglow{position:absolute;left:51.1%;top:53.1%;width:70cqw;height:70cqw;transform:translate(-50%,-50%) scale(.2);border-radius:50%;z-index:3;pointer-events:none;opacity:0;\n  background:radial-gradient(circle,rgba(255,238,190,1) 0%,rgba(255,206,120,.85) 22%,rgba(230,150,60,.35) 48%,rgba(230,150,60,0) 70%)}\n#cover.opening .sglow{animation:sg 2.6s ease forwards .2s}\n@keyframes sg{0%{opacity:0;transform:translate(-50%,-50%) scale(.2)}30%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:.75;transform:translate(-50%,-50%) scale(1.25)}}\n.lwin{position:absolute;left:18%;right:18%;top:0;height:35.9%;overflow:hidden;z-index:2;pointer-events:none}\n.letter{position:absolute;left:4%;right:4%;top:100%;height:27cqw;border-radius:1cqw;background:linear-gradient(170deg,#fffaf0,#f4e3c4);\n  box-shadow:inset 0 0 0 1cqw #fffaf0,inset 0 0 0 1.3cqw var(--oro2),0 -2cqw 6cqw rgba(0,0,0,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;\n  transition:transform 1.4s cubic-bezier(.3,.7,.25,1) 1.2s}\n#cover.opening .letter{transform:translateY(-100%)}\n.letter .k{font-family:'Cinzel',serif;letter-spacing:.3em;padding-left:.3em;font-size:2.4cqw;color:var(--oro2)}\n.letter .n{font-family:var(--script);font-size:9cqw;color:var(--rojo);line-height:1.25;padding-top:.15em}\n.letter .d{font-family:'Cinzel',serif;letter-spacing:.24em;padding-left:.24em;font-size:2.3cqw;color:var(--oro2)}\n.flash{position:absolute;inset:0;z-index:8;background:radial-gradient(circle at 50% 35%,#fffaf0,#ffe9c2 55%,#f2cf8e);opacity:0;pointer-events:none;transition:opacity .9s ease}\n#cover.zoom .flash{opacity:1}\n.tap{position:absolute;left:50%;top:91.5%;transform:translate(-50%,-50%);z-index:5;white-space:nowrap;font-family:'Cinzel',serif;font-weight:600;letter-spacing:.24em;font-size:13px;font-size:3cqw;\n  color:#fff3d6;padding:.75em 1.5em;border-radius:40px;background:rgba(90,8,20,.88);border:1px solid rgba(243,220,160,.9);animation:glowb 2.4s ease-in-out infinite}\n@keyframes glowb{0%,100%{box-shadow:0 0 10px rgba(240,200,120,.3)}50%{box-shadow:0 0 26px rgba(240,200,120,.85)}}\n#cover.opening .tap{opacity:0;animation:none;transition:opacity .3s}\n.spark{position:absolute;pointer-events:none;color:#fff6d8;text-shadow:0 0 6px #ffe2a0,0 0 14px #e8b85a;line-height:1;animation:tw var(--d,2.6s) ease-in-out infinite;animation-delay:var(--dl,0s);transform:translate(-50%,-50%);z-index:4}\n@keyframes tw{0%,100%{opacity:0;transform:translate(-50%,-50%) scale(.4) rotate(0)}50%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(45deg)}}\n.burst{position:absolute;left:51.1%;top:53.1%;pointer-events:none;color:#fff3cf;line-height:1;text-shadow:0 0 6px #ffe7b0,0 0 14px #e8c06a;z-index:6;transform:translate(-50%,-50%);opacity:0;animation:fly 1.6s cubic-bezier(.2,.7,.3,1) forwards}\n@keyframes fly{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}15%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1) rotate(180deg)}}\n\n/* ===== MÚSICA ===== */\n#yt{position:absolute;width:1px;height:1px;left:-9999px;top:0}\n#music{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:90;width:50px;height:50px;border-radius:50%;border:1px solid rgba(243,220,160,.9);display:none;align-items:center;justify-content:center;\n  background:linear-gradient(135deg,#c2213a,#6e0a18);color:#fff3d6;font-size:1.1rem;box-shadow:0 6px 18px rgba(0,0,0,.45);cursor:pointer}\n#music.show{display:flex}\n#music.playing{animation:spin 4s linear infinite}\n@keyframes spin{to{transform:rotate(360deg)}}\n\n/* ===== CONTENIDO ===== */\n#content{opacity:0;transition:opacity 1.3s ease;max-width:560px;margin:0 auto;background:var(--negro)}\n#content.show{opacity:1}\n#fx{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden;opacity:0;transition:opacity 2s ease}\n#fx.show{opacity:1}\n.pet{position:absolute;top:-20px;width:10px;height:12px;border-radius:70% 0 70% 0;background:linear-gradient(135deg,#e4324c,#8c0d20);opacity:.85;animation:fall linear infinite}\n.pet.h{width:auto;height:auto;background:none;border-radius:0;color:#d8b469;font-size:11px;line-height:1}\n@keyframes fall{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(var(--dx),108vh) rotate(var(--r))}}\n.photo{position:relative;width:100%;container-type:inline-size;overflow:hidden;line-height:0}\n.photo>img{width:100%;height:auto}\n.photo>div{line-height:1.35}\n.reveal{opacity:0;transform:translateY(34px);transition:opacity .9s ease,transform .9s ease}\n.reveal.in{opacity:1;transform:none}\n.fl{opacity:0;filter:blur(3px);transition:opacity 1.1s ease,filter 1.1s ease}\n.fl.in{opacity:1;filter:none}\n.glass{background:rgba(20,5,7,.62);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border:1px solid rgba(216,180,105,.75);box-shadow:0 2cqw 6cqw rgba(0,0,0,.45)}\n.glass::before{content:'';position:absolute;inset:1.3cqw;border:1px solid rgba(216,180,105,.35);border-radius:inherit;pointer-events:none}\n.corner{position:absolute;color:var(--oro);font-size:3.2cqw;line-height:1}\n.c1{left:2.4cqw;top:2cqw}.c2{right:2.4cqw;top:2cqw}.c3{left:2.4cqw;bottom:2cqw}.c4{right:2.4cqw;bottom:2cqw}\n.orn{display:flex;align-items:center;justify-content:center;gap:1.6cqw;color:var(--oro)}\n.orn i{display:block;width:12cqw;height:1px;background:linear-gradient(90deg,rgba(216,180,105,0),var(--oro))}\n.orn i:last-child{background:linear-gradient(270deg,rgba(216,180,105,0),var(--oro))}\n.orn b{font-size:3cqw;font-weight:normal;color:var(--rojo);text-shadow:0 0 4px rgba(0,0,0,.4)}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:.85em 1.6em;border-radius:40px;border:1px solid rgba(243,220,160,.9);cursor:pointer;text-decoration:none;\n  background:linear-gradient(135deg,#cf2a43,#7d0c1d);color:#fff6e4;font-family:'Cinzel',serif;font-weight:600;letter-spacing:.16em;font-size:.72rem;box-shadow:0 8px 20px rgba(0,0,0,.35)}\n.btn svg{width:16px;height:16px}\n\n/* hero */\n.hero::after{content:'';position:absolute;left:0;right:0;bottom:0;height:7%;background:linear-gradient(180deg,rgba(20,5,7,0),var(--negro))}\n\n/* frase */\n.frase .card{position:absolute;left:5.5%;right:5.5%;bottom:2.6%;padding:6cqw 6.4cqw 5.4cqw;border-radius:3cqw;text-align:center;z-index:2}\n.frase .t{font-family:var(--script);font-size:9.6cqw;line-height:1.2;padding-top:.1em}\n.frase .orn{margin:1.4cqw 0 2.6cqw}\n.frase p.l{font-style:italic;font-size:4.05cqw;line-height:1.5;color:#fbefdc}\n.frase p.l+p.l{margin-top:2cqw}\n.frase .f{font-family:var(--script);font-size:7.4cqw;margin-top:2.6cqw;line-height:1.2;padding-top:.1em}\n\n/* celebración */\n.cel .in{position:absolute;left:27.6%;right:27.6%;top:19.6%;height:56.4%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;z-index:2;color:var(--texto)}\n.cel .t{white-space:nowrap;font-family:var(--script);font-size:7.2cqw;color:var(--rojo);line-height:1.2;padding-top:.1em}\n.cel .orn{margin:.8cqw 0 3cqw}\n.cel .orn i{width:9cqw}\n.cel .dt{display:flex;align-items:center;justify-content:center;gap:1.8cqw}\n.cel .dt span{font-family:'Cinzel',serif;font-size:2.3cqw;letter-spacing:.12em;color:var(--oro2);border-top:1px solid rgba(169,129,58,.7);border-bottom:1px solid rgba(169,129,58,.7);padding:1cqw .2cqw;min-width:11cqw}\n.cel .dt b{font-family:'Playfair Display',serif;font-weight:400;font-size:10cqw;color:var(--rojo);line-height:1}\n.cel .yr{font-family:'Cinzel',serif;letter-spacing:.45em;padding-left:.45em;font-size:2.6cqw;color:var(--oro2);margin-top:.8cqw}\n.cel .lbl{font-family:'Cinzel',serif;letter-spacing:.24em;padding-left:.24em;font-size:2.2cqw;color:var(--oro2);margin-top:3.4cqw}\n.cel .hr{font-family:'Playfair Display',serif;font-size:4.6cqw;color:var(--rojo2);margin-top:.4cqw}\n.cel .pl{font-family:var(--script);font-size:5cqw;color:var(--rojo);line-height:1.2;margin-top:.6cqw;padding-top:.1em}\n.cel .ad{font-style:italic;font-size:3.3cqw;line-height:1.3;color:var(--texto);margin-top:.6cqw}\n.cel .btn{margin-top:3cqw;font-size:2.3cqw;padding:2cqw 3.8cqw}\n.cel .btn svg{width:3.2cqw;height:3.2cqw}\n\n/* conteo */\n.cnt .tt{position:absolute;left:0;right:0;top:34.5%;text-align:center;z-index:2}\n.cnt .tt .t{white-space:nowrap;font-family:var(--script);font-size:8cqw;line-height:1.2;padding-top:.1em;filter:drop-shadow(0 .4cqw 1.2cqw rgba(0,0,0,.85))}\n.cnt .box{position:absolute;left:11%;right:11%;top:45%;z-index:2;display:flex;justify-content:center;gap:1.6cqw;padding:4.2cqw 2cqw;border-radius:3cqw}\n.cnt .box>div{flex:1;text-align:center;position:relative;z-index:1}\n.cnt .n{font-family:'Playfair Display',serif;font-size:9.6cqw;line-height:1}\n.cnt .l{font-family:'Cinzel',serif;font-size:2.3cqw;letter-spacing:.18em;color:#fbeed6;margin-top:1.4cqw}\n.cnt .cd-d{position:absolute;left:0;right:0;top:60.5%;z-index:2;text-align:center}\n.cnt .cd-d p{display:inline-block;font-family:'Cinzel',serif;letter-spacing:.22em;padding:1cqw 3cqw 1cqw 3.6cqw;border-radius:6cqw;font-size:2.9cqw;color:#fff4dc;background:rgba(20,5,7,.55);border:1px solid rgba(216,180,105,.5)}\n.cnt .btn{display:flex;width:max-content;margin:2.6cqw auto 0;font-size:2.4cqw;padding:2cqw 4cqw}\n.cnt .btn svg{width:3.2cqw;height:3.2cqw}\n\n/* dress */\n.dress .card{position:absolute;left:7%;right:7%;bottom:2.2%;padding:4.4cqw 4cqw 4cqw;border-radius:3cqw;text-align:center;z-index:2}\n.dress .t{font-family:var(--script);font-size:9.4cqw;line-height:1.15;padding-top:.1em}\n.dress .f{font-family:'Cinzel',serif;letter-spacing:.5em;padding-left:.5em;font-size:3.4cqw;color:#fff4dc;margin-top:.4cqw}\n.dress .cols{display:flex;justify-content:center;margin-top:3.4cqw}\n.dress .col{flex:1;display:flex;flex-direction:column;align-items:center}\n.dress .col+.col{border-left:1px solid rgba(216,180,105,.45)}\n.dress .lbl{font-family:'Cinzel',serif;letter-spacing:.14em;font-size:2.1cqw;color:var(--oro-cla);line-height:1.55;min-height:6.6cqw}\n.dress .sw{display:flex;gap:4cqw;margin-top:1.8cqw}\n.dress .sw div{display:flex;flex-direction:column;align-items:center;gap:1.2cqw;font-family:'Cinzel',serif;font-size:2.1cqw;letter-spacing:.14em;color:#fbeed6}\n.dress .sw span{width:8.6cqw;height:8.6cqw;border-radius:50%;border:.5cqw solid #f3dca0;box-shadow:0 1cqw 2.4cqw rgba(0,0,0,.4)}\n\n/* sobres */\n.sob .in{position:absolute;left:10%;right:10%;top:8.5%;text-align:center;z-index:2}\n.sob .k{font-family:'Cinzel',serif;letter-spacing:.42em;padding-left:.42em;font-size:2.8cqw;color:#fff2d4;text-shadow:0 0 1.4cqw rgba(0,0,0,.8)}\n.sob .env{width:17cqw;height:11.6cqw;margin:3.4cqw auto 1.6cqw;position:relative;filter:drop-shadow(0 1.4cqw 2.6cqw rgba(0,0,0,.5));animation:flt 4s ease-in-out infinite}\n@keyframes flt{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.4cqw)}}\n.sob .env .b{position:absolute;inset:0;border-radius:.8cqw;background:linear-gradient(135deg,#c41f38,#7d0c1d)}\n.sob .env .fl2{position:absolute;left:0;right:0;top:0;height:62%;background:linear-gradient(160deg,#d63650,#8e1124);clip-path:polygon(0 0,100% 0,50% 100%)}\n.sob .env .lf{position:absolute;left:0;bottom:0;width:50%;height:72%;background:linear-gradient(90deg,#7d0c1d,#9e1328);clip-path:polygon(0 0,100% 55%,0 100%)}\n.sob .env .rt{position:absolute;right:0;bottom:0;width:50%;height:72%;background:linear-gradient(270deg,#7d0c1d,#9e1328);clip-path:polygon(100% 0,0 55%,100% 100%)}\n.sob .env .sl{position:absolute;left:50%;top:46%;width:5.4cqw;height:5.4cqw;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 35% 30%,#f9e6a8,#c99a42 60%,#8f6a24);display:flex;align-items:center;justify-content:center;color:#7d0c1d;font-size:2.8cqw;line-height:1}\n.sob .t{font-family:var(--script);font-size:11cqw;line-height:1.2;padding-top:.1em;filter:drop-shadow(0 .4cqw 1.2cqw rgba(0,0,0,.85))}\n.sob .m{font-style:italic;font-size:4.1cqw;line-height:1.5;color:#fff4e2;margin-top:1.6cqw;text-shadow:0 0 1.4cqw rgba(0,0,0,.95),0 .2cqw .6cqw rgba(0,0,0,.9)}\n\n/* confirmación */\n.sec{position:relative;padding:3.8rem 1.3rem;text-align:center}\n.rsvp{background:radial-gradient(120% 70% at 50% 0%,#5a0b18 0%,#2a0609 55%,#140506 100%)}\n.rsvp .card{position:relative;max-width:420px;margin:0 auto;padding:2.4rem 1.3rem 2rem;border-radius:16px;container-type:inline-size}\n.rsvp .k{font-family:'Cinzel',serif;letter-spacing:.34em;padding-left:.34em;font-size:.74rem;color:var(--oro)}\n.rsvp .t{font-family:var(--script);font-size:2.9rem;line-height:1.25;padding-top:.1em}\n.rsvp .orn{margin:.4rem 0 1rem}\n.rsvp .orn i{width:60px}\n.rsvp .orn b{font-size:1rem}\n.rsvp .lead{font-style:italic;font-size:1.2rem;line-height:1.55;color:#f6e6d2}\n.conf-form{width:100%;max-width:340px;margin:.6rem auto 0;text-align:left;position:relative;z-index:1}\n.conf-label{display:block;font-family:'Cinzel',serif;letter-spacing:.12em;font-size:.72rem;color:var(--oro);margin:1rem 0 .4rem}\n.conf-input{width:100%;padding:.75rem .9rem;border:1px solid rgba(216,180,105,.55);border-radius:10px;background:rgba(255,248,236,.96);font-family:'Cormorant Garamond',serif;font-size:1.12rem;color:#3a1a14}\n.conf-input:focus{outline:none;border-color:var(--oro);box-shadow:0 0 0 3px rgba(216,180,105,.25)}\n.conf-textarea{min-height:84px;resize:vertical}\n.opt-row{display:flex;gap:.6rem}\n.opt{flex:1;padding:.72rem .4rem;border-radius:10px;border:1px solid rgba(216,180,105,.55);background:rgba(255,248,236,.96);cursor:pointer;font-family:'Cormorant Garamond',serif;font-size:1.12rem;color:#3a1a14}\n.opt.sel{background:linear-gradient(135deg,#cf2a43,#7d0c1d);border-color:var(--oro);color:#fff}\n.conf-msg{min-height:1.3rem;margin-top:.6rem;text-align:center;font-style:italic;color:var(--oro-cla)}\n.conf-send{width:100%;margin-top:.5rem}\n\n/* galería */\n.gal-s{background:linear-gradient(180deg,#140506,#2a0609 50%,#140506);padding:3.6rem 0 3rem}\n.gal-s .k{font-family:'Cinzel',serif;letter-spacing:.34em;padding-left:.34em;font-size:.74rem;color:var(--oro)}\n.gal-s .t{font-family:var(--script);font-size:3rem;line-height:1.25;padding-top:.1em;margin-bottom:1rem}\n.gal{position:relative}\n.gal-track{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 14% 14px;scrollbar-width:none}\n.gal-track::-webkit-scrollbar{display:none}\n.gal-item{flex:0 0 72%;scroll-snap-align:center;aspect-ratio:4/5;overflow:hidden;border:2px solid var(--oro);border-radius:8px;box-shadow:0 12px 26px rgba(0,0,0,.5);cursor:zoom-in;background:#2a0609}\n.gal-item img{width:100%;height:100%;object-fit:cover}\n.gal-nav{position:absolute;top:45%;transform:translateY(-50%);width:38px;height:38px;border-radius:50%;border:1px solid rgba(216,180,105,.8);background:rgba(20,5,7,.85);color:var(--oro-cla);font-size:1.4rem;cursor:pointer;z-index:2;line-height:1}\n.gal-prev{left:6px}.gal-next{right:6px}\n.gal-dots{display:flex;justify-content:center;gap:6px;margin-top:.3rem}\n.gal-dots span{width:7px;height:7px;border-radius:50%;background:rgba(216,180,105,.35);transition:all .3s}\n.gal-dots span.on{background:var(--oro);width:18px;border-radius:4px}\n.lb{position:fixed;inset:0;z-index:210;background:rgba(15,3,5,.95);display:none;align-items:center;justify-content:center;padding:1rem}\n.lb.open{display:flex}\n.lb img{max-width:100%;max-height:86vh;border-radius:6px;border:2px solid var(--oro)}\n.lb-x,.lb-nav{position:absolute;border:none;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;cursor:pointer}\n.lb-x{top:14px;right:16px;width:42px;height:42px;font-size:1.7rem}\n.lb-nav{top:50%;transform:translateY(-50%);width:44px;height:44px;font-size:1.7rem}\n.lb-prev{left:8px}.lb-next{right:8px}\n\n.qrbox{margin:2.4rem 1.3rem 0;padding:2rem 1.2rem 1.8rem;border:1px solid rgba(216,180,105,.55);border-radius:16px;background:rgba(20,5,7,.5);text-align:center}\n.qrbox .qt{font-style:italic;font-size:1.12rem;line-height:1.5;color:#f6e6d2;margin:.7rem auto 1.1rem;max-width:300px}\n.qrw{position:relative;z-index:61;width:180px;height:180px;margin:0 auto 1.2rem;padding:12px;background:#fffaf0;border-radius:10px;box-shadow:0 0 0 2px var(--oro),0 10px 24px rgba(0,0,0,.45)}\n.qrw .qr{width:100%;height:100%;display:block}\n/* cierre */\n.cierre .ret{position:absolute;left:25.5%;width:49%;top:16.5%;aspect-ratio:3/4;z-index:2;border-radius:50% 50% 1.6cqw 1.6cqw/36% 36% 1.6cqw 1.6cqw;overflow:hidden;\n  border:1.1cqw solid transparent;background:linear-gradient(#000,#000) padding-box,linear-gradient(160deg,#fff1c2,#d8b469 35%,#9a7428 65%,#f3dca0) border-box;\n  box-shadow:0 0 0 .5cqw rgba(20,5,7,.5),0 0 6cqw rgba(255,214,140,.55),0 3cqw 6cqw rgba(0,0,0,.5)}\n.cierre .ret img{width:100%;height:100%;object-fit:cover;display:block}\n\n.cierre .ct{position:absolute;left:0;right:0;top:66.5%;text-align:center;z-index:2}\n.cierre .ct .t{white-space:nowrap;font-family:var(--script);font-size:9cqw;line-height:1.2;padding-top:.1em;filter:drop-shadow(0 .4cqw 1.4cqw rgba(40,10,0,.8))}\n.cierre .ct .orn{margin:1.4cqw 0 1.6cqw}\n.cierre .ct .n{font-family:'Cinzel',serif;letter-spacing:.42em;padding-left:.42em;font-size:3.6cqw;color:#fff4dc;text-shadow:0 0 1.4cqw rgba(40,10,0,.95),0 0 .6cqw #000}\n.cierre .ct::before{content:'';position:absolute;left:4%;right:4%;top:-6cqw;bottom:-5cqw;background:radial-gradient(ellipse at 50% 50%,rgba(20,5,7,.72),rgba(20,5,7,0) 70%);z-index:-1}\n\n/* marca */\n.brand{background:linear-gradient(135deg,#5a0b18,#8e1124);color:#fbefe0;text-align:center;padding:1rem 1rem 1.2rem}\n.brand small{display:block;font-family:'Cinzel',serif;letter-spacing:.25em;font-size:.56rem;color:var(--oro-cla)}\n.brand .bn{font-family:var(--script);font-size:1.5rem;margin:.3rem 0 .5rem;line-height:1.2}\n.brand-links{display:flex;justify-content:center;gap:.7rem}\n.brand-links a{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid rgba(243,220,160,.7);color:#fbefe0}\n.brand-links svg{width:17px;height:17px}\n@media (prefers-reduced-motion:reduce){.spark,.seal,.tap,.sob .env{animation:none!important}.reveal,.fl{opacity:1;transform:none;filter:none}}\n" + `
.ctit{position:absolute;left:8%;right:8%;top:11%;z-index:3;text-align:center;pointer-events:none}
.ctit .ck{font-family:'Cinzel',serif;letter-spacing:.28em;padding-left:.28em;font-size:3.6cqw;color:#f3dca0;text-shadow:0 2px 8px rgba(20,5,7,.8)}
.ctit .cn{font-family:var(--script);font-size:14cqw;line-height:1.3;padding-top:.1em;color:#f6dc9a;text-shadow:0 3px 14px rgba(20,5,7,.85),0 0 2px rgba(120,60,10,.6);white-space:nowrap}
#cover.opening .ctit{opacity:0;transition:opacity .5s}
.hero-txt{position:absolute;left:12%;right:12%;top:19.5%;z-index:2;text-align:center;line-height:normal;pointer-events:none}
.hero-txt .h1{font-family:var(--script);font-size:12cqw;line-height:1.1;color:#f4d68c;text-shadow:0 2px 0 #7a4f12,0 4px 14px rgba(0,0,0,.6)}
.hero-txt .h2{font-family:'Cinzel',serif;font-weight:600;font-size:10cqw;line-height:1.1;color:#f4d68c;text-shadow:0 2px 0 #7a4f12,0 4px 14px rgba(0,0,0,.6);margin-bottom:9cqw}
.hero-txt .h3{font-family:var(--script);font-size:13cqw;line-height:1.3;padding-top:.1em;color:#f7dc94;text-shadow:0 2px 0 #7a4f12,0 4px 14px rgba(0,0,0,.6);white-space:nowrap}
.hero-txt .h4{font-family:'Cinzel',serif;font-size:5.4cqw;color:#f4d68c;text-shadow:0 2px 0 #7a4f12,0 3px 10px rgba(0,0,0,.6)}
.qrimg{width:180px;height:180px;margin:0 auto 1.2rem;padding:12px;background:#fffaf0;border-radius:10px;box-shadow:0 0 0 2px var(--oro),0 10px 24px rgba(0,0,0,.45);object-fit:contain;display:block}
`;

  const defaults = {
    nombre: 'Isabella',
    apellidos: 'Martínez Ruiz',
    evento: 'Mis XV Años',
    fraseTitulo: 'Un nuevo capítulo',
    frase: 'Hoy comienza un nuevo capítulo de mi historia. Dejo atrás una etapa llena de recuerdos y aprendizajes para darle la bienvenida a un futuro lleno de sueños, retos e ilusiones.\n\nCon emoción por lo que fui, orgullo por quien soy y esperanza por todo lo que está por venir, comienzo a escribir mi propia historia.',
    fecha: '2027-01-16T19:00',
    zona: 'America/Bogota',
    lugar: 'Salón de eventos',
    direccion: 'Dirección del lugar\nCiudad',
    maps: '',
    faltanTexto: 'Faltan para vernos…',
    dressTitulo: 'Formal',
    reservadosColores: ['#d4a64a', '#b3142c'],
    reservadosTexto: 'Dorado · Rojo',
    sugeridosColores: ['#0d0d0d'],
    sugeridosTexto: 'Negro',
    mostrarObsequios: true,
    obsTitulo: 'Lluvia de sobres',
    obsTexto: 'Tu presencia es mi mejor regalo. Si deseas tener un detalle conmigo, habrá una lluvia de sobres.',
    confTexto: 'Será un honor contar con tu presencia en esta noche tan especial.',
    confTelefono: '',
    mostrarGaleria: true,
    galeria: ['', '', '', '', '', ''],
    albumTexto: 'Escanea el código y sube las fotos que tomes en mi fiesta, así guardaremos juntos los recuerdos de esta noche.',
    albumQR: '',
    albumLink: '',
    fotoRetrato: '',
    teEspero: '¡Te esperamos!',
    cancion: 'https://www.youtube.com/watch?v=yPjlCza7JHI'
  };

  const secciones = [
    { titulo: 'Portada y nombre', icono: '♥', ancla: '#hero', campos: [
      { k: 'nombre', label: 'Nombre', tipo: 'texto', req: true },
      { k: 'apellidos', label: 'Apellidos', tipo: 'texto' },
      { k: 'evento', label: 'Tipo de evento', tipo: 'texto', ayuda: 'Ej.: Mis XV Años' }
    ] },
    { titulo: 'Mensaje', icono: '💌', ancla: '#frase', campos: [
      { k: 'fraseTitulo', label: 'Título', tipo: 'texto' },
      { k: 'frase', label: 'Mensaje', tipo: 'parrafo', ayuda: 'Dejá un renglón vacío para separar párrafos' }
    ] },
    { titulo: 'Fecha y lugar', icono: '📍', ancla: '#cel', campos: [
      { k: 'fecha', label: 'Fecha y hora de inicio', tipo: 'fechahora', req: true },
      { k: 'zona', label: 'País del evento (para la cuenta regresiva)', tipo: 'zona' },
      { k: 'lugar', label: 'Nombre del lugar', tipo: 'texto' },
      { k: 'direccion', label: 'Dirección', tipo: 'parrafo' },
      { k: 'maps', label: 'Link de Google Maps', tipo: 'link' },
      { k: 'faltanTexto', label: 'Texto de la cuenta regresiva', tipo: 'texto' }
    ] },
    { titulo: 'Música', icono: '🎵', campos: [
      { k: 'cancion', label: 'Link de la canción en YouTube', tipo: 'link' }
    ] },
    { titulo: 'Dress code', icono: '👗', ancla: '#dress', campos: [
      { k: 'dressTitulo', label: 'Estilo', tipo: 'texto' },
      { k: 'reservadosColores', label: 'Colores reservados para la quinceañera', tipo: 'colores', n: 3 },
      { k: 'reservadosTexto', label: 'Nombres de esos colores', tipo: 'texto', ayuda: 'Separados por ·  Ej.: Dorado · Rojo' },
      { k: 'sugeridosColores', label: 'Colores sugeridos a los invitados', tipo: 'colores', n: 3 },
      { k: 'sugeridosTexto', label: 'Nombres de esos colores', tipo: 'texto' }
    ] },
    { titulo: 'Obsequios', icono: '🎁', toggle: 'mostrarObsequios', ancla: '#sob', campos: [
      { k: 'obsTitulo', label: 'Tipo de regalo', tipo: 'texto' },
      { k: 'obsTexto', label: 'Texto', tipo: 'parrafo' }
    ] },
    { titulo: 'Confirmación de asistencia', icono: '✅', ancla: '.conf-form', campos: [
      { k: 'confTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'confTelefono', label: 'WhatsApp que recibe las confirmaciones', tipo: 'texto', ayuda: 'Con código de país, ej.: +57 305 340 3859' }
    ] },
    { titulo: 'Álbum de fotos', icono: '📸', toggle: 'mostrarGaleria', ancla: '#galS', campos: [
      { k: 'galeria', label: 'Fotos (hasta 6)', tipo: 'fotos', n: 6 },
      { k: 'albumTexto', label: 'Texto para compartir fotos', tipo: 'parrafo' },
      { k: 'albumQR', label: 'Imagen del QR del álbum (opcional)', tipo: 'foto' },
      { k: 'albumLink', label: 'Link del álbum compartido (opcional)', tipo: 'link' }
    ] },
    { titulo: 'Cierre', icono: '👑', ancla: '#cierre', campos: [
      { k: 'fotoRetrato', label: 'Retrato (vertical)', tipo: 'foto' },
      { k: 'teEspero', label: 'Despedida', tipo: 'texto' }
    ] }
  ];

  function html(d, B) {
    const F = window.F;
    const sw = (cols, txt) => { const c = (Array.isArray(cols) ? cols : []).filter((x) => /^#[0-9a-f]{6}$/i.test(x)); const n = String(txt || '').split(/[·,]/).map((x) => x.trim()); return c.map((x, i) => `<div><span style="background:${x}"></span>${F.esc((n[i] || '').toUpperCase())}</div>`).join(''); };
    const gal = (d.galeria || []).filter(Boolean).map((u) => `<div class="gal-item"><img src="${F.url(u)}" alt=""></div>`).join('');
    const m = d.marca || {};
    const ev = String(d.evento || '');
    const evPartes = ev.match(/^(\S+)\s+(.*)$/) || [null, ev, ''];
    return `
${S.DEFS}
<button id="music" data-musica data-musica-icono onclick="toggleMusic()" aria-label="Música">♪</button>
<div id="cover" onclick="openInv()" role="button" tabindex="0" aria-label="Toca el sello para abrir la invitación">
  <div class="stage" id="stage">
    <div class="ctit"><p class="ck">${F.esc(ev.toUpperCase())}</p><p class="cn" data-ajustar>${F.esc(d.nombre)}</p></div>
    <div class="lwin"><div class="letter"><p class="k">${F.esc(ev.toUpperCase())}</p><p class="n">${F.esc(d.nombre)}</p><p class="d">${F.fechaPuntos(d.fecha)}</p></div></div>
    <div class="sglow"></div>
    <div class="seal"><i class="l"></i><i class="r"></i></div>
    <div class="flash"></div>
    <div class="tap">♥ TOCA EL SELLO PARA ABRIR ♥</div>
  </div>
</div>

<div id="fx"></div>
<main id="content">
  <section class="photo hero" id="hero">
    <img src="${B}assets/hero-jardin.webp" alt="">
    <div class="hero-txt">
      <p class="h1">${F.esc(evPartes[1])}</p>
      <p class="h2">${F.esc(evPartes[2])}</p>
      <p class="h3" data-ajustar>${F.esc(d.nombre)}</p>
      ${d.apellidos ? `<p class="h4">${F.esc(d.apellidos)}</p>` : ''}
    </div>
  </section>

  <section class="photo frase reveal" id="frase">
    <img src="${B}assets/fondo-banquete.webp" alt="">
    <div class="card glass">
      <span class="corner c1">♥</span><span class="corner c2">♥</span><span class="corner c3">♥</span><span class="corner c4">♥</span>
      <p class="t gold">${F.esc(d.fraseTitulo)}</p>
      <div class="orn"><i></i><b>♥</b><i></i></div>
      ${F.parrafos(d.frase, 'l fl')}
      <p class="f gold fl">${F.esc(d.nombre)}</p>
    </div>
  </section>

  <section class="photo cel reveal" id="cel">
    <img src="${B}assets/fondo-marco.webp" alt="">
    <div class="in">
      <p class="t">La Celebración</p>
      <div class="orn"><i></i><b>♥</b><i></i></div>
      <div class="dt"><span>${F.diaSemana(d.fecha).toUpperCase()}</span><b>${F.dia(d.fecha)}</b><span>${F.mes(d.fecha).toUpperCase()}</span></div>
      <p class="yr">${F.anio(d.fecha)}</p>
      <p class="lbl">HORA</p>
      <p class="hr">${F.esc(F.hora(d.fecha))}</p>
      <p class="lbl">LUGAR</p>
      <p class="pl">${F.esc(d.lugar)}</p>
      <p class="ad">${F.br(d.direccion)}</p>
      ${d.maps ? `<a class="btn" href="${F.url(d.maps)}" target="_blank" rel="noopener"><svg><use href="#pinI"/></svg>VER UBICACIÓN</a>` : ''}
    </div>
  </section>

  <section class="photo cnt reveal" id="cnt">
    <img src="${B}assets/fondo-trono.webp" alt="">
    <div class="tt"><p class="t gold">${F.esc(d.faltanTexto)}</p></div>
    <div class="box glass">
      <div><p class="n gold" id="cd-d">--</p><p class="l">DÍAS</p></div>
      <div><p class="n gold" id="cd-h">--</p><p class="l">HORAS</p></div>
      <div><p class="n gold" id="cd-m">--</p><p class="l">MIN</p></div>
      <div><p class="n gold" id="cd-s">--</p><p class="l">SEG</p></div>
    </div>
    <div class="cd-d"><p>${(F.diaSemana(d.fecha) + ' ' + F.fechaLarga(d.fecha)).toUpperCase()}</p>
      <button class="btn" onclick="agregarCalendario()">${S.CAL}AGENDAR LA FECHA</button></div>
  </section>

  <section class="photo dress reveal" id="dress">
    <img src="${B}assets/fondo-trono-reina.webp" alt="">
    <div class="card glass">
      <p class="t gold">Dress Code</p>
      <p class="f">${F.esc((d.dressTitulo || '').toUpperCase())}</p>
      <div class="cols">
        ${sw(d.reservadosColores, d.reservadosTexto) ? `<div class="col"><p class="lbl">RESERVADOS PARA<br>LA QUINCEAÑERA</p><div class="sw">${sw(d.reservadosColores, d.reservadosTexto)}</div></div>` : ''}
        ${sw(d.sugeridosColores, d.sugeridosTexto) ? `<div class="col"><p class="lbl">SE SUGIERE<br>A LOS INVITADOS</p><div class="sw">${sw(d.sugeridosColores, d.sugeridosTexto)}</div></div>` : ''}
      </div>
    </div>
  </section>

  ${d.mostrarObsequios ? `
  <section class="photo sob reveal" id="sob">
    <img src="${B}assets/fondo-camino.webp" alt="">
    <div class="in">
      <p class="k">OBSEQUIOS</p>
      <div class="env"><div class="b"></div><div class="lf"></div><div class="rt"></div><div class="fl2"></div><div class="sl">♥</div></div>
      <p class="t gold">${F.esc(d.obsTitulo)}</p>
      <p class="m">${F.br(d.obsTexto)}</p>
    </div>
  </section>` : ''}

  <section class="sec rsvp reveal">
    <div class="card glass">
      <p class="k">R.S.V.P.</p>
      <h2 class="t gold">Confirma tu asistencia</h2>
      <div class="orn"><i></i><b>♥</b><i></i></div>
      <p class="lead">${F.br(d.confTexto)}</p>
      <div class="conf-form">
        <label class="conf-label" for="confNombre">NOMBRE</label>
        <input type="text" id="confNombre" class="conf-input" placeholder="Tu nombre y apellido" autocomplete="name">
        <label class="conf-label">¿ASISTIRÁS?</label>
        <div class="opt-row" role="radiogroup">
          <button type="button" class="opt" data-v="Sí, asistiré" onclick="rcOpcion(this)">Sí, asistiré</button>
          <button type="button" class="opt" data-v="No podré asistir" onclick="rcOpcion(this)">No podré</button>
        </div>
        <label class="conf-label" for="confMensaje">MENSAJE PARA ${F.esc((d.nombre || '').toUpperCase())} (OPCIONAL)</label>
        <textarea id="confMensaje" class="conf-input conf-textarea" placeholder="Déjale unas palabras…"></textarea>
        <p class="conf-msg" id="confMsg"></p>
        <button class="btn conf-send" onclick="rcConfirmar()">${S.WA}CONFIRMAR POR WHATSAPP</button>
      </div>
    </div>
  </section>

  ${d.mostrarGaleria && (gal || d.albumQR || d.albumLink) ? `
  <section class="gal-s reveal" id="galS">
    ${gal ? `<div style="text-align:center"><p class="k" style="margin-bottom:.9rem">MIS RECUERDOS</p><h2 class="t gold">Álbum de fotos</h2></div>
    <div class="gal">
      <button class="gal-nav gal-prev" onclick="rcGal(-1)" aria-label="Foto anterior">‹</button>
      <div class="gal-track" id="galTrack">${gal}</div>
      <button class="gal-nav gal-next" onclick="rcGal(1)" aria-label="Foto siguiente">›</button>
    </div>
    <div class="gal-dots" id="galDots"></div>` : ''}
    ${d.albumQR || d.albumLink ? `<div class="qrbox">
      <p class="k">COMPARTE TUS FOTOS</p>
      <p class="qt">${F.br(d.albumTexto)}</p>
      ${d.albumQR ? `<img class="qrimg" src="${F.url(d.albumQR)}" alt="QR del álbum">` : ''}
      ${d.albumLink ? `<a class="btn" href="${F.url(d.albumLink)}" target="_blank" rel="noopener">${S.CAM}SUBIR MIS FOTOS</a>` : ''}
    </div>` : ''}
  </section>` : ''}

  <section class="photo cierre" id="cierre">
    <img src="${B}assets/fondo-arco.webp" alt="">
    <div class="ret"><img src="${F.foto(d.fotoRetrato, B)}" alt=""></div>
    <div class="ct"><p class="t gold">${F.esc(d.teEspero)}</p><div class="orn"><i></i><b>♥</b><i></i></div><p class="n">${F.esc((d.nombre || '').toUpperCase())}</p></div>
  </section>

  ${m.nombre ? `<footer class="brand">
    <small>HECHO POR</small>
    <div class="bn">${F.esc(m.nombre)}</div>
    <div class="brand-links">
      ${m.instagram ? `<a href="${F.url(F.linkIG(m.instagram))}" target="_blank" rel="noopener" aria-label="Instagram">${S.IG_BRAND}</a>` : ''}
      ${m.whatsapp ? `<a href="${F.url(F.linkWA(m.whatsapp))}" target="_blank" rel="noopener" aria-label="WhatsApp">${S.WA_BRAND}</a>` : ''}
    </div>
  </footer>` : ''}
</main>

<div class="lb" id="lb" onclick="if(event.target===this)rcLbCerrar()">
  <button class="lb-x" onclick="rcLbCerrar()" aria-label="Cerrar">×</button>
  <button class="lb-nav lb-prev" onclick="rcLbPaso(-1)" aria-label="Anterior">‹</button>
  <img id="lbImg" alt="Foto del álbum">
  <button class="lb-nav lb-next" onclick="rcLbPaso(1)" aria-label="Siguiente">›</button>
</div>`;
  }

  const $ = (id) => document.getElementById(id);
  let gen = 0, asiste = '', obs = [], galAuto = null, lbI = 0;
  const items = () => [...document.querySelectorAll('#galTrack .gal-item')];
  function chispas(el, list) { if (!el) return; list.forEach(([x, y, s, du, dl]) => { const e = document.createElement('span'); e.className = 'spark'; e.textContent = '✦'; e.style.left = x + '%'; e.style.top = y + '%'; e.style.fontSize = s + 'px'; e.style.setProperty('--d', du + 's'); e.style.setProperty('--dl', dl + 's'); el.appendChild(e); }); }
  function galIndex() { const t = $('galTrack'); if (!t) return 0; const c = t.scrollLeft + t.clientWidth / 2; let best = 0, bd = 1e9; items().forEach((it, i) => { const dd = Math.abs(it.offsetLeft + it.offsetWidth / 2 - c); if (dd < bd) { bd = dd; best = i; } }); return best; }
  function galUpdate() { const i = galIndex(), dots = $('galDots'); if (dots) [...dots.children].forEach((x, k) => x.classList.toggle('on', k === i)); }
  window.rcGal = function (dir) { const t = $('galTrack'), its = items(); if (!t || !its.length) return; const it = its[Math.min(its.length - 1, Math.max(0, galIndex() + dir))]; t.scrollTo({ left: it.offsetLeft - (t.clientWidth - it.offsetWidth) / 2, behavior: 'smooth' }); };
  window.rcLbAbrir = (i) => { lbI = i; $('lbImg').src = items()[i].querySelector('img').src; $('lb').classList.add('open'); };
  window.rcLbCerrar = () => $('lb').classList.remove('open');
  window.rcLbPaso = (dd) => { const n = items().length; window.rcLbAbrir((lbI + dd + n) % n); };

  function init() {
    gen++; asiste = ''; clearInterval(galAuto); obs.forEach((o) => o.disconnect()); obs = [];
    chispas($('stage'), [[52, 3.5, 14, 2.6, 0], [30, 14, 12, 2.9, .7], [75, 21, 13, 2.4, 1.3], [8, 50, 12, 2.7, 1.8], [93, 47, 12, 2.5, 1], [20, 76, 13, 2.8, .2], [84, 79, 12, 2.6, 1.5], [57, 85, 11, 2.3, .9]]);
    chispas($('hero'), [[50, 6, 14, 2.8, 0], [25, 20, 12, 2.6, .8], [78, 24, 11, 2.4, 1.5], [12, 56, 12, 2.9, .4], [88, 62, 13, 2.5, 1.1], [35, 70, 10, 2.7, 1.8], [70, 68, 11, 2.4, .6]]);
    chispas($('frase'), [[17, 15, 12, 2.6, 0], [50, 4, 13, 2.8, .9], [82, 14, 12, 2.4, 1.5], [61, 30, 11, 2.7, .3]]);
    chispas($('cel'), [[50, 10, 13, 2.6, 0], [82, 4.5, 12, 2.8, .9], [16, 46, 11, 2.4, 1.5], [84, 46, 11, 2.7, .3]]);
    chispas($('cnt'), [[50, 8, 14, 2.6, 0], [72, 10, 12, 2.9, .7], [30, 26, 11, 2.4, 1.3], [90, 32, 12, 2.7, .5]]);
    chispas($('dress'), [[50, 9, 14, 2.6, 0], [50, 30, 12, 2.8, .8], [22, 38, 11, 2.5, 1.4], [80, 36, 11, 2.7, .4]]);
    chispas($('cierre'), [[50, 5, 14, 2.6, 0], [25, 20, 12, 2.4, 1], [78, 24, 11, 2.8, .5], [12, 56, 12, 2.7, 1.4], [88, 60, 11, 2.5, .8]]);
    const fx = $('fx'), n = innerWidth < 600 ? 15 : 22;
    for (let i = 0; i < n; i++) { const p = document.createElement('span'); p.className = 'pet' + (i % 4 == 0 ? ' h' : ''); if (i % 4 == 0) p.textContent = '♥'; p.style.left = Math.random() * 100 + '%'; p.style.animationDuration = (9 + Math.random() * 9) + 's'; p.style.animationDelay = (-Math.random() * 16) + 's'; p.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px'); p.style.setProperty('--r', (Math.random() * 540 - 270) + 'deg'); fx.appendChild(p); }
    const t = $('galTrack');
    if (t) {
      const dots = $('galDots');
      items().forEach((it, i) => { dots.appendChild(document.createElement('span')); it.addEventListener('click', () => window.rcLbAbrir(i)); });
      t.addEventListener('scroll', () => { clearTimeout(t._t); t._t = setTimeout(galUpdate, 80); }); galUpdate();
      galAuto = setInterval(() => { if ($('lb').classList.contains('open')) return; if (galIndex() >= items().length - 1) t.scrollTo({ left: 0, behavior: 'smooth' }); else window.rcGal(1); }, 4200);
      t.addEventListener('touchstart', () => clearInterval(galAuto), { passive: true });
    }
    const o = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach((el) => o.observe(el)); obs.push(o);
    let q = [], busy = false; const run = () => { if (busy || !q.length) return; busy = true; q.shift().classList.add('in'); setTimeout(() => { busy = false; run(); }, 550); };
    const o2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { q.push(e.target); o2.unobserve(e.target); run(); } }), { threshold: .3 });
    document.querySelectorAll('.fl').forEach((el) => o2.observe(el)); obs.push(o2);
  }
  function abrir() {
    const g = gen, c = $('cover'), st = $('stage'); c.classList.add('opening'); document.body.classList.add('locked');
    setTimeout(() => { if (g !== gen) return; for (let i = 0; i < 24; i++) { const b = document.createElement('span'); b.className = 'burst'; b.textContent = i % 3 ? '✦' : '♥'; const a = Math.random() * 6.283, r = 16 + Math.random() * 30; b.style.setProperty('--x', Math.cos(a) * r + 'cqw'); b.style.setProperty('--y', Math.sin(a) * r + 'cqw'); b.style.fontSize = (8 + Math.random() * 12) + 'px'; b.style.animationDelay = (Math.random() * .4) + 's'; st.appendChild(b); } }, 450);
    setTimeout(() => { if (g === gen) c.classList.add('zoom'); }, 3200);
    setTimeout(() => { if (g !== gen) return; document.body.classList.remove('locked'); $('content').classList.add('show'); $('fx').classList.add('show'); window.scrollTo(0, 0); c.classList.add('gone'); }, 4200);
    setTimeout(() => { if (g === gen) c.style.display = 'none'; }, 5400);
  }
  function yaAbierta() {
    const c = $('cover'); c.classList.add('opening', 'zoom', 'gone'); c.style.display = 'none';
    $('content').classList.add('show'); $('fx').classList.add('show');
    document.querySelectorAll('.reveal,.fl').forEach((el) => el.classList.add('in'));
  }
  window.rcOpcion = (b) => { document.querySelectorAll('.opt').forEach((o) => o.classList.remove('sel')); b.classList.add('sel'); asiste = b.dataset.v; };
  window.rcConfirmar = function () {
    const d = window.DATOS, nombre = $('confNombre').value.trim(), msj = $('confMensaje').value.trim(), out = $('confMsg');
    if (!nombre) { out.textContent = 'Escribe tu nombre para confirmar.'; return; }
    if (!asiste) { out.textContent = 'Elige si asistirás o no.'; return; }
    out.textContent = '';
    let t = `♥ Confirmación de asistencia – ${d.evento || ''} de ${d.nombre || ''}\n\nNombre: ${nombre}\nRespuesta: ${asiste}`;
    if (msj) t += `\nMensaje: ${msj}`;
    const num = String(d.confTelefono || '').replace(/\D/g, '');
    window.open(num ? `https://api.whatsapp.com/send?phone=${num}&text=${encodeURIComponent(t)}` : `https://wa.me/?text=${encodeURIComponent(t)}`, '_blank');
  };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('lb')) window.rcLbCerrar(); });

  window.PLANTILLAS = window.PLANTILLAS || {};
  window.PLANTILLAS['reina-corazones'] = {
    nombre: 'Reina de Corazones', defaults, secciones,
    vaciar: ['lugar', 'direccion', 'apellidos', 'confTelefono', 'albumLink'],
    css: (B) => CSS.split('__B__').join(B),
    html, init, abrir, yaAbierta
  };
})();
