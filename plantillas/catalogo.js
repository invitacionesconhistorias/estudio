/* Catálogo de plantillas.
   Para sumar una plantilla: crear su carpeta en plantillas/<id>/ y agregar una línea en "plantillas".
   Una plantilla puede estar en varios estilos a la vez. */
window.CATALOGO = {
  eventos: [
    { id: 'xv', nombre: 'XV años' },
    { id: 'boda', nombre: 'Bodas' },
    { id: 'infantil', nombre: 'Infantiles' },
    { id: 'cumple', nombre: 'Cumpleaños' }
  ],
  estilos: [
    { id: 'princesas', nombre: 'Princesas', icono: '👑' },
    { id: 'paris', nombre: 'París', icono: '🗼' },
    { id: 'nude', nombre: 'Nude y dorado', icono: '🤍' },
    { id: 'bridgerton', nombre: 'Bridgerton', icono: '🎻' },
    { id: 'mascarada', nombre: 'Mascarada', icono: '🎭' },
    { id: 'fantasia', nombre: 'Fantasía', icono: '🃏' },
    { id: 'elegante', nombre: 'Elegante', icono: '🖤' }
  ],
  plantillas: [
    { id: 'princesa-rosa', nombre: 'Princesa Rosa', evento: 'xv', estilos: ['princesas'], portada: 'Sobre', descripcion: 'Moños rosa, encaje y rayas' },
    { id: 'bridgerton-azul', nombre: 'Bridgerton Azul', evento: 'xv', estilos: ['bridgerton'], portada: 'Animada', descripcion: 'Sobre que se abre, carta y salón de baile' },
    { id: 'rose-gold', nombre: 'Mascarada Rose Gold', evento: 'xv', estilos: ['nude', 'mascarada'], portada: 'Sobre animado', descripcion: 'Antifaz, plumas y satén rose gold' },
    { id: 'mascarada-roja', nombre: 'Mascarada Roja', evento: 'xv', estilos: ['mascarada', 'elegante'], portada: 'Sobre', descripcion: 'Rojo, negro y plata, con escalera de gala' },
    { id: 'paris-azul', nombre: 'París Azul', evento: 'xv', estilos: ['paris', 'princesas'], portada: 'Sobre', descripcion: 'Azul cielo, plata y flores' }
  ]
};
