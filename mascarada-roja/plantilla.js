/* Plantilla "Mascarada Roja" — basada en la invitación de Jimena */
(function () {
  const CSS = "\n* { margin:0; padding:0; box-sizing:border-box; }\n:root {\n  --black: #080808;\n  --black-mid: #111111;\n  --black-light: #1a1a1a;\n  --red: #c0152a;\n  --red-bright: #e01535;\n  --red-light: #a8112a;\n  --silver: #c0c0c0;\n  --silver-light: #111111;\n  --silver-dark: #888888;\n  --white: #f5f5f5;\n  --text: #1a1a1a;\n}\nhtml,body { width:100%; min-height:100vh; background:url('__B__assets/fondo-seda.jpg') center/cover fixed; background-color:#1a0005;\n  font-family:'Cormorant Garamond',serif; color:var(--text); overflow-x:hidden; }\n\n/* PARTICLES */\n.particle { position:fixed; pointer-events:none; z-index:0; border-radius:50%;\n  animation:particleFall linear infinite; }\n@keyframes particleFall {\n  0% { opacity:0; transform:translateY(-10px) rotate(0deg); }\n  10% { opacity:0.8; }\n  90% { opacity:0.3; }\n  100% { opacity:0; transform:translateY(100vh) rotate(720deg); }\n}\n\n/* COVER */\n#cover { position:fixed; inset:0; display:flex; flex-direction:column;\n  align-items:center; justify-content:center; z-index:100;\n  background:url('__B__assets/fondo-seda.jpg') center/cover no-repeat; background-color:#080808;\n  transition:opacity 0.9s ease, transform 0.9s ease; overflow:hidden; }\n#cover.hidden { opacity:0; pointer-events:none; transform:scale(1.04); }\n\n/* Red vignette corners */\n.cover-vignette { position:absolute; inset:0; z-index:0;\n  background:\n    radial-gradient(ellipse 60% 40% at 0% 0%, rgba(192,21,42,0.2) 0%, transparent 60%),\n    radial-gradient(ellipse 60% 40% at 100% 100%, rgba(192,21,42,0.15) 0%, transparent 60%); }\n\n.cover-inner { position:relative; z-index:2; text-align:center;\n  padding:2rem 1.5rem; display:flex; flex-direction:column; align-items:center; width:100%; }\n\n/* MASK SVG decoration */\n\n@keyframes maskFloat { 0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-8px) rotate(2deg)} }\n\n.cover-phrase { font-family:'Cormorant Garamond',serif; font-style:italic;\n  font-size:clamp(0.85rem,3vw,1rem); color:var(--silver-dark); letter-spacing:0.15em;\n  margin-bottom:1.5rem; max-width:280px; line-height:1.7; }\n\n.cover-name { font-family:'Great Vibes',cursive; font-size:clamp(3.5rem,13vw,5.5rem);\n  color:var(--silver-light); line-height:1; margin-bottom:0.2em;\n  text-shadow:0 0 30px rgba(192,192,192,0.4), 0 0 60px rgba(139,0,0,0.2); }\n.cover-xv { font-family:'Cinzel',serif; font-size:clamp(0.7rem,2.5vw,0.85rem);\n  letter-spacing:0.5em; text-transform:uppercase; color:#ffffff;\n  margin-bottom:1.5rem; }\n.cover-divider { width:100px; height:1px; margin:0 auto 1.5rem;\n  background:linear-gradient(to right,transparent,var(--silver-dark),transparent); }\n\n/* ENVELOPE */\n.envelope-wrap { cursor:pointer; transition:all 0.3s ease;\n  animation:float 4s ease-in-out infinite 1.5s;\n  filter:drop-shadow(0 0 25px rgba(192,192,192,0.2));\n  display:flex; justify-content:center; width:100%; }\n.envelope-wrap:hover .env-body { transform:scale(1.04); }\n.env-body { width:210px; height:140px; position:relative; border-radius:3px;\n  background:linear-gradient(160deg,#0a0a0a,#111111,#0d0d0d);\n  box-shadow:0 8px 30px rgba(0,0,0,0.6), inset 0 1px 0 rgba(192,192,192,0.1);\n  border:1px solid rgba(192,192,192,0.2); transition:transform 0.3s; }\n.env-flap { position:absolute; top:0; left:0; right:0; height:75px;\n  background:linear-gradient(160deg,#151515,#1e1e1e);\n  clip-path:polygon(0 0,100% 0,50% 68%); border-radius:3px 3px 0 0;\n  border-bottom:1px solid rgba(192,192,192,0.08); }\n.env-left { position:absolute; bottom:0; left:0; width:50%; height:68%;\n  background:linear-gradient(to right,#0a0a0a,#111111); clip-path:polygon(0 0,100% 50%,0 100%); }\n.env-right { position:absolute; bottom:0; right:0; width:50%; height:68%;\n  background:linear-gradient(to left,#0a0a0a,#111111); clip-path:polygon(100% 0,0 50%,100% 100%); }\n.env-seal { position:absolute; bottom:30px; left:50%; transform:translateX(-50%);\n  width:44px; height:44px;\n  background:radial-gradient(circle,#d0d0d0,#909090);\n  border-radius:50%; display:flex; align-items:center; justify-content:center;\n  font-size:1rem; z-index:2; box-shadow:0 2px 10px rgba(0,0,0,0.5), 0 0 15px rgba(192,192,192,0.2);\n  font-family:'Cinzel',serif; color:#1a1a1a; font-weight:700; }\n.click-hint { margin-top:1.2rem; font-size:0.7rem; letter-spacing:0.3em;\n  text-transform:uppercase; color:var(--silver-dark); opacity:0.6;\n  animation:pulse 2.5s ease-in-out infinite 2s; }\n\n/* MUSIC */\n#music-player { position:fixed; bottom:1.2rem; right:1.2rem; z-index:200;\n  display:none; flex-direction:column; align-items:flex-end; gap:0.5rem; }\n#music-player.show { display:flex; }\n.music-toggle { width:50px; height:50px; border-radius:50%;\n  background:linear-gradient(135deg,var(--red),var(--red-light));\n  border:1px solid rgba(192,192,192,0.2); cursor:pointer;\n  display:flex; align-items:center; justify-content:center;\n  box-shadow:0 4px 20px rgba(139,0,0,0.4); font-size:1.1rem; transition:all 0.3s; }\n.music-toggle.playing { animation:spin 3s linear infinite; }\n.music-label { background:rgba(10,0,0,0.95); border:1px solid rgba(139,0,0,0.3);\n  padding:0.3rem 0.75rem; border-radius:20px; font-size:0.65rem; letter-spacing:0.15em;\n  text-transform:uppercase; color:var(--silver); white-space:nowrap; }\n\n/* INVITATION */\n#invitation { position:relative; z-index:10; max-width:480px; margin:0 auto;\n  padding:0 0 6rem; opacity:0; pointer-events:none; transition:opacity 0.8s ease 0.3s; }\n#invitation.visible { opacity:1; pointer-events:all; }\n\n/* HERO */\n.hero-section { min-height:100vh; display:flex; flex-direction:column;\n  align-items:center; justify-content:flex-end; padding:0 0 3rem;\n  margin:0; position:relative; overflow:hidden; }\n.hero-photo { position:absolute; inset:0; z-index:0; background-size:cover; background-position:center; }\n.hero-photo::after { content:''; position:absolute; inset:0;\n  background:linear-gradient(to bottom,rgba(8,0,0,0.3) 0%,rgba(8,0,0,0.1) 40%,rgba(8,0,0,0.88) 78%,rgba(8,0,0,1) 100%); }\n.hero-content { position:relative; z-index:2; text-align:center; padding:0 1.5rem; }\n.hero-name { font-family:'Great Vibes',cursive; font-size:clamp(3.5rem,14vw,6rem);\n  color:#c8c8c8; line-height:1; margin-bottom:0.1em;\n  text-shadow:0 0 30px rgba(192,192,192,0.5), 0 2px 10px rgba(0,0,0,0.5); }\n.hero-xv { font-family:'Cinzel',serif; font-size:clamp(0.75rem,2.5vw,0.9rem);\n  letter-spacing:0.45em; text-transform:uppercase; color:#ffffff; margin-bottom:0.8rem; }\n.hero-divider { width:100px; height:1px; margin:0 auto;\n  background:linear-gradient(to right,transparent,var(--silver-dark),transparent); }\n\n/* SECTIONS */\n.section { position:relative; margin:0 1rem 1.5rem; padding:2.5rem 2rem; overflow:hidden;\n  background:linear-gradient(160deg, rgba(210,210,215,0.92), rgba(225,225,230,0.95));\n  border:1px solid rgba(192,192,192,0.5); border-radius:6px;\n  box-shadow:0 4px 20px rgba(0,0,0,0.3); }\n.section > * { position:relative; z-index:1; }\n.section::before { display:none; }\n.section::after { content:''; position:absolute; top:6px; left:6px; right:6px; bottom:6px;\n  border:1px solid rgba(192,192,192,0.3); border-radius:4px; pointer-events:none; z-index:2; }\n\n.section-label { font-family:'Cinzel',serif; font-size:1rem; letter-spacing:0.3em;\n  text-transform:uppercase; color:var(--red-bright); margin-bottom:0.8rem; opacity:1;\n  text-align:center; display:block; }\n.section-title { font-family:'Great Vibes',cursive; font-size:2.4rem; color:var(--silver-light);\n  margin-bottom:1.5rem; text-shadow:0 0 20px rgba(192,192,192,0.2); }\n.deco { text-align:center; letter-spacing:0.4em; color:var(--red-bright); opacity:1;\n  font-size:1.4rem; margin:0.8rem 0; }\n\n/* PHOTO CARDS */\n.photo-card { width:calc(100% - 2rem); margin:0 1rem 1.5rem;\n  border-radius:4px; overflow:hidden; position:relative;\n  border:1px solid rgba(139,0,0,0.2); }\n.photo-card img { width:100%; display:block; object-fit:cover; }\n.photo-overlay { position:absolute; inset:0;\n  background:linear-gradient(to top,rgba(8,0,0,0.85) 0%,transparent 50%); }\n\n/* INFO ITEMS */\n.info-item { display:flex; align-items:flex-start; gap:1rem; padding:1rem 0;\n  border-bottom:1px solid rgba(139,0,0,0.15); }\n.info-item:last-child { border-bottom:none; }\n.info-icon { font-size:1.2rem; min-width:2rem; text-align:center; margin-top:0.1em; }\n.info-label { font-family:'Cinzel',serif; font-size:0.58rem; letter-spacing:0.22em;\n  text-transform:uppercase; color:var(--red-bright); opacity:0.8; margin-bottom:0.25rem; }\n.info-value { font-size:1.05rem; font-weight:300; color:#1a1a1a; line-height:1.5; }\n\n.map-btn { display:flex; align-items:center; justify-content:center; gap:0.7rem;\n  width:100%; padding:0.9rem 1rem; margin-top:1.5rem;\n  background:#c0152a; border:none;\n  color:#ffffff; font-family:'Cinzel',serif; font-size:0.8rem;\n  letter-spacing:0.25em; text-transform:uppercase; text-decoration:none;\n  border-radius:3px; transition:all 0.3s; box-shadow:0 4px 15px rgba(192,21,42,0.4); }\n.map-btn:hover { background:#a01020; transform:translateY(-1px); }\n\n/* COUNTDOWN */\n.countdown { display:flex; justify-content:center; gap:1.2rem; margin-top:1.5rem; }\n.cd-unit { text-align:center; min-width:50px; }\n.cd-num { font-family:'Cinzel',serif; font-size:2.8rem; font-weight:600;\n  color:var(--red-bright); line-height:1; text-shadow:0 0 20px rgba(204,0,0,0.4); }\n.cd-label { font-size:0.55rem; letter-spacing:0.2em; text-transform:uppercase;\n  color:var(--silver-dark); margin-top:0.2rem; }\n.cd-sep { font-size:2rem; color:var(--silver-dark); opacity:0.4; align-self:flex-start; margin-top:0.5rem; }\n\n/* RSVP */\n.rsvp-btn { display:flex; align-items:center; justify-content:center; gap:0.6rem;\n  width:100%; padding:1rem;\n  background:#c0152a; border:none; color:#ffffff;\n  font-family:'Cinzel',serif; font-size:0.85rem; letter-spacing:0.3em;\n  text-transform:uppercase; cursor:pointer; text-decoration:none;\n  text-align:center; margin-top:1.5rem; border-radius:3px; transition:all 0.3s;\n  box-shadow:0 4px 20px rgba(192,21,42,0.4); }\n.rsvp-btn:hover { background:#a01020;\n  box-shadow:0 6px 30px rgba(192,21,42,0.6); transform:translateY(-1px); }\n\n.footer { text-align:center; padding:3rem 2rem 2rem;\n  font-family:'Great Vibes',cursive; font-size:2rem;\n  color:var(--silver-dark); opacity:0.7; }\n\n.reveal { opacity:0; transform:translateY(35px); transition:opacity 0.7s ease, transform 0.7s ease; }\n.reveal.in-view { opacity:1; transform:translateY(0); }\n\n@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }\n@keyframes pulse { 0%,100%{opacity:0.3} 50%{opacity:0.8} }\n@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }\n" + `
.marca{padding:2.4rem 1.4rem 3rem;text-align:center;background:#0d0000;border-top:1px solid rgba(192,21,42,.35)}
.marca-txt{font-family:'Cinzel',serif;letter-spacing:.2em;font-size:.65rem;color:#c0c0c0;text-transform:uppercase;margin-bottom:.4rem}
.marca-nom{font-family:'Great Vibes',cursive;font-size:2.1rem;color:#e8e8e8;line-height:1.2}
.marca-links{display:flex;justify-content:center;gap:1.1rem;margin-top:1.1rem}
.marca-links a{width:42px;height:42px;border-radius:50%;border:1px solid rgba(192,21,42,.7);display:flex;align-items:center;justify-content:center;color:#e8e8e8}
.marca-links svg{width:20px;height:20px;fill:currentColor}
.txt-frase{font-size:1rem;font-weight:300;line-height:1.95;color:var(--text);font-style:italic;margin-top:1rem;text-align:center}
`;

  const defaults = {
    nombre: 'Isabella',
    nombreCompleto: 'Isabella Martínez',
    evento: 'mis XV años',
    portadaFrase: 'Detrás de cada máscara\nse revela una nueva historia',
    fotoPrincipal: '',
    historiaTitulo: 'una historia que comienza',
    frase: 'Hay momentos que transforman la vida para siempre. Hoy, con profunda gratitud, nuestra hija cierra el capítulo más dulce de su infancia, guardando en su corazón cada sonrisa, cada abrazo y cada recuerdo que hicieron de estos años un verdadero tesoro.\n\nEsta noche, entre el misterio de las máscaras y el brillo de una gran celebración, damos la bienvenida a su juventud, una etapa que recibe con ilusión, esperanza y el deseo de construir un futuro lleno de sueños.',
    mostrarPadres: true,
    padres: 'Nombre de papá & Nombre de mamá',
    padresTexto: 'Tenemos el honor de invitarlos a ser parte de este acontecimiento tan especial, acompáñanos en la celebración de los Quince Años de nuestra hija',
    fecha: '2027-08-29T19:30',
    zona: 'America/Bogota',
    lugar: 'Salón de eventos',
    direccion: 'Dirección del lugar',
    maps: '',
    ellas: 'Divinas',
    ellos: 'Guapos',
    reservadosTexto: 'Los colores **rojo, negro y plateado**\nestán reservados exclusivamente para la quinceañera.',
    mostrarObsequios: true,
    obsTitulo: 'Lluvia de Sobres',
    obsTexto: 'Nuestro regalo más grande es tu presencia, pero si deseas tener un detalle conmigo, te doy esta opción.',
    mostrarPalabra: true,
    ultimaPalabra: 'Esta noche, al caer mi máscara,\nno descubrirás un rostro diferente,\nsino el comienzo de una nueva etapa\nen mi vida.',
    mostrarAlbum: false,
    albumTexto: 'Vamos a retratar recuerdos juntos 📸\nAgrega en mi álbum las fotos de la noche.',
    albumLink: '',
    confTexto: 'Por favor confirma tu asistencia\nantes del **10 de agosto**\npara poder tenerte en cuenta 🎭',
    confLink: '',
    despedida: 'Con amor,',
    fotoCierre: '',
    cancion: 'https://www.youtube.com/watch?v=QgaTQ5-XfMM'
  };

  const secciones = [
    { titulo: 'Portada y nombre', icono: '🎭', ancla: '.hero-section', campos: [
      { k: 'nombre', label: 'Nombre (portada y firma)', tipo: 'texto', req: true },
      { k: 'nombreCompleto', label: 'Nombre completo', tipo: 'texto' },
      { k: 'evento', label: 'Tipo de evento', tipo: 'texto' },
      { k: 'portadaFrase', label: 'Frase de la portada', tipo: 'parrafo' },
      { k: 'fotoPrincipal', label: 'Foto principal (opcional)', tipo: 'foto', ayuda: 'Si no subís foto, se muestran las máscaras' }
    ] },
    { titulo: 'Mensaje y padres', icono: '💌', ancla: '.txt-frase', campos: [
      { k: 'historiaTitulo', label: 'Título pequeño', tipo: 'texto' },
      { k: 'frase', label: 'Mensaje', tipo: 'parrafo', ayuda: 'Dejá un renglón vacío para separar párrafos' },
      { k: 'mostrarPadres', label: 'Mostrar a los padres', tipo: 'si-no' },
      { k: 'padres', label: 'Nombres de los padres', tipo: 'texto' },
      { k: 'padresTexto', label: 'Texto de los padres', tipo: 'parrafo' }
    ] },
    { titulo: 'Fecha y lugar', icono: '📍', ancla: '.info-item', campos: [
      { k: 'fecha', label: 'Fecha y hora de inicio', tipo: 'fechahora', req: true },
      { k: 'zona', label: 'País del evento (para la cuenta regresiva)', tipo: 'zona' },
      { k: 'lugar', label: 'Nombre del lugar', tipo: 'texto' },
      { k: 'direccion', label: 'Dirección', tipo: 'parrafo' },
      { k: 'maps', label: 'Link de Google Maps', tipo: 'link' }
    ] },
    { titulo: 'Música', icono: '🎵', campos: [
      { k: 'cancion', label: 'Link de la canción en YouTube', tipo: 'link' }
    ] },
    { titulo: 'Dress code', icono: '👗', ancla: '.dress-box', campos: [
      { k: 'ellas', label: 'Ellas', tipo: 'texto' },
      { k: 'ellos', label: 'Ellos', tipo: 'texto' },
      { k: 'reservadosTexto', label: 'Colores reservados', tipo: 'parrafo', ayuda: 'Para resaltar en rojo, poné las palabras entre **dobles asteriscos**' }
    ] },
    { titulo: 'Obsequios', icono: '🎁', toggle: 'mostrarObsequios', ancla: '.obs-sec', campos: [
      { k: 'obsTitulo', label: 'Título', tipo: 'texto' },
      { k: 'obsTexto', label: 'Texto', tipo: 'parrafo' }
    ] },
    { titulo: 'Una última palabra', icono: '🖋️', toggle: 'mostrarPalabra', ancla: '.palabra', campos: [
      { k: 'ultimaPalabra', label: 'Frase', tipo: 'parrafo' }
    ] },
    { titulo: 'Álbum de fotos', icono: '📷', toggle: 'mostrarAlbum', ancla: '.album-sec', campos: [
      { k: 'albumTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'albumLink', label: 'Link del álbum compartido (Google Fotos)', tipo: 'link' }
    ] },
    { titulo: 'Confirmación de asistencia', icono: '✅', ancla: '.rsvp-sec', campos: [
      { k: 'confTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'confLink', label: 'Link de WhatsApp para confirmar', tipo: 'link', ayuda: 'Ej.: https://wa.link/xxxx o https://wa.me/573001234567' }
    ] },
    { titulo: 'Cierre', icono: '♥', ancla: '.footer', campos: [
      { k: 'despedida', label: 'Despedida (antes del nombre)', tipo: 'texto' },
      { k: 'fotoCierre', label: 'Imagen final (opcional)', tipo: 'foto', ayuda: 'Si no subís una, se usa la ilustración "Te espero"' }
    ] }
  ];

  const rojo = (t) => F.br(t).replace(/\*\*(.+?)\*\*/g, '<strong style="color:#c0152a;">$1</strong>');

  function html(d, B) {
    const F = window.F;
    const fecha = `${F.diaSemana(d.fecha)} ${F.dia(d.fecha)} de ${F.mes(d.fecha)} del ${F.anio(d.fecha)}`;
    const hora = F.hora(d.fecha).replace('p. m.', 'PM').replace('a. m.', 'AM');
    return `
<div id="particles"></div>
<div id="music-player" data-musica>
  <div class="music-label">♪ Reproduciendo...</div>
  <button class="music-toggle" data-musica onclick="toggleMusic()"><span data-musica-icono>♪</span></button>
</div>

<div id="cover">
  <div style="position:absolute;inset:0;z-index:1;background:linear-gradient(to bottom,rgba(0,0,0,0.3) 0%,rgba(0,0,0,0.1) 50%,rgba(0,0,0,0.4) 100%);"></div>
  <div class="cover-inner">
    <p class="cover-phrase" style="font-size:clamp(1rem,3.5vw,1.2rem);">${F.br(d.portadaFrase)}</p>
    <div class="cover-name" style="color:#ffffff;">${F.esc(d.nombre)}</div>
    <div class="cover-xv">${F.esc(d.evento)}</div>
    <div class="cover-divider"></div>
    <div onclick="openInv()" style="cursor:pointer;animation:float 4s ease-in-out infinite 1.5s;filter:drop-shadow(0 8px 30px rgba(0,0,0,0.7));display:flex;justify-content:center;">
      <img src="${B}assets/sobre.png" alt="Sobre" style="width:240px;">
    </div>
    <p class="click-hint">✦ &nbsp; toca el sobre para abrir &nbsp; ✦</p>
  </div>
</div>

<div id="invitation">
  <div class="hero-section">
    <div class="hero-photo" style="background-image:url('${d.fotoPrincipal ? F.foto(d.fotoPrincipal, B) : B + 'assets/mascaras.jpg'}');"></div>
    <div class="hero-content">
      <div class="hero-name">${F.esc(d.nombreCompleto || d.nombre)}</div>
      <div class="hero-xv">${F.esc(d.evento)}</div>
      <div class="hero-divider"></div>
    </div>
  </div>

  <div class="section reveal" style="margin-top:1.5rem;">
    <p class="section-label">✦ &nbsp; ${F.esc(d.historiaTitulo)} &nbsp; ✦</p>
    <div class="deco">✦ &nbsp; ✦ &nbsp; ✦</div>
    ${F.parrafos(d.frase, 'txt-frase')}
    ${d.mostrarPadres ? `<div style="text-align:center;margin-top:1.5rem;">
      ${d.padres ? `<p style="font-family:'Cinzel',serif;font-size:0.85rem;letter-spacing:0.2em;color:#c0152a;margin-bottom:0.5rem;">${F.esc(d.padres.toUpperCase())}</p>` : ''}
      <p style="font-size:1rem;color:#c0152a;font-weight:400;line-height:1.7;margin-bottom:1rem;">${F.br(d.padresTexto)}</p>
      <p style="font-family:'Great Vibes',cursive;font-size:2.4rem;color:#c0152a;text-shadow:0 0 20px rgba(192,21,42,0.3);">${F.esc(d.nombreCompleto || d.nombre)}</p>
    </div>` : ''}
    <div class="deco" style="margin-top:1rem;">✦ &nbsp; ✦ &nbsp; ✦</div>
  </div>

  <div class="section reveal">
    <p class="section-label">✦ &nbsp; detalles de la noche &nbsp; ✦</p>
    <p class="section-title">La Celebración</p>
    <div class="info-item"><div class="info-icon">📅</div><div><p class="info-label">Fecha</p><p class="info-value">${fecha}</p></div></div>
    <div class="info-item"><div class="info-icon">🕖</div><div><p class="info-label">Hora</p><p class="info-value">${hora}</p></div></div>
    <div class="info-item" style="border-bottom:none;"><div class="info-icon">📍</div><div><p class="info-label">Lugar</p><p class="info-value">${F.esc(d.lugar)}<br>${F.br(d.direccion)}</p></div></div>
    ${d.maps ? `<a class="map-btn" href="${F.url(d.maps)}" target="_blank" rel="noopener">✦ &nbsp; Ver ubicación &nbsp; ✦</a>` : ''}
  </div>

  <div class="reveal" style="position:relative;margin:0 0 1.5rem;min-height:60vh;display:flex;align-items:center;justify-content:center;overflow:hidden;">
    <div style="position:absolute;inset:0;background:url('${B}assets/escalera.jpg') center/cover no-repeat;z-index:0;"></div>
    <div style="position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,0.55) 0%,rgba(0,0,0,0.4) 50%,rgba(0,0,0,0.55) 100%);z-index:1;"></div>
    <div style="position:relative;z-index:2;text-align:center;padding:3rem 2rem;">
      <p style="font-family:'Cinzel',serif;font-size:1rem;letter-spacing:0.3em;text-transform:uppercase;color:#ffffff;margin-bottom:1.5rem;opacity:0.9;">✦ &nbsp; cuenta regresiva &nbsp; ✦</p>
      <div class="countdown">
        <div class="cd-unit"><div class="cd-num" id="cd-d">--</div><div class="cd-label" style="color:#ffffff;">Días</div></div>
        <div class="cd-sep" style="color:#ffffff;">:</div>
        <div class="cd-unit"><div class="cd-num" id="cd-h">--</div><div class="cd-label" style="color:#ffffff;">Horas</div></div>
        <div class="cd-sep" style="color:#ffffff;">:</div>
        <div class="cd-unit"><div class="cd-num" id="cd-m">--</div><div class="cd-label" style="color:#ffffff;">Min</div></div>
        <div class="cd-sep" style="color:#ffffff;">:</div>
        <div class="cd-unit"><div class="cd-num" id="cd-s">--</div><div class="cd-label" style="color:#ffffff;">Seg</div></div>
      </div>
      <p style="font-family:'Cinzel',serif;letter-spacing:.25em;color:#fff;margin-top:1.2rem;opacity:.85">${F.fechaPuntos(d.fecha)}</p>
    </div>
  </div>

  <div class="section reveal">
    <p class="section-label">✦ &nbsp; vestimenta &nbsp; ✦</p>
    <p class="section-title">Dress Code</p>
    <div style="display:flex;gap:1.5rem;justify-content:center;margin-bottom:1.2rem;">
      <div style="text-align:center;"><div style="font-size:1.5rem;margin-bottom:0.3rem;">👸</div><p style="font-family:'Cinzel',serif;font-size:0.85rem;letter-spacing:0.15em;color:#c0152a;font-weight:600;">ELLAS</p><p style="font-size:0.95rem;color:#111111;font-style:italic;margin-top:0.2rem;">${F.esc(d.ellas)}</p></div>
      <div style="width:1px;background:rgba(192,21,42,0.4);"></div>
      <div style="text-align:center;"><div style="font-size:1.5rem;margin-bottom:0.3rem;">🤵</div><p style="font-family:'Cinzel',serif;font-size:0.85rem;letter-spacing:0.15em;color:#c0152a;font-weight:600;">ELLOS</p><p style="font-size:0.95rem;color:#111111;font-style:italic;margin-top:0.2rem;">${F.esc(d.ellos)}</p></div>
    </div>
    ${d.reservadosTexto ? `<div class="dress-box" style="background:rgba(192,21,42,0.1);border:1px solid rgba(192,21,42,0.4);border-radius:3px;padding:1rem 1.2rem;margin-top:0.5rem;text-align:center;">
      <p style="font-size:0.9rem;color:#111111;line-height:1.8;font-style:italic;">⚠️ ${rojo(d.reservadosTexto)}</p>
    </div>` : ''}
  </div>

  ${d.mostrarObsequios ? `
  <div class="section reveal obs-sec" style="text-align:center;">
    <p class="section-label">✦ &nbsp; obsequios &nbsp; ✦</p>
    <p class="section-title">${F.esc(d.obsTitulo)}</p>
    <p style="font-size:1rem;color:#1a1a1a;font-weight:300;line-height:1.9;font-style:italic;">${F.br(d.obsTexto)}</p>
    <div style="font-size:2.5rem;margin-top:1rem;animation:float 3s ease-in-out infinite;">💌</div>
  </div>` : ''}

  ${d.mostrarPalabra ? `
  <div class="section reveal palabra" style="text-align:center;">
    <p class="section-label">✦ &nbsp; una última palabra &nbsp; ✦</p>
    <p style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.3rem;color:#111111;line-height:1.9;max-width:320px;margin:0 auto;">${F.br(d.ultimaPalabra)}</p>
    <p style="font-family:'Great Vibes',cursive;font-size:1.8rem;color:#c0152a;margin-top:1.2rem;text-shadow:0 0 15px rgba(192,21,42,0.2);">${F.esc(d.nombre)}</p>
  </div>` : ''}

  ${d.mostrarAlbum ? `
  <div class="section reveal album-sec" style="text-align:center;">
    <p class="section-label">✦ &nbsp; álbum de fotos &nbsp; ✦</p>
    <p class="section-title">Retratos de la Noche</p>
    <p style="font-size:1rem;color:#1a1a1a;font-weight:300;line-height:1.9;font-style:italic;margin-bottom:1.5rem;">${F.br(d.albumTexto)}</p>
    ${d.albumLink ? `<a href="${F.url(d.albumLink)}" target="_blank" rel="noopener" class="rsvp-btn" style="margin-top:0;">📷 &nbsp; Agregar mis fotos al álbum</a>` : ''}
  </div>` : ''}

  <div class="section reveal rsvp-sec" style="text-align:center;">
    <p class="section-label">✦ &nbsp; confirmación &nbsp; ✦</p>
    <p class="section-title">¿Nos acompañas?</p>
    <p style="font-size:0.95rem;color:var(--text);font-weight:300;line-height:1.7;">${rojo(d.confTexto)}</p>
    <a class="rsvp-btn" href="${F.url(d.confLink)}" target="_blank" rel="noopener">💬 &nbsp; Confirmar Asistencia</a>
  </div>

  <div class="footer">${F.esc(d.despedida)} ${F.esc(d.nombre)} 🎭</div>

  <div style="width:100%;margin:0;position:relative;overflow:hidden;">
    <img src="${d.fotoCierre ? F.url(d.fotoCierre) : B + 'assets/te-espero.jpg'}" alt="Te espero" style="width:100%;display:block;object-fit:cover;">
  </div>
  ${F.marca(d.marca)}
</div>`;
  }

  const $ = (id) => document.getElementById(id);
  let gen = 0, io = null;
  function init() {
    gen++;
    const c = $('particles'), colors = ['rgba(192,192,192,', 'rgba(139,0,0,', 'rgba(220,220,220,'];
    for (let i = 0; i < 25; i++) {
      const p = document.createElement('div'); p.className = 'particle';
      const col = colors[Math.floor(Math.random() * colors.length)], size = 1.5 + Math.random() * 3;
      p.style.cssText = `left:${Math.random() * 100}vw;width:${size}px;height:${size}px;background:${col}${0.4 + Math.random() * 0.4});animation-duration:${8 + Math.random() * 14}s;animation-delay:${Math.random() * 10}s;`;
      c.appendChild(p);
    }
    if (io) io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in-view'); }), { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach((r) => io.observe(r));
  }
  function abrir() {
    const g = gen;
    $('cover').classList.add('hidden');
    setTimeout(() => { if (g !== gen) return; $('cover').style.display = 'none'; $('invitation').classList.add('visible'); window.scrollTo(0, 0); }, 900);
  }
  function yaAbierta() {
    $('cover').classList.add('hidden'); $('cover').style.display = 'none'; $('invitation').classList.add('visible');
    document.querySelectorAll('.reveal').forEach((r) => r.classList.add('in-view'));
  }

  window.PLANTILLAS = window.PLANTILLAS || {};
  window.PLANTILLAS['mascarada-roja'] = {
    nombre: 'Mascarada Roja', defaults, secciones,
    fuentes: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Great+Vibes&display=swap',
    vaciar: ['lugar', 'direccion', 'nombreCompleto', 'padres', 'albumLink', 'confLink'],
    css: (B) => CSS.split('__B__').join(B),
    html, init, abrir, yaAbierta
  };
})();
