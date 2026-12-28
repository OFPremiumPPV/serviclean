export const negocio = {
  nombre: 'Serviclean',
  lema: 'Limpieza profesional con insumos certificados y supervisión constante.',
  telefono: '56 2521 6665',
  telefonoIntl: '525625216665',
}

export const whatsappUrl = (msg = 'Hola, quiero información sobre los servicios de Serviclean.') =>
  `https://wa.me/${negocio.telefonoIntl}?text=${encodeURIComponent(msg)}`

export const servicios = [
  {
    id: 'hogar',
    titulo: 'Hogar',
    img: '/img/hogar.jpg',
    texto:
      'Limpieza de casas y departamentos: salas, recámaras, cocina, baños y superficies de uso diario. Dejamos el espacio ordenado, fresco y listo para disfrutarse.',
    puntos: ['Áreas de uso diario', 'Cocina y baños', 'Pisos, polvo y cristales'],
  },
  {
    id: 'oficina',
    titulo: 'Oficina',
    img: '/img/oficina.jpg',
    texto:
      'Mantenemos oficinas y espacios de trabajo presentables para tu equipo y tus clientes. Escritorios, salas de juntas, recepción y áreas de servicio.',
    puntos: ['Puestos de trabajo', 'Salas de juntas', 'Recepción y cocineta'],
  },
  {
    id: 'comunes',
    titulo: 'Áreas comunes',
    img: '/img/comunes.jpg',
    texto:
      'Cuidado de pasillos, lobbies, salas de espera y zonas compartidas. Espacios de alto tránsito que deben verse limpios todos los días.',
    puntos: ['Lobbies y pasillos', 'Salas de espera', 'Zonas de alto tránsito'],
  },
  {
    id: 'postobra',
    titulo: 'Limpieza post obra',
    img: '/img/postobra.jpg',
    texto:
      'Al terminar la construcción o remodelación, retiramos polvo, residuos e impurezas para entregar el inmueble listo para usarse.',
    puntos: ['Polvo de obra', 'Pisos, muros y cristales', 'Entrega del espacio'],
  },
  {
    id: 'fina',
    titulo: 'Limpieza fina',
    img: '/img/fina.jpg',
    texto:
      'Atención al detalle en acabados, rincones y superficies que una limpieza de rutina no cubre. Ideal cuando el espacio debe quedar impecable.',
    puntos: ['Acabados y detalles', 'Baños y cristales', 'Rincones poco visibles'],
  },
  {
    id: 'jardin',
    titulo: 'Jardinería',
    img: '/img/jardin.jpg',
    texto:
      'Cuidado de jardines y áreas verdes para que el exterior acompañe la limpieza del interior: orden, poda y presentación del espacio.',
    puntos: ['Áreas verdes', 'Orden del jardín', 'Presentación exterior'],
  },
]

export const pilares = [
  {
    titulo: 'Insumos certificados y de calidad',
    texto:
      'Trabajamos con productos certificados y de calidad, elegidos para cuidar superficies, personas y el resultado final de cada servicio.',
    img: '/img/insumos.jpg',
  },
  {
    titulo: 'Supervisión constante',
    texto:
      'Cada servicio se acompaña con supervisión constante. Revisamos el trabajo para que el espacio quede como se acordó, no a medias.',
    img: '/img/supervision.jpg',
  },
]

export const pasos = [
  {
    n: '01',
    titulo: 'Nos cuentas qué necesitas',
    texto: 'Indicas el tipo de espacio, el servicio y los detalles importantes para cotizar.',
  },
  {
    n: '02',
    titulo: 'Preparamos el servicio',
    texto: 'Definimos alcance, insumos y el equipo que atenderá tu hogar, oficina o área común.',
  },
  {
    n: '03',
    titulo: 'Limpiamos con cuidado',
    texto: 'Ejecutamos el trabajo con productos de calidad y atención al detalle.',
  },
  {
    n: '04',
    titulo: 'Supervisamos el resultado',
    texto: 'Revisamos el espacio antes de dar por terminado el servicio.',
  },
]

export const navLinks = [
  ['#nosotros', 'Nosotros'],
  ['#servicios', 'Servicios'],
  ['#calidad', 'Calidad'],
  ['#proceso', 'Proceso'],
]
