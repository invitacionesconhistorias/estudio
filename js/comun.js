/* Utilidades compartidas por el editor y la invitación pública */
(function () {
  const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  function partes(f) {
    const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(f || '');
    if (!m) return null;
    return { y: +m[1], mo: +m[2], d: +m[3], h: +m[4], mi: +m[5] };
  }
  const p2 = (n) => String(n).padStart(2, '0');

  const F = {
    esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    },
    attr(s) { return F.esc(s); },
    br(s) { return F.esc(s).replace(/\r?\n/g, '<br>'); },
    // Solo deja pasar links seguros (http, https, imágenes locales o subidas)
    url(u) {
      u = String(u || '').trim();
      if (!u) return '#';
      if (/^(https?:|data:image\/|blob:)/i.test(u) || /^(\.\.?\/|\/)?[\w\-./]+$/.test(u)) return F.esc(u);
      if (/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(u)) return F.esc('https://' + u);
      return '#';
    },
    fechaPuntos(f) { const p = partes(f); return p ? `${p2(p.d)} · ${p2(p.mo)} · ${p.y}` : ''; },
    diaSemana(f) { const p = partes(f); return p ? DIAS[new Date(Date.UTC(p.y, p.mo - 1, p.d)).getUTCDay()] : ''; },
    fechaLarga(f) { const p = partes(f); return p ? `${p.d} de ${MESES[p.mo - 1]} de ${p.y}` : ''; },
    hora(f) {
      const p = partes(f); if (!p) return '';
      const h12 = ((p.h + 11) % 12) + 1;
      return `${h12}:${p2(p.mi)} ${p.h < 12 ? 'a. m.' : 'p. m.'}`;
    },
    linkIG(v) {
      v = String(v || '').trim(); if (!v) return '';
      return /^https?:/i.test(v) ? v : 'https://instagram.com/' + v.replace(/^@/, '');
    },
    linkWA(v) {
      v = String(v || '').trim(); if (!v) return '';
      if (/^https?:/i.test(v)) return v;
      return 'https://wa.me/' + v.replace(/\D/g, '');
    },
    ytId(u) {
      u = String(u || '').trim();
      const m = u.match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
      if (m) return m[1];
      return /^[\w-]{11}$/.test(u) ? u : null;
    },
    // Convierte "fecha y hora local del evento" + zona horaria → milisegundos UTC
    aUTC(f, tz) {
      const p = partes(f); if (!p) return 0;
      const guess = Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi);
      const off = (t) => {
        try {
          const fp = new Intl.DateTimeFormat('en-US', { timeZone: tz || 'UTC', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date(t));
          const g = (k) => +fp.find((x) => x.type === k).value;
          return Date.UTC(g('year'), g('month') - 1, g('day'), g('hour') % 24, g('minute'), g('second')) - t;
        } catch (e) { return 0; }
      };
      let t = guess - off(guess);
      t = guess - off(t);
      return t;
    },
    slugify(s) {
      return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
        .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
    }
  };

  const ZONAS = [
    ['America/Argentina/Buenos_Aires', 'Argentina'],
    ['America/La_Paz', 'Bolivia'],
    ['America/Santiago', 'Chile'],
    ['America/Bogota', 'Colombia'],
    ['America/Costa_Rica', 'Costa Rica'],
    ['America/Guayaquil', 'Ecuador'],
    ['America/El_Salvador', 'El Salvador'],
    ['Europe/Madrid', 'España'],
    ['America/New_York', 'Estados Unidos (Este)'],
    ['America/Chicago', 'Estados Unidos (Centro)'],
    ['America/Los_Angeles', 'Estados Unidos (Pacífico)'],
    ['America/Guatemala', 'Guatemala'],
    ['America/Tegucigalpa', 'Honduras'],
    ['America/Mexico_City', 'México (Centro)'],
    ['America/Tijuana', 'México (Tijuana)'],
    ['America/Managua', 'Nicaragua'],
    ['America/Panama', 'Panamá'],
    ['America/Asuncion', 'Paraguay'],
    ['America/Lima', 'Perú'],
    ['America/Puerto_Rico', 'Puerto Rico'],
    ['America/Santo_Domingo', 'República Dominicana'],
    ['America/Montevideo', 'Uruguay'],
    ['America/Caracas', 'Venezuela']
  ];


  F.ICO = { ig: "<svg viewBox=\"0 0 24 24\"><path d=\"M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.31-1.46.72-2.13 1.38C1.35 2.68.94 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13.67.66 1.34 1.07 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.31 1.46-.72 2.13-1.38.66-.67 1.07-1.34 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.31-.79-.72-1.46-1.38-2.13-.67-.66-1.34-1.07-2.13-1.38-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0z\"/><path d=\"M12 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4z\"/><circle cx=\"18.41\" cy=\"5.59\" r=\"1.44\"/></svg>", wa: "<svg viewBox=\"0 0 24 24\"><path d=\"M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z\"/><path d=\"M12.04 0h-.01C5.4 0 .02 5.38.02 12.02c0 2.63.85 5.07 2.29 7.05L.84 23.47l4.55-1.45a11.93 11.93 0 0 0 6.65 2.01h.01c6.63 0 12.01-5.38 12.01-12.01C24.06 5.38 18.68 0 12.04 0zm0 21.99h-.01c-2.06 0-4.06-.61-5.77-1.75l-.41-.25-4.29 1.37 1.39-4.18-.27-.43a9.93 9.93 0 0 1-1.53-5.32c0-5.51 4.49-9.99 10.01-9.99 2.67 0 5.18 1.04 7.07 2.93a9.93 9.93 0 0 1 2.93 7.07c0 5.51-4.49 9.99-10 9.99z\"/></svg>" };
  F.MESES = MESES; F.DIAS = DIAS;
  F.partes = partes;
  F.mes = (f) => { const p = partes(f); return p ? MESES[p.mo - 1] : ''; };
  F.anio = (f) => { const p = partes(f); return p ? String(p.y) : ''; };
  F.dia = (f) => { const p = partes(f); return p ? String(p.d) : ''; };
  F.dia2 = (f) => { const p = partes(f); return p ? p2(p.d) : ''; };
  // Semanas del mes del evento (lunes primero): [[null, null, 1, 2, ...], ...]
  F.semanas = (f) => {
    const p = partes(f); if (!p) return [];
    const ini = (new Date(Date.UTC(p.y, p.mo - 1, 1)).getUTCDay() + 6) % 7;
    const n = new Date(Date.UTC(p.y, p.mo, 0)).getUTCDate();
    const cel = Array(ini).fill(null).concat(Array.from({ length: n }, (_, i) => i + 1));
    while (cel.length % 7) cel.push(null);
    const out = []; for (let i = 0; i < cel.length; i += 7) out.push(cel.slice(i, i + 7)); return out;
  };
  // Pie con la marca de la emprendedora (mismas clases en todas las plantillas)
  F.marca = (m) => {
    m = m || {}; if (!m.nombre) return '';
    return `<footer class="marca"><p class="marca-txt">Hecho por</p><p class="marca-nom">${F.esc(m.nombre)}</p><div class="marca-links">` +
      (m.instagram ? `<a href="${F.url(F.linkIG(m.instagram))}" target="_blank" rel="noopener" aria-label="Instagram">${F.ICO.ig}</a>` : '') +
      (m.whatsapp ? `<a href="${F.url(F.linkWA(m.whatsapp))}" target="_blank" rel="noopener" aria-label="WhatsApp">${F.ICO.wa}</a>` : '') +
      `</div></footer>`;
  };
  F.lista = (v) => (Array.isArray(v) ? v : []).filter((x) => x && Object.values(x).some((y) => String(y || '').trim()));


  // Foto subida o, si falta, la imagen gris de "foto vacía"
  F.foto = (u, B) => F.url(u || (B + '../_comun/foto-vacia.jpg')).replace(/'/g, '%27');
  F.fotoVars = (d, keys, B) => keys.map((k) => `--foto-${k}:url('${F.foto(d[k], B)}')`).join(';');
  F.parrafos = (t, cls) => String(t || '').split(/\n\s*\n/).filter((x) => x.trim()).map((x) => `<p class="${cls}">${F.br(x.trim())}</p>`).join('');

  window.F = F;
  window.ZONAS = ZONAS;
})();
