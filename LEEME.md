# Estudio de invitaciones · MVP

Plataforma para que las emprendedoras creen y publiquen invitaciones desde el celular.

## Qué hay en esta carpeta

| Archivo | Para qué sirve |
|---|---|
| `index.html` | El **editor** (login, mis invitaciones, formulario, vista previa, publicar) |
| `i/index.html` | La **invitación pública** que ven los invitados (`.../i/?v=nombre-xxxx`) |
| `config.js` | Datos de conexión a Supabase. Vacío = **modo demo** |
| `plantillas/paris-azul/` | La plantilla basada en la invitación de Valentina (diseño + imágenes fijas) |
| `js/` | Código compartido (no hace falta tocarlo) |
| `setup.sql` | Script que crea la base de datos en Supabase |

## Paso 1 · Probar en modo demo (5 min)

1. En GitHub (`invitacionesconhistorias`), creá un repo nuevo, por ejemplo **`estudio`**.
2. **Add file → Upload files** → arrastrá **el contenido** de esta carpeta (no la carpeta), con sus subcarpetas → Commit.
3. **Settings → Pages → Branch: main → Save**. A los 1-2 minutos queda en
   `https://invitacionesconhistorias.github.io/estudio/`
4. Entrá con cualquier email. En modo demo todo se guarda solo en ese navegador.

## Paso 2 · Conectar Supabase (10 min)

1. En **supabase.com** → tu proyecto → **SQL Editor → New query** → pegá todo `setup.sql` → **Run**.
2. **Authentication → Sign In / Providers → Email**: dejá Email activado y **desactivá "Allow new users to sign up"**
   (así nadie se registra sola: las cuentas las creás vos).
3. **Authentication → URL Configuration → Site URL**: `https://invitacionesconhistorias.github.io/estudio/`
4. **Project Settings → API**: copiá **Project URL** y la **anon public key** y pegalas en `config.js`.
   Subí el `config.js` editado al repo.

## Dar de alta a una emprendedora

**Authentication → Users → Add user → Create new user** → email + contraseña temporal → marcar
**Auto Confirm User** → Create. Le pasás el link del editor, su email y la contraseña. Ella la puede cambiar
desde **☰ → Mi marca**.

Para quitarle el acceso: en la misma lista, ⋯ → **Ban user** (o Delete user, que borra también sus invitaciones).

## Plantillas y categorías

- La lista de plantillas y sus categorías está en `plantillas/catalogo.js`. Ahí se cambia el nombre que se ve,
  la descripción, el tipo de evento y en qué estilos aparece cada una (puede estar en varios).
- Cada plantilla es una carpeta `plantillas/<id>/` con su `plantilla.js` y sus imágenes en `assets/`.
- `plantillas/_fuentes/` y `plantillas/_comun/` son compartidas por todas: no las borres.
