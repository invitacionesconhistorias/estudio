/* Plantilla "Noche Azul" — basada en la invitación de Daniela */
(function () {
  const CSS = "\n  * { margin:0; padding:0; box-sizing:border-box; }\n  :root { --navy:#0a1628; --silver:#c8d8f0; --gold:#d4af6a; --white:#f0f4ff; }\n  html,body { width:100%; min-height:100vh; background:var(--navy);\n    font-family:'Cormorant Garamond',serif; color:var(--white); overflow-x:hidden; }\n  #stars-canvas { position:fixed; top:0; left:0; width:100%; height:100%; z-index:0; pointer-events:none; }\n\n  /* COVER */\n  #cover { position:fixed; inset:0; display:flex; flex-direction:column;\n    align-items:center; justify-content:center; z-index:100;\n    background:radial-gradient(ellipse at 60% 30%, #1a2f5a 0%, #0a1628 70%);\n    transition:opacity 0.8s ease, transform 0.8s ease; }\n  #cover.hidden { opacity:0; pointer-events:none; transform:scale(1.05); }\n  .cover-title { font-family:'Great Vibes',cursive; font-size:clamp(3rem,12vw,5.5rem);\n    color:var(--white); text-shadow:0 0 40px rgba(180,210,255,0.6);\n    text-align:center; line-height:1.1; margin-bottom:0.3em; animation:floatIn 1.2s ease forwards; }\n  .cover-sub { font-family:'Great Vibes',cursive; font-size:clamp(2rem,7vw,3.5rem);\n    color:var(--gold); text-shadow:0 0 30px rgba(212,175,106,0.5); margin-bottom:2.5rem;\n    animation:floatIn 1.4s ease forwards; }\n  .envelope-wrap { cursor:pointer;\n    animation:floatIn 1.6s ease forwards, float 4s ease-in-out infinite 2s;\n    filter:drop-shadow(0 0 30px rgba(100,150,255,0.4)); transition:filter 0.3s; }\n  .envelope-wrap:hover { filter:drop-shadow(0 0 50px rgba(180,210,255,0.7)); }\n  .env-body { width:220px; height:150px;\n    background:linear-gradient(135deg,#1a3a7a 0%,#0f2050 50%,#1a3a7a 100%);\n    border-radius:4px; position:relative;\n    box-shadow:0 10px 40px rgba(0,0,50,0.6), inset 0 1px 0 rgba(200,220,255,0.2);\n    transition:transform 0.3s ease; }\n  .envelope-wrap:hover .env-body { transform:scale(1.04); }\n  .env-flap { position:absolute; top:0; left:0; right:0; height:80px;\n    background:linear-gradient(135deg,#1e4090,#122560);\n    clip-path:polygon(0 0,100% 0,50% 70%); border-radius:4px 4px 0 0; }\n  .env-left { position:absolute; bottom:0; left:0; width:50%; height:70%;\n    background:linear-gradient(to right,#16326e,#1a3a7a); clip-path:polygon(0 0,100% 50%,0 100%); }\n  .env-right { position:absolute; bottom:0; right:0; width:50%; height:70%;\n    background:linear-gradient(to left,#16326e,#1a3a7a); clip-path:polygon(100% 0,0 50%,100% 100%); }\n  .env-seal { position:absolute; bottom:30px; left:50%; transform:translateX(-50%);\n    width:44px; height:44px; background:radial-gradient(circle,#e8d5a0,#c9a84c);\n    border-radius:50%; box-shadow:0 2px 10px rgba(0,0,0,0.4), 0 0 20px rgba(212,175,106,0.4);\n    display:flex; align-items:center; justify-content:center; font-size:18px; color:#7a5200; z-index:2; }\n  .click-hint { margin-top:2rem; font-size:0.85rem; letter-spacing:0.25em; text-transform:uppercase;\n    color:var(--silver); opacity:0.7; animation:pulse 2.5s ease-in-out infinite 2s; }\n\n  /* FLOATING MUSIC */\n  #music-player { position:fixed; bottom:1.2rem; right:1.2rem; z-index:200;\n    display:none; flex-direction:column; align-items:flex-end; gap:0.5rem; }\n  #music-player.show { display:flex; }\n  .music-toggle { width:52px; height:52px; border-radius:50%;\n    background:linear-gradient(135deg,#d4af6a,#a07830);\n    border:none; cursor:pointer; display:flex; align-items:center; justify-content:center;\n    box-shadow:0 4px 20px rgba(212,175,106,0.4); transition:all 0.3s ease; font-size:1.3rem; }\n  .music-toggle:hover { transform:scale(1.1); box-shadow:0 6px 30px rgba(212,175,106,0.6); }\n  .music-toggle.playing { animation:spin 3s linear infinite; }\n  .music-label { background:rgba(10,22,40,0.9); border:1px solid rgba(212,175,106,0.3);\n    padding:0.35rem 0.8rem; border-radius:20px; font-size:0.65rem; letter-spacing:0.15em;\n    text-transform:uppercase; color:var(--gold); white-space:nowrap; }\n\n  /* INVITATION */\n  #invitation { position:relative; z-index:10; max-width:480px; margin:0 auto;\n    padding:0 0 6rem; opacity:0; pointer-events:none; transition:opacity 0.8s ease 0.3s; }\n  #invitation.visible { opacity:1; pointer-events:all; }\n\n  /* SECTIONS */\n  .section { position:relative;\n    background:linear-gradient(160deg,rgba(15,32,70,0.92) 0%,rgba(8,18,45,0.95) 100%);\n    border:1px solid rgba(200,220,255,0.12); border-radius:2px;\n    margin:0 1rem 1.5rem; padding:2.5rem 2rem; overflow:hidden; }\n  .section > * { position:relative; z-index:1; }\n  .section::after { content:''; position:absolute; top:8px; left:8px; right:8px; bottom:8px;\n    border:1px solid rgba(200,220,255,0.06); border-radius:1px; pointer-events:none; z-index:2; }\n\n  /* HERO */\n  .hero-section { min-height:100vh; display:flex; flex-direction:column;\n    align-items:center; justify-content:flex-end; padding:0 0 3rem;\n    margin:0; position:relative; background:none; border:none; }\n  .hero-section::before,.hero-section::after { display:none; }\n  .hero-photo { position:absolute; inset:0; z-index:0; background-size:cover; background-position:center top; }\n  .hero-photo::after { content:''; position:absolute; inset:0;\n    background:linear-gradient(to bottom,rgba(5,12,30,0.15) 0%,rgba(5,12,30,0.05) 40%,rgba(5,12,30,0.85) 78%,rgba(5,12,30,1) 100%); }\n  .hero-content { position:relative; z-index:2; text-align:center; padding:0 1.5rem; }\n  .hero-name { font-family:'Great Vibes',cursive; font-size:clamp(3.5rem,14vw,6rem);\n    color:var(--white); text-shadow:0 0 40px rgba(180,210,255,0.5); line-height:1; margin-bottom:0.2em; }\n  .hero-xv { font-family:'Great Vibes',cursive; font-size:clamp(2rem,8vw,3.5rem);\n    color:var(--gold); text-shadow:0 0 30px rgba(212,175,106,0.6); margin-bottom:1rem; }\n  .hero-divider { width:120px; height:1px;\n    background:linear-gradient(to right,transparent,var(--gold),transparent); margin:0 auto; }\n\n  /* PHOTO WITH QUOTE - text in left sky/sea open area */\n  .photo-quote-card { width:calc(100% - 2rem); margin:0 1rem 1.5rem;\n    border-radius:2px; overflow:hidden; position:relative; }\n  .photo-quote-card img { width:100%; display:block; object-fit:cover; max-height:460px; object-position:center; }\n  .photo-quote-text {\n    position:absolute;\n    top:0; left:0;\n    width:46%;\n    height:100%;\n    display:flex;\n    flex-direction:column;\n    justify-content:center;\n    align-items:center;\n    padding:0.8rem 0.6rem 0.8rem 0.7rem;\n    text-align:center;\n    overflow:hidden;\n  }\n  .quote-deco { color:rgba(255,255,255,0.85); font-size:0.9rem; margin-bottom:0.4rem; display:block; }\n  .quote-line {\n    font-family:'Cormorant Garamond',serif;\n    font-style:italic;\n    font-size:1rem;\n    font-weight:400;\n    color:#ffffff;\n    line-height:1.7;\n    text-shadow: 0 1px 8px rgba(0,0,0,0.5), 0 0 20px rgba(0,0,0,0.35);\n  }\n\n  .photo-card { width:calc(100% - 2rem); margin:0 1rem 1.5rem;\n    border-radius:2px; overflow:hidden; position:relative; }\n  .photo-card img { width:100%; display:block; object-fit:cover; }\n  .photo-overlay { position:absolute; inset:0;\n    background:linear-gradient(to top,rgba(5,15,40,0.8) 0%,transparent 50%); }\n\n  .section-label { font-size:0.65rem; letter-spacing:0.35em; text-transform:uppercase;\n    color:var(--gold); margin-bottom:1rem; opacity:0.9; }\n  .section-title { font-family:'Great Vibes',cursive; font-size:2.2rem;\n    color:var(--white); text-shadow:0 0 20px rgba(180,210,255,0.3); margin-bottom:1.5rem; }\n\n  .info-item { display:flex; align-items:flex-start; gap:1rem; padding:1rem 0;\n    border-bottom:1px solid rgba(200,220,255,0.08); }\n  .info-item:last-child { border-bottom:none; }\n  .info-icon { font-size:1.3rem; min-width:2rem; text-align:center; margin-top:0.1em; }\n  .info-label { font-size:0.65rem; letter-spacing:0.2em; text-transform:uppercase;\n    color:var(--gold); opacity:0.8; margin-bottom:0.3rem; }\n  .info-value { font-size:1.05rem; font-weight:300; color:var(--white); line-height:1.5; }\n  .info-value strong { font-weight:400; color:var(--silver); }\n\n  .map-btn { display:flex; align-items:center; justify-content:center; gap:0.7rem;\n    width:100%; padding:0.9rem 1rem; margin-top:1.5rem;\n    background:linear-gradient(135deg,rgba(26,58,122,0.7),rgba(15,32,80,0.85));\n    border:1px solid rgba(200,220,255,0.2); color:var(--silver);\n    font-family:'Cormorant Garamond',serif; font-size:0.85rem;\n    letter-spacing:0.25em; text-transform:uppercase; text-decoration:none;\n    border-radius:1px; transition:all 0.3s ease; }\n  .map-btn:hover { border-color:rgba(200,220,255,0.5); color:var(--white);\n    box-shadow:0 0 25px rgba(100,150,255,0.2); }\n\n  .dresscode-text { font-size:1rem; font-weight:300; color:var(--silver); line-height:1.9; }\n  .dresscode-text strong { color:var(--gold); font-weight:400; }\n\n  .music-suggest-btn { display:flex; align-items:center; justify-content:center; gap:0.7rem;\n    width:100%; padding:1rem; margin-top:1.2rem;\n    background:linear-gradient(135deg,rgba(26,100,60,0.4),rgba(10,50,30,0.6));\n    border:1px solid rgba(100,220,130,0.25); color:#a8e6b8;\n    font-family:'Cormorant Garamond',serif; font-size:0.9rem;\n    letter-spacing:0.2em; text-transform:uppercase; text-decoration:none;\n    border-radius:1px; transition:all 0.3s ease; }\n  .music-suggest-btn:hover { border-color:rgba(100,220,130,0.5); color:white; }\n\n  /* GIFT ENVELOPE */\n  .gift-envelope-wrap { display:flex; flex-direction:column; align-items:center;\n    margin-top:1.5rem; cursor:pointer; }\n  .gift-env { position:relative; width:200px; height:135px; cursor:pointer;\n    filter:drop-shadow(0 8px 30px rgba(212,175,106,0.35)); transition:all 0.4s ease; }\n  .gift-env:hover { filter:drop-shadow(0 12px 40px rgba(212,175,106,0.6)); transform:translateY(-4px); }\n  .gift-env-body { width:200px; height:135px; position:relative; border-radius:3px;\n    background:linear-gradient(135deg,#2a1a00,#5a3800,#3a2200);\n    box-shadow:0 8px 30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,215,100,0.3); }\n  .gift-env-flap { position:absolute; top:0; left:0; right:0; height:72px;\n    background:linear-gradient(160deg,#4a2e00,#7a5000);\n    clip-path:polygon(0 0,100% 0,50% 68%); border-radius:3px 3px 0 0; }\n  .gift-env-left { position:absolute; bottom:0; left:0; width:50%; height:68%;\n    background:linear-gradient(to right,#3a2500,#4a3000); clip-path:polygon(0 0,100% 50%,0 100%); }\n  .gift-env-right { position:absolute; bottom:0; right:0; width:50%; height:68%;\n    background:linear-gradient(to left,#3a2500,#4a3000); clip-path:polygon(100% 0,0 50%,100% 100%); }\n  .gift-env-ribbon { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); z-index:3; }\n  .gift-env-ribbon::before,.gift-env-ribbon::after { content:''; position:absolute;\n    background:linear-gradient(135deg,#d4af6a,#f0d080,#d4af6a); }\n  .gift-env-ribbon::before { width:2px; height:60px; top:-30px; left:-1px; }\n  .gift-env-ribbon::after { width:60px; height:2px; left:-30px; top:-1px; }\n  .gift-env-bow { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%) translateY(-30px);\n    width:28px; height:20px; z-index:4; }\n  .gift-env-bow::before,.gift-env-bow::after { content:''; position:absolute;\n    width:14px; height:14px; border-radius:50% 50% 0 50%;\n    background:linear-gradient(135deg,#d4af6a,#f0d080); border:1px solid rgba(255,220,100,0.4); }\n  .gift-env-bow::before { left:0; transform:rotate(-45deg); }\n  .gift-env-bow::after { right:0; transform:rotate(45deg) scaleX(-1); }\n  .gift-env-center { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%) translateY(-30px);\n    width:10px; height:10px; background:radial-gradient(circle,#f0d080,#c9900a);\n    border-radius:50%; z-index:5; box-shadow:0 0 8px rgba(212,175,106,0.6); }\n  .gift-hint { margin-top:1rem; font-size:0.75rem; letter-spacing:0.2em; text-transform:uppercase;\n    color:var(--gold); opacity:0.75; text-align:center; animation:pulse 2.5s ease-in-out infinite; }\n\n  /* QR ONLY - album section */\n  .qr-container { text-align:center; }\n  .qr-img { width:200px; height:200px; object-fit:contain; border-radius:8px;\n    padding:12px; background:white; box-shadow:0 4px 20px rgba(0,0,0,0.3);\n    margin:0 auto 1rem; display:block; }\n  .qr-text { font-size:0.85rem; letter-spacing:0.18em; text-transform:uppercase;\n    color:var(--gold); line-height:1.8; }\n\n  .rsvp-btn { display:flex; align-items:center; justify-content:center; gap:0.5rem;\n    width:100%; padding:1rem;\n    background:linear-gradient(135deg,#1a3a7a,#0f2050);\n    border:1px solid rgba(200,220,255,0.25); color:var(--white);\n    font-family:'Cormorant Garamond',serif; font-size:1rem;\n    letter-spacing:0.25em; text-transform:uppercase; cursor:pointer;\n    text-decoration:none; text-align:center; margin-top:1.5rem; transition:all 0.3s ease; }\n  .rsvp-btn:hover { background:linear-gradient(135deg,#204790,#1a3060);\n    border-color:rgba(200,220,255,0.5); box-shadow:0 0 30px rgba(100,150,255,0.2); }\n\n  .footer { text-align:center; padding:3rem 2rem 2rem;\n    font-family:'Great Vibes',cursive; font-size:1.8rem;\n    color:var(--gold); opacity:0.7; text-shadow:0 0 20px rgba(212,175,106,0.3); }\n\n  .countdown { display:flex; justify-content:center; gap:1.5rem; margin-top:1.5rem; }\n  .cd-unit { text-align:center; }\n  .cd-num { font-size:2.5rem; font-weight:300; color:var(--gold); line-height:1;\n    text-shadow:0 0 20px rgba(212,175,106,0.4); }\n  .cd-label { font-size:0.6rem; letter-spacing:0.2em; text-transform:uppercase;\n    color:var(--silver); opacity:0.7; margin-top:0.3rem; }\n  .cd-sep { font-size:2rem; color:var(--gold); opacity:0.4; align-self:flex-start; margin-top:0.4rem; }\n\n  .reveal { opacity:0; transform:translateY(40px); transition:opacity 0.7s ease, transform 0.7s ease; }\n  .reveal.in-view { opacity:1; transform:translateY(0); }\n\n  @keyframes floatIn { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }\n  @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }\n  @keyframes pulse { 0%,100%{opacity:0.4} 50%{opacity:0.9} }\n  @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }\n" + `
.marca{padding:2.4rem 1.4rem 3rem;text-align:center;border-top:1px solid rgba(212,175,106,.25)}
.marca-txt{font-family:'Cormorant Garamond',serif;letter-spacing:.25em;font-size:.7rem;color:var(--silver);text-transform:uppercase;margin-bottom:.3rem}
.marca-nom{font-family:'Great Vibes',cursive;font-size:2.2rem;color:var(--gold);line-height:1.2}
.marca-links{display:flex;justify-content:center;gap:1.1rem;margin-top:1rem}
.marca-links a{width:42px;height:42px;border-radius:50%;border:1px solid rgba(212,175,106,.5);display:flex;align-items:center;justify-content:center;color:var(--gold)}
.marca-links svg{width:20px;height:20px;fill:currentColor}
`;

  const defaults = {
    nombre: 'Isabella\nValentina',
    nombreCorto: 'Isabella',
    evento: 'mis XV años',
    fotoPrincipal: '',
    intro: 'Con el corazón lleno de gratitud y emoción,\ntengo el honor de invitarte a celebrar\nconmigo este momento tan especial.',
    fecha: '2027-05-13T19:00',
    zona: 'America/Lima',
    lugar: 'Salón de eventos',
    direccion: 'Dirección del lugar',
    maps: '',
    fotoFrase: '',
    frase: 'Con la bendición de Dios y el amor que mi familia me ha dado, me siento feliz de llegar a este momento de mi vida: el día que dejaré atrás mi infancia y comenzaré un nuevo viaje.',
    dressTitulo: 'Etiqueta formal',
    dressTexto: 'Para resaltar el vestido de la quinceañera, les pedimos amablemente que, en lo posible, eviten el azul noche, reservándolo exclusivamente para ella.\n\n¡Todos los demás colores son bienvenidos para compartir esta noche inolvidable!',
    fotoPanel: '',
    mostrarSugerencia: true,
    sugerenciaTexto: '🎵 ¿Tienes alguna sugerencia musical\npara la noche? ¡Házmela saber!',
    sugerenciaTelefono: '',
    mostrarRegalos: true,
    regalosTitulo: 'Mesa de Regalos',
    regalosTexto: 'Si deseas hacerme llegar un regalo,\nhaz clic en el sobre para acceder:',
    regalosLink: '',
    mostrarAlbum: false,
    qrAlbum: '',
    albumLink: '',
    albumTexto: '¡Comparte los momentos que captures\nen este día tan especial! 🌙',
    confTexto: 'Por favor confirma tu asistencia\npara poder tenerte en cuenta 🌙',
    confLink: '',
    despedida: 'Con amor,',
    cancion: 'https://www.youtube.com/watch?v=NdYWuo9OFAw'
  };

  const secciones = [
    { titulo: 'Portada y nombre', icono: '🌙', ancla: '.hero-section', campos: [
      { k: 'nombre', label: 'Nombre (portada)', tipo: 'parrafo', req: true, ayuda: 'Podés usar dos renglones, por ejemplo nombre y segundo nombre' },
      { k: 'nombreCorto', label: 'Nombre corto (firma y mensajes)', tipo: 'texto' },
      { k: 'evento', label: 'Tipo de evento', tipo: 'texto' },
      { k: 'fotoPrincipal', label: 'Foto principal (vertical)', tipo: 'foto' }
    ] },
    { titulo: 'Mensaje', icono: '💌', ancla: '.intro-txt', campos: [
      { k: 'intro', label: 'Invitación', tipo: 'parrafo' },
      { k: 'fotoFrase', label: 'Foto con frase (horizontal)', tipo: 'foto' },
      { k: 'frase', label: 'Frase sobre la foto', tipo: 'parrafo' }
    ] },
    { titulo: 'Fecha y lugar', icono: '📍', ancla: '.info-item', campos: [
      { k: 'fecha', label: 'Fecha y hora de inicio', tipo: 'fechahora', req: true },
      { k: 'zona', label: 'País del evento (para la cuenta regresiva)', tipo: 'zona' },
      { k: 'lugar', label: 'Nombre del lugar', tipo: 'texto' },
      { k: 'direccion', label: 'Dirección', tipo: 'parrafo' },
      { k: 'maps', label: 'Link de Google Maps', tipo: 'link' }
    ] },
    { titulo: 'Dress code', icono: '👗', ancla: '.dresscode-text', campos: [
      { k: 'dressTitulo', label: 'Estilo', tipo: 'texto' },
      { k: 'dressTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'fotoPanel', label: 'Foto después del dress code (horizontal, opcional)', tipo: 'foto' }
    ] },
    { titulo: 'Música', icono: '🎵', ancla: '.sug-sec', campos: [
      { k: 'cancion', label: 'Link de la canción en YouTube', tipo: 'link' },
      { k: 'mostrarSugerencia', label: 'Pedir sugerencias de canciones', tipo: 'si-no' },
      { k: 'sugerenciaTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'sugerenciaTelefono', label: 'WhatsApp que recibe las sugerencias', tipo: 'texto', ayuda: 'Con código de país, ej.: +51 947 087 449' }
    ] },
    { titulo: 'Regalos', icono: '🎁', toggle: 'mostrarRegalos', ancla: '.gift-env', campos: [
      { k: 'regalosTitulo', label: 'Título', tipo: 'texto' },
      { k: 'regalosTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'regalosLink', label: 'Link de la mesa de regalos (opcional)', tipo: 'link', ayuda: 'Si lo dejás vacío, el sobre se muestra sin link' }
    ] },
    { titulo: 'Álbum compartido', icono: '📸', toggle: 'mostrarAlbum', ancla: '.qr-container', campos: [
      { k: 'qrAlbum', label: 'Imagen del QR del álbum', tipo: 'foto' },
      { k: 'albumLink', label: 'Link del álbum (opcional)', tipo: 'link' },
      { k: 'albumTexto', label: 'Texto', tipo: 'parrafo' }
    ] },
    { titulo: 'Confirmación y cierre', icono: '✅', ancla: '.rsvp-btn', campos: [
      { k: 'confTexto', label: 'Texto', tipo: 'parrafo' },
      { k: 'confLink', label: 'Link de WhatsApp para confirmar', tipo: 'link', ayuda: 'Ej.: https://wa.link/xxxx o https://wa.me/51947087449' },
      { k: 'despedida', label: 'Despedida (antes del nombre)', tipo: 'texto' }
    ] }
  ];

  function html(d, B) {
    const F = window.F;
    const corto = d.nombreCorto || String(d.nombre || '').split('\n')[0];
    const fecha = `${F.diaSemana(d.fecha)} ${F.dia(d.fecha)} de ${F.mes(d.fecha)} del ${F.anio(d.fecha)}`;
    const hora = F.hora(d.fecha).replace('p. m.', 'PM').replace('a. m.', 'AM');
    const sugNum = String(d.sugerenciaTelefono || '').replace(/\D/g, '');
    const sugLink = `https://wa.me/${sugNum}?text=${encodeURIComponent(`¡Hola ${corto}! Mi sugerencia musical para tu noche es: `)}`;
    const P = (t, extra) => `<p style="font-size:${extra || '.95rem'};color:var(--silver);font-weight:300;line-height:1.8;">${F.br(t)}</p>`;
    return `
<div id="music-player" data-musica>
  <div class="music-label">♪ Reproduciendo...</div>
  <button class="music-toggle" data-musica onclick="toggleMusic()"><span data-musica-icono>🎵</span></button>
</div>

<div id="cover">
  <p class="cover-title">${F.br(d.nombre)}</p>
  <p class="cover-sub">${F.esc(d.evento)}</p>
  <div class="envelope-wrap" onclick="openInv()">
    <div class="env-body"><div class="env-flap"></div><div class="env-left"></div><div class="env-right"></div><div class="env-seal">✦</div></div>
  </div>
  <p class="click-hint">✦ &nbsp; Toca el sobre para abrirlo &nbsp; ✦</p>
</div>

<div id="invitation">
  <div class="hero-section">
    <div class="hero-photo" style="background-image:url('${F.foto(d.fotoPrincipal, B)}');"></div>
    <div class="hero-content">
      <div class="hero-name">${F.br(d.nombre)}</div>
      <div class="hero-xv">${F.esc(d.evento)}</div>
      <div class="hero-divider"></div>
    </div>
  </div>

  <div class="section reveal" style="text-align:center;margin-top:2rem;">
    <p class="section-label">✦ &nbsp; con alegría &nbsp; ✦</p>
    <p class="intro-txt" style="font-size:1.1rem;font-weight:300;line-height:1.9;color:var(--silver);font-style:italic;">${F.br(d.intro)}</p>
    <div style="font-size:2.5rem;margin:1rem 0;opacity:0.6;">🌙</div>
  </div>

  <div class="section reveal">
    <p class="section-label">✦ &nbsp; detalles del evento &nbsp; ✦</p>
    <p class="section-title">La Celebración</p>
    <div class="info-item"><div class="info-icon">📅</div><div><p class="info-label">Fecha</p><p class="info-value"><strong>${fecha}</strong></p></div></div>
    <div class="info-item"><div class="info-icon">🕖</div><div><p class="info-label">Hora</p><p class="info-value"><strong>${hora}</strong></p></div></div>
    <div class="info-item" style="border-bottom:none;"><div class="info-icon">📍</div><div><p class="info-label">Lugar</p><p class="info-value"><strong>${F.esc(d.lugar)}</strong><br>${F.br(d.direccion)}</p></div></div>
    ${d.maps ? `<a class="map-btn" href="${F.url(d.maps)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg> ✦ &nbsp; Ver en Google Maps &nbsp; ✦</a>` : ''}
  </div>

  <div class="section reveal" style="text-align:center;">
    <p class="section-label">✦ &nbsp; cuenta regresiva &nbsp; ✦</p>
    <div class="countdown">
      <div class="cd-unit"><div class="cd-num" id="cd-d">--</div><div class="cd-label">Días</div></div>
      <div class="cd-sep">:</div>
      <div class="cd-unit"><div class="cd-num" id="cd-h">--</div><div class="cd-label">Horas</div></div>
      <div class="cd-sep">:</div>
      <div class="cd-unit"><div class="cd-num" id="cd-m">--</div><div class="cd-label">Min</div></div>
      <div class="cd-sep">:</div>
      <div class="cd-unit"><div class="cd-num" id="cd-s">--</div><div class="cd-label">Seg</div></div>
    </div>
  </div>

  ${d.fotoFrase || d.frase ? `<div class="photo-quote-card reveal">
    <img src="${F.foto(d.fotoFrase, B)}" alt="">
    <div class="photo-quote-text"><span class="quote-deco">✦</span><p class="quote-line">${F.br(d.frase)}</p></div>
  </div>` : ''}

  <div class="section reveal">
    <p class="section-label">✦ &nbsp; vestimenta &nbsp; ✦</p>
    <p class="section-title">Dress Code</p>
    <div class="dresscode-text"><strong>${F.esc(d.dressTitulo)}</strong><br><br>${F.br(d.dressTexto)}</div>
  </div>

  ${d.fotoPanel ? `<div class="photo-card reveal"><img src="${F.url(d.fotoPanel)}" alt="" style="max-height:380px;"><div class="photo-overlay"></div></div>` : ''}

  <div class="section reveal sug-sec" style="text-align:center;">
    <p class="section-label">✦ &nbsp; música &nbsp; ✦</p>
    <p class="section-title">Nuestra Canción</p>
    ${d.mostrarSugerencia ? `${P(d.sugerenciaTexto, '1rem')}
    <a class="music-suggest-btn" href="${F.url(sugLink)}" target="_blank" rel="noopener">💬 &nbsp; Enviar mi canción favorita</a>` : ''}
    <div style="margin-top:1.5rem;">
      <button onclick="toggleMusic()" style="display:inline-flex;align-items:center;gap:0.8rem;padding:0.8rem 1.8rem;border-radius:2px;background:linear-gradient(135deg,rgba(212,175,106,0.12),rgba(212,175,106,0.04));border:1px solid rgba(212,175,106,0.3);color:var(--gold);font-family:'Cormorant Garamond',serif;font-size:0.9rem;letter-spacing:0.2em;text-transform:uppercase;cursor:pointer;">
        <span data-musica-icono>▶</span> &nbsp; Reproducir / pausar
      </button>
    </div>
  </div>

  ${d.mostrarRegalos ? `
  <div class="section reveal" style="text-align:center;">
    <p class="section-label">✦ &nbsp; obsequios &nbsp; ✦</p>
    <p class="section-title">${F.esc(d.regalosTitulo)}</p>
    ${P(d.regalosTexto, '.9rem')}
    <a ${d.regalosLink ? `href="${F.url(d.regalosLink)}" target="_blank" rel="noopener"` : ''} class="gift-envelope-wrap" style="text-decoration:none;">
      <div class="gift-env"><div class="gift-env-body"><div class="gift-env-flap"></div><div class="gift-env-left"></div><div class="gift-env-right"></div><div class="gift-env-ribbon"></div><div class="gift-env-bow"></div><div class="gift-env-center"></div></div></div>
      ${d.regalosLink ? '<p class="gift-hint">✦ &nbsp; Toca para abrir &nbsp; ✦</p>' : ''}
    </a>
  </div>` : ''}

  ${d.mostrarAlbum ? `
  <div class="section reveal" style="text-align:center;">
    <p class="section-label">✦ &nbsp; álbum compartido &nbsp; ✦</p>
    <p class="section-title">Tus Fotos</p>
    ${P(d.albumTexto, '.9rem')}
    <div class="qr-container">
      ${d.qrAlbum ? `<img src="${F.url(d.qrAlbum)}" alt="QR Álbum" class="qr-img">` : ''}
      ${d.albumLink ? `<a class="rsvp-btn" href="${F.url(d.albumLink)}" target="_blank" rel="noopener">📸 &nbsp; Abrir el álbum</a>` : '<p class="qr-text">📸 &nbsp; Escanea y comparte<br>tus fotos del evento</p>'}
    </div>
  </div>` : ''}

  <div class="section reveal" style="text-align:center;">
    <p class="section-label">✦ &nbsp; confirmación &nbsp; ✦</p>
    <p class="section-title">¿Nos acompañas?</p>
    ${P(d.confTexto)}
    <a class="rsvp-btn" href="${F.url(d.confLink)}" target="_blank" rel="noopener">💬 &nbsp; Confirmar Asistencia</a>
  </div>

  <div class="footer">${F.esc(d.despedida)} ${F.esc(corto)} 🌙</div>
  ${F.marca(d.marca)}
</div>`;
  }

  const $ = (id) => document.getElementById(id);
  let gen = 0, io = null;
  function efectos() {
    const canvas = document.createElement('canvas'); canvas.id = 'stars-canvas'; document.body.prepend(canvas);
    const ctx = canvas.getContext('2d'); let stars = [];
    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
    const initStars = () => { stars = []; const n = Math.floor((canvas.width * canvas.height) / 2500); for (let i = 0; i < n; i++) stars.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 1.5 + 0.2, sp: Math.random() * 0.008 + 0.003, ph: Math.random() * Math.PI * 2 }); };
    const draw = (t) => { ctx.clearRect(0, 0, canvas.width, canvas.height); stars.forEach((s) => { const a = 0.3 + 0.7 * Math.abs(Math.sin(t * s.sp + s.ph)); ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(200,220,255,${a})`; ctx.fill(); }); requestAnimationFrame(draw); };
    resize(); initStars(); addEventListener('resize', () => { resize(); initStars(); }); requestAnimationFrame(draw);
  }
  function init() {
    gen++;
    if (io) io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in-view'); }), { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach((r) => io.observe(r));
  }
  function abrir() {
    const g = gen; $('cover').classList.add('hidden');
    setTimeout(() => { if (g !== gen) return; $('cover').style.display = 'none'; $('invitation').classList.add('visible'); window.scrollTo(0, 0); }, 800);
  }
  function yaAbierta() {
    $('cover').classList.add('hidden'); $('cover').style.display = 'none'; $('invitation').classList.add('visible');
    document.querySelectorAll('.reveal').forEach((r) => r.classList.add('in-view'));
  }

  window.PLANTILLAS = window.PLANTILLAS || {};
  window.PLANTILLAS['noche-azul'] = {
    nombre: 'Noche Azul', defaults, secciones,
    fuentes: 'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap',
    vaciar: ['nombreCorto', 'lugar', 'direccion', 'confLink', 'sugerenciaTelefono', 'regalosLink', 'albumLink'],
    css: (B) => CSS.split('__B__').join(B),
    html, init, abrir, yaAbierta, efectos
  };
})();
