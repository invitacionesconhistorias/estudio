/* Plantilla "Arco de Rosas" — basada en la invitación de Heidy */
(function () {
  const S = {"ORN": "<svg class=\"orn\" viewBox=\"0 0 190 22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"><path d=\"M4 11h66M120 11h66\"/><circle cx=\"74\" cy=\"11\" r=\"1.6\" fill=\"currentColor\"/><circle cx=\"116\" cy=\"11\" r=\"1.6\" fill=\"currentColor\"/><path d=\"M95 18c-6-4-10-7-10-11a4.5 4.5 0 0 1 10-2 4.5 4.5 0 0 1 10 2c0 4-4 7-10 11z\" fill=\"currentColor\" stroke=\"none\"/></svg>", "ICAL": "<svg class=\"d-ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg>", "IRELOJ": "<svg class=\"d-ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7v5l3.5 2\"/></svg>", "IPIN": "<svg class=\"d-ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"><path d=\"M12 21s-7-7.6-7-12.2A7 7 0 0 1 19 8.8C19 13.4 12 21 12 21z\"/><circle cx=\"12\" cy=\"9\" r=\"2.6\"/></svg>", "PIN": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z\"/></svg>", "CAL": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg>", "ENV": "<svg class=\"env-ic\" viewBox=\"0 0 80 80\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><rect x=\"10\" y=\"26\" width=\"60\" height=\"40\" rx=\"3\"/><path d=\"M10 28l30 20 30-20\"/><path d=\"M10 64l22-18M70 64L48 46\"/><path d=\"M40 8v10M34 12l6 6 6-6\" opacity=\".7\"/></svg>", "WA": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z\"/></svg>", "IG_BRAND": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><circle cx=\"17.4\" cy=\"6.6\" r=\"1.1\" fill=\"currentColor\"/></svg>", "WA_BRAND": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z\"/></svg>"};
  const CSS = "\n@font-face{font-family:'GVibes';src:url(__B__../_fuentes/ef83fe0e20.woff2) format('woff2');font-display:swap}\n:root{color-scheme:light only;--rosa:#f4d3ea;--rosa-m:#e2a3cd;--rosa-p:#b2508c;--rosa-osc:#7d2c5e;--oro:#c49a4c;--oro-osc:#9a7430;--plata:#bdb6c2;--texto:#5a3249;--suave:#86607a;--fondo:#fcf3f8;--script:'GVibes',cursive}\n*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{background:var(--fondo);color:var(--texto);font-family:'Cormorant Garamond',Georgia,serif;overflow-x:hidden}\nbody.locked{overflow:hidden;height:100%}\nimg{display:block;max-width:100%}\n\n/* ===== PORTADA: PUERTA ===== */\n#cover{position:fixed;inset:0;z-index:100;overflow:hidden;cursor:pointer;background:#e9cfdf;transition:opacity 1.1s ease,visibility 1.1s ease}\n#cover.gone{opacity:0;visibility:hidden;pointer-events:none}\n.stage{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100vw,calc(100vh * .5628));height:max(100vh,calc(100vw * 1.7768));container-type:inline-size;perspective:1300px}\n@supports (height:100svh){.stage{width:max(100vw,calc(100svh * .5628));height:max(100svh,calc(100vw * 1.7768))}}\n.stage>.base{position:absolute;inset:0;background:url(__B__assets/portada.webp) center/100% 100% no-repeat}\n.behind{position:absolute;left:28.587%;top:20.215%;width:45.802%;height:63.158%;z-index:1;clip-path:polygon(0.00% 20.41%,6.25% 10.53%,12.50% 6.91%,18.75% 4.48%,25.00% 2.73%,31.25% 1.49%,37.50% 0.65%,43.75% 0.16%,50.00% 0.00%,56.25% 0.16%,62.50% 0.65%,68.75% 1.49%,75.00% 2.73%,81.25% 4.48%,87.50% 6.91%,93.75% 10.53%,100.00% 20.41%,100% 100%,0% 100%);\n  background:radial-gradient(ellipse at 50% 55%,#fffaf2 0%,#ffe9f4 35%,#f6c9e2 70%,#e6a6cc 100%)}\n.behind::after{content:'';position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.95),rgba(255,255,255,0) 60%);opacity:0;transition:opacity 1.2s ease .8s}\n.door{position:absolute;top:20.215%;height:63.158%;z-index:2;overflow:hidden;transition:transform 1.8s cubic-bezier(.5,.05,.25,1) .25s}\n.door .di{position:absolute;max-width:none;background:url(__B__assets/puerta.webp) center/100% 100% no-repeat}\n.door.l{left:28.587%;width:22.317%;transform-origin:0 50%;clip-path:polygon(0.00% 20.41%,6.25% 13.39%,12.50% 10.65%,18.75% 8.65%,25.00% 7.06%,31.25% 5.74%,37.50% 4.64%,43.75% 3.69%,50.00% 2.89%,56.25% 2.20%,62.50% 1.62%,68.75% 1.14%,75.00% 0.75%,81.25% 0.45%,87.50% 0.22%,93.75% 0.08%,100.00% 0.01%,100% 100%,0% 100%)}\n.door.l .di{width:448.095%;height:158.333%;left:-128.095%;top:-32.008%}\n.door.r{left:50.903%;width:23.486%;transform-origin:100% 50%;clip-path:polygon(0.00% 0.01%,6.25% 0.02%,12.50% 0.11%,18.75% 0.29%,25.00% 0.55%,31.25% 0.91%,37.50% 1.36%,43.75% 1.92%,50.00% 2.59%,56.25% 3.38%,62.50% 4.32%,68.75% 5.44%,75.00% 6.76%,81.25% 8.38%,87.50% 10.41%,93.75% 13.22%,100.00% 20.41%,100% 100%,0% 100%)}\n.door.r .di{width:425.792%;height:158.333%;left:-216.742%;top:-32.008%}\n.door::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(80,30,60,0),rgba(80,30,60,.35));opacity:0;transition:opacity 1.6s ease .3s}\n.door.r::after{background:linear-gradient(270deg,rgba(80,30,60,0),rgba(80,30,60,.35))}\n#cover.opening .door.l{transform:rotateY(-105deg)}\n#cover.opening .door.r{transform:rotateY(105deg)}\n#cover.opening .door::after{opacity:1}\n#cover.opening .behind::after{opacity:1}\n.tap{position:absolute;left:50%;top:91%;transform:translate(-50%,-50%);z-index:5;white-space:nowrap;font-family:'Cinzel',serif;font-weight:500;letter-spacing:.24em;font-size:3.1cqw;color:#fff;\n  padding:.75em 1.6em;border-radius:40px;background:rgba(178,80,140,.85);border:1px solid rgba(255,235,245,.9);animation:glowb 2.4s ease-in-out infinite;transition:opacity .3s}\n@keyframes glowb{0%,100%{box-shadow:0 0 10px rgba(255,190,225,.4)}50%{box-shadow:0 0 26px rgba(255,190,225,.95)}}\n#cover.opening .tap{opacity:0;animation:none}\n.spark{position:absolute;pointer-events:none;color:#fff;text-shadow:0 0 6px #ffd6ec,0 0 14px #f0a6d2;line-height:1;animation:tw var(--d,2.6s) ease-in-out infinite;animation-delay:var(--dl,0s);transform:translate(-50%,-50%);z-index:4}\n@keyframes tw{0%,100%{opacity:0;transform:translate(-50%,-50%) scale(.4)}50%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(45deg)}}\n\n/* ===== CONTENIDO ===== */\n#content{opacity:0;transition:opacity 1.3s ease;max-width:560px;margin:0 auto;background:var(--fondo)}\n#content.show{opacity:1}\n#fx{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden;opacity:0;transition:opacity 2s ease}\n#fx.show{opacity:1}\n.petal{position:absolute;top:-20px;width:10px;height:12px;border-radius:70% 0 70% 0;background:linear-gradient(135deg,#f9c9e3,#e290bf);opacity:.8;animation:fall linear infinite}\n.petal.w{background:linear-gradient(135deg,#fff,#f3dbe8)}\n@keyframes fall{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(var(--dx),105vh) rotate(540deg)}}\n.reveal{opacity:0;transform:translateY(24px);transition:opacity 1s ease,transform 1s ease}\n.reveal.in{opacity:1;transform:none}\n.sec{padding:3.2rem 1.5rem;text-align:center;position:relative}\n.kicker{font-family:'Cinzel',serif;letter-spacing:.32em;padding-left:.32em;font-size:.66rem;color:var(--rosa-p)}\n.title{font-family:'Cinzel',serif;font-weight:500;letter-spacing:.24em;padding-left:.24em;font-size:1.02rem;color:var(--rosa-osc);line-height:1.5}\n.orn{display:block;width:150px;height:18px;margin:.55rem auto 1rem;color:var(--oro)}\n.lead{font-size:1.1rem;line-height:1.6;color:var(--texto)}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:.45rem;padding:.7rem 1.4rem;border-radius:40px;border:none;cursor:pointer;text-decoration:none;font-family:'Cinzel',serif;font-size:.68rem;letter-spacing:.18em;color:#fff;background:linear-gradient(135deg,#d77fb6,#a3437f);box-shadow:0 8px 18px rgba(160,60,120,.3)}\n.btn svg{width:15px;height:15px}\n.btn.ghost{background:rgba(255,255,255,.6);color:var(--rosa-osc);border:1px solid rgba(178,80,140,.55);box-shadow:none}\n.btn:active{transform:scale(.97)}\n.glass{background:rgba(255,248,252,.84);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);border:1px solid rgba(196,154,76,.5);border-radius:16px;box-shadow:0 14px 30px rgba(120,40,90,.2);position:relative}\n.glass::before{content:'';position:absolute;inset:5px;border:1px solid rgba(178,80,140,.2);border-radius:12px;pointer-events:none}\n.soft{background:radial-gradient(120% 70% at 50% 0%,#fff7fb,#f8e1ee 70%,#f4d6e8)}\n\n/* hero */\n.hero{position:relative;container-type:inline-size;overflow:hidden}\n.hero>img{width:100%;-webkit-mask-image:linear-gradient(180deg,#000 90%,transparent);mask-image:linear-gradient(180deg,#000 90%,transparent)}\n.hero .h-in{position:absolute;left:6%;top:6%;width:52%;text-align:center}\n.hero .h-k{font-family:'Cinzel',serif;letter-spacing:.34em;padding-left:.34em;font-size:4cqw;font-weight:500;color:#fff;text-shadow:0 2px 10px rgba(60,20,50,.6)}\n.hero .h-n{font-family:var(--script);font-size:19cqw;line-height:1.1;padding-top:.15em;\n  background:linear-gradient(180deg,#fff,#ffd9ee 50%,#f0a3cf);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 8px rgba(70,20,50,.55))}\n.hero .h-n2{font-family:var(--script);font-size:10cqw;line-height:1.1;color:#ffe3f2;text-shadow:0 2px 10px rgba(70,20,50,.6)}\n\n/* frase */\n.frase .fr{font-style:italic;font-size:1.14rem;line-height:1.62;color:var(--texto);max-width:360px;margin:0 auto}\n.frase .fr p+p{margin-top:.85rem}\n.frase .fr .hola{font-family:var(--script);font-style:normal;font-size:2.4rem;color:var(--rosa-p);line-height:1.2;display:block;margin-bottom:.2rem}\n.frase .fr .cierre{font-style:normal;font-weight:600;color:var(--rosa-osc)}\n\n/* detalles */\n.det .glass{max-width:380px;margin:0 auto;padding:2rem 1.3rem 2.1rem}\n.d-row{padding:.9rem 0;border-top:1px solid rgba(196,154,76,.3)}\n.d-row:first-of-type{border-top:none;padding-top:0}\n.d-ico{width:34px;height:34px;color:var(--oro);margin:0 auto .3rem}\n.d-k{font-family:'Cinzel',serif;letter-spacing:.24em;font-size:.62rem;color:var(--rosa-p)}\n.d-v{font-size:1.2rem;line-height:1.35;color:var(--texto);margin-top:.15rem}\n.d-big{font-family:var(--script);font-size:2.5rem;line-height:1.25;color:var(--rosa-osc);padding-top:.1em}\n.d-dir{font-style:italic;font-size:1.02rem;color:var(--suave);margin:.1rem 0 1rem}\n\n/* calendario + conteo */\n.cnt{position:relative;container-type:inline-size;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 4%,#000 96%,transparent);mask-image:linear-gradient(180deg,transparent,#000 4%,#000 96%,transparent)}\n.cnt>img{width:100%}\n.cnt .top{position:absolute;left:16%;right:16%;top:4%;padding:3cqw 3.4cqw 2.4cqw;text-align:center}\n.cal-head{display:flex;align-items:baseline;justify-content:center;gap:2cqw;margin-bottom:.8cqw}\n.cal-m{font-family:var(--script);font-size:7.4cqw;line-height:1.2;color:var(--rosa-osc);padding-top:.1em}\n.cal-y{font-family:'Cinzel',serif;letter-spacing:.3em;font-size:2.2cqw;color:var(--oro-osc)}\n.cg{display:grid;grid-template-columns:repeat(7,1fr)}\n.cg .h{font-family:'Cinzel',serif;font-size:1.8cqw;color:var(--rosa-p);padding-bottom:.6cqw}\n.cg .d{font-size:2.8cqw;height:4.6cqw;display:flex;align-items:center;justify-content:center;position:relative;color:var(--texto)}\n.cg .d.hl{color:#fff;font-weight:700}\n.cg .d.hl::before{content:'';position:absolute;left:50%;top:52%;width:6.6cqw;height:6.6cqw;transform:translate(-50%,-50%);animation:latido 1.6s ease-in-out infinite;filter:drop-shadow(0 1px 3px rgba(140,40,100,.45));\n  background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 30'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23f7b6da'/%3E%3Cstop offset='.55' stop-color='%23d4579f'/%3E%3Cstop offset='1' stop-color='%23a3367a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M16 29C7 22 1 16.5 1 9.6 1 4.8 4.6 1 9.2 1c2.8 0 5.3 1.5 6.8 3.8C17.5 2.5 20 1 22.8 1 27.4 1 31 4.8 31 9.6 31 16.5 25 22 16 29z' fill='url(%23g)' stroke='%23e9c98a' stroke-width='1.4'/%3E%3C/svg%3E\") center/contain no-repeat}\n.cg .d.hl span{position:relative;z-index:1}\n@keyframes latido{0%,100%{transform:translate(-50%,-50%) scale(1)}14%{transform:translate(-50%,-50%) scale(1.24)}28%{transform:translate(-50%,-50%) scale(1)}42%{transform:translate(-50%,-50%) scale(1.16)}60%{transform:translate(-50%,-50%) scale(1)}}\n.cnt .bot{position:absolute;left:10%;right:10%;bottom:4%;z-index:2;text-align:center;padding:3.4cqw 3cqw 3.8cqw}\n.cnt .bot .kicker{font-size:2.2cqw}\n.cnt .bot .cd-h{font-family:var(--script);font-size:6cqw;line-height:1.25;color:var(--rosa-osc);padding-top:.1em;margin-bottom:1.6cqw}\n.cd{display:flex;justify-content:center;gap:2cqw;margin-bottom:2.8cqw}\n.cd-box{width:13cqw;padding:2cqw 0 1.6cqw;border:1px solid rgba(178,80,140,.5);border-radius:40px 40px 8px 8px;background:rgba(255,252,254,.92)}\n.cd-num{font-family:'Cinzel',serif;font-size:5cqw;color:var(--rosa-p);line-height:1}\n.cd-lbl{font-family:'Cinzel',serif;font-size:1.7cqw;letter-spacing:.14em;color:var(--oro-osc);margin-top:.6cqw}\n.cnt .btn{padding:1.9cqw 4.4cqw;font-size:2.3cqw}\n.cnt .btn svg{width:3.4cqw;height:3.4cqw}\n\n/* itinerario */\n.itin{list-style:none;text-align:left;max-width:290px;margin:.6rem auto 0;padding-left:4.2rem}\n.itin li{position:relative;min-height:3rem;padding-bottom:1.3rem}\n.itin li:last-child{padding-bottom:.2rem}\n.itin li:not(:last-child)::after{content:'';position:absolute;left:-2.65rem;top:3rem;bottom:.3rem;width:1px;background:var(--oro);opacity:.55}\n.it-ico{position:absolute;left:-4.1rem;top:-.2rem;width:2.9rem;height:2.9rem;object-fit:contain;filter:drop-shadow(0 2px 3px rgba(120,80,20,.25))}\n.it-h{display:block;font-family:'Cinzel',serif;font-size:.72rem;letter-spacing:.16em;color:var(--oro-osc)}\n.it-t{font-family:var(--script);font-size:1.6rem;line-height:1.2;color:var(--rosa-osc);padding-top:.3em}\n.it-s{font-style:italic;font-size:.95rem;color:var(--suave)}\n\n/* vestimenta */\n.vst .dc{font-family:'Cinzel',serif;font-weight:500;letter-spacing:.26em;padding-left:.26em;font-size:1.05rem;color:var(--rosa-osc)}\n.vst .figs{display:flex;justify-content:center;gap:2.2rem;margin:1.2rem 0 .8rem}\n.vst .figs svg{width:70px;height:120px;color:#1d1a1f}\n.vst .figs b{display:block;font-family:'Cinzel',serif;font-weight:500;letter-spacing:.2em;font-size:.66rem;color:var(--rosa-p);margin-top:.5rem}\n.vst .chip{display:inline-flex;align-items:center;gap:.6rem;margin-top:.6rem;padding:.55rem 1.1rem;border-radius:30px;background:#fff;border:1px solid rgba(178,80,140,.35);font-family:'Cinzel',serif;font-size:.7rem;letter-spacing:.18em;color:#1d1a1f}\n.vst .chip i{width:18px;height:18px;border-radius:50%;background:#111;box-shadow:0 0 0 2px #fff,0 0 0 3px var(--plata)}\n\n/* obsequios */\n.gift svg.env-ic{width:58px;height:58px;color:var(--oro);margin:1.1rem auto .5rem;display:block}\n.gift b{display:block;font-family:'Cinzel',serif;font-weight:500;letter-spacing:.2em;font-size:.9rem;color:var(--rosa-osc)}\n\n/* galería */\n.galsec{padding:3rem 0 3.2rem;text-align:center}\n.gal{position:relative}\n.gal-track{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 12% 14px;scrollbar-width:none}\n.gal-track::-webkit-scrollbar{display:none}\n.gal-item{flex:0 0 76%;scroll-snap-align:center;aspect-ratio:4/5;overflow:hidden;border:2px solid #e8c3d9;border-radius:10px;box-shadow:0 12px 26px rgba(140,50,100,.22);cursor:zoom-in;background:#f2dbe8}\n.gal-item img{width:100%;height:100%;object-fit:cover}\n.gal-nav{position:absolute;top:45%;transform:translateY(-50%);width:38px;height:38px;border-radius:50%;border:1px solid rgba(178,80,140,.5);background:rgba(255,250,253,.92);color:var(--rosa-p);font-size:1.4rem;cursor:pointer;z-index:2;line-height:1}\n.gal-prev{left:6px}.gal-next{right:6px}\n.gal-dots{display:flex;justify-content:center;gap:6px;margin-top:.4rem}\n.gal-dots span{width:7px;height:7px;border-radius:50%;background:rgba(178,80,140,.3);transition:all .3s}\n.gal-dots span.on{background:var(--rosa-p);width:18px;border-radius:4px}\n.lb{position:fixed;inset:0;z-index:210;background:rgba(40,10,30,.94);display:none;align-items:center;justify-content:center;padding:1rem}\n.lb.open{display:flex}\n.lb img{max-width:100%;max-height:86vh;border:2px solid #f0c7de}\n.lb-x,.lb-nav{position:absolute;border:none;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;cursor:pointer}\n.lb-x{top:14px;right:16px;width:42px;height:42px;font-size:1.7rem}\n.lb-nav{top:50%;transform:translateY(-50%);width:44px;height:44px;font-size:1.7rem}\n.lb-prev{left:8px}.lb-next{right:8px}\n\n/* confirmación */\n.conf-form{width:100%;max-width:340px;margin:1.2rem auto 0;text-align:left}\n.conf-label{display:block;font-family:'Cinzel',serif;letter-spacing:.14em;font-size:.64rem;color:var(--rosa-p);margin:1rem 0 .4rem}\n.conf-input{width:100%;padding:.75rem .9rem;border:1px solid rgba(178,80,140,.4);border-radius:8px;background:rgba(255,253,254,.95);font-family:inherit;font-size:1.06rem;color:var(--texto)}\n.conf-input::placeholder{color:#bfa3b4}\n.conf-input:focus{outline:none;border-color:var(--rosa-p);box-shadow:0 0 0 3px rgba(178,80,140,.15)}\n.conf-textarea{min-height:80px;resize:vertical}\n.opt-row{display:flex;gap:.6rem}\n.opt{flex:1;padding:.6rem .4rem;border-radius:8px;border:1px solid rgba(178,80,140,.45);background:rgba(255,253,254,.95);cursor:pointer;font-family:inherit;font-size:1rem;color:var(--texto)}\n.opt.sel{background:linear-gradient(135deg,#d77fb6,#a3437f);color:#fff;font-weight:600}\n.conf-msg{min-height:1.2rem;margin-top:.6rem;font-style:italic;color:var(--rosa-p);text-align:center}\n.conf-send{width:100%;margin-top:.3rem}\n.soon{display:block;margin-top:.5rem;font-style:italic;font-size:.95rem;color:var(--rosa-p)}\n\n/* cierre */\n.fin{position:relative;container-type:inline-size;text-align:center;background:linear-gradient(180deg,var(--fondo),#f6dfec 80px)}\n.fin .fz{padding:3.2rem 8% 0;position:relative;z-index:2}\n.fin .te{font-family:var(--script);font-size:15cqw;line-height:1.3;padding-top:.1em;color:var(--rosa-p)}\n.fin .ft{font-style:italic;font-size:4.6cqw;line-height:1.5;color:var(--texto)}\n.fin .orn{width:32cqw;height:3.8cqw;margin:2.6cqw auto 0}\n.fin .firma{font-family:var(--script);font-size:11cqw;line-height:1.3;padding-top:.15em;color:var(--rosa-osc)}\n.fin>img{width:100%;margin-top:-10%;-webkit-mask-image:linear-gradient(180deg,transparent,#000 18%,#000 94%,transparent);mask-image:linear-gradient(180deg,transparent,#000 18%,#000 94%,transparent)}\n\n/* marca */\n.brand{background:#f5e3ee;text-align:center;padding:1.4rem 1rem 1.6rem;border-top:1px solid rgba(178,80,140,.3)}\n.brand small{display:block;font-family:'Cinzel',serif;letter-spacing:.3em;font-size:.55rem;color:var(--rosa-p)}\n.brand .bname{font-family:var(--script);font-size:1.45rem;color:var(--rosa-osc);margin:.35rem 0 .6rem;line-height:1.15}\n.brand-links{display:flex;justify-content:center;gap:.7rem}\n.brand-links a{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(135deg,#d77fb6,#a3437f);box-shadow:0 3px 8px rgba(140,50,100,.25)}\n.brand-links svg{width:14px;height:14px}\n\n#musicBar{position:fixed;right:16px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:90;opacity:0;pointer-events:none;transition:opacity .8s ease}\n#musicBar.show{opacity:1;pointer-events:auto}\n#musicBar .mbtn{width:50px;height:50px;border-radius:50%;border:1px solid rgba(255,240,248,.9);cursor:pointer;background:linear-gradient(135deg,#d77fb6,#a3437f);color:#fff;font-size:1rem;box-shadow:0 8px 20px rgba(140,50,100,.4);display:flex;align-items:center;justify-content:center}\n#yt{position:absolute;width:1px;height:1px;left:-9999px;top:0}\n@media (prefers-reduced-motion:reduce){.cg .d.hl::before,.petal{animation:none}}\n/* ajustes */\n.hero .h-in{left:2%;width:46%;top:5%}\n.hero .h-n{font-size:17cqw}\n.hero .h-n2{font-size:9cqw}\n.cnt{padding-top:6cqw;background:linear-gradient(180deg,var(--fondo),#f3d8e8 40%)}\n.cnt .top{position:relative;left:auto;right:auto;top:auto;margin:0 14% -13cqw;z-index:2}\n.cnt>img{position:relative;z-index:1}\n.cnt>img{-webkit-mask-image:linear-gradient(180deg,transparent,#000 9%);mask-image:linear-gradient(180deg,transparent,#000 9%)}\n.vst .vic{width:min(48%,200px);margin:1.2rem auto .3rem;filter:drop-shadow(0 8px 14px rgba(90,30,70,.18))}\n.vst .vlab{display:flex;justify-content:center;gap:2.6rem;margin-bottom:.4rem}\n.vst .vlab b{font-family:'Cinzel',serif;font-weight:500;letter-spacing:.2em;font-size:.64rem;color:var(--rosa-p)}\n.deadline{margin:1.4rem auto .4rem;max-width:330px;padding:1rem 1rem 1.1rem;border-radius:16px;background:linear-gradient(135deg,#fff,#fde8f3);border:1.5px solid #e2a3cd;box-shadow:0 10px 24px rgba(178,80,140,.22);animation:dlp 2.4s ease-in-out infinite}\n.deadline span{display:block;font-family:'Cinzel',serif;font-weight:600;letter-spacing:.16em;font-size:.72rem;color:var(--rosa-osc)}\n.deadline b{display:block;font-family:var(--script);font-weight:normal;font-size:2.7rem;line-height:1.2;padding-top:.15em;color:var(--rosa-p);text-shadow:0 2px 8px rgba(178,80,140,.25)}\n@keyframes dlp{0%,100%{box-shadow:0 10px 24px rgba(178,80,140,.22)}50%{box-shadow:0 10px 30px rgba(178,80,140,.45),0 0 0 4px rgba(226,163,205,.25)}}\n" + `
.vst .chips-res{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center}
.frase .fr p + p{margin-top:.9rem}
`;
  const ICONOS = [['copas', '🥂 Copas'], ['corona', '👑 Corona'], ['vals', '💃 Vals'], ['fotos', '📷 Fotos'], ['comida', '🍽️ Comida'], ['musica', '🎵 Música']];
  const ICO_ARCH = { copas: 'ico-copas.webp', corona: 'ico-corona.webp', vals: 'ico-vals.svg', fotos: 'ico-fotos.svg', comida: 'ico-comida.webp', musica: 'ico-musica.webp' };

  const defaults = {
    nombre: 'Isabella',
    evento: 'Mis XV Años',
    fotoPrincipal: '',
    fecha: '2027-12-17T19:00',
    zona: 'America/Bogota',
    lugar: 'Salón de eventos',
    direccion: 'Dirección del lugar',
    maps: '',
    dressTitulo: 'Elegante',
    reservadosColores: ['#111111'],
    dressNota: 'Dama y caballero de negro',
    saludo: 'Hola,',
    frase: 'quiero invitarte a compartir conmigo uno de los días más especiales de mi vida… 💖\n\nMis quince años son el comienzo de una nueva etapa, llena de sueños, ilusiones y momentos por vivir.\n\nMe haría muy feliz contar con tu presencia en esta noche tan mágica, porque las personas que quiero son las que hacen que cada momento sea inolvidable.\n\nTe espero para celebrar mis quince años y hacer de esta noche un recuerdo maravilloso.',
    fraseCierre: '¡No faltes! Con mucho cariño, te espero. ✨💕',
    fotoCalendario: '',
    cuentaTexto: 'La cuenta regresiva ha comenzado',
    mostrarItinerario: true,
    itinerario: [
      { icono: 'copas', hora: '7:00 p. m.', titulo: 'Entrada de los invitados', nota: '' },
      { icono: 'corona', hora: '8:00 p. m.', titulo: 'Entrada de la quinceañera', nota: '' },
      { icono: 'vals', hora: '8:30 p. m.', titulo: 'Vals', nota: '' },
      { icono: 'fotos', hora: '9:00 p. m.', titulo: 'Sesión de fotografía', nota: '' },
      { icono: 'comida', hora: '9:30 p. m.', titulo: 'Comida', nota: '' },
      { icono: 'musica', hora: '10:00 p. m.', titulo: 'Apertura de la pista de baile', nota: 'hasta las 2:00 a. m.' }
    ],
    mostrarObsequios: true,
    obsTexto: 'Tu presencia es mi mejor regalo. Si deseas tener un detalle conmigo:',
    obsTitulo: 'Lluvia de sobres',
    mostrarGaleria: true,
    galTitulo: 'Mis momentos',
    galeria: ['', '', '', '', '', '', '', ''],
    confTexto: 'Será un honor contar con tu presencia en esta noche tan especial.',
    confLimite: '',
    confTelefono: '',
    teEspero: '¡Te espero!',
    cierreTxt: 'Gracias por ser parte de esta noche tan mágica.',
    fotoCierre: '',
    cancion: 'https://www.youtube.com/watch?v=XP1GA2-jK3s'
  };

  const secciones = [
    { titulo: 'Portada y nombre', icono: '🌹', ancla: '#hero', campos: [
      { k: 'nombre', label: 'Nombre', tipo: 'texto', req: true },
      { k: 'evento', label: 'Tipo de evento', tipo: 'texto' },
      { k: 'fotoPrincipal', label: 'Foto principal (vertical)', tipo: 'foto', ayuda: 'El nombre va arriba a la izquierda: ideal una foto con la quinceañera hacia la derecha' }
    ] },
    { titulo: 'Fecha y lugar', icono: '📍', ancla: '.det', campos: [
      { k: 'fecha', label: 'Fecha y hora de inicio', tipo: 'fechahora', req: true },
      { k: 'zona', label: 'País del evento (para la cuenta regresiva)', tipo: 'zona' },
      { k: 'lugar', label: 'Nombre del lugar', tipo: 'texto' },
      { k: 'direccion', label: 'Dirección', tipo: 'parrafo' },
      { k: 'maps', label: 'Link de Google Maps', tipo: 'link' }
    ] },
    { titulo: 'Código de vestimenta', icono: '👗', ancla: '.vst', campos: [
      { k: 'dressTitulo', label: 'Estilo', tipo: 'texto' },
      { k: 'reservadosColores', label: 'Colores sugeridos', tipo: 'colores', n: 4 },
      { k: 'dressNota', label: 'Nota', tipo: 'texto' }
    ] },
    { titulo: 'Mensaje', icono: '💌', ancla: '.fr', campos: [
      { k: 'saludo', label: 'Saludo', tipo: 'texto' },
      { k: 'frase', label: 'Mensaje', tipo: 'parrafo', ayuda: 'Dejá un renglón vacío para separar párrafos' },
      { k: 'fraseCierre', label: 'Frase final', tipo: 'texto' }
    ] },
    { titulo: 'Calendario y cuenta regresiva', icono: '🗓️', ancla: '.cnt', campos: [
      { k: 'fotoCalendario', label: 'Foto entre el calendario y la cuenta regresiva (vertical)', tipo: 'foto' },
      { k: 'cuentaTexto', label: 'Texto de la cuenta regresiva', tipo: 'texto' }
    ] },
    { titulo: 'Música', icono: '🎵', campos: [
      { k: 'cancion', label: 'Link de la canción en YouTube', tipo: 'link' }
    ] },
    { titulo: 'Itinerario', icono: '🕰️', toggle: 'mostrarItinerario', ancla: '.itin', campos: [
      { k: 'itinerario', label: 'Momentos de la fiesta', tipo: 'lista', n: 10, campos: [
        { k: 'icono', label: 'Ícono', opciones: ICONOS },
        { k: 'hora', label: 'Hora', tipo: 'corto', ph: '8:00 p. m.' },
        { k: 'titulo', label: 'Momento', tipo: 'texto', ph: 'Vals' },
        { k: 'nota', label: 'Nota (opcional)', tipo: 'texto', ph: 'hasta las 2:00 a. m.' }
      ] }
    ] },
    { titulo: 'Obsequios', icono: '🎁', toggle: 'mostrarObsequios', ancla: '.gift', campos: [
      { k: 'obsTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'obsTitulo', label: 'Tipo de regalo', tipo: 'texto' }
    ] },
    { titulo: 'Galería de fotos', icono: '📸', toggle: 'mostrarGaleria', ancla: '.galsec', campos: [
      { k: 'galTitulo', label: 'Título', tipo: 'texto' },
      { k: 'galeria', label: 'Fotos (hasta 8)', tipo: 'fotos', n: 8 }
    ] },
    { titulo: 'Confirmación de asistencia', icono: '✅', ancla: '.conf-form', campos: [
      { k: 'confTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'confLimite', label: 'Fecha límite para confirmar (opcional)', tipo: 'texto', ayuda: 'Ej.: 5 de diciembre' },
      { k: 'confTelefono', label: 'WhatsApp que recibe las confirmaciones', tipo: 'texto', ayuda: 'Con código de país, ej.: +57 321 841 1377' }
    ] },
    { titulo: 'Cierre', icono: '♥', ancla: '.fin', campos: [
      { k: 'teEspero', label: 'Despedida', tipo: 'texto' },
      { k: 'cierreTxt', label: 'Agradecimiento', tipo: 'parrafo' },
      { k: 'fotoCierre', label: 'Foto de cierre (vertical)', tipo: 'foto' }
    ] }
  ];

  function html(d, B) {
    const F = window.F;
    const dia = +F.dia(d.fecha);
    const cal = F.semanas(d.fecha).flat().map((n) => n == null ? '<div class="d"></div>' : n === dia ? `<div class="d hl"><span>${n}</span></div>` : `<div class="d">${n}</div>`).join('');
    const cols = (Array.isArray(d.reservadosColores) ? d.reservadosColores : []).filter((c) => /^#[0-9a-f]{6}$/i.test(c));
    const itin = F.lista(d.itinerario).map((it) => `<li><img class="it-ico" src="${B}assets/${ICO_ARCH[it.icono] || ICO_ARCH.copas}" alt=""><span class="it-h">${F.esc(it.hora)}</span><p class="it-t">${F.esc(it.titulo)}</p>${it.nota ? `<p class="it-s">${F.esc(it.nota)}</p>` : ''}</li>`).join('');
    const gal = (d.galeria || []).filter(Boolean).map((u) => `<div class="gal-item"><img src="${F.url(u)}" alt=""></div>`).join('');
    const pars = String(d.frase || '').split(/\n\s*\n/).filter((x) => x.trim());
    const m = d.marca || {};
    return `
<div id="cover" onclick="openInv()" role="button" tabindex="0" aria-label="Toca la puerta para abrir la invitación">
  <div class="stage" id="stage">
    <div class="base"></div>
    <div class="behind"></div>
    <div class="door l"><div class="di"></div></div>
    <div class="door r"><div class="di"></div></div>
    <div class="tap">TOCA LA PUERTA PARA ABRIR</div>
  </div>
</div>
<div id="fx"></div>

<main id="content">
  <section class="hero" id="hero">
    <img src="${F.foto(d.fotoPrincipal, B)}" alt="">
    <div class="h-in">
      <p class="h-k">${F.esc((d.evento || '').toUpperCase())}</p>
      <p class="h-n" data-ajustar>${F.esc(d.nombre)}</p>
    </div>
  </section>

  <section class="sec det reveal">
    <div class="glass">
      <h2 class="title">DETALLES DEL EVENTO</h2>
      ${S.ORN}
      <div class="d-row">${S.ICAL}<p class="d-k">FECHA</p><p class="d-v">${F.diaSemana(d.fecha)} ${F.dia(d.fecha)} de ${F.mes(d.fecha).toLowerCase()} de ${F.anio(d.fecha)}</p></div>
      <div class="d-row">${S.IRELOJ}<p class="d-k">HORA</p><p class="d-v">${F.esc(F.hora(d.fecha))}</p></div>
      <div class="d-row">${S.IPIN}<p class="d-k">LUGAR</p><p class="d-big">${F.esc(d.lugar)}</p>
        <p class="d-dir">${F.br(d.direccion)}</p>
        ${d.maps ? `<a class="btn" href="${F.url(d.maps)}" target="_blank" rel="noopener">${S.PIN}CÓMO LLEGAR</a>` : ''}
      </div>
    </div>
  </section>

  <section class="sec soft vst reveal">
    <h2 class="title">CÓDIGO DE VESTIMENTA</h2>
    ${S.ORN}
    <p class="dc">${F.esc((d.dressTitulo || '').toUpperCase())}</p>
    <img class="vic" src="${B}assets/pareja.webp" alt="">
    <div class="vlab"><b>CABALLEROS</b><b>DAMAS</b></div>
    ${d.dressNota || cols.length ? `<span class="chip">${cols.map((c) => `<i style="background:${c}"></i>`).join('')}${F.esc((d.dressNota || '').toUpperCase())}</span>` : ''}
  </section>

  <section class="sec frase reveal">
    ${S.ORN}
    <div class="fr">
      ${pars.map((p, i) => `<p>${i === 0 && d.saludo ? `<span class="hola">${F.esc(d.saludo)}</span>` : ''}${F.br(p.trim())}</p>`).join('')}
      ${d.fraseCierre ? `<p class="cierre">${F.esc(d.fraseCierre)}</p>` : ''}
    </div>
    ${S.ORN}
  </section>

  <section class="cnt reveal">
    <div class="top glass">
      <div class="cal-head"><p class="cal-m">${F.mes(d.fecha)}</p><p class="cal-y">${F.anio(d.fecha)}</p></div>
      <div class="cg"><div class="h">L</div><div class="h">M</div><div class="h">M</div><div class="h">J</div><div class="h">V</div><div class="h">S</div><div class="h">D</div>${cal}</div>
    </div>
    <img src="${F.foto(d.fotoCalendario, B)}" alt="">
    <div class="bot glass">
      <p class="cd-h">${F.esc(d.cuentaTexto)}</p>
      <div class="cd">
        <div class="cd-box"><div class="cd-num" id="cd-d">0</div><div class="cd-lbl">DÍAS</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-h">00</div><div class="cd-lbl">HORAS</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-m">00</div><div class="cd-lbl">MIN</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-s">00</div><div class="cd-lbl">SEG</div></div>
      </div>
      <button class="btn ghost" onclick="agregarCalendario()">${S.CAL}AGENDA LA FECHA</button>
    </div>
  </section>

  ${d.mostrarItinerario && itin ? `
  <section class="sec soft reveal">
    <h2 class="title">ITINERARIO</h2>
    ${S.ORN}
    <ol class="itin">${itin}</ol>
  </section>` : ''}

  ${d.mostrarObsequios ? `
  <section class="sec soft gift reveal">
    <h2 class="title">OBSEQUIOS</h2>
    ${S.ORN}
    <p class="lead" style="font-style:italic;max-width:330px;margin:0 auto">${F.br(d.obsTexto)}</p>
    ${S.ENV}
    <b>${F.esc((d.obsTitulo || '').toUpperCase())}</b>
  </section>` : ''}

  ${d.mostrarGaleria && gal ? `
  <section class="galsec reveal">
    <h2 class="title">${F.esc((d.galTitulo || '').toUpperCase())}</h2>
    ${S.ORN}
    <div class="gal">
      <button class="gal-nav gal-prev" onclick="arGal(-1)" aria-label="Anterior">‹</button>
      <div class="gal-track" id="galTrack">${gal}</div>
      <button class="gal-nav gal-next" onclick="arGal(1)" aria-label="Siguiente">›</button>
      <div class="gal-dots" id="galDots"></div>
    </div>
  </section>` : ''}

  <section class="sec soft reveal">
    <h2 class="title">CONFIRMA TU<br>ASISTENCIA</h2>
    ${S.ORN}
    <p class="lead">${F.br(d.confTexto)}</p>
    ${d.confLimite ? `<div class="deadline"><span>CONFIRMA TU ASISTENCIA ANTES DEL</span><b>${F.esc(d.confLimite)}</b></div>` : ''}
    <div class="conf-form">
      <label class="conf-label" for="confNombre">NOMBRE</label>
      <input type="text" id="confNombre" class="conf-input" placeholder="Tu nombre y apellido" autocomplete="name">
      <label class="conf-label">¿ASISTIRÁS?</label>
      <div class="opt-row" role="radiogroup">
        <button type="button" class="opt" data-v="Sí, asistiré" onclick="arOpcion(this)">Sí, asistiré</button>
        <button type="button" class="opt" data-v="No podré asistir" onclick="arOpcion(this)">No podré</button>
      </div>
      <label class="conf-label" for="confMensaje">MENSAJE PARA ${F.esc((d.nombre || '').toUpperCase())} (OPCIONAL)</label>
      <textarea id="confMensaje" class="conf-input conf-textarea" placeholder="Déjale unas palabras…"></textarea>
      <p class="conf-msg" id="confMsg"></p>
      <button class="btn conf-send" onclick="arConfirmar()">${S.WA}CONFIRMAR POR WHATSAPP</button>
    </div>
  </section>

  <section class="fin reveal">
    <div class="fz">
      <p class="te">${F.esc(d.teEspero)}</p>
      <p class="ft">${F.br(d.cierreTxt)}</p>
      ${S.ORN}
      <p class="firma">${F.esc(d.nombre)}</p>
    </div>
    <img src="${F.foto(d.fotoCierre, B)}" alt="">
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

<div class="lb" id="lb" onclick="if(event.target===this)arLbCerrar()">
  <button class="lb-x" onclick="arLbCerrar()" aria-label="Cerrar">×</button>
  <button class="lb-nav lb-prev" onclick="arLbPaso(-1)" aria-label="Anterior">‹</button>
  <img id="lbImg" alt="Foto">
  <button class="lb-nav lb-next" onclick="arLbPaso(1)" aria-label="Siguiente">›</button>
</div>
<div id="musicBar" data-musica><button class="mbtn" onclick="toggleMusic()" aria-label="Música"><span data-musica-icono>♪</span></button></div>`;
  }

  const $ = (id) => document.getElementById(id);
  let gen = 0, asiste = '', io = null, galAuto = null, lbI = 0;
  const items = () => [...document.querySelectorAll('#galTrack .gal-item')];
  function galIndex() { const t = $('galTrack'); if (!t) return 0; const c = t.scrollLeft + t.clientWidth / 2; let best = 0, bd = 1e9; items().forEach((it, i) => { const dd = Math.abs(it.offsetLeft + it.offsetWidth / 2 - c); if (dd < bd) { bd = dd; best = i; } }); return best; }
  function galUpdate() { const i = galIndex(), dots = $('galDots'); if (dots) [...dots.children].forEach((x, k) => x.classList.toggle('on', k === i)); }
  window.arGal = function (dir) { const t = $('galTrack'), its = items(); if (!t || !its.length) return; const it = its[Math.min(its.length - 1, Math.max(0, galIndex() + dir))]; t.scrollTo({ left: it.offsetLeft - (t.clientWidth - it.offsetWidth) / 2, behavior: 'smooth' }); };
  window.arLbAbrir = (i) => { lbI = i; $('lbImg').src = items()[i].querySelector('img').src; $('lb').classList.add('open'); };
  window.arLbCerrar = () => $('lb').classList.remove('open');
  window.arLbPaso = (dd) => { const n = items().length; window.arLbAbrir((lbI + dd + n) % n); };

  function init() {
    gen++; asiste = ''; clearInterval(galAuto);
    const st = $('stage');
    [[14, 8, 14, 2.8, 0], [86, 10, 13, 3, 1.1], [50, 30, 12, 2.4, .5], [30, 45, 11, 2.7, 1.6], [70, 52, 12, 2.6, 1.9], [48, 62, 10, 2.5, 1.3], [20, 80, 11, 2.4, .6], [82, 84, 12, 2.9, .3]].forEach(([x, y, s, du, dl]) => { const e = document.createElement('span'); e.className = 'spark'; e.textContent = '✦'; e.style.left = x + '%'; e.style.top = y + '%'; e.style.fontSize = s + 'px'; e.style.setProperty('--d', du + 's'); e.style.setProperty('--dl', dl + 's'); st.appendChild(e); });
    const fx = $('fx'), n = innerWidth < 600 ? 12 : 18;
    for (let i = 0; i < n; i++) { const e = document.createElement('span'); e.className = 'petal' + (i % 3 === 0 ? ' w' : ''); e.style.left = Math.random() * 100 + '%'; const f = 12 + Math.random() * 10; e.style.animationDuration = f + 's'; e.style.animationDelay = (-Math.random() * f) + 's'; e.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px'); fx.appendChild(e); }
    const t = $('galTrack');
    if (t) {
      const dots = $('galDots');
      items().forEach((it, i) => { dots.appendChild(document.createElement('span')); it.addEventListener('click', () => window.arLbAbrir(i)); });
      t.addEventListener('scroll', () => { clearTimeout(t._t); t._t = setTimeout(galUpdate, 80); }); galUpdate();
      galAuto = setInterval(() => { if ($('lb').classList.contains('open')) return; if (galIndex() >= items().length - 1) t.scrollTo({ left: 0, behavior: 'smooth' }); else window.arGal(1); }, 4200);
      t.addEventListener('touchstart', () => clearInterval(galAuto), { passive: true });
    }
    if (io) io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  }
  function abrir() {
    const g = gen, c = $('cover'); c.classList.add('opening'); document.body.classList.add('locked');
    setTimeout(() => { if (g !== gen) return; document.body.classList.remove('locked'); window.scrollTo(0, 0); $('content').classList.add('show'); }, 2300);
    setTimeout(() => { if (g !== gen) return; $('fx').classList.add('show'); c.classList.add('gone'); }, 2500);
  }
  function yaAbierta() {
    $('cover').classList.add('opening', 'gone'); $('content').classList.add('show'); $('fx').classList.add('show');
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }
  window.arOpcion = (b) => { document.querySelectorAll('.opt').forEach((o) => o.classList.remove('sel')); b.classList.add('sel'); asiste = b.dataset.v; };
  window.arConfirmar = function () {
    const d = window.DATOS, nombre = $('confNombre').value.trim(), msj = $('confMensaje').value.trim(), out = $('confMsg');
    if (!nombre) { out.textContent = 'Escribe tu nombre para confirmar.'; return; }
    if (!asiste) { out.textContent = 'Elige si asistirás o no.'; return; }
    out.textContent = '';
    let t = `👑💗 Confirmación de asistencia – ${d.evento || ''} de ${d.nombre || ''}\n\nNombre: ${nombre}\nRespuesta: ${asiste}`;
    if (msj) t += `\nMensaje: ${msj}`;
    const num = String(d.confTelefono || '').replace(/\D/g, '');
    window.open(num ? `https://api.whatsapp.com/send?phone=${num}&text=${encodeURIComponent(t)}` : `https://wa.me/?text=${encodeURIComponent(t)}`, '_blank');
  };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('lb')) window.arLbCerrar(); });

  window.PLANTILLAS = window.PLANTILLAS || {};
  window.PLANTILLAS['arco-rosas'] = {
    nombre: 'Arco de Rosas', defaults, secciones,
    vaciar: ['lugar', 'direccion', 'confTelefono', 'confLimite'],
    css: (B) => CSS.split('__B__').join(B),
    html, init, abrir, yaAbierta
  };
})();
