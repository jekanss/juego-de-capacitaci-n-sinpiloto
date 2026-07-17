/* ============================================================
   Academia SinPiloto — Ambientes por sector (vista 1a persona)
   Cada escena recrea el lugar del cliente con props (emoji),
   un tinte de acento y una "mesa" en primer plano.
   Se mantiene la base oscura de marca; el acento da el sabor del sector.
   ============================================================ */
window.SP = window.SP || {};

SP.scenes = {
  // 1 · Restaurante — Julio
  1: {
    sector: 'Restaurante', enter: 'Empujas la puerta de La Parrilla de Julio. Huele a leña y carne al grill.',
    accent: 'rgba(214,138,58,0.30)', wall: '#241609', floor: '#140c05', table: '#3a2512',
    props: [
      { e: '🔥', x: '8%', y: '54%', s: '2.2rem' }, { e: '🍷', x: '84%', y: '30%', s: '1.8rem' },
      { e: '🍽️', x: '20%', y: '24%', s: '1.6rem' }, { e: '🪑', x: '72%', y: '58%', s: '2rem' },
      { e: '💡', x: '48%', y: '10%', s: '1.4rem' }, { e: '🥩', x: '88%', y: '62%', s: '1.6rem' },
    ],
  },
  // 2 · Clínica dental — Dra. Marcela
  2: {
    sector: 'Clínica dental', enter: 'Entras a la Clínica Dental Sonrisa. Todo blanco, huele a limpio.',
    accent: 'rgba(58,190,214,0.26)', wall: '#0a1c22', floor: '#061218', table: '#123641',
    props: [
      { e: '🦷', x: '10%', y: '26%', s: '2rem' }, { e: '🪥', x: '85%', y: '30%', s: '1.7rem' },
      { e: '🩺', x: '22%', y: '58%', s: '1.7rem' }, { e: '🧼', x: '78%', y: '60%', s: '1.6rem' },
      { e: '💊', x: '50%', y: '12%', s: '1.3rem' },
    ],
  },
  // 3 · Inmobiliaria — Andrés
  3: {
    sector: 'Inmobiliaria', enter: 'Llegas a la oficina de Andrés & Co. Planos y llaves por todas partes.',
    accent: 'rgba(124,58,237,0.30)', wall: '#17112a', floor: '#0d0917', table: '#2a2140',
    props: [
      { e: '🏠', x: '10%', y: '24%', s: '2rem' }, { e: '🔑', x: '86%', y: '32%', s: '1.7rem' },
      { e: '🏢', x: '20%', y: '56%', s: '1.9rem' }, { e: '📄', x: '76%', y: '58%', s: '1.6rem' },
      { e: '📍', x: '50%', y: '12%', s: '1.4rem' },
    ],
  },
  // 4 · Estética / Spa — Valentina
  4: {
    sector: 'Spa & Estética', enter: 'Entras al Spa Valentina. Música suave, velas y aroma a eucalipto.',
    accent: 'rgba(214,58,150,0.24)', wall: '#22101c', floor: '#150912', table: '#3a1c30',
    props: [
      { e: '🕯️', x: '10%', y: '30%', s: '1.9rem' }, { e: '🌿', x: '86%', y: '28%', s: '1.9rem' },
      { e: '💅', x: '22%', y: '58%', s: '1.6rem' }, { e: '🧖‍♀️', x: '76%', y: '58%', s: '1.9rem' },
      { e: '💆‍♀️', x: '50%', y: '12%', s: '1.5rem' },
    ],
  },
  // 5 · Retail / e-commerce — Camilo
  5: {
    sector: 'Tienda online', enter: 'Entras al depósito/oficina de la tienda de Camilo. Cajas listas para despacho.',
    accent: 'rgba(58,120,214,0.26)', wall: '#0d1524', floor: '#070d17', table: '#182842',
    props: [
      { e: '📦', x: '9%', y: '52%', s: '2.1rem' }, { e: '🛒', x: '85%', y: '30%', s: '1.9rem' },
      { e: '🏷️', x: '22%', y: '24%', s: '1.6rem' }, { e: '💻', x: '74%', y: '58%', s: '1.8rem' },
      { e: '📱', x: '50%', y: '12%', s: '1.4rem' },
    ],
  },
  // 6 · Taller — Don Fernando
  6: {
    sector: 'Taller mecánico', enter: 'Entras al Taller Don Fernando. Suena una llave de impacto al fondo.',
    accent: 'rgba(214,150,58,0.24)', wall: '#1f1608', floor: '#120c04', table: '#332510',
    props: [
      { e: '🔧', x: '10%', y: '28%', s: '2rem' }, { e: '🚗', x: '82%', y: '54%', s: '2.3rem' },
      { e: '🛞', x: '20%', y: '58%', s: '2rem' }, { e: '🔩', x: '78%', y: '28%', s: '1.6rem' },
      { e: '⛽', x: '50%', y: '12%', s: '1.4rem' },
    ],
  },
  // 7 · Academia — Profe Lucía
  7: {
    sector: 'Academia', enter: 'Entras a la Academia Saber. Un tablero lleno y olor a tiza.',
    accent: 'rgba(214,190,58,0.24)', wall: '#1e1a08', floor: '#110f04', table: '#332e10',
    props: [
      { e: '📚', x: '10%', y: '54%', s: '2rem' }, { e: '🎓', x: '85%', y: '28%', s: '1.9rem' },
      { e: '✏️', x: '22%', y: '24%', s: '1.6rem' }, { e: '🧮', x: '76%', y: '58%', s: '1.8rem' },
      { e: '📐', x: '50%', y: '12%', s: '1.4rem' },
    ],
  },
  // 8 · Distribución / logística — Sergio
  8: {
    sector: 'Distribución', enter: 'Entras a la bodega central de la distribuidora. Estibas hasta el techo.',
    accent: 'rgba(124,90,237,0.28)', wall: '#131022', floor: '#0a0814', table: '#221d3a',
    props: [
      { e: '📦', x: '9%', y: '50%', s: '2.2rem' }, { e: '🚚', x: '82%', y: '54%', s: '2.2rem' },
      { e: '🏭', x: '20%', y: '22%', s: '1.9rem' }, { e: '📊', x: '76%', y: '26%', s: '1.7rem' },
      { e: '🗂️', x: '50%', y: '12%', s: '1.4rem' },
    ],
  },
  // 9 · Servicios financieros — Diana
  9: {
    sector: 'Financiera', enter: 'Entras a la sede de la financiera. Vidrio, seguridad y silencio corporativo.',
    accent: 'rgba(90,90,214,0.26)', wall: '#0d0f22', floor: '#070814', table: '#1a1d3c',
    props: [
      { e: '🏦', x: '10%', y: '24%', s: '2rem' }, { e: '🔒', x: '85%', y: '30%', s: '1.8rem' },
      { e: '📈', x: '22%', y: '56%', s: '1.8rem' }, { e: '💳', x: '76%', y: '58%', s: '1.7rem' },
      { e: '🛡️', x: '50%', y: '12%', s: '1.4rem' },
    ],
  },
  // 10 · Manufactura / retail cadena — Marta
  10: {
    sector: 'Corporativo', enter: 'Entras a la sede corporativa. Sala de juntas con vista a la planta.',
    accent: 'rgba(124,58,237,0.30)', wall: '#151125', floor: '#0b0817', table: '#251f3e',
    props: [
      { e: '🏭', x: '9%', y: '52%', s: '2.1rem' }, { e: '📊', x: '85%', y: '28%', s: '1.8rem' },
      { e: '🏢', x: '22%', y: '24%', s: '1.9rem' }, { e: '💼', x: '76%', y: '58%', s: '1.7rem' },
      { e: '📉', x: '50%', y: '12%', s: '1.4rem' },
    ],
  },
};

/* Sets de emoji de reacción del cliente según cómo respondes */
SP.reactions = {
  happy: ['😄', '😁', '🤝', '👍', '😌', '🙌'],
  angry: ['😠', '😡', '💢', '😤', '🙄'],
  meh: ['😐', '😕', '🫤', '😑'],
};

/* Estado de ánimo del cliente según su paciencia (para gestos e íconos) */
SP.moods = [
  { min: 66, key: 'genial', icon: '😀', label: 'Interesado' },
  { min: 45, key: 'ok', icon: '🙂', label: 'Atento' },
  { min: 28, key: 'tenso', icon: '😕', label: 'Dudoso' },
  { min: 12, key: 'molesto', icon: '😠', label: 'Impaciente' },
  { min: 0, key: 'critico', icon: '😤', label: 'A punto de irse' },
];
