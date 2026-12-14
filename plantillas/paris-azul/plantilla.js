/* Plantilla "París Azul" — basada en la invitación de Valentina.
   Contrato de plantilla:
   - defaults: datos de ejemplo para una invitación nueva
   - secciones: qué campos muestra el editor
   - css(base) / html(d, base): el diseño
   - efectos(): animaciones de fondo (se llama una sola vez) */
(function () {
  const CSS = "@font-face{font-family:'Amoresa';src:url('__B__assets/amoresa.woff2') format('woff2');font-display:swap}\n*{margin:0;padding:0;box-sizing:border-box}\n:root{\n  --azul:#8ba9c4;--azul-osc:#33465c;--azul-marino:#1f3050;--azul-txt:#33465c;\n  --plata:#b8bcc4;--plata-cla:#e2e5ea;--plata-osc:#7a8290;--gris-fuerte:#5f6775;\n  --crema:#f3ece0;--oro:#c9a876;--texto:#33465c;\n  --t-name:6.6rem;--t-title:1.7rem;--t-title-big:2.3rem;--t-body:1.55rem;--t-script:3.6rem;\n}\nhtml,body{background:#1f3050;color:var(--texto);font-family:'Cormorant Garamond',serif;overflow-x:hidden}\nbody.locked{overflow:hidden;height:100vh}\n.sparkles{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}\n.spark{position:absolute;background:var(--plata-cla);border-radius:50%;animation:twinkle 3.5s infinite ease-in-out;box-shadow:0 0 5px rgba(226,229,234,.6)}\n@keyframes twinkle{0%,100%{opacity:.12}50%{opacity:.65}}\n.petal{position:fixed;top:-20px;opacity:0;z-index:40;animation:fall linear infinite;pointer-events:none;color:#7a8ba0;filter:drop-shadow(0 1px 2px rgba(90,110,140,.4))}\n@keyframes fall{0%{opacity:0;transform:translateY(-10px) rotate(0)}10%{opacity:.85}90%{opacity:.45}100%{opacity:0;transform:translateY(100vh) rotate(360deg)}}\n.orn-div{display:flex;align-items:center;justify-content:center;gap:.5rem;margin:1rem auto}\n.orn-div .line{flex:1;height:1px}\n.orn-div .dia{width:8px;height:8px;transform:rotate(45deg);flex-shrink:0}\n#cover{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;\n  background-image:linear-gradient(to bottom,rgba(213,228,239,.35),rgba(243,236,224,.22) 45%,rgba(213,228,239,.4)),url('__B__assets/portada.jpg');\n  background-size:cover;background-position:center;text-align:center;transition:opacity 1s ease,transform 1s ease;overflow:hidden}\n#cover.open{opacity:0;transform:scale(1.15);pointer-events:none}\n.cover-invite{font-family:'Amoresa',cursive;font-size:3.6rem;line-height:1.15;padding:0 .15em;color:var(--azul-osc);filter:drop-shadow(0 2px 8px rgba(255,255,255,.8))}\n.cover-xv{font-family:'Cinzel',serif;letter-spacing:.34em;font-size:.95rem;color:var(--plata-osc);text-transform:uppercase;margin-top:.6rem;margin-bottom:1.8rem}\n.envelope{position:relative;width:235px;margin:.5rem auto;cursor:pointer;animation:float 3.5s ease-in-out infinite;filter:drop-shadow(0 16px 34px rgba(95,127,158,.4))}\n@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}\n.envelope img{width:100%;display:block;border-radius:6px}\n.cover-hint{font-family:'Cinzel',serif;letter-spacing:.2em;font-size:.75rem;color:var(--azul-osc);margin-top:2rem;animation:pulse 2s infinite}\n@keyframes pulse{0%,100%{opacity:.4}50%{opacity:.95}}\n#content{position:relative;z-index:2;opacity:0;transition:opacity 1.4s ease .3s}\n#content.show{opacity:1}\n.hero{height:100vh;min-height:640px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;\n  background-image:linear-gradient(to bottom,rgba(251,246,240,0) 35%,rgba(180,200,220,.35) 68%,rgba(160,185,210,.82) 85%,#f3ece0 100%),var(--foto-hero);\n  background-size:cover;background-position:center 18%;text-align:center;padding-bottom:6vh}\n.hero-name{font-family:'Amoresa',cursive;font-size:var(--t-name);line-height:1;padding:0 .1em;color:#eef0f3;text-shadow:0 1px 2px rgba(60,70,85,.55),0 3px 14px rgba(30,45,70,.5),0 0 28px rgba(255,255,255,.2)}\n.hero-sub{font-family:'Cinzel',serif;letter-spacing:.36em;font-size:1.15rem;color:#f0f2f5;font-weight:500;text-shadow:0 1px 4px rgba(30,45,70,.9),0 2px 10px rgba(0,0,0,.6)}\n.hero-date{font-family:'Cinzel',serif;letter-spacing:.28em;font-size:1.2rem;color:#f0f2f5;margin-top:.35rem;font-weight:500;text-shadow:0 1px 4px rgba(30,45,70,.9),0 2px 10px rgba(0,0,0,.6)}\n.sec-bg{position:relative;width:100%;background-size:cover;background-position:center;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:13vw 8vw;text-align:center;aspect-ratio:941/1672}\n.sec-title{font-family:'Cinzel',serif;letter-spacing:.14em;font-size:var(--t-title);color:var(--azul-marino);text-transform:uppercase;line-height:1.45;font-weight:600}\n.sec-title .big{font-size:var(--t-title-big);display:block}\n.f2-text{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:var(--t-body);line-height:1.6;color:var(--azul-txt);font-weight:500}\n.f2-xv{font-family:'Amoresa',cursive;font-style:normal;font-size:var(--t-script);color:var(--azul-osc);margin-top:.4rem}\n.det-item{display:flex;align-items:center;gap:1.1rem;margin:1.3rem 0;text-align:left;width:100%;max-width:320px}\n.det-ico{width:44px;height:44px;flex-shrink:0;color:var(--azul-osc)}\n.det-ico svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.4}\n.det-txt .k{font-family:'Cinzel',serif;letter-spacing:.08em;font-size:1.12rem;color:var(--azul-marino);font-weight:600;text-transform:uppercase}\n.det-txt .v{font-family:'Cormorant Garamond',serif;font-size:1.25rem;color:var(--azul-txt)}\n.det-btn{margin-top:1.8rem;display:inline-flex;align-items:center;gap:.5rem;padding:.9rem 2.2rem;border-radius:30px;background:linear-gradient(135deg,#26374f,#1a2740);color:#e8e2d4;text-decoration:none;font-family:'Cinzel',serif;letter-spacing:.14em;font-size:.82rem;text-transform:uppercase;box-shadow:0 8px 20px rgba(31,48,80,.4);border:1px solid rgba(201,168,118,.4);transition:transform .2s}\n.det-btn:active{transform:scale(.96)}\n.det-btn svg{width:16px;height:16px;fill:currentColor}\n.itin-wrap{position:relative;width:100%;max-width:430px;margin:1rem auto 0}\n.itin-wrap img.iconos{width:100%;display:block}\n.itin-row{position:absolute;left:67%;transform:translateY(-50%);text-align:left;width:33%}\n.itin-row .t{font-family:'Playfair Display',serif;font-size:1.7rem;color:var(--azul-marino);line-height:1;font-weight:500}\n.itin-row .d{font-family:'Cormorant Garamond',serif;font-size:1.12rem;color:var(--azul-txt);margin-top:.2rem;line-height:1.2}\n.dress-pareja{width:66%;max-width:250px;margin:.6rem auto;display:block}\n.dress-eleg{font-family:'Amoresa',cursive;font-size:3rem;color:var(--azul-osc);margin:.3rem 0}\n.dress-row{margin:.6rem 0}\n.dress-row .k{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:1.35rem;color:var(--azul-marino)}\n.dress-row .v{font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:var(--azul-txt)}\n.conf-text{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.42rem;line-height:1.55;color:var(--azul-txt);margin:.5rem 0 1.5rem}\n.conf-btn{display:inline-block;padding:.95rem 2.4rem;border-radius:30px;margin:.45rem 0;background:linear-gradient(135deg,#26374f,#1a2740);color:#e8e2d4;text-decoration:none;font-family:'Cinzel',serif;letter-spacing:.14em;font-size:.82rem;text-transform:uppercase;box-shadow:0 8px 20px rgba(31,48,80,.4);border:1px solid rgba(201,168,118,.4);transition:transform .2s}\n.conf-btn:active{transform:scale(.96)}\n.cd-sec{position:relative;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;background-image:var(--foto-cuenta);background-size:cover;background-position:center top;padding:7vh 1.6rem 3rem;text-align:center}\n.cd-sec::before{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(to bottom,rgba(255,255,255,.97) 0%,rgba(255,255,255,.9) 26%,rgba(255,255,255,.55) 38%,rgba(255,255,255,.12) 48%,transparent 58%)}\n.cd-inner{position:relative;z-index:2;width:100%;max-width:430px}\n.cd-frase{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.7rem;line-height:1.5;color:var(--gris-fuerte);margin-bottom:1rem;font-weight:500}\n.cd-faltan{font-family:'Cinzel',serif;letter-spacing:.32em;font-size:1rem;color:var(--gris-fuerte);text-transform:uppercase;margin:1.1rem 0;font-weight:600}\n.cd-boxes{display:flex;justify-content:center;align-items:flex-start;gap:.5rem;margin:0 auto}\n.cd-box{background:rgba(255,255,255,.6);border:1.5px solid var(--gris-fuerte);border-radius:10px;padding:.85rem .45rem;min-width:70px}\n.cd-num{font-family:'Playfair Display',serif;font-size:2.2rem;color:#4a5260;line-height:1;font-weight:500}\n.cd-label{font-family:'Cinzel',serif;font-size:.6rem;letter-spacing:.12em;color:var(--gris-fuerte);margin-top:.45rem;text-transform:uppercase;font-weight:600}\n.cd-date{font-family:'Cinzel',serif;letter-spacing:.3em;color:var(--gris-fuerte);font-size:1.15rem;margin-top:1.5rem;font-weight:600}\n.galeria{padding:3rem 1.1rem 3.5rem;text-align:center;background:#f3ece0}\n.gal-title{font-family:'Cinzel',serif;letter-spacing:.16em;font-size:1.3rem;color:var(--azul-marino);text-transform:uppercase;line-height:1.5;font-weight:600}\n.gal-sub{font-family:'Amoresa',cursive;font-size:2.8rem;color:var(--azul-osc);margin:.4rem 0 .2rem}\n.gal-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:440px;margin:1.5rem auto 0}\n.gal-grid img{width:100%;height:100%;object-fit:cover;display:block;border-radius:8px;box-shadow:0 6px 18px rgba(139,169,196,.3)}\n.g-cell{overflow:hidden;border-radius:8px}\n.g-tall{aspect-ratio:3/4}\n.g-wide{grid-column:1 / -1;aspect-ratio:16/9}\n.cierre{position:relative;width:100%;background-size:cover;background-position:center;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18vw 10vw;text-align:center;aspect-ratio:941/1672}\n.cierre-crown{width:110px;margin-bottom:1.4rem;display:block}\n.cierre-txt{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.55rem;line-height:1.55;color:var(--plata-cla)}\n.cierre-heart{color:#c9a0b0;font-size:1.4rem;margin:1rem 0 .6rem}\n.cierre-thanks{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.45rem;line-height:1.55;color:var(--plata-cla)}\n.cierre-name{font-family:'Amoresa',cursive;font-size:4.6rem;color:var(--plata-cla);margin-top:.8rem;filter:drop-shadow(0 2px 12px rgba(0,0,0,.4))}\n.marca{padding:2.4rem 1.4rem 3rem;text-align:center;background:#16233b}\n.marca-txt{font-family:'Cinzel',serif;letter-spacing:.16em;font-size:.68rem;color:var(--plata);text-transform:uppercase;margin-bottom:.4rem}\n.marca-nom{font-family:'Amoresa',cursive;font-size:2.4rem;color:var(--plata-cla);line-height:1.1}\n.marca-links{display:flex;justify-content:center;gap:1.1rem;margin-top:1.2rem}\n.marca-links a{width:42px;height:42px;border-radius:50%;border:1px solid var(--oro);display:flex;align-items:center;justify-content:center;color:var(--plata-cla);text-decoration:none;background:rgba(255,255,255,.06);transition:background .25s,transform .2s}\n.marca-links a:active{transform:scale(.93)}\n.marca-links svg{width:20px;height:20px;fill:currentColor}\n#musicBtn{position:fixed;bottom:18px;right:18px;z-index:80;width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,var(--azul),var(--azul-osc));border:1px solid var(--oro);color:#fff;font-size:1.25rem;box-shadow:0 6px 22px rgba(95,127,158,.5);cursor:pointer;display:none;align-items:center;justify-content:center}\n#musicBtn.show{display:flex}\n#musicBtn.playing .ico{animation:spin 4s linear infinite}\n@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}\n#yt{position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-100px}\n\n.reservados{margin-top:1.1rem;padding-top:1rem;border-top:1px solid rgba(51,70,92,.22);width:100%;max-width:300px}\n.res-t{font-family:'Cinzel',serif;letter-spacing:.12em;font-size:.82rem;color:var(--azul-marino);text-transform:uppercase;font-weight:600;line-height:1.5}\n.res-cols{display:flex;gap:.65rem;justify-content:center;margin:.75rem 0 .35rem}\n.res-cols span{width:36px;height:36px;border-radius:50%;border:2px solid #fff;box-shadow:0 2px 8px rgba(31,48,80,.3)}\n.res-v{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.25rem;color:var(--azul-txt)}\n";

  const ORN = (w, color) =>
    `<div class="orn-div" style="width:${w}px"><span class="line" style="background:linear-gradient(to right,transparent,${color},transparent)"></span><span class="dia" style="background:${color}"></span><span class="line" style="background:linear-gradient(to right,transparent,${color},transparent)"></span></div>`;

  const ICO = {
    cal: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/></svg>',
    reloj: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 16 14"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    pinLleno: '<svg viewBox="0 0 24 24"><path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>',
    ig: "<svg viewBox=\"0 0 24 24\"><path d=\"M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.31-1.46.72-2.13 1.38C1.35 2.68.94 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13.67.66 1.34 1.07 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.31 1.46-.72 2.13-1.38.66-.67 1.07-1.34 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.31-.79-.72-1.46-1.38-2.13-.67-.66-1.34-1.07-2.13-1.38-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0z\"/><path d=\"M12 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4z\"/><circle cx=\"18.41\" cy=\"5.59\" r=\"1.44\"/></svg>",
    wa: "<svg viewBox=\"0 0 24 24\"><path d=\"M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z\"/><path d=\"M12.04 0h-.01C5.4 0 .02 5.38.02 12.02c0 2.63.85 5.07 2.29 7.05L.84 23.47l4.55-1.45a11.93 11.93 0 0 0 6.65 2.01h.01c6.63 0 12.01-5.38 12.01-12.01C24.06 5.38 18.68 0 12.04 0zm0 21.99h-.01c-2.06 0-4.06-.61-5.77-1.75l-.41-.25-4.29 1.37 1.39-4.18-.27-.43a9.93 9.93 0 0 1-1.53-5.32c0-5.51 4.49-9.99 10.01-9.99 2.67 0 5.18 1.04 7.07 2.93a9.93 9.93 0 0 1 2.93 7.07c0 5.51-4.49 9.99-10 9.99z\"/></svg>"
  };

  const defaults = {
    nombre: 'Valentina',
    portadaTexto: 'Te invito a',
    evento: 'mis XV años',
    fotoPrincipal: '',
    fecha: '2027-08-21T18:00',
    zona: 'America/Lima',
    lugar: 'Villa Consentino',
    direccion: 'Chorrillos, Lima',
    maps: '',
    cancion: 'https://www.youtube.com/watch?v=ZzNsUZEKPVw',
    frase: 'Con la bendición de Dios\ny el amor de mi familia,\ntengo la alegría de invitarte\na celebrar conmigo\nuna noche muy especial:',
    mostrarItinerario: true,
    it1Hora: '18:00', it1Texto: 'Recepción y bienvenida',
    it2Hora: '19:00', it2Texto: 'Ceremonia de XV años',
    it3Hora: '20:00', it3Texto: 'Cena de gala',
    it4Hora: '21:00', it4Texto: 'Apertura de pista y celebración',
    fraseCuenta: 'Una noche soñada está por comenzar, y compartirla contigo la hará inolvidable.',
    fotoCuenta: '',
    mostrarVestimenta: true,
    dressTitulo: 'Etiqueta elegante',
    damas: 'vestido largo o midi elegante',
    caballeros: 'traje elegante',
    reservadosTitulo: 'Colores reservados para la quinceañera',
    reservadosColores: [],
    reservados: '',
    confTexto: 'Nos alegrará contar con\ntu presencia.\nPor favor, confirma tu asistencia\nhasta el 10 de agosto.',
    conf1Texto: 'Confirmar Asistencia', conf1Link: '',
    conf2Texto: '', conf2Link: '',
    mostrarGaleria: true,
    galTitulo: 'Recuerdos de una\nhistoria que comienza',
    galSub: '',
    galeria: ['', '', '', '', ''],
    mostrarCierre: true,
    cierreTxt: 'Hay noches que\nno se cuentan,\nse guardan para siempre.',
    cierreGracias: 'Gracias por ser parte\nde la mía.'
  };

  const secciones = [
    { titulo: 'Portada y nombre', icono: '👑', ancla: '.hero', campos: [
      { k: 'nombre', label: 'Nombre de la festejada', tipo: 'texto', req: true },
      { k: 'evento', label: 'Tipo de evento', tipo: 'texto', ayuda: 'Ej.: mis XV años, mis 18 años' },
      { k: 'portadaTexto', label: 'Texto arriba del sobre', tipo: 'texto' },
      { k: 'fotoPrincipal', label: 'Foto principal (vertical)', tipo: 'foto' }
    ] },
    { titulo: 'Fecha y lugar', icono: '📍', ancla: '.det-item', campos: [
      { k: 'fecha', label: 'Fecha y hora de inicio', tipo: 'fechahora', req: true },
      { k: 'zona', label: 'País del evento (para la cuenta regresiva)', tipo: 'zona' },
      { k: 'lugar', label: 'Nombre del salón', tipo: 'texto' },
      { k: 'direccion', label: 'Dirección o ciudad', tipo: 'texto' },
      { k: 'maps', label: 'Link de Google Maps', tipo: 'link', ayuda: 'En Google Maps: Compartir → Copiar vínculo' }
    ] },
    { titulo: 'Música', icono: '🎵', campos: [
      { k: 'cancion', label: 'Link de la canción en YouTube', tipo: 'link', ayuda: 'Abrí la canción en YouTube, tocá Compartir y pegá el link acá' }
    ] },
    { titulo: 'Mensaje de invitación', icono: '💌', ancla: '.f2-text', campos: [
      { k: 'frase', label: 'Mensaje', tipo: 'parrafo', ayuda: 'Cada renglón que escribas se ve como un renglón en la invitación' }
    ] },
    { titulo: 'Itinerario', icono: '🕰️', ancla: '.itin-wrap', toggle: 'mostrarItinerario', campos: [
      { k: 'it1Hora', label: '🥂 Hora', tipo: 'corto' }, { k: 'it1Texto', label: 'Actividad', tipo: 'texto' },
      { k: 'it2Hora', label: '👑 Hora', tipo: 'corto' }, { k: 'it2Texto', label: 'Actividad', tipo: 'texto' },
      { k: 'it3Hora', label: '🍽️ Hora', tipo: 'corto' }, { k: 'it3Texto', label: 'Actividad', tipo: 'texto' },
      { k: 'it4Hora', label: '🎶 Hora', tipo: 'corto' }, { k: 'it4Texto', label: 'Actividad', tipo: 'texto' }
    ] },
    { titulo: 'Cuenta regresiva', icono: '⏳', ancla: '.cd-boxes', campos: [
      { k: 'fraseCuenta', label: 'Frase', tipo: 'parrafo' },
      { k: 'fotoCuenta', label: 'Foto de fondo (vertical)', tipo: 'foto' }
    ] },
    { titulo: 'Código de vestimenta', icono: '👗', ancla: '.dress-eleg', toggle: 'mostrarVestimenta', campos: [
      { k: 'dressTitulo', label: 'Estilo', tipo: 'texto' },
      { k: 'damas', label: 'Damas', tipo: 'texto' },
      { k: 'caballeros', label: 'Caballeros', tipo: 'texto' },
      { k: 'reservadosColores', label: 'Colores reservados (opcional)', tipo: 'colores', n: 4, ayuda: 'Tocá un círculo para elegir el color. Si no agregás colores ni texto, esta parte no aparece.' },
      { k: 'reservados', label: 'Colores reservados, en palabras', tipo: 'texto', ayuda: 'Ej.: azul cielo y blanco' },
      { k: 'reservadosTitulo', label: 'Título de los colores reservados', tipo: 'texto' }
    ] },
    { titulo: 'Confirmación de asistencia', icono: '✅', ancla: '.conf-text', campos: [
      { k: 'confTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'conf1Texto', label: 'Botón 1: texto', tipo: 'texto' },
      { k: 'conf1Link', label: 'Botón 1: link de WhatsApp', tipo: 'link', ayuda: 'Ej.: https://wa.link/xxxx o https://wa.me/51999999999' },
      { k: 'conf2Texto', label: 'Botón 2: texto (opcional)', tipo: 'texto', ayuda: 'Por ejemplo, para que confirmen con mamá o con papá' },
      { k: 'conf2Link', label: 'Botón 2: link de WhatsApp', tipo: 'link' }
    ] },
    { titulo: 'Galería de fotos', icono: '📸', ancla: '.gal-grid', toggle: 'mostrarGaleria', campos: [
      { k: 'galTitulo', label: 'Título', tipo: 'parrafo' },
      { k: 'galSub', label: 'Subtítulo (vacío = "Galería de" + nombre)', tipo: 'texto' },
      { k: 'galeria', label: 'Fotos (hasta 5; la 3.ª va horizontal)', tipo: 'fotos', n: 5 }
    ] },
    { titulo: 'Cierre', icono: '♥', ancla: '.cierre-txt', toggle: 'mostrarCierre', campos: [
      { k: 'cierreTxt', label: 'Frase', tipo: 'parrafo' },
      { k: 'cierreGracias', label: 'Agradecimiento', tipo: 'parrafo' }
    ] }
  ];

  function html(d, B) {
    const F = window.F;
    const foto = (u) => `url('${F.url(u || (B + 'assets/foto-vacia.jpg')).replace(/'/g, '%27')}')`;
    const itin = [1, 2, 3, 4].map((i, n) =>
      `<div class="itin-row" style="top:${[19, 46, 67, 88][n]}%"><div class="t">${F.esc(d['it' + i + 'Hora'])}</div><div class="d">${F.esc(d['it' + i + 'Texto'])}</div></div>`).join('');
    const fotosGal = (d.galeria || []).filter(Boolean);
    const gal = fotosGal.map((u, i) =>
      `<div class="g-cell ${i === 2 ? 'g-wide' : 'g-tall'}"><img src="${F.url(u)}" alt="${F.attr(d.nombre)}" loading="lazy"></div>`).join('');
    const btn = (t, l) => t ? `<a class="conf-btn" href="${F.url(l)}" target="_blank" rel="noopener">${F.esc(t)}</a>` : '';
    const m = d.marca || {};
    const fechaPts = F.fechaPuntos(d.fecha);
    const cols = (Array.isArray(d.reservadosColores) ? d.reservadosColores : []).filter((c) => /^#[0-9a-f]{6}$/i.test(c));

    return `
<div id="cover">
  <div class="cover-invite">${F.esc(d.portadaTexto)}</div>
  <div class="cover-xv">${F.esc(d.evento)}</div>
  <div class="envelope" onclick="openInv()"><img src="${B}assets/sobre.jpg" alt="Sobre"></div>
  <div class="cover-hint">✦ &nbsp; toca el sobre para abrir &nbsp; ✦</div>
</div>
<div id="content">
  <section class="hero" style="--foto-hero:${foto(d.fotoPrincipal)}">
    <div class="hero-name">${F.esc(d.nombre)}</div>
    ${ORN(230, '#eef0f3')}
    <div class="hero-sub">${F.esc((d.evento || '').toUpperCase())}</div>
    ${ORN(230, '#eef0f3')}
    <div class="hero-date">${fechaPts}</div>
  </section>
  <section class="sec-bg" style="background-image:url('${B}assets/fondo-frase.jpg')">
    ${ORN(150, 'var(--azul-osc)')}
    <p class="f2-text">${F.br(d.frase)}</p>
    <p class="f2-xv">${F.esc(d.evento)}</p>
    ${ORN(150, 'var(--azul-osc)')}
  </section>
  <section class="sec-bg" style="background-image:url('${B}assets/fondo-detalles.jpg')">
    <p class="sec-title">Detalles de la<br><span class="big">Celebración</span></p>
    ${ORN(150, 'var(--azul-osc)')}
    <div class="det-item"><span class="det-ico">${ICO.cal}</span><span class="det-txt"><div class="k">${F.diaSemana(d.fecha)}</div><div class="v">${F.fechaLarga(d.fecha)}</div></span></div>
    <div class="det-item"><span class="det-ico">${ICO.reloj}</span><span class="det-txt"><div class="k">${F.hora(d.fecha)}</div></span></div>
    <div class="det-item"><span class="det-ico">${ICO.pin}</span><span class="det-txt"><div class="k">${F.esc(d.lugar)}</div><div class="v">${F.esc(d.direccion)}</div></span></div>
    ${d.maps ? `<a class="det-btn" href="${F.url(d.maps)}" target="_blank" rel="noopener">${ICO.pinLleno} Ver ubicación</a>` : ''}
  </section>
  ${d.mostrarItinerario ? `
  <section class="sec-bg" style="background-image:url('${B}assets/fondo-itinerario.jpg')">
    <p class="sec-title">Itinerario de<br><span class="big">La Noche</span></p>
    ${ORN(150, 'var(--azul-osc)')}
    <div class="itin-wrap"><img class="iconos" src="${B}assets/iconos-itinerario.jpg" alt="">${itin}</div>
  </section>` : ''}
  <section class="cd-sec" style="--foto-cuenta:${foto(d.fotoCuenta)}">
    <div class="cd-inner">
      <p class="cd-frase">${F.br(d.fraseCuenta)}</p>
      ${ORN(120, 'var(--gris-fuerte)')}
      <p class="cd-faltan">Faltan</p>
      <div class="cd-boxes">
        <div class="cd-box"><div class="cd-num" id="cd-d">--</div><div class="cd-label">Días</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-h">--</div><div class="cd-label">Horas</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-m">--</div><div class="cd-label">Minutos</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-s">--</div><div class="cd-label">Segundos</div></div>
      </div>
      <p class="cd-date">${fechaPts}</p>
    </div>
  </section>
  ${d.mostrarVestimenta ? `
  <section class="sec-bg" style="background-image:url('${B}assets/fondo-vestimenta.jpg')">
    <p class="sec-title">Código de<br><span class="big">Vestimenta</span></p>
    ${ORN(150, 'var(--azul-osc)')}
    <img class="dress-pareja" src="${B}assets/pareja.png" alt="">
    <p class="dress-eleg">${F.esc(d.dressTitulo)}</p>
    ${d.damas ? `<div class="dress-row"><span class="k">Damas:</span><br><span class="v">${F.esc(d.damas)}</span></div>` : ''}
    ${d.caballeros ? `<div class="dress-row"><span class="k">Caballeros:</span><br><span class="v">${F.esc(d.caballeros)}</span></div>` : ''}
    ${(d.reservados || cols.length) ? `<div class="reservados">
      <p class="res-t">${F.esc(d.reservadosTitulo)}</p>
      ${cols.length ? `<div class="res-cols">${cols.map((c) => `<span style="background:${c}"></span>`).join('')}</div>` : ''}
      ${d.reservados ? `<p class="res-v">${F.esc(d.reservados)}</p>` : ''}
    </div>` : ''}
  </section>` : ''}
  <section class="sec-bg" style="background-image:url('${B}assets/fondo-confirmar.jpg')">
    <p class="sec-title">¿Nos acompañas?</p>
    ${ORN(150, 'var(--azul-osc)')}
    <p class="conf-text">${F.br(d.confTexto)}</p>
    ${btn(d.conf1Texto, d.conf1Link)}
    ${btn(d.conf2Texto, d.conf2Link)}
  </section>
  ${d.mostrarGaleria && fotosGal.length ? `
  <section class="galeria">
    <p class="gal-title">${F.br(d.galTitulo)}</p>
    <p class="gal-sub">${F.esc(d.galSub || ('Galería de ' + (d.nombre || '')))}</p>
    ${ORN(180, 'var(--plata-osc)')}
    <div class="gal-grid">${gal}</div>
  </section>` : ''}
  ${d.mostrarCierre ? `
  <section class="cierre" style="background-image:url('${B}assets/fondo-cierre.jpg')">
    <img class="cierre-crown" src="${B}assets/corona.png" alt="">
    <p class="cierre-txt">${F.br(d.cierreTxt)}</p>
    ${ORN(110, 'var(--plata-osc)')}
    <p class="cierre-thanks">${F.br(d.cierreGracias)}</p>
    <p class="cierre-heart">♥</p>
    <p class="cierre-name">${F.esc(d.nombre)}</p>
    ${ORN(110, 'var(--plata-osc)')}
  </section>` : ''}
  ${m.nombre ? `
  <footer class="marca">
    <p class="marca-txt">Hecho por</p>
    <p class="marca-nom">${F.esc(m.nombre)}</p>
    <div class="marca-links">
      ${m.instagram ? `<a href="${F.url(F.linkIG(m.instagram))}" target="_blank" rel="noopener" aria-label="Instagram">${ICO.ig}</a>` : ''}
      ${m.whatsapp ? `<a href="${F.url(F.linkWA(m.whatsapp))}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICO.wa}</a>` : ''}
    </div>
  </footer>` : ''}
</div>`;
  }

  function efectos() {
    const s = document.createElement('div'); s.className = 'sparkles'; document.body.prepend(s);
    for (let i = 0; i < 55; i++) { const dv = document.createElement('div'); dv.className = 'spark'; const sz = Math.random() * 2 + 1; dv.style.width = sz + 'px'; dv.style.height = sz + 'px'; dv.style.left = Math.random() * 100 + '%'; dv.style.top = Math.random() * 100 + '%'; dv.style.animationDelay = (Math.random() * 3.5) + 's'; s.appendChild(dv); }
    const p = ['❀', '✿', '❁', '✾'];
    for (let i = 0; i < 14; i++) { const e = document.createElement('div'); e.className = 'petal'; e.textContent = p[Math.floor(Math.random() * p.length)]; e.style.left = Math.random() * 100 + '%'; e.style.animationDuration = (Math.random() * 7 + 8) + 's'; e.style.animationDelay = (Math.random() * 9) + 's'; e.style.fontSize = (Math.random() * 9 + 12) + 'px'; document.body.appendChild(e); }
  }

  window.PLANTILLAS = window.PLANTILLAS || {};
  window.PLANTILLAS['paris-azul'] = {
    nombre: 'París Azul',
    descripcion: 'XV años · azul cielo, plata y flores · portada con sobre',
    defaults, secciones,
    css: (B) => CSS.split('__B__').join(B),
    html, efectos
  };
})();
