/* Capa de datos. Si config.js no tiene los datos de Supabase, funciona en
   "modo demo": todo se guarda en este navegador (sirve para probar). */
(function () {
  const CFG = window.APP_CONFIG || {};
  const DEMO = !(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY);
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now() + '-' + Math.random().toString(36).slice(2));

  /* ---------- MODO DEMO (localStorage) ---------- */
  const LS = {
    get(k, def) { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch (e) { return def; } },
    set(k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); }
      catch (e) { throw new Error('El navegador se quedó sin espacio para el modo demo. Borrá alguna invitación de prueba.'); }
    }
  };
  const demo = {
    modo: 'demo',
    async init() {},
    async sesion() { return LS.get('demo_sesion', null); },
    async entrar(email) {
      if (!email) throw new Error('Escribí tu email');
      const s = { id: 'demo-user', email }; LS.set('demo_sesion', s); return s;
    },
    async salir() { localStorage.removeItem('demo_sesion'); },
    async cambiarClave() {},
    async perfil() { return LS.get('demo_perfil', {}); },
    async guardarPerfil(p) { LS.set('demo_perfil', p); },
    async listar() {
      return Object.values(LS.get('demo_invs', {})).sort((a, b) => (b.updated_at > a.updated_at ? 1 : -1));
    },
    async obtener(id) { return LS.get('demo_invs', {})[id] || null; },
    async crear(r) {
      const all = LS.get('demo_invs', {});
      if (Object.values(all).some((x) => x.slug === r.slug)) throw new Error('SLUG_EN_USO');
      const row = { id: uid(), publicada: false, created_at: new Date().toISOString(), updated_at: new Date().toISOString(), ...r };
      all[row.id] = row; LS.set('demo_invs', all); return row;
    },
    async guardar(id, cambios) {
      const all = LS.get('demo_invs', {});
      if (cambios.slug && Object.values(all).some((x) => x.slug === cambios.slug && x.id !== id)) throw new Error('SLUG_EN_USO');
      all[id] = { ...all[id], ...cambios, updated_at: new Date().toISOString() };
      LS.set('demo_invs', all); return all[id];
    },
    async borrar(id) { const all = LS.get('demo_invs', {}); delete all[id]; LS.set('demo_invs', all); },
    async subirFoto(blob) {
      return await new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(blob); });
    },
    async publica(slug) {
      const r = Object.values(LS.get('demo_invs', {})).find((x) => x.slug === slug && x.publicada);
      return r ? { plantilla: r.plantilla, datos: r.datos } : null;
    }
  };

  /* ---------- SUPABASE ---------- */
  let sb = null;
  const cargarLib = () => new Promise((res, rej) => {
    if (window.supabase) return res();
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    s.onload = res; s.onerror = () => rej(new Error('No se pudo conectar. Revisá tu internet.'));
    document.head.appendChild(s);
  });
  const chk = ({ data, error }) => {
    if (error) {
      if (error.code === '23505') throw new Error('SLUG_EN_USO');
      if (/Invalid login/i.test(error.message)) throw new Error('Email o contraseña incorrectos');
      throw new Error(error.message);
    }
    return data;
  };
  const supa = {
    modo: 'supabase',
    async init() {
      if (sb) return;
      await cargarLib();
      sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY);
    },
    async sesion() {
      const { data } = await sb.auth.getSession();
      const u = data.session && data.session.user;
      return u ? { id: u.id, email: u.email } : null;
    },
    async entrar(email, clave) {
      const d = chk(await sb.auth.signInWithPassword({ email: email.trim(), password: clave }));
      return { id: d.user.id, email: d.user.email };
    },
    async salir() { await sb.auth.signOut(); },
    async cambiarClave(clave) { chk(await sb.auth.updateUser({ password: clave })); },
    async perfil() {
      const s = await supa.sesion();
      const d = chk(await sb.from('perfiles').select('marca,instagram,whatsapp').eq('id', s.id).maybeSingle());
      return d ? { nombre: d.marca || '', instagram: d.instagram || '', whatsapp: d.whatsapp || '' } : {};
    },
    async guardarPerfil(p) {
      const s = await supa.sesion();
      chk(await sb.from('perfiles').upsert({ id: s.id, marca: p.nombre || '', instagram: p.instagram || '', whatsapp: p.whatsapp || '' }));
    },
    async listar() {
      return chk(await sb.from('invitaciones').select('id,slug,plantilla,datos,publicada,updated_at').order('updated_at', { ascending: false }));
    },
    async obtener(id) {
      return chk(await sb.from('invitaciones').select('*').eq('id', id).maybeSingle());
    },
    async crear(r) {
      return chk(await sb.from('invitaciones').insert(r).select().single());
    },
    async guardar(id, cambios) {
      return chk(await sb.from('invitaciones').update(cambios).eq('id', id).select().single());
    },
    async borrar(id) { chk(await sb.from('invitaciones').delete().eq('id', id)); },
    async subirFoto(blob, invId) {
      const s = await supa.sesion();
      const path = `${s.id}/${invId}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.jpg`;
      chk(await sb.storage.from('fotos').upload(path, blob, { contentType: 'image/jpeg', cacheControl: '31536000' }));
      return sb.storage.from('fotos').getPublicUrl(path).data.publicUrl;
    },
    // La invitación pública se lee sin iniciar sesión (no necesita la librería)
    async publica(slug) {
      const r = await fetch(CFG.SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/rpc/invitacion_publica', {
        method: 'POST',
        headers: Object.assign({ apikey: CFG.SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
          /^eyJ/.test(CFG.SUPABASE_ANON_KEY) ? { Authorization: 'Bearer ' + CFG.SUPABASE_ANON_KEY } : {}),
        body: JSON.stringify({ p_slug: slug })
      });
      if (!r.ok) throw new Error('No se pudo cargar la invitación');
      const rows = await r.json();
      return rows && rows[0] ? rows[0] : null;
    }
  };

  window.DB = DEMO ? demo : supa;
})();
