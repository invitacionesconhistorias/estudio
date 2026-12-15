/* Plantilla "Palacio Azul" — basada en la invitación de Tania */
(function () {
  const CSS = "\n@font-face{font-family:'Amoresa';src:url(__B__../_fuentes/a66b0c38ba.woff2) format('woff2');font-weight:normal;font-style:normal;font-display:swap;}\n*{margin:0;padding:0;box-sizing:border-box}\n:root{\n  --azul:#7ba3c9;--azul-osc:#3a5f86;--azul-marino:#2a4a6b;--azul-txt:#3a5f86;\n  --azul-cla:#a8c6e0;--azul-pastel:#d6e6f2;\n  --blanco:#f8fbfe;--crema:#eef5fb;\n  --gris:#6a7d90;--plata-cla:#dce8f2;\n  --texto:#3a5f86;\n  --t-name:6.4rem;--t-title:1.7rem;--t-title-big:2.3rem;--t-body:1.5rem;--t-script:3.4rem;\n}\nhtml,body{background:#2a4a6b;color:var(--texto);font-family:'Cormorant Garamond',serif;overflow-x:hidden}\nbody.locked{overflow:hidden;height:100vh}\n.sparkles{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}\n.spark{position:absolute;background:var(--azul-cla);border-radius:50%;animation:twinkle 3.5s infinite ease-in-out;box-shadow:0 0 5px rgba(168,198,224,.6)}\n@keyframes twinkle{0%,100%{opacity:.12}50%{opacity:.65}}\n.petal{position:fixed;top:-20px;opacity:0;z-index:40;animation:fall linear infinite;pointer-events:none;color:#8fb3d4;filter:drop-shadow(0 1px 2px rgba(90,120,150,.4))}\n@keyframes fall{0%{opacity:0;transform:translateY(-10px) rotate(0)}10%{opacity:.85}90%{opacity:.45}100%{opacity:0;transform:translateY(100vh) rotate(360deg)}}\n.orn-div{display:flex;align-items:center;justify-content:center;gap:.5rem;margin:1rem auto}\n.orn-div .line{flex:1;height:1px}\n.orn-div .dia{width:8px;height:8px;transform:rotate(45deg);flex-shrink:0}\n\n/* PORTADA PERGAMINO */\n#cover{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;\n  background-image:linear-gradient(to bottom,rgba(42,74,107,.28),rgba(42,74,107,.12) 40%,rgba(42,74,107,.38)),url('__B__assets/portada.jpg');\n  background-size:cover;background-position:center;text-align:center;transition:opacity 1s ease,transform 1s ease;overflow:hidden;cursor:pointer}\n#cover.open{opacity:0;transform:scale(1.15);pointer-events:none}\n.cover-top{position:absolute;top:12vh;left:0;right:0;text-align:center}\n.cover-invite{font-family:'Amoresa',cursive;font-size:3.6rem;line-height:1.15;padding:0 .15em;color:#fff;filter:drop-shadow(0 2px 10px rgba(42,74,107,.9))}\n.cover-xv{font-family:'Cinzel',serif;letter-spacing:.34em;font-size:.95rem;color:#eaf2fa;text-transform:uppercase;margin-top:.6rem;text-shadow:0 2px 8px rgba(42,74,107,.9)}\n.cover-hint{position:absolute;bottom:9vh;left:0;right:0;font-family:'Cinzel',serif;letter-spacing:.2em;font-size:.78rem;color:#fff;animation:pulse 2s infinite;text-shadow:0 2px 8px rgba(42,74,107,.9)}\n@keyframes pulse{0%,100%{opacity:.5}50%{opacity:1}}\n\n#content{position:relative;z-index:2;opacity:0;transition:opacity 1.4s ease .3s;\n  background-image:url('__B__assets/acuarela.jpg');background-size:100% auto;background-repeat:repeat-y;background-position:top center}\n#content.show{opacity:1}\n\n/* HERO */\n.hero{height:100vh;min-height:640px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;\n  background-image:linear-gradient(to bottom,rgba(42,74,107,.55) 0%,rgba(42,74,107,.15) 22%,transparent 40%,transparent 62%,rgba(42,74,107,.4) 82%,rgba(42,74,107,.75) 100%),var(--foto-fotoPrincipal);\n  background-size:cover;background-position:center center;text-align:center;padding:7vh 1.5rem 7vh}\n.hero-top{width:100%}\n.hero-bottom{width:100%}\n.hero-name{font-family:'Amoresa',cursive;font-size:5.2rem;line-height:1;padding:0 .1em;color:#fff;text-shadow:0 1px 2px rgba(42,74,107,.7),0 3px 16px rgba(42,74,107,.8),0 0 26px rgba(255,255,255,.2)}\n.hero-sub{font-family:'Cinzel',serif;letter-spacing:.34em;font-size:1.1rem;color:#fff;font-weight:500;text-shadow:0 1px 4px rgba(42,74,107,.9),0 2px 10px rgba(0,0,0,.5)}\n.hero-date{font-family:'Cinzel',serif;letter-spacing:.26em;font-size:1.15rem;color:#fff;margin-top:.3rem;font-weight:500;text-shadow:0 1px 4px rgba(42,74,107,.9)}\n\n/* Secciones transparentes (fondo continuo del contenedor) */\n.sec{position:relative;width:100%;padding:4rem 2rem;text-align:center}\n.sec-inner{max-width:460px;margin:0 auto;position:relative;z-index:2}\n.sec-title{font-family:'Cinzel',serif;letter-spacing:.14em;font-size:var(--t-title);color:var(--azul-marino);text-transform:uppercase;line-height:1.45;font-weight:600}\n.sec-title .big{font-size:var(--t-title-big);display:block}\n\n/* Frase */\n.frase-text{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:var(--t-body);line-height:1.7;color:var(--azul-txt);font-weight:500}\n.frase-name{font-family:'Amoresa',cursive;font-style:normal;font-size:2.8rem;color:var(--azul-osc);margin:.6rem 0;line-height:1.1}\n\n/* Detalles */\n.det-item{display:flex;align-items:center;gap:1.1rem;margin:1.3rem auto;text-align:left;width:100%;max-width:320px}\n.det-ico{width:44px;height:44px;flex-shrink:0;color:var(--azul-osc)}\n.det-ico svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.4}\n.det-txt .k{font-family:'Cinzel',serif;letter-spacing:.08em;font-size:1.12rem;color:var(--azul-marino);font-weight:600;text-transform:uppercase}\n.det-txt .v{font-family:'Cormorant Garamond',serif;font-size:1.25rem;color:var(--azul-txt)}\n.btn{margin-top:1.6rem;display:inline-flex;align-items:center;gap:.5rem;padding:.9rem 2.2rem;border-radius:30px;background:linear-gradient(135deg,#4a6f96,#2a4a6b);color:#eef5fb;text-decoration:none;font-family:'Cinzel',serif;letter-spacing:.14em;font-size:.82rem;text-transform:uppercase;box-shadow:0 8px 20px rgba(42,74,107,.4);border:1px solid rgba(168,198,224,.5);transition:transform .2s}\n.btn:active{transform:scale(.96)}\n.btn svg{width:16px;height:16px;fill:currentColor}\n\n/* Countdown */\n.cd-boxes{display:flex;justify-content:center;align-items:flex-start;gap:.5rem;margin:1.2rem auto 0}\n.cd-box{background:rgba(255,255,255,.55);border:1.5px solid var(--azul-osc);border-radius:10px;padding:.85rem .45rem;min-width:68px}\n.cd-num{font-family:'Playfair Display',serif;font-size:2.1rem;color:var(--azul-marino);line-height:1;font-weight:500}\n.cd-label{font-family:'Cinzel',serif;font-size:.58rem;letter-spacing:.12em;color:var(--azul-osc);margin-top:.45rem;text-transform:uppercase;font-weight:600}\n.cd-date{font-family:'Cinzel',serif;letter-spacing:.3em;color:var(--azul-osc);font-size:1.1rem;margin-top:1.3rem;font-weight:600}\n\n/* Dress code */\n.dress-pareja{width:66%;max-width:240px;margin:.8rem auto;display:block}\n.dress-note{font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:var(--azul-txt);line-height:1.5}\n.dress-note b{color:var(--azul-marino);font-size:1.45rem}\n\n/* Obsequios */\n.obs-note{font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:var(--azul-txt);line-height:1.6;margin-top:.6rem}\n.obs-big{font-family:'Amoresa',cursive;font-size:2.6rem;color:var(--azul-osc);margin:.3rem 0}\n\n/* Recuerdos QR */\n.qr-frame{width:210px;height:210px;margin:1.4rem auto;background:#fff;border-radius:16px;padding:12px;box-shadow:0 10px 30px rgba(42,74,107,.3);border:1px solid var(--azul-cla)}\n.qr-frame img{width:100%;height:100%;object-fit:contain;display:block}\n\n/* Cierre */\n.cierre{position:relative;height:100vh;min-height:640px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;\n  background-image:linear-gradient(to bottom,rgba(240,247,252,.9) 0%,rgba(42,74,107,.12) 18%,transparent 38%,rgba(42,74,107,.35) 72%,rgba(42,74,107,.85) 100%),var(--foto-fotoCierre);\n  background-size:cover;background-position:center 35%;text-align:center;padding-bottom:9vh}\n.cierre .te{font-family:'Amoresa',cursive;font-size:4.4rem;color:#fff;text-shadow:0 2px 16px rgba(42,74,107,.8)}\n.cierre .firma{font-family:'Cinzel',serif;letter-spacing:.22em;font-size:.85rem;color:#eaf2fa;margin-top:.6rem;text-shadow:0 2px 8px rgba(42,74,107,.9)}\n\n/* Banner */\n.marca{padding:2.4rem 1.4rem 3rem;text-align:center;background:#2a4a6b}\n.marca-txt{font-family:'Cinzel',serif;letter-spacing:.16em;font-size:.68rem;color:var(--azul-cla);text-transform:uppercase;margin-bottom:.4rem}\n.marca-nom{font-family:'Amoresa',cursive;font-size:2.4rem;color:#eaf2fa;line-height:1.1}\n.marca-links{display:flex;justify-content:center;gap:1.1rem;margin-top:1.2rem}\n.marca-links a{width:42px;height:42px;border-radius:50%;border:1px solid var(--azul-cla);display:flex;align-items:center;justify-content:center;color:#eaf2fa;text-decoration:none;background:rgba(255,255,255,.06);transition:transform .2s}\n.marca-links a:active{transform:scale(.93)}\n.marca-links svg{width:20px;height:20px;fill:currentColor}\n\n#musicBtn{position:fixed;bottom:18px;right:18px;z-index:80;width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,var(--azul),var(--azul-osc));border:1px solid var(--azul-cla);color:#fff;font-size:1.25rem;box-shadow:0 6px 22px rgba(42,74,107,.5);cursor:pointer;display:none;align-items:center;justify-content:center}\n#musicBtn.show{display:flex}\n#musicBtn.playing .ico{animation:spin 4s linear infinite}\n@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}\n#yt{position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-100px}\n";
  const ORN = (w, c) => `<div class="orn-div" style="width:${w}px"><span class="line" style="background:linear-gradient(to right,transparent,${c},transparent)"></span><span class="dia" style="background:${c}"></span><span class="line" style="background:linear-gradient(to right,transparent,${c},transparent)"></span></div>`;
  const ICO = {
    cal: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/></svg>',
    reloj: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 16 14"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    pinLleno: '<svg viewBox="0 0 24 24"><path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>',
    personas: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><circle cx="16.5" cy="9" r="2.6"/><path d="M3.5 20c0-3.3 2.5-5.5 5.5-5.5s5.5 2.2 5.5 5.5"/><path d="M15 20c0-2.4 1.4-4.3 3.5-4.9"/></svg>',
    corazon: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>'
  };

  const defaults = {
    nombre: 'Isabella',
    nombreCompleto: 'Isabella\nMartínez Ruiz',
    evento: 'mis XV años',
    portadaTexto: 'Te invito a',
    fotoPrincipal: '',
    frase1: 'Con el corazón rebosante de alegría y la más profunda gratitud, nos complacemos en extenderles la más cordial invitación para que nos acompañen a celebrar los quince años de nuestra amada hija',
    frase2: 'Una velada que promete ser tan única y radiante como ella, donde los sueños se visten de gala y el tiempo se detiene para dar paso a la magia de esta nueva primavera en su vida.',
    fecha: '2027-08-29T18:00',
    zona: 'America/Bogota',
    lugar: 'Salón de eventos',
    direccion: 'Dirección del lugar',
    maps: '',
    dressTitulo: 'Etiqueta rigurosa',
    dressNota: 'Se ruega a los invitados\nno usar los colores\n**dorado ni azul**\n(reservados para la quinceañera)',
    mostrarObsequios: true,
    obsTitulo: 'Lluvia de sobres',
    obsTexto: 'Tu presencia es mi mejor regalo. Si deseas obsequiarme algo, será recibido con mucho cariño mediante una lluvia de sobres.',
    confTexto: 'Por favor confirma tu asistencia\n**antes del 15 de agosto** 💙',
    confLink: '',
    mostrarAlbum: false,
    qrAlbum: '',
    albumLink: '',
    albumTexto: 'Escanea este QR y añade las fotos que tomes de la noche para atesorar juntos este hermoso recuerdo.',
    mostrarNotas: true,
    notas: [
      { icono: 'reloj', texto: 'Agradecemos su puntualidad para que no te pierdas ningún momento especial.' },
      { icono: 'personas', texto: 'Ceremonia y recepción: solo adultos. Agradecemos tu presencia sin niños.' }
    ],
    teEspero: 'Te espero',
    firma: 'Con amor,',
    fotoCierre: '',
    cancion: 'https://www.youtube.com/watch?v=RGZh52IzLGU'
  };

  const secciones = [
    { titulo: 'Portada y nombre', icono: '🏰', ancla: '.hero', campos: [
      { k: 'nombre', label: 'Nombre (sobre la foto y firma)', tipo: 'texto', req: true },
      { k: 'nombreCompleto', label: 'Nombre completo (en el mensaje)', tipo: 'parrafo' },
      { k: 'evento', label: 'Tipo de evento', tipo: 'texto' },
      { k: 'portadaTexto', label: 'Texto de la portada', tipo: 'texto' },
      { k: 'fotoPrincipal', label: 'Foto principal (vertical)', tipo: 'foto' }
    ] },
    { titulo: 'Mensaje', icono: '💌', ancla: '.frase-name', campos: [
      { k: 'frase1', label: 'Texto antes del nombre', tipo: 'parrafo' },
      { k: 'frase2', label: 'Texto después del nombre', tipo: 'parrafo' }
    ] },
    { titulo: 'Fecha y lugar', icono: '📍', ancla: '.det-item', campos: [
      { k: 'fecha', label: 'Fecha y hora de inicio', tipo: 'fechahora', req: true },
      { k: 'zona', label: 'País del evento (para la cuenta regresiva)', tipo: 'zona' },
      { k: 'lugar', label: 'Nombre del lugar', tipo: 'texto' },
      { k: 'direccion', label: 'Dirección', tipo: 'parrafo' },
      { k: 'maps', label: 'Link de Google Maps', tipo: 'link' }
    ] },
    { titulo: 'Música', icono: '🎵', campos: [
      { k: 'cancion', label: 'Link de la canción en YouTube', tipo: 'link' }
    ] },
    { titulo: 'Código de vestimenta', icono: '👗', ancla: '.dress-pareja', campos: [
      { k: 'dressTitulo', label: 'Estilo', tipo: 'texto' },
      { k: 'dressNota', label: 'Colores reservados', tipo: 'parrafo', ayuda: 'Para resaltar, poné las palabras entre **dobles asteriscos**' }
    ] },
    { titulo: 'Obsequios', icono: '🎁', toggle: 'mostrarObsequios', ancla: '.obs-big', campos: [
      { k: 'obsTitulo', label: 'Tipo de regalo', tipo: 'texto' },
      { k: 'obsTexto', label: 'Texto', tipo: 'parrafo' }
    ] },
    { titulo: 'Confirmación de asistencia', icono: '✅', ancla: '.conf-sec', campos: [
      { k: 'confTexto', label: 'Texto', tipo: 'parrafo', ayuda: 'Para resaltar, poné las palabras entre **dobles asteriscos**' },
      { k: 'confLink', label: 'Link de WhatsApp para confirmar', tipo: 'link', ayuda: 'Ej.: https://wa.link/xxxx o https://wa.me/573001234567' }
    ] },
    { titulo: 'Álbum de recuerdos', icono: '📷', toggle: 'mostrarAlbum', ancla: '.qr-frame', campos: [
      { k: 'qrAlbum', label: 'Imagen del QR del álbum', tipo: 'foto' },
      { k: 'albumLink', label: 'Link del álbum (opcional, para tocar desde el celular)', tipo: 'link' },
      { k: 'albumTexto', label: 'Texto', tipo: 'parrafo' }
    ] },
    { titulo: 'Notas importantes', icono: '📝', toggle: 'mostrarNotas', ancla: '.notas-sec', campos: [
      { k: 'notas', label: 'Notas', tipo: 'lista', n: 5, campos: [
        { k: 'icono', label: 'Ícono', opciones: [['reloj', '🕒 Reloj'], ['personas', '👥 Personas'], ['corazon', '♡ Corazón'], ['pin', '📍 Lugar'], ['cal', '📅 Fecha']] },
        { k: 'texto', label: 'Nota', tipo: 'texto', ph: 'Agradecemos su puntualidad…' }
      ] }
    ] },
    { titulo: 'Cierre', icono: '♥', ancla: '.cierre', campos: [
      { k: 'teEspero', label: 'Texto grande', tipo: 'texto' },
      { k: 'firma', label: 'Firma (antes del nombre)', tipo: 'texto' },
      { k: 'fotoCierre', label: 'Foto de cierre (vertical)', tipo: 'foto' }
    ] }
  ];

  const neg = (t) => F.br(t).replace(/\*\*(.+?)\*\*/g, '<b style="color:var(--azul-marino)">$1</b>');

  function html(d, B) {
    const F = window.F;
    const azul = 'var(--azul-osc)';
    const notas = F.lista(d.notas).filter((n) => n.texto).map((n) => `
      <div class="det-item" style="max-width:340px"><span class="det-ico">${ICO[n.icono] || ICO.reloj}</span><span class="det-txt"><div class="v">${F.esc(n.texto)}</div></span></div>`).join('');
    const sec = (inner, cls) => `<section class="sec ${cls || ''}"><div class="sec-inner">${inner}</div></section>`;
    return `
<div id="cover" onclick="openInv()">
  <div class="cover-top">
    <div class="cover-invite">${F.esc(d.portadaTexto)}</div>
    <div class="cover-xv">${F.esc(d.evento)}</div>
  </div>
  <div class="cover-hint">✦ &nbsp; toca el pergamino para abrir &nbsp; ✦</div>
</div>

<div id="content" style="${F.fotoVars(d, ['fotoPrincipal', 'fotoCierre'], B)}">
  <section class="hero">
    <div class="hero-top"><div class="hero-name">${F.esc(d.nombre)}</div></div>
    <div class="hero-bottom">
      ${ORN(230, '#ffffff')}
      <div class="hero-sub">${F.esc((d.evento || '').toUpperCase())}</div>
      ${ORN(230, '#ffffff')}
      <div class="hero-date">${F.fechaPuntos(d.fecha)}</div>
    </div>
  </section>

  ${sec(`${ORN(150, azul)}
      <p class="frase-text">${F.br(d.frase1)}</p>
      <p class="frase-name">${F.br(d.nombreCompleto || d.nombre)}</p>
      ${d.frase2 ? `<p class="frase-text">${F.br(d.frase2)}</p>` : ''}
      ${ORN(150, azul)}`)}

  ${sec(`<p class="sec-title">Detalles de la<br><span class="big">Celebración</span></p>
      ${ORN(150, azul)}
      <div class="det-item"><span class="det-ico">${ICO.cal}</span><span class="det-txt"><div class="k">${F.diaSemana(d.fecha)}</div><div class="v">${F.fechaLarga(d.fecha)}</div></span></div>
      <div class="det-item"><span class="det-ico">${ICO.reloj}</span><span class="det-txt"><div class="k">${F.esc(F.hora(d.fecha))}</div></span></div>
      <div class="det-item"><span class="det-ico">${ICO.pin}</span><span class="det-txt"><div class="k">${F.esc(d.lugar)}</div><div class="v">${F.br(d.direccion)}</div></span></div>
      ${d.maps ? `<a class="btn" href="${F.url(d.maps)}" target="_blank" rel="noopener">${ICO.pinLleno} Ver ubicación</a>` : ''}`)}

  ${sec(`<p class="sec-title">Cuenta Regresiva</p>
      ${ORN(150, azul)}
      <div class="cd-boxes">
        <div class="cd-box"><div class="cd-num" id="cd-d">--</div><div class="cd-label">Días</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-h">--</div><div class="cd-label">Horas</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-m">--</div><div class="cd-label">Min</div></div>
        <div class="cd-box"><div class="cd-num" id="cd-s">--</div><div class="cd-label">Seg</div></div>
      </div>
      <p class="cd-date">${F.fechaPuntos(d.fecha)}</p>`)}

  ${sec(`<p class="sec-title">Código de<br><span class="big">Vestimenta</span></p>
      ${ORN(150, azul)}
      <img class="dress-pareja" src="${B}assets/pareja.png" alt="">
      <p class="dress-note"><b>${F.esc(d.dressTitulo)}</b></p>
      ${d.dressNota ? `<p class="dress-note" style="margin-top:.6rem">${neg(d.dressNota)}</p>` : ''}`)}

  ${d.mostrarObsequios ? sec(`<p class="obs-big">${F.esc(d.obsTitulo)}</p>
      ${ORN(120, azul)}
      <p class="obs-note">${F.br(d.obsTexto)}</p>`) : ''}

  ${sec(`<p class="sec-title">¿Nos acompañas?</p>
      ${ORN(150, azul)}
      <p class="obs-note">${neg(d.confTexto)}</p>
      <a class="btn" href="${F.url(d.confLink)}" target="_blank" rel="noopener">💬 &nbsp; Confirmar Asistencia</a>`, 'conf-sec')}

  ${d.mostrarAlbum ? sec(`<p class="sec-title">Recuerdos</p>
      ${ORN(150, azul)}
      ${d.qrAlbum ? `<div class="qr-frame"><img src="${F.url(d.qrAlbum)}" alt="QR del álbum"></div>` : ''}
      <p class="obs-note">${F.br(d.albumTexto)}</p>
      ${d.albumLink ? `<a class="btn" href="${F.url(d.albumLink)}" target="_blank" rel="noopener">📷 &nbsp; Abrir el álbum</a>` : ''}`) : ''}

  ${d.mostrarNotas && notas ? sec(`<p class="sec-title">Notas Importantes</p>
      ${ORN(150, azul)}
      ${notas}`, 'notas-sec') : ''}

  <section class="cierre">
    <div class="te">${F.esc(d.teEspero)}</div>
    <div class="firma">${F.esc((d.firma || '').toUpperCase())} ${F.esc((d.nombre || '').toUpperCase())} 💙</div>
  </section>

  ${F.marca(d.marca)}
</div>`;
  }

  function efectos() {
    const s = document.createElement('div'); s.className = 'sparkles'; document.body.prepend(s);
    for (let i = 0; i < 55; i++) { const dv = document.createElement('div'); dv.className = 'spark'; const sz = Math.random() * 2 + 1; dv.style.width = sz + 'px'; dv.style.height = sz + 'px'; dv.style.left = Math.random() * 100 + '%'; dv.style.top = Math.random() * 100 + '%'; dv.style.animationDelay = (Math.random() * 3.5) + 's'; s.appendChild(dv); }
    const p = ['❀', '✿', '❁', '✾'];
    for (let i = 0; i < 13; i++) { const e = document.createElement('div'); e.className = 'petal'; e.textContent = p[Math.floor(Math.random() * p.length)]; e.style.left = Math.random() * 100 + '%'; e.style.animationDuration = (Math.random() * 7 + 8) + 's'; e.style.animationDelay = (Math.random() * 9) + 's'; e.style.fontSize = (Math.random() * 9 + 12) + 'px'; document.body.appendChild(e); }
  }

  window.PLANTILLAS = window.PLANTILLAS || {};
  window.PLANTILLAS['palacio-azul'] = {
    nombre: 'Palacio Azul', defaults, secciones,
    vaciar: ['lugar', 'direccion', 'nombreCompleto', 'confLink', 'albumLink'],
    css: (B) => CSS.split('__B__').join(B),
    html, efectos
  };
})();
