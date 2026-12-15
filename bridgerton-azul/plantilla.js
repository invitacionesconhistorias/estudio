/* Plantilla "Bridgerton Azul" — basada en la invitación de María José (alta sociedad) */
(function () {
  const CSS = "\n@font-face{font-family:'Amoresa';src:url(__B__../_fuentes/5f9274825d.woff2) format('woff2');font-display:swap}\n:root{--vino:#254885;--rosa-osc:#4d71b0;--rosa:#93b0e1;--rosa-cla:#dce6f7;--papel:#f5f8fe;--oro:#c4955a;--oro-cla:#e8c99a;--texto:#2c3d59;--script:'Amoresa','Great Vibes',cursive}\n*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{background:#c8d7f1;color:var(--texto);font-family:'Cormorant Garamond',Georgia,serif;overflow-x:hidden}\nbody.locked{overflow:hidden;height:100%}\nimg{display:block;max-width:100%}\nbutton{font:inherit}\n\n/* ===== SECUENCIA ===== */\n#seq{position:fixed;inset:0;z-index:100;overflow:hidden;background:#acc1e6;transition:opacity 1.2s ease,visibility 1.2s ease}\n#seq.gone{opacity:0;visibility:hidden;pointer-events:none}\n.scene{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity 1.1s ease;pointer-events:none}\n.scene.on{opacity:1;pointer-events:auto}\n.stage{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100vw, calc(100vh * 0.5628));height:max(100vh, calc(100vw * 1.7768));container-type:inline-size}\n@supports (height:100svh){.stage{width:max(100vw, calc(100svh * 0.5628));height:max(100svh, calc(100vw * 1.7768))}}\n.stage>img,.kb>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.kb{position:absolute;inset:0}\n\n/* escena 1: sobre */\n#s1{cursor:pointer}\n#s1 .stage{animation:breathe 9s ease-in-out infinite}\n@keyframes breathe{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.018)}}\n.seal{position:absolute;left:49.9%;width:36cqw;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;\n  background:radial-gradient(circle,rgba(236,243,254,.75) 0%,rgba(193,215,252,.3) 38%,rgba(193,215,252,0) 68%);mix-blend-mode:screen;animation:pulse 2.4s ease-in-out infinite}\n#s1 .seal{top:52.6%}\n@keyframes pulse{0%,100%{opacity:.35;transform:translate(-50%,-50%) scale(.8)}50%{opacity:1;transform:translate(-50%,-50%) scale(1.06)}}\n#seq.opening #s1 .seal{animation:burst 1s ease-out forwards}\n@keyframes burst{0%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-50%) scale(3.4)}}\n.to{position:absolute;left:0;right:0;top:61.6%;text-align:center;font-family:var(--script);font-size:7.4cqw;line-height:1.3;padding-top:.1em;color:var(--vino);white-space:nowrap;text-shadow:0 1px 0 rgba(255,255,255,.6)}\n.tap{position:absolute;left:50%;top:69.4%;transform:translateX(-50%);white-space:nowrap;font-family:'Cinzel',serif;letter-spacing:.24em;font-size:13px;font-size:3.1cqw;\n  color:#fff;padding:.7em 1.5em;border-radius:40px;background:rgba(57,93,155,.88);border:1px solid rgba(236,243,254,.9);animation:glow 2.4s ease-in-out infinite}\n@keyframes glow{0%,100%{box-shadow:0 0 10px rgba(203,221,252,.35)}50%{box-shadow:0 0 28px rgba(193,215,252,.95)}}\n#seq.opening .tap,#seq.opening .to{opacity:0;animation:none;transition:opacity .35s}\n\n/* escena 2: carta */\n#s2 .letter-wrap{position:absolute;left:12.54cqw;top:41.233cqw;width:74.389cqw;height:67.588cqw}\n#s2 .letter{position:absolute;inset:0;background:url(__B__assets/carta.webp) center/100% 100% no-repeat;transform:translateY(46cqw);transition:transform 1.9s cubic-bezier(.25,.1,.25,1)}\n#s2.rise .letter{transform:none}\n#s2 .front{position:absolute;left:0;top:80.765cqw;width:100cqw;height:96.918cqw;background:url(__B__assets/sobre-frente.webp) center/100% 100% no-repeat}\n#s2 .seal{top:63.4%;width:30cqw}\n#s2 .lglow{position:absolute;left:50%;top:44%;width:90cqw;height:60cqw;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(ellipse,rgba(255,250,240,.55),rgba(255,250,240,0) 65%);opacity:0;transition:opacity 1.6s ease 1.4s;pointer-events:none}\n#s2.rise .lglow{opacity:1}\n\n/* escenas 3 y 4: recorrido de cámara */\n#s3 .kb{transform:translateY(19%) scale(1.38)}\n#s3.move .kb{transform:translateY(-2.5%) scale(1.05);transition:transform 7s cubic-bezier(.45,.05,.4,1)}\n#s4 .kb{transform:scale(1.03)}\n#s4.move .kb{transform:translate(-2%,-1.5%) scale(1.2);transition:transform 29s ease-out}\n\n.spark{position:absolute;pointer-events:none;color:#fff8f0;text-shadow:0 0 6px #e3edfe,0 0 14px #bacff4;line-height:1;animation:tw var(--d,2.6s) ease-in-out infinite;animation-delay:var(--dl,0s);transform:translate(-50%,-50%);z-index:3}\n@keyframes tw{0%,100%{opacity:0;transform:translate(-50%,-50%) scale(.4) rotate(0)}50%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(45deg)}}\n\n/* subtítulos y saltar */\n#sub{position:absolute;left:50%;bottom:calc(78px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:min(88vw,460px);z-index:20;text-align:center;\n  padding:.85rem 1.1rem;border-radius:14px;background:rgba(245,248,254,.82);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border:1px solid rgba(196,149,90,.55);\n  box-shadow:0 10px 26px rgba(35,64,116,.22);font-style:italic;font-size:clamp(1.02rem,4.3vw,1.2rem);line-height:1.45;color:var(--vino);opacity:0;transition:opacity .6s ease}\n#sub.show{opacity:1}\n#skip{position:absolute;top:calc(14px + env(safe-area-inset-top,0px));right:14px;z-index:21;border:1px solid rgba(241,246,254,.9);background:rgba(37,72,133,.55);color:#fff;\n  font-family:'Cinzel',serif;letter-spacing:.16em;font-size:.72rem;padding:.55rem 1rem;border-radius:30px;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .6s;backdrop-filter:blur(4px)}\n#seq.opening #skip{opacity:1;pointer-events:auto}\n\n/* pétalos */\n#petals{position:fixed;inset:0;pointer-events:none;z-index:15;overflow:hidden;opacity:0;transition:opacity 2s ease}\n#petals.show{opacity:1}\n#petals.low{z-index:60}\n.pt{position:absolute;top:-24px;width:12px;height:9px;border-radius:70% 0 70% 0;background:linear-gradient(135deg,#d8e6fd,#94b3ea);opacity:.9;animation:fall linear infinite}\n@keyframes fall{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(var(--dx,40px),110vh) rotate(var(--r,540deg))}}\n\n/* ===== FINAL ===== */\n#final{opacity:0;transition:opacity 1.4s ease;min-height:100vh;background:radial-gradient(ellipse at 50% 0%,#e4ecfa,#c8d7f1 60%,#b8cbeb)}\n#final.show{opacity:1}\n.card{position:relative;max-width:540px;margin:0 auto;container-type:inline-size;aspect-ratio:941/1671;background:url(__B__assets/tarjeta.webp) center/100% 100% no-repeat;box-shadow:0 0 50px rgba(55,88,145,.25)}\n.ov{position:absolute;line-height:normal}\n.cinfo{left:11%;right:11%;top:20.3%;text-align:center}\n.k{font-family:'Cinzel',serif;letter-spacing:.34em;padding-left:.34em;font-size:3cqw;color:var(--rosa-osc);margin-bottom:1.4cqw}\n.name{font-family:var(--script);font-size:8.4cqw;line-height:1.28;padding-top:.12em;color:var(--vino);white-space:nowrap}\n.sur{font-family:'Cinzel',serif;letter-spacing:.3em;padding-left:.3em;font-size:3cqw;color:var(--vino);margin-top:-.4cqw}\n.orn{display:block;width:44cqw;height:4.4cqw;margin:2.2cqw auto 1.8cqw;color:var(--oro)}\n.phrase{font-style:italic;font-size:4.5cqw;line-height:1.35;color:var(--texto)}\n.date{display:flex;align-items:center;justify-content:center;gap:3cqw;margin-top:3cqw}\n.date .d{font-family:'Playfair Display',serif;font-size:13cqw;line-height:1;color:var(--vino)}\n.date .bar{width:1px;align-self:stretch;background:var(--oro)}\n.date .r{text-align:left;font-family:'Cinzel',serif;color:var(--vino);letter-spacing:.12em}\n.date .r b{display:block;font-weight:500;font-size:4.6cqw;letter-spacing:.14em}\n.date .r span{display:block;font-size:3cqw;margin-top:.6cqw;color:var(--rosa-osc)}\n.arr{margin-top:2.4cqw;font-family:'Cinzel',serif;font-size:3.1cqw;letter-spacing:.2em;padding-left:.2em;color:var(--vino)}\n.arr b{font-weight:600}\n.hb{position:absolute;top:65.65%;width:17.2%;aspect-ratio:1;transform:translate(-50%,-50%);border:none;border-radius:50%;background:transparent;cursor:pointer}\n.hb::after{content:'';position:absolute;inset:-4%;border-radius:50%;border:2px solid rgba(255,255,255,.9);opacity:0;animation:ring 4.8s ease-out infinite;animation-delay:var(--dl,0s)}\n@keyframes ring{0%{opacity:0;transform:scale(.92)}8%{opacity:.95}22%{opacity:0;transform:scale(1.22)}100%{opacity:0}}\n.hb:focus-visible{outline:2px solid var(--vino);outline-offset:3px}\n.hb:active{transform:translate(-50%,-50%) scale(.95)}\n.lbl{position:absolute;top:71.7%;width:22%;transform:translateX(-50%);text-align:center;font-family:'Cinzel',serif;font-size:2.55cqw;letter-spacing:.08em;line-height:1.25;color:var(--vino);font-weight:500}\n.hint{left:0;right:0;top:58.3%;text-align:center;font-family:'Cormorant Garamond',serif;font-style:italic;font-size:3.3cqw;color:var(--rosa-osc)}\n.cbot{left:16%;right:16%;top:74.6%;text-align:center}\n.cbot .par{font-style:italic;font-size:3.6cqw;color:var(--texto)}\n.cbot .pn{font-family:'Cinzel',serif;font-size:2.9cqw;letter-spacing:.14em;color:var(--vino);margin-top:.6cqw}\n.cd{display:flex;justify-content:center;gap:2cqw;margin-top:2.2cqw}\n.cd div{width:12.4cqw;padding:1.4cqw 0 1cqw;border-radius:2cqw;background:rgba(245,248,254,.72);border:1px solid rgba(196,149,90,.6)}\n.cd b{display:block;font-family:'Playfair Display',serif;font-weight:400;font-size:4.8cqw;line-height:1.1;color:var(--vino)}\n.cd small{display:block;font-family:'Cinzel',serif;font-size:1.9cqw;letter-spacing:.12em;color:var(--rosa-osc)}\n.fmj{font-family:var(--script);font-size:8.4cqw;line-height:1.25;color:#c46d8b;margin-top:.2cqw;text-shadow:0 0 6px rgba(255,255,255,.95),0 0 2px #fff}\n.pt.rs{background:linear-gradient(135deg,#fde6ee,#f1b3c7)}\n.te{font-family:var(--script);font-size:7.2cqw;line-height:1.3;padding-top:.1em;color:var(--vino);margin-top:1.4cqw;white-space:nowrap}\n\n/* ventanas */\n.modal{position:fixed;inset:0;z-index:200;background:rgba(28,50,87,.45);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;padding:1rem;opacity:0;visibility:hidden;transition:opacity .35s ease,visibility .35s}\n.modal.open{opacity:1;visibility:visible}\n.mbox{position:relative;width:100%;max-width:370px;max-height:88vh;overflow:auto;background:linear-gradient(180deg,#f8fbff,#eff4fc);border-radius:18px;padding:2.2rem 1.4rem 1.7rem;text-align:center;\n  border:1px solid rgba(196,149,90,.7);box-shadow:0 0 0 6px rgba(245,248,254,.85),0 0 0 7px rgba(196,149,90,.45),0 24px 50px rgba(28,50,87,.4);transform:translateY(16px) scale(.97);transition:transform .4s cubic-bezier(.2,.8,.3,1)}\n.modal.open .mbox{transform:none}\n.mx{position:absolute;top:8px;right:10px;width:38px;height:38px;border:none;background:none;font-size:1.7rem;color:var(--vino);cursor:pointer}\n.mico{width:62px;height:62px;margin:0 auto .5rem;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#a8c2ee,#6f91cb);color:#fff3e6;box-shadow:inset 0 0 0 2px rgba(232,201,154,.9),0 6px 14px rgba(55,92,155,.3)}\n.mico svg{width:30px;height:30px}\n.mk{font-family:'Cinzel',serif;letter-spacing:.28em;font-size:.72rem;color:var(--rosa-osc);margin-bottom:.5rem}\n.mt{font-family:var(--script);font-size:2.4rem;line-height:1.3;padding-top:.22em;color:var(--vino)}\n.mline{width:150px;height:1px;margin:.5rem auto 1rem;background:linear-gradient(90deg,transparent,var(--oro),transparent)}\n.mtext{font-size:1.18rem;line-height:1.55;color:var(--texto)}\n.mtext strong{color:var(--vino);font-weight:600}\n.mlabel{font-family:'Cinzel',serif;letter-spacing:.2em;font-size:.7rem;color:var(--rosa-osc);margin:1.1rem 0 .3rem}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;margin-top:1.1rem;padding:.85rem 1.6rem;border-radius:40px;border:1px solid rgba(236,243,254,.8);cursor:pointer;text-decoration:none;\n  background:linear-gradient(135deg,#6c92d3,#3a60a2);color:#fff;font-family:'Cinzel',serif;font-weight:600;letter-spacing:.1em;font-size:.8rem;box-shadow:0 8px 20px rgba(55,92,155,.3)}\n.btn.ghost{background:transparent;color:var(--vino);border-color:rgba(37,72,133,.45);box-shadow:none}\n.btn svg{width:17px;height:17px}\n.btn:active{transform:scale(.97)}\n.btn:focus-visible{outline:2px solid var(--vino);outline-offset:3px}\n.sws{display:flex;justify-content:center;gap:.55rem;margin:.6rem 0 .4rem}\n.sws i{width:38px;height:38px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px rgba(196,149,90,.7),0 4px 10px rgba(35,64,116,.2)}\n.rain{position:relative;height:90px;max-width:240px;margin:0 auto;overflow:hidden;-webkit-mask-image:linear-gradient(to bottom,transparent,#000 25%,#000 70%,transparent);mask-image:linear-gradient(to bottom,transparent,#000 25%,#000 70%,transparent)}\n.rain svg{position:absolute;top:-30px;width:28px;height:20px;color:var(--rosa-osc);animation:drop linear infinite}\n@keyframes drop{0%{transform:translateY(0) rotate(-12deg)}50%{transform:translateY(70px) rotate(10deg)}100%{transform:translateY(140px) rotate(-8deg)}}\n.conf-form{text-align:left;margin-top:.4rem}\n.conf-label{display:block;font-family:'Cinzel',serif;letter-spacing:.12em;font-size:.7rem;color:var(--vino);margin:.9rem 0 .35rem}\n.conf-input{width:100%;padding:.7rem .85rem;border:1px solid rgba(77,113,176,.35);border-radius:10px;background:#fff;font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:var(--texto)}\n.conf-input:focus{outline:none;border-color:var(--rosa-osc);box-shadow:0 0 0 3px rgba(147,176,225,.3)}\ntextarea.conf-input{min-height:70px;resize:vertical}\n.opt-row{display:flex;gap:.5rem}\n.opt{flex:1;padding:.65rem .3rem;border-radius:10px;border:1px solid rgba(77,113,176,.35);background:#fff;cursor:pointer;font-size:1.08rem;color:var(--texto)}\n.opt.sel{background:linear-gradient(135deg,#6c92d3,#3a60a2);color:#fff;border-color:transparent;font-weight:600}\n.conf-msg{min-height:1.2rem;margin-top:.5rem;font-style:italic;color:var(--vino);text-align:center}\n.conf-send{width:100%}\n\n/* marca */\n.brand{text-align:center;padding:2rem 1rem 2.6rem;background:linear-gradient(135deg,#3a60a2,#214075);color:#f3f7fe}\n.brand small{display:block;font-family:'Cinzel',serif;letter-spacing:.25em;font-size:.68rem;opacity:.85}\n.brand .bname{font-family:var(--script);font-size:2.3rem;color:#e7effe;margin:1rem 0;line-height:1.25;padding-top:.1em}\n.brand-links{display:flex;justify-content:center;gap:1rem}\n.brand-links a{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid rgba(231,239,254,.6);color:#e7effe}\n.brand-links svg{width:22px;height:22px}\n.replay{display:inline-block;margin-top:1.4rem;background:none;border:none;color:#dbe7fd;font-family:'Cinzel',serif;letter-spacing:.14em;font-size:.7rem;cursor:pointer;text-decoration:underline;text-underline-offset:4px}\n\n/* música */\n#musicBar{position:fixed;right:14px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:150;opacity:0;pointer-events:none;transition:opacity .8s ease}\n#musicBar.show{opacity:1;pointer-events:auto}\n#musicBar .mbtn{width:50px;height:50px;border-radius:50%;border:1px solid rgba(236,243,254,.9);cursor:pointer;background:linear-gradient(135deg,#6c92d3,#3a60a2);color:#fff;font-weight:700;font-size:1rem;box-shadow:0 8px 20px rgba(35,64,116,.35);display:flex;align-items:center;justify-content:center}\n\n@media (prefers-reduced-motion: reduce){#s1 .stage,.seal,.tap,.spark,.hb::after,.rain svg{animation:none!important}#petals{display:none}#s3 .kb,#s4 .kb{transition:none!important}}\n.dimg{height:170px;width:auto;margin:.2rem auto .4rem;filter:drop-shadow(0 2px 4px rgba(40,50,80,.2))}\n";
  const WA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z"/></svg>';
  const PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';

  const defaults = {
    nombre: 'Isabella',
    nombreCorto: 'Isa',
    apellidos: 'Martínez Ruiz',
    evento: 'Mis XV Años',
    frase: 'Una velada de elegancia, música y misterio.',
    fecha: '2027-01-22T19:00',
    zona: 'America/Bogota',
    llegadaTexto: 'Llegada',
    faltanTexto: 'Faltan para vernos…',
    teEspero: '¡Te espero!',
    cancion: '',
    confTexto: 'Tu presencia hará esta velada aún más especial.',
    conf1Texto: 'Confirmar · WhatsApp 1', conf1Tel: '',
    conf2Texto: '', conf2Tel: '',
    lugar: 'Salón de eventos',
    direccion: 'Dirección del lugar\nCiudad',
    maps: '',
    obsTitulo: 'Lluvia de sobres',
    obsTexto: 'Tu presencia es mi mejor regalo. Si deseas tener un detalle conmigo, habrá una **lluvia de sobres** durante la celebración.',
    dressTitulo: 'Traje formal',
    paletaTexto: 'Tonos oscuros',
    reservadosColores: ['#1d2a4d', '#5a1626', '#173d33', '#1b1b1f']
  };

  const secciones = [
    { titulo: 'Portada y nombre', icono: '👑', ancla: '.cinfo', campos: [
      { k: 'nombre', label: 'Nombre', tipo: 'texto', req: true },
      { k: 'nombreCorto', label: 'Nombre corto o apodo (sobre y firma)', tipo: 'texto', ayuda: 'Ej.: Majo, Isa, Vale' },
      { k: 'apellidos', label: 'Apellidos', tipo: 'texto' },
      { k: 'evento', label: 'Tipo de evento', tipo: 'texto' },
      { k: 'frase', label: 'Frase', tipo: 'parrafo' }
    ] },
    { titulo: 'Fecha y lugar', icono: '📍', ancla: '.date', campos: [
      { k: 'fecha', label: 'Fecha y hora de llegada', tipo: 'fechahora', req: true },
      { k: 'zona', label: 'País del evento (para la cuenta regresiva)', tipo: 'zona' },
      { k: 'lugar', label: 'Nombre del lugar', tipo: 'texto' },
      { k: 'direccion', label: 'Dirección', tipo: 'parrafo' },
      { k: 'maps', label: 'Link de Google Maps', tipo: 'link', ayuda: 'En Google Maps: Compartir → Copiar vínculo' }
    ] },
    { titulo: 'Música', icono: '🎵', campos: [
      { k: 'cancion', label: 'Link de la canción en YouTube', tipo: 'link', ayuda: 'Ideal una versión instrumental de cuerdas, estilo Bridgerton' }
    ] },
    { titulo: 'Confirmación de asistencia', icono: '✅', ancla: '.cbot', campos: [
      { k: 'confTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'conf1Texto', label: 'Botón 1: texto', tipo: 'texto' },
      { k: 'conf1Tel', label: 'Botón 1: WhatsApp que recibe', tipo: 'texto', ayuda: 'Con código de país, ej.: +57 319 683 5946' },
      { k: 'conf2Texto', label: 'Botón 2: texto (opcional)', tipo: 'texto' },
      { k: 'conf2Tel', label: 'Botón 2: WhatsApp que recibe', tipo: 'texto' }
    ] },
    { titulo: 'Regalos', icono: '🎁', campos: [
      { k: 'obsTitulo', label: 'Título', tipo: 'texto' },
      { k: 'obsTexto', label: 'Texto', tipo: 'parrafo', ayuda: 'Para resaltar palabras, ponelas entre **dobles asteriscos**' }
    ] },
    { titulo: 'Código de vestimenta', icono: '👗', campos: [
      { k: 'dressTitulo', label: 'Estilo', tipo: 'texto' },
      { k: 'paletaTexto', label: 'Paleta sugerida, en palabras', tipo: 'texto' },
      { k: 'reservadosColores', label: 'Colores de la paleta', tipo: 'colores', n: 5 }
    ] },
    { titulo: 'Textos de la tarjeta', icono: '✒️', ancla: '.te', campos: [
      { k: 'llegadaTexto', label: 'Palabra antes de la hora', tipo: 'texto' },
      { k: 'faltanTexto', label: 'Texto de la cuenta regresiva', tipo: 'texto' },
      { k: 'teEspero', label: 'Despedida', tipo: 'texto' }
    ] }
  ];

  const neg = (t) => F.br(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  function html(d, B) {
    const F = window.F;
    const corto = d.nombreCorto || d.nombre;
    const cols = (Array.isArray(d.reservadosColores) ? d.reservadosColores : []).filter((c) => /^#[0-9a-f]{6}$/i.test(c));
    const hora = F.hora(d.fecha).toUpperCase();
    const m = d.marca || {};
    const btnConf = (t, n) => t ? `<button class="btn conf-send" style="margin-top:.6rem" onclick="bjConfirmar('${String(n || '').replace(/\D/g, '')}')">${WA}${F.esc(t)}</button>` : '';
    return `
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <symbol id="mask" viewBox="0 0 64 30"><path fill="currentColor" d="M32 3l10 12-10 12-10-12zM14 15l4-4 4 4-4 4zM42 15l4-4 4 4-4 4zM4 14.2h7v1.6H4zM53 14.2h7v1.6h-7z"/></symbol>
  <symbol id="env" viewBox="0 0 30 22"><rect x="1" y="1" width="28" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M1.5 2l13.5 10L28.5 2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="15" cy="12" r="2.2" fill="currentColor"/></symbol>
</defs></svg>

<div id="seq">
  <div class="scene on" id="s1" onclick="openInv()" role="button" tabindex="0" aria-label="Toca para abrir la invitación">
    <div class="stage" id="st1">
      <img src="${B}assets/escena1.webp" alt="">
      <div class="seal"></div>
      <div class="to">${F.esc(corto)}</div>
      <div class="tap">TOCA PARA ABRIR</div>
    </div>
  </div>
  <div class="scene" id="s2">
    <div class="stage" id="st2">
      <img src="${B}assets/escena2.webp" alt="">
      <div class="letter-wrap"><div class="letter" style="background-image:url('${B}assets/carta.webp')"></div></div>
      <div class="lglow"></div>
      <div class="front" style="background-image:url('${B}assets/sobre-frente.webp')"></div>
      <div class="seal"></div>
    </div>
  </div>
  <div class="scene" id="s3"><div class="stage" id="st3"><div class="kb"><img src="${B}assets/escena3.webp" alt=""></div></div></div>
  <div class="scene" id="s4"><div class="stage" id="st4"><div class="kb"><img src="${B}assets/escena4.webp" alt=""></div></div></div>
  <div id="petals"></div>
  <button id="skip" onclick="bjFinal()">SALTAR ›</button>
</div>

<main id="final">
  <div class="card" id="card" style="background-image:url('${B}assets/tarjeta.webp')">
    <div class="ov cinfo">
      <p class="k">${F.esc((d.evento || '').toUpperCase())}</p>
      <p class="name" data-ajustar>${F.esc(d.nombre)}</p>
      <p class="sur">${F.esc((d.apellidos || '').toUpperCase())}</p>
      <svg class="orn" viewBox="0 0 200 20" fill="none"><path d="M4 10h66M130 10h66" stroke="currentColor" stroke-width="1"/><path d="M70 10l5-3 5 3-5 3z" fill="currentColor"/><path d="M120 10l5-3 5 3-5 3z" fill="currentColor"/><use href="#mask" color="#e7a3b8" x="85" y="2.5" width="30" height="14"/></svg>
      <p class="phrase">${F.br(d.frase)}</p>
      <div class="date"><div class="d">${F.dia(d.fecha)}</div><div class="bar"></div><div class="r"><b>${F.diaSemana(d.fecha).toUpperCase()}</b><span>${F.mes(d.fecha).toUpperCase()} · ${F.anio(d.fecha)}</span></div></div>
      <p class="arr">${F.esc((d.llegadaTexto || '').toUpperCase())}${d.llegadaTexto ? ' · ' : ''}<b>${F.esc(hora)}</b></p>
    </div>
    <p class="ov hint">Toca los botones ✦</p>
    <button class="hb" style="left:20.8%" onclick="bjAbrir('mConf')" aria-label="Confirmar asistencia"></button>
    <button class="hb" style="left:40.4%;--dl:1.2s" onclick="bjAbrir('mLoc')" aria-label="Ubicación"></button>
    <button class="hb" style="left:59.85%;--dl:2.4s" onclick="bjAbrir('mGift')" aria-label="Regalos"></button>
    <button class="hb" style="left:79.3%;--dl:3.6s" onclick="bjAbrir('mDress')" aria-label="Dress code"></button>
    <div class="lbl" style="left:20.8%">Confirmar<br>asistencia</div>
    <div class="lbl" style="left:40.4%">Ubicación</div>
    <div class="lbl" style="left:59.85%">Regalos</div>
    <div class="lbl" style="left:79.3%">Dress<br>code</div>
    <div class="ov cbot">
      <p class="par">${F.esc(d.faltanTexto)}</p>
      <div class="cd"><div><b id="cd-d">0</b><small>DÍAS</small></div><div><b id="cd-h">00</b><small>HORAS</small></div><div><b id="cd-m">00</b><small>MIN</small></div><div><b id="cd-s">00</b><small>SEG</small></div></div>
      <p class="te">${F.esc(d.teEspero)}</p>
      <p class="fmj">${F.esc(corto)}</p>
    </div>
  </div>
  ${m.nombre ? `<footer class="brand">
    <small>HECHO POR</small>
    <div class="bname">${F.esc(m.nombre)}</div>
    <div class="brand-links">
      ${m.instagram ? `<a href="${F.url(F.linkIG(m.instagram))}" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor"/></svg></a>` : ''}
      ${m.whatsapp ? `<a href="${F.url(F.linkWA(m.whatsapp))}" target="_blank" rel="noopener" aria-label="WhatsApp">${WA}</a>` : ''}
    </div>
    <button class="replay" onclick="location.reload()">↺ VER LA INVITACIÓN DE NUEVO</button>
  </footer>` : ''}
</main>

<div class="modal" id="mConf" onclick="if(event.target===this)bjCerrar()"><div class="mbox" role="dialog" aria-modal="true">
  <button class="mx" onclick="bjCerrar()" aria-label="Cerrar">×</button>
  <div class="mico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
  <p class="mk">R.S.V.P.</p><p class="mt">Confirma tu asistencia</p><div class="mline"></div>
  <p class="mtext">${F.br(d.confTexto)}</p>
  <div class="conf-form">
    <label class="conf-label" for="confNombre">NOMBRE</label>
    <input type="text" id="confNombre" class="conf-input" placeholder="Tu nombre y apellido" autocomplete="name">
    <label class="conf-label">¿ASISTIRÁS?</label>
    <div class="opt-row" role="radiogroup">
      <button type="button" class="opt" data-v="Sí, asistiré" onclick="bjOpcion(this)">Sí, asistiré</button>
      <button type="button" class="opt" data-v="No podré asistir" onclick="bjOpcion(this)">No podré</button>
    </div>
    <label class="conf-label" for="confMensaje">MENSAJE PARA ${F.esc((corto || '').toUpperCase())} (OPCIONAL)</label>
    <textarea id="confMensaje" class="conf-input" placeholder="Déjale unas palabras…"></textarea>
    <p class="conf-msg" id="confMsg"></p>
    ${btnConf(d.conf1Texto || 'Confirmar por WhatsApp', d.conf1Tel)}
    ${btnConf(d.conf2Texto, d.conf2Tel)}
  </div>
</div></div>

<div class="modal" id="mLoc" onclick="if(event.target===this)bjCerrar()"><div class="mbox" role="dialog" aria-modal="true">
  <button class="mx" onclick="bjCerrar()" aria-label="Cerrar">×</button>
  <div class="mico">${PIN}</div>
  <p class="mk">LA VELADA</p><p class="mt">Ubicación</p><div class="mline"></div>
  <p class="mtext"><strong>${F.esc(d.lugar)}</strong></p>
  <p class="mlabel">DIRECCIÓN</p><p class="mtext">${F.br(d.direccion)}</p>
  <p class="mlabel">FECHA Y HORA</p><p class="mtext">${F.diaSemana(d.fecha)} ${F.dia(d.fecha)} de ${F.mes(d.fecha).toLowerCase()} de ${F.anio(d.fecha)}<br><strong>${F.esc(F.hora(d.fecha))}</strong></p>
  ${d.maps ? `<a class="btn" href="${F.url(d.maps)}" target="_blank" rel="noopener">${PIN}ABRIR EN MAPS</a><br>` : ''}
  <button class="btn ghost" onclick="agregarCalendario()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>AGENDAR LA FECHA</button>
</div></div>

<div class="modal" id="mGift" onclick="if(event.target===this)bjCerrar()"><div class="mbox" role="dialog" aria-modal="true">
  <button class="mx" onclick="bjCerrar()" aria-label="Cerrar">×</button>
  <div class="mico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="8" width="18" height="13" rx="1.5"/><path d="M2.5 8h19v4h-19zM12 8v13M12 8c-2-4.5-7-4.5-7-1.5C5 8 9 8 12 8zM12 8c2-4.5 7-4.5 7-1.5C19 8 15 8 12 8z"/></svg></div>
  <p class="mk">OBSEQUIOS</p><p class="mt">${F.esc(d.obsTitulo)}</p><div class="mline"></div>
  <div class="rain" id="rain"></div>
  <p class="mtext">${neg(d.obsTexto)}</p>
</div></div>

<div class="modal" id="mDress" onclick="if(event.target===this)bjCerrar()"><div class="mbox" role="dialog" aria-modal="true">
  <button class="mx" onclick="bjCerrar()" aria-label="Cerrar">×</button>
  <div class="mico"><svg viewBox="0 0 30 34" style="width:30px"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M11 2l1.5 5h5L19 2M12.5 7l-1.5 6h8l-1.5-6M11 13L4 32h22l-7-19z"/><circle cx="15" cy="13" r="1.3" fill="currentColor"/></svg></div>
  <p class="mk">CÓDIGO DE VESTIMENTA</p><p class="mt">${F.esc(d.dressTitulo)}</p><div class="mline"></div>
  <img class="dimg" src="${B}assets/pareja.webp" alt="">
  ${d.paletaTexto || cols.length ? `<p class="mlabel">PALETA DE COLORES</p><p class="mtext">${F.esc(d.paletaTexto)}</p>` : ''}
  ${cols.length ? `<div class="sws">${cols.map((c) => `<i style="background:${c}"></i>`).join('')}</div>` : ''}
</div></div>

<div id="musicBar" data-musica><button class="mbtn" onclick="toggleMusic()" aria-label="Música"><span data-musica-icono>♪</span></button></div>`;
  }

  /* ---------- secuencia animada ---------- */
  const $ = (id) => document.getElementById(id);
  let gen = 0, terminado = false, asiste = '';
  function chispas(el, list) {
    if (!el) return;
    list.forEach(([x, y, s, du, dl]) => { const e = document.createElement('span'); e.className = 'spark'; e.textContent = '✦'; e.style.left = x + '%'; e.style.top = y + '%'; e.style.fontSize = s + 'px'; e.style.setProperty('--d', du + 's'); e.style.setProperty('--dl', dl + 's'); el.appendChild(e); });
  }
  function escena(id) { document.querySelectorAll('.scene').forEach((s) => s.classList.toggle('on', s.id === id)); }
  function init() {
    gen++; asiste = '';
    document.querySelectorAll('body > #petals').forEach((e) => e.remove());
    chispas($('st1'), [[50, 8, 14, 2.6, 0], [37, 13, 10, 3, .8], [63, 14, 10, 2.4, 1.2], [44, 19, 9, 2.8, .4], [57, 21, 11, 2.5, 1.6], [60, 47, 9, 2.7, .9], [12, 73, 10, 2.6, 1.1], [88, 70, 10, 2.9, .3]]);
    chispas($('st2'), [[50, 7, 13, 2.6, .2], [36, 12, 10, 2.8, 1], [64, 13, 10, 2.5, .5], [24, 32, 9, 2.7, 1.4], [76, 33, 9, 3, .7]]);
    chispas($('st3') && $('st3').querySelector('.kb'), [[50, 22, 14, 2.6, 0], [40, 27, 10, 2.8, .9], [60, 28, 10, 2.5, .4], [46, 33, 9, 3, 1.3], [56, 34, 9, 2.7, .6], [50, 73, 12, 2.6, 1], [30, 72, 9, 2.9, .3], [70, 74, 9, 2.4, 1.5]]);
    chispas($('st4') && $('st4').querySelector('.kb'), [[56, 36, 13, 2.6, 0], [48, 40, 10, 2.8, 1], [63, 41, 10, 2.5, .5], [34, 59, 9, 2.9, 1.3], [49, 63, 9, 2.6, .8]]);
    const p = $('petals'), n = innerWidth < 600 ? 16 : 26;
    for (let i = 0; i < n; i++) { const e = document.createElement('span'); e.className = i % 3 == 0 ? 'pt rs' : 'pt'; e.style.left = Math.random() * 100 + '%'; const f = 9 + Math.random() * 9; e.style.animationDuration = f + 's'; e.style.animationDelay = (-Math.random() * f) + 's'; e.style.setProperty('--dx', (Math.random() * 120 - 40) + 'px'); e.style.setProperty('--r', (360 + Math.random() * 540) + 'deg'); const s = .7 + Math.random() * .7; e.style.width = 12 * s + 'px'; e.style.height = 9 * s + 'px'; p.appendChild(e); }
    const r = $('rain');
    for (let i = 0; i < 7; i++) { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 30 22'); s.innerHTML = '<use href="#env"/>'; s.style.left = (5 + i * 13) + '%'; const f = 3 + Math.random() * 2; s.style.animationDuration = f + 's'; s.style.animationDelay = (-Math.random() * f) + 's'; r.appendChild(s); }
  }
  function abrir() {
    const g = gen; terminado = false;
    $('seq').classList.add('opening');
    const en = (ms, fn) => setTimeout(() => { if (g === gen && !terminado) fn(); }, ms);
    en(450, () => escena('s2'));
    en(1000, () => $('s2').classList.add('rise'));
    en(6500, () => { escena('s3'); requestAnimationFrame(() => $('s3').classList.add('move')); $('petals').classList.add('show'); });
    en(13000, () => { escena('s4'); requestAnimationFrame(() => $('s4').classList.add('move')); });
    en(20500, () => window.bjFinal());
  }
  window.bjFinal = function () {
    if (terminado) return; terminado = true;
    $('seq').classList.add('gone'); document.body.classList.remove('locked'); window.scrollTo(0, 0);
    $('final').classList.add('show');
    const pe = $('petals'); if (pe) { document.body.appendChild(pe); pe.classList.add('show', 'low'); }
  };
  function yaAbierta() { terminado = false; window.bjFinal(); }
  window.bjAbrir = (id) => { $(id).classList.add('open'); };
  window.bjCerrar = () => document.querySelectorAll('.modal.open').forEach((m) => m.classList.remove('open'));
  window.bjOpcion = (b) => { document.querySelectorAll('.opt').forEach((o) => o.classList.remove('sel')); b.classList.add('sel'); asiste = b.dataset.v; };
  window.bjConfirmar = function (tel) {
    const d = window.DATOS, nombre = $('confNombre').value.trim(), msj = $('confMensaje').value.trim(), out = $('confMsg');
    if (!nombre) { out.textContent = 'Escribe tu nombre para confirmar.'; return; }
    if (!asiste) { out.textContent = 'Elige si asistirás o no.'; return; }
    out.textContent = '';
    let t = `👑 Confirmación de asistencia – ${d.evento || ''} de ${d.nombre || ''}\n\nNombre: ${nombre}\nRespuesta: ${asiste}`;
    if (msj) t += `\nMensaje: ${msj}`;
    window.open(tel ? `https://api.whatsapp.com/send?phone=${tel}&text=${encodeURIComponent(t)}` : `https://wa.me/?text=${encodeURIComponent(t)}`, '_blank');
  };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && window.bjCerrar) window.bjCerrar(); });

  window.PLANTILLAS = window.PLANTILLAS || {};
  window.PLANTILLAS['bridgerton-azul'] = {
    nombre: 'Bridgerton Azul', defaults, secciones,
    vaciar: ['lugar', 'direccion', 'apellidos', 'nombreCorto', 'conf1Tel', 'conf2Tel'],
    css: (B) => CSS.split('__B__').join(B),
    html, init, abrir, yaAbierta
  };
})();
