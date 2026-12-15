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
    { id: 'castillo-rosa', nombre: 'Castillo Rosa', evento: 'xv', estilos: ['princesas'], portada: 'Reja que se abre', descripcion: 'Castillo de cuento, rosas y reja dorada' },
    { id: 'arco-rosas', nombre: 'Arco de Rosas', evento: 'xv', estilos: ['princesas'], portada: 'Puerta que se abre', descripcion: 'Arco de rosas rosadas con el 15 brillante' },
    { id: 'jardin-lila', nombre: 'Jardín Lila', evento: 'xv', estilos: ['princesas'], portada: 'Sobre animado', descripcion: 'Lila, mariposas y jardín encantado' },
    { id: 'palacio-azul', nombre: 'Palacio Azul', evento: 'xv', estilos: ['princesas', 'bridgerton'], portada: 'Pergamino', descripcion: 'Salón de palacio, candelabros y acuarela azul' },
    { id: 'libro-dorado', nombre: 'Libro Dorado', evento: 'xv', estilos: ['nude', 'princesas'], portada: 'Libro que se abre', descripcion: 'Libro crema y dorado con llave y rosa encantada' },
    { id: 'reina-corazones', nombre: 'Reina de Corazones', evento: 'xv', estilos: ['fantasia'], portada: 'Sello que se abre', descripcion: 'País de las maravillas: cartas, rosas rojas y oro' },
    { id: 'noche-azul', nombre: 'Noche Azul', evento: 'xv', estilos: ['elegante'], portada: 'Sobre', descripcion: 'Azul noche, dorado y cielo estrellado' },
    { id: 'charra-negro-oro', nombre: 'Charra Negro y Oro', evento: 'xv', estilos: ['elegante'], portada: 'Sobre animado', descripcion: 'Estilo charro: negro, dorado, caballo y herradura' },
    { id: 'paris-azul', nombre: 'París Azul', evento: 'xv', estilos: ['paris', 'princesas'], portada: 'Sobre', descripcion: 'Azul cielo, plata y flores' }
  ]
};
