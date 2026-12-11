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

  window.F = F;
  window.ZONAS = ZONAS;
})();
