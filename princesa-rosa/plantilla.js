/* Plantilla "Princesa Rosa" — basada en la invitación de Miranda */
(function () {
  const CSS = "\n@font-face{font-family:'Amoresa';src:url(__B__../_fuentes/b63a2573f0.woff2) format('woff2');font-weight:normal;font-style:normal;font-display:swap;}\n*{margin:0;padding:0;box-sizing:border-box}\n:root{\n  --rosa:#f5a8c0;--rosa-med:#e85d92;--rosa-osc:#c23d72;--fucsia:#d6266f;\n  --crema:#fffaf9;--blanco:#ffffff;--texto:#5c2f42;\n  --t-title:1.5rem;--t-title-big:2rem;\n}\nhtml,body{background-color:var(--crema);background-image:url('__B__assets/encaje.jpg');background-size:340px auto;background-repeat:repeat;color:var(--texto);font-family:'Cormorant Garamond',serif;overflow-x:hidden}\nbody.locked{overflow:hidden;height:100vh}\n.sparkles{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}\n.spark{position:absolute;background:#fff;border-radius:50%;animation:twinkle 3.5s infinite ease-in-out;box-shadow:0 0 5px rgba(255,255,255,.8)}\n@keyframes twinkle{0%,100%{opacity:.2}50%{opacity:.85}}\n.petal{position:fixed;top:-20px;opacity:0;z-index:40;animation:fall linear infinite;pointer-events:none}\n@keyframes fall{0%{opacity:0;transform:translateY(-10px) rotate(0)}10%{opacity:.85}90%{opacity:.45}100%{opacity:0;transform:translateY(100vh) rotate(360deg)}}\n.orn-div{display:flex;align-items:center;justify-content:center;gap:.5rem;margin:1rem auto}\n.orn-div .line{flex:1;height:1px}\n.orn-div .dia{width:8px;height:8px;transform:rotate(45deg);flex-shrink:0}\n\n/* ===== PORTADA (SOBRE) ===== */\n#cover{position:fixed;inset:0;z-index:100;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;\n  background-image:url('__B__assets/portada.jpg');background-size:cover;background-position:center top;transition:opacity 1s ease}\n#cover.open{opacity:0;pointer-events:none}\n.cover-name{font-family:'Amoresa',cursive;font-size:3rem;color:var(--rosa-osc);text-align:center;margin-bottom:.2rem;margin-top:38vh}\n.cover-sub{font-family:'Cinzel',serif;letter-spacing:.3em;font-size:.78rem;color:var(--fucsia);text-transform:uppercase;font-weight:600;text-align:center}\n.env-dia{margin:1.4rem auto;color:var(--fucsia);font-size:1rem}\n.envelope-wrap{width:170px;margin-top:.6rem;cursor:pointer;animation:floaty 3.2s ease-in-out infinite}\n@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}\n.envelope-wrap img{width:100%;display:block;filter:drop-shadow(0 14px 22px rgba(194,61,114,.28))}\n#cover.open .envelope-wrap{animation:openFly .9s ease forwards}\n@keyframes openFly{0%{transform:translateY(-12px) scale(1);opacity:1}100%{transform:translateY(-110px) scale(1.25);opacity:0}}\n.cover-hint{margin-top:1.4rem;font-family:'Cinzel',serif;letter-spacing:.18em;font-size:.66rem;color:var(--rosa-osc);opacity:.75;text-align:center;animation:pulse 2s infinite}\n#cover.open .cover-hint{opacity:0}\n@keyframes pulse{0%,100%{opacity:.5}50%{opacity:.9}}\n\n/* ===== CONTENIDO ===== */\n#content{position:relative;z-index:2;opacity:0;transition:opacity 1.2s ease .3s}\n#content.show{opacity:1}\n.hero{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;padding:0 8vw 8vh;\n  background-image:linear-gradient(to bottom,rgba(252,233,240,0) 50%,rgba(252,233,240,.75) 85%,#f9dde7 100%),var(--foto-fotoPrincipal);\n  background-size:cover;background-position:center 20%;background-repeat:no-repeat}\n.hero-name{font-family:'Amoresa',cursive;font-size:2.7rem;line-height:1.05;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.4)}\n.hero-sub{font-family:'Cinzel',serif;letter-spacing:.3em;font-size:.85rem;color:#c9a24a;font-weight:600;margin-top:.5rem}\n\n.sec-bg{position:relative;width:100%;background:rgba(255,250,249,.55);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10vw 6vw;text-align:center}\n.sec-alt{background:rgba(252,233,240,.6)}\n.sec-label{font-family:'Amoresa',cursive;letter-spacing:.02em;font-size:2.1rem;color:var(--rosa-osc);text-transform:none;font-weight:400;margin-bottom:1.2rem}\n.dedic-txt{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.25rem;line-height:1.6;color:var(--texto)}\n.dedic-padres{font-weight:700;color:var(--fucsia);font-style:normal}\n.dedic-xv{font-family:'Amoresa',cursive;font-size:2.8rem;color:var(--rosa-osc);margin-top:.8rem}\n.dress-img{width:150px;margin:.5rem auto 1rem}\n.dress-img img{width:100%;display:block}\n\n.card{width:100%;max-width:340px;background:var(--blanco);position:relative;padding:2rem 1.4rem;box-shadow:0 16px 34px rgba(194,61,114,.14);border:1px solid rgba(214,38,111,.25)}\n.card::before{content:'';position:absolute;width:26px;height:26px;top:-1px;left:-1px;border-top:2px solid var(--fucsia);border-left:2px solid var(--fucsia)}\n.card::after{content:'';position:absolute;width:26px;height:26px;bottom:-1px;right:-1px;border-bottom:2px solid var(--fucsia);border-right:2px solid var(--fucsia)}\n.card .c-tr{position:absolute;width:26px;height:26px;top:-1px;right:-1px;border-top:2px solid var(--fucsia);border-right:2px solid var(--fucsia)}\n.card .c-bl{position:absolute;width:26px;height:26px;bottom:-1px;left:-1px;border-bottom:2px solid var(--fucsia);border-left:2px solid var(--fucsia)}\n.card-tag{font-family:'Cinzel',serif;letter-spacing:.24em;font-size:.7rem;color:var(--fucsia);text-transform:uppercase;font-weight:700}\n.card-name{font-family:'Amoresa',cursive;font-size:2.2rem;color:var(--rosa-osc);margin:.5rem 0 1rem}\n.card-v{font-family:'Cormorant Garamond',serif;font-size:1.15rem;color:var(--texto)}\n.card-btn{display:inline-block;margin-top:1.3rem;padding:.8rem 2rem;border-radius:30px;background:linear-gradient(135deg,var(--rosa-med),var(--fucsia));color:#fff;text-decoration:none;font-family:'Cinzel',serif;letter-spacing:.14em;font-size:.72rem;text-transform:uppercase;box-shadow:0 8px 20px rgba(194,61,114,.3);border:none;cursor:pointer}\n.card-btn:active{transform:scale(.96)}\n\n.cd-boxes{display:flex;justify-content:center;align-items:flex-start;gap:.5rem;margin:1.4rem auto 0}\n.cd-box{background:var(--blanco);position:relative;padding:.85rem .4rem;min-width:64px;border:1px solid rgba(214,38,111,.25)}\n.cd-box::before{content:'';position:absolute;width:12px;height:12px;top:-1px;left:-1px;border-top:1.5px solid var(--fucsia);border-left:1.5px solid var(--fucsia)}\n.cd-box::after{content:'';position:absolute;width:12px;height:12px;bottom:-1px;right:-1px;border-bottom:1.5px solid var(--fucsia);border-right:1.5px solid var(--fucsia)}\n.cd-num{font-family:'Playfair Display',serif;font-size:1.9rem;color:var(--rosa-osc);line-height:1;font-weight:500}\n.cd-label{font-family:'Cinzel',serif;font-size:.56rem;letter-spacing:.1em;color:var(--texto);margin-top:.4rem;text-transform:uppercase;font-weight:600}\n.cd-date{font-family:'Cinzel',serif;letter-spacing:.28em;color:var(--rosa-osc);font-size:1rem;margin-top:1.3rem;font-weight:600}\n\n.dress-row{margin:.8rem 0}\n.dress-row .k{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:1.2rem;color:var(--rosa-osc)}\n.dress-row .v{font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:var(--texto);line-height:1.4}\n.dress-note{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.35rem;color:var(--fucsia);margin-top:1.2rem;font-weight:700}\n\n.obs-text{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.25rem;line-height:1.6;color:var(--texto);margin-bottom:.5rem}\n.obs-tag{font-family:'Amoresa',cursive;font-size:2.3rem;color:var(--rosa-osc);margin-top:.5rem}\n.qr-img-wrap{width:210px;margin:1.2rem auto 0;border-radius:14px;overflow:hidden;box-shadow:0 12px 28px rgba(194,61,114,.22)}\n.qr-img-wrap img{width:100%;display:block}\n.lightbox{position:fixed;inset:0;z-index:200;background:rgba(60,10,35,.92);display:none;align-items:center;justify-content:center;padding:1.2rem}\n.lightbox.show{display:flex}\n.lightbox img{max-width:100%;max-height:88vh;border-radius:10px;box-shadow:0 20px 50px rgba(0,0,0,.5)}\n.lightbox-close{position:absolute;top:22px;right:22px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.15);color:#fff;border:1px solid rgba(255,255,255,.4);font-size:1.1rem;cursor:pointer}\n\n.conf-text{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.25rem;line-height:1.55;color:var(--texto);margin:.5rem 0 1.4rem}\n.conf-form{width:100%;max-width:340px;text-align:left;margin-top:.5rem}\n.conf-label{display:block;font-family:'Cinzel',serif;letter-spacing:.06em;font-size:.85rem;color:var(--rosa-osc);font-weight:600;text-transform:uppercase;margin:1rem 0 .4rem}\n.conf-input{width:100%;padding:.75rem .9rem;border:1px solid rgba(194,61,114,.35);border-radius:10px;background:#fff;font-family:'Cormorant Garamond',serif;font-size:1.05rem;color:var(--texto);box-sizing:border-box}\n.conf-input::placeholder{color:#c9a9b3;font-style:italic}\n.conf-textarea{min-height:90px;resize:vertical;font-family:'Cormorant Garamond',serif}\n.conf-send-btn{width:100%;margin-top:1.4rem;border:none;cursor:pointer;font-family:'Cinzel',serif}\n.conf-note{font-family:'Cinzel',serif;font-size:1rem;letter-spacing:.08em;color:var(--rosa-osc);margin-top:1.1rem;text-transform:uppercase;font-weight:700}\n\n.cierre{position:relative;width:100%;min-height:90vh;background-image:url('__B__assets/borde-encaje.png'),linear-gradient(to bottom,rgba(194,61,114,0) 30%,rgba(194,61,114,.6) 72%,rgba(194,61,114,.9) 100%),var(--foto-fotoCierre);background-size:280px auto,cover,cover;background-position:top center,center 20%,center 20%;background-repeat:repeat-x,no-repeat,no-repeat;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:8vw 10vw 12vw;text-align:center}\n.cierre-txt{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.25rem;line-height:1.55;color:#fdeef4}\n.cierre-name{font-family:'Amoresa',cursive;font-size:3.6rem;color:#fff;margin-top:.7rem}\n\n.marca{padding:2.4rem 1.4rem 3rem;text-align:center;background-color:#f7d9e5;background-image:url('__B__assets/encaje.jpg');background-size:340px auto;background-repeat:repeat}\n.marca-txt{font-family:'Cinzel',serif;letter-spacing:.16em;font-size:.65rem;color:var(--rosa-osc);text-transform:uppercase;margin-bottom:.4rem}\n.marca-nom{font-family:'Amoresa',cursive;font-size:2.1rem;color:var(--rosa-osc);line-height:1.1}\n.marca-links{display:flex;justify-content:center;gap:1.1rem;margin-top:1.2rem}\n.marca-links a{width:42px;height:42px;border-radius:50%;border:1px solid var(--fucsia);display:flex;align-items:center;justify-content:center;color:var(--rosa-osc);text-decoration:none;background:rgba(255,255,255,.4)}\n.marca-links svg{width:20px;height:20px;fill:currentColor}\n\n#musicBar{position:fixed;left:12px;right:12px;bottom:14px;z-index:80;display:none;align-items:center;gap:.7rem;background:rgba(194,61,114,.92);backdrop-filter:blur(6px);border:1px solid rgba(214,38,111,.5);border-radius:16px;padding:.6rem .8rem;box-shadow:0 8px 26px rgba(194,61,114,.4);cursor:pointer}\n#musicBar.show{display:flex}\n#musicToggle{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#e85d92,#c23d72);border:none;color:#fff;font-size:1rem;flex-shrink:0;display:flex;align-items:center;justify-content:center}\n.music-info{flex:1;min-width:0}\n.music-name{font-family:'Cormorant Garamond',serif;font-size:.85rem;color:#fff;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.music-artist{font-family:'Cormorant Garamond',serif;font-size:.72rem;color:#fbdce8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.music-progress{width:100%;height:3px;background:rgba(255,255,255,.25);border-radius:3px;margin-top:.3rem;overflow:hidden}\n.music-progress-fill{height:100%;width:0%;background:linear-gradient(to right,#fff,#fce4ec);border-radius:3px;transition:width .3s linear}\n#yt{position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-100px}\n.cal-sec{position:relative;width:100%;line-height:0}\n.cal-photo{width:100%;height:auto;display:block}\n.cal-overlay{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8vh 6vw;text-align:center;line-height:normal}\n.cal-month{font-family:'Amoresa',cursive;font-size:3.2rem;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.4);line-height:1}\n.cal-year{font-family:'Cinzel',serif;letter-spacing:.2em;font-size:.9rem;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.5);margin-top:.2rem;margin-bottom:1.2rem}\n.cal-grid{width:100%;max-width:320px;background:rgba(60,20,35,.42);border-radius:20px;padding:1.2rem .8rem;backdrop-filter:blur(2px)}\n.cal-row{display:flex;justify-content:space-between;margin-bottom:.5rem}\n.cal-row.cal-head div{font-family:'Cinzel',serif;font-size:.72rem;color:var(--fucsia);opacity:1;font-weight:700;text-shadow:0 1px 4px rgba(0,0,0,.5)}\n.cal-day{width:13%;font-family:'Cormorant Garamond',serif;font-size:1rem;font-weight:600;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.7);position:relative;display:flex;align-items:center;justify-content:center}\n.cal-day.empty{opacity:0}\n.cal-day.highlight{font-weight:700}\n.cal-day.highlight{position:relative;overflow:visible}\n.cal-heart-outline{position:absolute;width:32px;height:29px;top:50%;left:50%;transform:translate(-50%,-50%);color:var(--fucsia);filter:drop-shadow(0 1px 3px rgba(0,0,0,.5));z-index:1}\n.cal-num-inside{position:relative;z-index:2}\n.cal-faltan-wrap{margin-top:1.6rem;padding:1.2rem 1.4rem 1.4rem;background:rgba(60,20,35,.42);border-radius:20px;backdrop-filter:blur(3px)}\n.cal-faltan{font-family:'Amoresa',cursive;font-size:2.6rem;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.4)}\n.cal-nums{display:flex;gap:1.1rem;margin-top:.8rem;justify-content:center}\n.cal-num-box{display:flex;flex-direction:column;align-items:center}\n.cal-n{font-family:'Playfair Display',serif;font-size:2.1rem;color:#fff;font-weight:600;text-shadow:0 2px 8px rgba(0,0,0,.4);line-height:1}\n.cal-l{font-family:'Cinzel',serif;font-size:.6rem;letter-spacing:.08em;color:#fff;text-transform:uppercase;margin-top:.3rem;opacity:.9}\n.cal-btn{margin-top:2rem;padding:.95rem 2.2rem;border-radius:30px;background:linear-gradient(135deg,var(--fucsia),var(--rosa-osc));color:#fff;font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.05rem;border:none;box-shadow:0 10px 26px rgba(0,0,0,.3);cursor:pointer}\n.cal-btn:active{transform:scale(.96)}\n\n.prog-sec{position:relative;width:100%;background-color:#fdf1f4;background-image:url('__B__assets/encaje.jpg');background-size:340px auto;background-repeat:repeat;padding:3rem 0 2.5rem;text-align:center;overflow:hidden}\n.prog-sec .sec-label{color:var(--rosa-osc);margin-bottom:2rem}\n.prog-wrap{position:relative;display:flex;align-items:flex-start;padding:0 .5rem}\n.prog-arrow{flex-shrink:0;width:36px;height:36px;border-radius:50%;background:var(--rosa-osc);border:none;color:#fff;font-size:1.3rem;cursor:pointer;display:flex;align-items:center;justify-content:center;margin-top:26px;z-index:5;box-shadow:0 4px 10px rgba(194,61,114,.3)}\n.prog-arrow:active{transform:scale(.92)}\n.prog-track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;flex:1;gap:0;scrollbar-width:none;-ms-overflow-style:none;position:relative}\n.prog-track::-webkit-scrollbar{display:none}\n.prog-inner{display:flex;position:relative;width:max-content}\n.prog-inner::before{content:'';position:absolute;top:38px;left:0;width:100%;height:1px;background:rgba(194,61,114,.4);z-index:0}\n.prog-item{flex:0 0 130px;width:130px;scroll-snap-align:center;display:flex;flex-direction:column;align-items:center;padding:0 .3rem;position:relative}\n.prog-time{font-family:'Cormorant Garamond',serif;font-size:.85rem;color:var(--rosa-osc);font-weight:600;margin-bottom:.6rem;white-space:nowrap}\n.prog-dot{width:44px;height:44px;border-radius:50%;background:#fff;border:1px solid rgba(194,61,114,.4);display:flex;align-items:center;justify-content:center;font-size:1.3rem;z-index:2;transition:all .25s ease;box-shadow:0 2px 6px rgba(194,61,114,.15)}\n.prog-item.active .prog-dot{background:var(--rosa-osc);transform:scale(1.08);box-shadow:0 4px 14px rgba(194,61,114,.5)}\n.prog-card{margin-top:1.2rem;width:92%;background:#fff;border-radius:4px;padding:1.6rem .6rem;min-height:110px;display:flex;align-items:center;justify-content:center;position:relative;opacity:.35;transform:scale(.92);transition:all .3s ease;box-shadow:0 4px 14px rgba(194,61,114,.1)}\n.prog-item.active .prog-card{opacity:1;transform:scale(1)}\n.prog-item.active .prog-card::before{content:'';position:absolute;top:-9px;left:50%;transform:translateX(-50%);border-left:9px solid transparent;border-right:9px solid transparent;border-bottom:9px solid #fff}\n.prog-title{font-family:'Amoresa',cursive;font-size:1.9rem;color:var(--rosa-osc);line-height:1}\n\n" + `
.dedic-txt + .dedic-txt{margin-top:1rem}
.cal-sec{min-height:100vh}
.cal-photo{min-height:100vh;object-fit:cover}
#musicBar .music-name:empty{display:none}
`;

  const defaults = {
    nombre: 'Isabella',
    nombreCompleto: 'Isabella Martínez',
    evento: 'Mis XV Años',
    fotoPrincipal: '',
    frase: 'Dicen que los sueños se hacen realidad\ncuando se comparten con quienes más queremos.\n\nHoy comienza un nuevo capítulo en mi vida\ny deseo celebrarlo junto a ti.',
    mostrarPadres: true,
    padresIntro: 'Junto a mis queridos padres',
    padre1: 'Nombre de mamá', padre2: 'Nombre de papá',
    padresCierre: 'te invito a',
    fecha: '2027-10-10T14:30',
    zona: 'America/Bogota',
    lugar: 'Salón de eventos',
    direccion: 'Salón Principal\nDirección del lugar',
    maps: '',
    mostrarCalendario: true,
    fotoCalendario: '',
    mostrarVestimenta: true,
    damas: 'Traje cóctel',
    caballeros: 'Traje formal',
    dressNota: '✦ Se reserva el blanco y rosa\npara la quinceañera ✦',
    mostrarObsequios: true,
    obsTexto: 'Si deseas tener un detalle,\nserá bien recibido en:',
    obsTitulo: 'Lluvia de Sobres',
    qrPago: '',
    obsBoton: 'Ver información',
    mostrarPrograma: true,
    programa: [
      { icono: '🕰️', hora: '2:30 p.m', titulo: 'Inicio' },
      { icono: '👑', hora: '3:30 p.m', titulo: 'Protocolo' },
      { icono: '📸', hora: '5:00 p.m', titulo: 'Fotos' },
      { icono: '🍽️', hora: '6:30 p.m', titulo: 'Buffet' },
      { icono: '💃', hora: '8:00 p.m', titulo: 'Baile Sorpresa' },
      { icono: '🥳', hora: '8:30 p.m', titulo: 'Hora Loca' }
    ],
    confTexto: 'Su presencia será un honor.\nPor favor confirmar asistencia.',
    confTelefono: '',
    mostrarCierre: true,
    fotoCierre: '',
    cierreTxt: 'Con todo mi cariño,',
    cierreNombre: 'Te espero',
    cancion: 'https://www.youtube.com/watch?v=Qwr5YKBml6g',
    cancionNombre: 'Pink Dreams'
  };

  const secciones = [
    { titulo: 'Portada y nombre', icono: '🎀', ancla: '.hero', campos: [
      { k: 'nombre', label: 'Nombre (portada y cierre)', tipo: 'texto', req: true },
      { k: 'nombreCompleto', label: 'Nombre completo (sobre la foto)', tipo: 'texto' },
      { k: 'evento', label: 'Tipo de evento', tipo: 'texto', ayuda: 'Ej.: Mis XV Años' },
      { k: 'fotoPrincipal', label: 'Foto principal (vertical)', tipo: 'foto' }
    ] },
    { titulo: 'Mensaje y padres', icono: '💌', ancla: '.dedic-txt', campos: [
      { k: 'frase', label: 'Mensaje', tipo: 'parrafo', ayuda: 'Dejá un renglón vacío para separar párrafos' },
      { k: 'mostrarPadres', label: 'Mostrar a los padres', tipo: 'si-no' },
      { k: 'padresIntro', label: 'Texto antes de los padres', tipo: 'texto' },
      { k: 'padre1', label: 'Mamá', tipo: 'texto' },
      { k: 'padre2', label: 'Papá', tipo: 'texto' },
      { k: 'padresCierre', label: 'Texto después de los padres', tipo: 'texto' }
    ] },
    { titulo: 'Fecha y lugar', icono: '📍', ancla: '.card', campos: [
      { k: 'fecha', label: 'Fecha y hora de inicio', tipo: 'fechahora', req: true },
      { k: 'zona', label: 'País del evento (para la cuenta regresiva)', tipo: 'zona' },
      { k: 'lugar', label: 'Nombre del lugar', tipo: 'texto' },
      { k: 'direccion', label: 'Salón y dirección', tipo: 'parrafo' },
      { k: 'maps', label: 'Link de Google Maps', tipo: 'link', ayuda: 'En Google Maps: Compartir → Copiar vínculo' }
    ] },
    { titulo: 'Calendario', icono: '🗓️', toggle: 'mostrarCalendario', ancla: '.cal-grid', campos: [
      { k: 'fotoCalendario', label: 'Foto de fondo del calendario (vertical)', tipo: 'foto', ayuda: 'El mes y el día marcado con corazón salen solos de la fecha' }
    ] },
    { titulo: 'Música', icono: '🎵', campos: [
      { k: 'cancion', label: 'Link de la canción en YouTube', tipo: 'link' },
      { k: 'cancionNombre', label: 'Nombre de la canción (se ve en la barra)', tipo: 'texto' }
    ] },
    { titulo: 'Código de vestimenta', icono: '👗', toggle: 'mostrarVestimenta', ancla: '.dress-img', campos: [
      { k: 'damas', label: 'Damas', tipo: 'texto' },
      { k: 'caballeros', label: 'Caballeros', tipo: 'texto' },
      { k: 'dressNota', label: 'Colores reservados', tipo: 'parrafo' }
    ] },
    { titulo: 'Obsequios', icono: '🎁', toggle: 'mostrarObsequios', ancla: '.obs-tag', campos: [
      { k: 'obsTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'obsTitulo', label: 'Tipo de regalo', tipo: 'texto', ayuda: 'Ej.: Lluvia de Sobres, Transferencia' },
      { k: 'qrPago', label: 'Imagen con QR o datos de pago (opcional)', tipo: 'foto' },
      { k: 'obsBoton', label: 'Texto del botón', tipo: 'texto' }
    ] },
    { titulo: 'Programación', icono: '🕰️', toggle: 'mostrarPrograma', ancla: '.prog-sec', campos: [
      { k: 'programa', label: 'Momentos de la fiesta', tipo: 'lista', n: 10, campos: [
        { k: 'icono', label: 'Ícono', tipo: 'corto', ph: '👑' },
        { k: 'hora', label: 'Hora', tipo: 'corto', ph: '8:00 p.m' },
        { k: 'titulo', label: 'Momento', tipo: 'texto', ph: 'Vals' }
      ], ayuda: 'Para el ícono podés pegar cualquier emoji' }
    ] },
    { titulo: 'Confirmación de asistencia', icono: '✅', ancla: '.conf-form', campos: [
      { k: 'confTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'confTelefono', label: 'WhatsApp que recibe las confirmaciones', tipo: 'texto', ayuda: 'Con código de país, ej.: +57 315 409 5807' }
    ] },
    { titulo: 'Cierre', icono: '♥', toggle: 'mostrarCierre', ancla: '.cierre-name', campos: [
      { k: 'fotoCierre', label: 'Foto de cierre (vertical)', tipo: 'foto' },
      { k: 'cierreTxt', label: 'Frase', tipo: 'texto' },
      { k: 'cierreNombre', label: 'Texto grande', tipo: 'texto' }
    ] }
  ];

  function html(d, B) {
    const F = window.F;
    const vars = F.fotoVars(d, ['fotoPrincipal', 'fotoCierre'], B);
    const dia = +F.dia(d.fecha);
    const heart = '<svg class="cal-heart-outline" viewBox="0 0 40 36"><path d="M20 33C10 26 3 19 3 12.5 3 7 7.5 3 13 3c3 0 5.5 1.5 7 4 1.5-2.5 4-4 7-4 5.5 0 10 4 10 9.5 0 6.5-7 13.5-17 20.5z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
    const semanas = F.semanas(d.fecha).map((w) => `<div class="cal-row">${w.map((n) =>
      n == null ? '<div class="cal-day empty"></div>' : n === dia ? `<div class="cal-day highlight">${heart}<span class="cal-num-inside">${n}</span></div>` : `<div class="cal-day">${n}</div>`).join('')}</div>`).join('');
    const prog = F.lista(d.programa).map((it, i) => `
        <div class="prog-item ${i === 0 ? 'active' : ''}">
          <div class="prog-time">${F.esc(it.hora)}</div>
          <div class="prog-dot">${F.esc(it.icono || '✦')}</div>
          <div class="prog-card"><p class="prog-title">${F.esc(it.titulo)}</p></div>
        </div>`).join('');
    const hora = F.hora(d.fecha).replace('p. m.', 'PM').replace('a. m.', 'AM');

    return `
<div id="cover">
  <div class="cover-name">${F.esc(d.nombre)}</div>
  <div class="cover-sub">${F.esc(d.evento)}</div>
  <div class="env-dia">✦</div>
  <div class="envelope-wrap" onclick="openInv()"><img src="${B}assets/sobre.png" alt="Sobre"></div>
  <div class="cover-hint">✦ toca el sobre para abrir ✦</div>
</div>
<div id="content" style="${vars}">
  <section class="hero">
    <div class="hero-name">${F.esc(d.nombreCompleto || d.nombre)}</div>
    <div class="hero-sub">${F.esc((d.evento || '').toUpperCase())}</div>
    <div class="orn-div" style="width:150px"><span class="line" style="background:linear-gradient(to right,transparent,#fff,transparent)"></span></div>
  </section>

  <section class="sec-bg" style="background:#f9dde7">
    ${F.parrafos(d.frase, 'dedic-txt')}
    ${d.mostrarPadres && (d.padre1 || d.padre2) ? `<p class="dedic-txt">${F.esc(d.padresIntro)}<br><span class="dedic-padres">${F.esc(d.padre1)}</span>${d.padre1 && d.padre2 ? ' y ' : ''}<span class="dedic-padres">${F.esc(d.padre2)}</span><br>${F.esc(d.padresCierre)}</p>` : ''}
    <p class="dedic-xv">${F.esc(d.evento)}</p>
  </section>

  <section class="sec-bg">
    <p class="sec-label">Detalles del Evento</p>
    <div class="card">
      <span class="c-tr"></span><span class="c-bl"></span>
      <div class="card-tag">✦ Celebración ✦</div>
      <p class="card-name">${F.esc(d.lugar)}</p>
      <p class="card-v">${F.br(d.direccion)}</p>
      <p class="card-v" style="font-weight:600;margin-top:.6rem">${F.diaSemana(d.fecha)} ${F.dia(d.fecha)} de ${F.mes(d.fecha)} ${F.anio(d.fecha)}<br>${hora}</p>
      ${d.maps ? `<a class="card-btn" href="${F.url(d.maps)}" target="_blank" rel="noopener">✦ Ver ubicación ✦</a>` : ''}
    </div>
  </section>

  ${d.mostrarCalendario ? `
  <section class="cal-sec">
    <img class="cal-photo" src="${F.foto(d.fotoCalendario, B)}" alt="">
    <div class="cal-overlay">
      <div class="cal-month">${F.mes(d.fecha)}</div>
      <div class="cal-year">${F.anio(d.fecha)}</div>
      <div class="cal-grid">
        <div class="cal-row cal-head"><div>L</div><div>M</div><div>M</div><div>J</div><div>V</div><div>S</div><div>D</div></div>
        ${semanas}
      </div>
      <button class="cal-btn" onclick="agregarCalendario()">Adicionar a mi calendario</button>
    </div>
  </section>` : ''}

  <section class="sec-bg sec-alt">
    <p class="sec-label">Faltan</p>
    <div class="cd-boxes">
      <div class="cd-box"><span class="c-tr"></span><span class="c-bl"></span><div class="cd-num" id="cd-d">--</div><div class="cd-label">Días</div></div>
      <div class="cd-box"><span class="c-tr"></span><span class="c-bl"></span><div class="cd-num" id="cd-h">--</div><div class="cd-label">Horas</div></div>
      <div class="cd-box"><span class="c-tr"></span><span class="c-bl"></span><div class="cd-num" id="cd-m">--</div><div class="cd-label">Min</div></div>
      <div class="cd-box"><span class="c-tr"></span><span class="c-bl"></span><div class="cd-num" id="cd-s">--</div><div class="cd-label">Seg</div></div>
    </div>
    <p class="cd-date">${F.fechaPuntos(d.fecha)}</p>
  </section>

  ${d.mostrarVestimenta ? `
  <section class="sec-bg">
    <p class="sec-label">Código de Vestimenta</p>
    <div class="dress-img"><img src="${B}assets/pareja.png" alt=""></div>
    ${d.damas ? `<div class="dress-row"><span class="k">Damas:</span><br><span class="v">${F.esc(d.damas)}</span></div>` : ''}
    ${d.caballeros ? `<div class="dress-row"><span class="k">Caballeros:</span><br><span class="v">${F.esc(d.caballeros)}</span></div>` : ''}
    ${d.dressNota ? `<p class="dress-note">${F.br(d.dressNota)}</p>` : ''}
  </section>` : ''}

  ${d.mostrarObsequios ? `
  <section class="sec-bg sec-alt">
    <p class="sec-label">Obsequios</p>
    <p class="obs-text">${F.br(d.obsTexto)}</p>
    <p class="obs-tag">${F.esc(d.obsTitulo)}</p>
    ${d.qrPago ? `<button class="card-btn" onclick="openLightbox('lb-pago')">${F.esc(d.obsBoton || 'Ver información')}</button>` : ''}
  </section>` : ''}

  ${d.mostrarPrograma && prog ? `
  <section class="prog-sec">
    <p class="sec-label">Programación</p>
    <div class="prog-wrap">
      <button class="prog-arrow prog-prev" onclick="progScroll(-1)">‹</button>
      <div class="prog-track" id="progTrack"><div class="prog-inner">${prog}</div></div>
      <button class="prog-arrow prog-next" onclick="progScroll(1)">›</button>
    </div>
  </section>` : ''}

  <section class="sec-bg">
    <p class="sec-label">¿Nos acompañas?</p>
    <p class="conf-text">${F.br(d.confTexto)}</p>
    <div class="conf-form">
      <label class="conf-label">Nombre:</label>
      <input type="text" id="confNombre" class="conf-input" placeholder="Tu nombre">
      <label class="conf-label">¿Asistirás?</label>
      <input type="text" id="confAsiste" class="conf-input" placeholder="Sí / No, y cuántas personas">
      <label class="conf-label">Libro de visitas:</label>
      <textarea id="confMensaje" class="conf-input conf-textarea" placeholder="Deja un mensaje para la quinceañera"></textarea>
      <button class="card-btn conf-send-btn" onclick="enviarConfirmacion()">💬 Enviar</button>
    </div>
  </section>

  ${d.mostrarCierre ? `
  <section class="cierre">
    <p class="cierre-txt">${F.esc(d.cierreTxt)}</p>
    <p class="cierre-name">${F.esc(d.cierreNombre)}</p>
  </section>` : ''}

  ${F.marca(d.marca)}
</div>
${d.qrPago ? `<div class="lightbox" id="lb-pago" onclick="if(event.target===this)closeLightbox('lb-pago')">
  <button class="lightbox-close" onclick="closeLightbox('lb-pago')">✕</button>
  <img src="${F.url(d.qrPago)}" alt="Datos de pago">
</div>` : ''}
<div id="musicBar" data-musica onclick="toggleMusic()">
  <span id="musicToggle"><span data-musica-icono>▶</span></span>
  <span class="music-info">
    <div class="music-name">${F.esc(d.cancionNombre)}</div>
    <div class="music-artist">${F.esc(d.evento)} · ${F.esc(d.nombre)}</div>
    <div class="music-progress"><div class="music-progress-fill" data-musica-progreso></div></div>
  </span>
</div>`;
  }

  /* Carrusel de programación */
  let progTimer = null;
  window.progScroll = function (dir) {
    const t = document.getElementById('progTrack'); if (!t) return;
    t.scrollBy({ left: dir * t.querySelector('.prog-item').offsetWidth, behavior: 'smooth' });
  };
  function progActivo() {
    const t = document.getElementById('progTrack'); if (!t) return;
    const r = t.getBoundingClientRect(), c = r.left + r.width / 2;
    let best = null, min = Infinity;
    t.querySelectorAll('.prog-item').forEach((it) => { const b = it.getBoundingClientRect(), dd = Math.abs(b.left + b.width / 2 - c); if (dd < min) { min = dd; best = it; } });
    t.querySelectorAll('.prog-item').forEach((it) => it.classList.toggle('active', it === best));
  }
  function init() {
    clearInterval(progTimer); progTimer = null;
    const t = document.getElementById('progTrack'); if (!t) return;
    t.addEventListener('scroll', () => { clearTimeout(t._t); t._t = setTimeout(progActivo, 80); });
    progTimer = setInterval(() => {
      const w = t.querySelector('.prog-item').offsetWidth;
      if (t.scrollLeft >= t.scrollWidth - t.clientWidth - 5) t.scrollTo({ left: 0, behavior: 'smooth' }); else t.scrollBy({ left: w, behavior: 'smooth' });
    }, 3000);
    const pausa = () => { clearInterval(progTimer); progTimer = null; };
    t.addEventListener('touchstart', pausa, { passive: true }); t.addEventListener('mousedown', pausa);
    document.querySelectorAll('.prog-arrow').forEach((b) => b.addEventListener('click', pausa));
  }

  function efectos() {
    const s = document.createElement('div'); s.className = 'sparkles'; document.body.prepend(s);
    for (let i = 0; i < 45; i++) { const dv = document.createElement('div'); dv.className = 'spark'; const sz = Math.random() * 2 + 1; dv.style.width = sz + 'px'; dv.style.height = sz + 'px'; dv.style.left = Math.random() * 100 + '%'; dv.style.top = Math.random() * 100 + '%'; dv.style.animationDelay = (Math.random() * 3.5) + 's'; s.appendChild(dv); }
    const p = ['💗', '✿', '❁', '🎀'];
    for (let i = 0; i < 12; i++) { const e = document.createElement('div'); e.className = 'petal'; e.textContent = p[Math.floor(Math.random() * p.length)]; e.style.left = Math.random() * 100 + '%'; e.style.animationDuration = (Math.random() * 7 + 8) + 's'; e.style.animationDelay = (Math.random() * 9) + 's'; e.style.fontSize = (Math.random() * 8 + 11) + 'px'; document.body.appendChild(e); }
  }

  window.PLANTILLAS = window.PLANTILLAS || {};
  window.PLANTILLAS['princesa-rosa'] = {
    nombre: 'Princesa Rosa', defaults, secciones,
    vaciar: ['lugar', 'direccion', 'padre1', 'padre2', 'nombreCompleto', 'confTelefono'],
    css: (B) => CSS.split('__B__').join(B),
    html, init, efectos
  };
})();
