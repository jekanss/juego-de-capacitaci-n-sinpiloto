/* ============================================================
   Academia SinPiloto — Contenido del Aula de Teoría
   Fuente: Teoría base + este brief + web oficial https://sinpiloto.co/
   Tiempo real de implementación (verificado en la web):
   un caso acotado se activa en 1 a 3 semanas; empresas, varias semanas.
   ============================================================ */
window.SP = window.SP || {};

/* Apertura del aula — "Teoría base de SinPiloto" */
SP.intro = {
  title: 'Antes de vender, entiende qué vendes',
  tagline: 'Más que un chatbot: tu aliado de automatización con IA.',
  blocks: [
    { t: 'Qué es SinPiloto', b: 'Un <b>aliado de automatización con IA para negocios y empresas</b>. No somos "una empresa de chatbots": ponemos agentes de IA a trabajar dentro del negocio para que atienda, agende, venda y opere mejor.' },
    { t: 'El problema que resolvemos', b: 'Los negocios pierden clientes y tiempo cada día: mensajes de WhatsApp sin responder, citas que se caen, tareas repetitivas y sistemas desconectados.' },
    { t: 'Qué hacemos', b: 'Creamos agentes de IA ("empleados digitales") que entienden, conversan y ejecutan; los conectamos con lo que el negocio ya usa (WhatsApp y otros canales, agenda, CRM, ERP); y automatizamos sus procesos. <b>Operación continua</b>, no un software que se entrega y ya.' },
    { t: 'Para PYMEs', b: 'Un dolor concreto y cotidiano, casi siempre por WhatsApp (aunque también puede ser tu página web, Instagram o Facebook): un asistente que atiende, agenda y vende 24/7 para no perder clientes por no responder. Victoria rápida.' },
    { t: 'Para Empresas', b: 'Automatizamos procesos de alto volumen, integramos sistemas (CRM/ERP) y montamos gestión del conocimiento con IA (RAG). Se habla de eficiencia, ROI, integración y seguridad.' },
    { t: 'Por qué somos diferentes (el corazón)', b: 'Casi todos venden un chatbot y desaparecen. Nosotros entendemos el negocio, resolvemos el dolor real y nos quedamos como aliado. <b>El bot es la puerta de entrada, no el destino.</b>' },
  ],
  frase: '"En SinPiloto ponemos agentes de IA a atender, agendar y vender por tu negocio. Empezamos resolviendo un dolor concreto —casi siempre por WhatsApp, aunque también por web, Instagram o Facebook— y nos quedamos como tu aliado para transformar cómo opera todo tu negocio."',
  dato: '87% de las PYMEs colombianas venden por WhatsApp — es el canal prioritario, pero el mismo agente atiende también web, Instagram y Facebook.',
};

/* Lecciones (tarjetas cortas y navegables) */
SP.lessons = [
  {
    n: 1, tag: 'El negocio', title: '¿Qué hace SinPiloto?',
    def: 'Empecemos por lo más importante, y en cristiano. Imagina un empleado que nunca duerme, nunca se enferma y contesta en segundos a cualquier hora del día o de la noche. Eso es un <b>agente de IA</b>, y en SinPiloto los ponemos a atender clientes, agendar, vender y hacer las tareas repetitivas del negocio. Ahora quédate con esta idea, porque es nuestro corazón: el chatbot que la gente ya conoce es apenas la <b>puerta de entrada</b>. Nosotros no vendemos esa puerta y desaparecemos — nos quedamos como <b>aliados</b>, cuidando que todo funcione y ayudando a que el negocio opere mejor mes a mes.',
    ejemplo: 'Piénsalo como cuando contratas a alguien nuevo. El primer día le das una sola tarea, sencilla: "contesta los mensajes y agenda las citas". Con el tiempo, como ya conoce la casa y le tienes confianza, le vas dando más. Así pasa con una barbería en Cali: arranca con el asistente que responde por WhatsApp y agenda los cortes, para que el barbero no tenga que soltar la máquina cada vez que suena el celular. A las pocas semanas, ese mismo asistente ya hace más cosas solo: le escribe a los clientes que no vuelven hace un mes ("¡te extrañamos, agenda tu corte!"), avisa cuando la agenda del martes está floja para llenarla con una promo, y hasta recuerda quién prefiere a cuál barbero. Nunca cambiamos de herramienta en el camino: es el mismo aliado que fue creciendo junto con el negocio.',
    frase: 'Más que un chatbot: tu aliado de automatización con IA.',
    vender: 'Vende la relación y el resultado, no una herramienta suelta. El cliente no compra "un bot": compra dejar de perder clientes y recuperar su tiempo.',
    fig: `<svg viewBox="0 0 700 176" role="img" aria-label="El bot es la puerta de entrada; SinPiloto se queda como aliado" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<defs><marker id="l1a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9" fill="none" stroke="#C4B5FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<rect x="16" y="28" width="270" height="120" rx="16" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.22"/>
<text x="151" y="80" text-anchor="middle" font-size="34">🚪</text>
<text x="151" y="114" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">Puerta de entrada</text>
<text x="151" y="134" text-anchor="middle" font-size="12" fill="#C4B5FD">el bot que atiende y agenda</text>
<line x1="292" y1="88" x2="408" y2="88" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l1a)"/>
<rect x="414" y="28" width="270" height="120" rx="16" fill="#7C3AED" fill-opacity="0.18" stroke="#C4B5FD" stroke-opacity="0.42"/>
<text x="549" y="76" text-anchor="middle" font-size="30">🤝</text>
<text x="549" y="108" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">Aliado que opera contigo</text>
<text x="549" y="130" text-anchor="middle" font-size="11.5" fill="#C4B5FD">integra · automatiza · mejora cada mes</text>
</svg>`,
    figcap: 'Otros venden la puerta (el chatbot) y desaparecen. Nosotros nos quedamos adentro operando: el bot es la entrada, no el destino.',
  },
  {
    n: 2, tag: 'Segmento', title: 'Qué hacemos para PYMEs',
    def: 'Una <b>PYME</b> (un negocio pequeño o mediano) casi nunca pide "transformación digital": quiere resolver un dolor concreto de hoy. Y ese dolor casi siempre está en el mismo lugar: los mensajes sin responder. Por eso les damos un asistente que <b>atiende, agenda y vende 24/7</b> y contesta en menos de 30 segundos, para que no se les escape ni un cliente por dejarlo en visto. El canal prioritario suele ser WhatsApp, pero ese mismo asistente también atiende por la página web, Instagram o Facebook.',
    ejemplo: 'Sigamos un caso bien real: doña Rosa tiene un restaurante y los viernes a las 8 de la noche la cocina está a reventar. Justo en ese momento entran 15 mensajes de WhatsApp preguntando "¿tienen mesa para 4?", pero nadie puede parar de cocinar para contestar. Cuando por fin responden, al otro día, esas 15 familias ya reservaron en otro lado: 15 mesas perdidas en una sola noche, sin que doña Rosa se diera cuenta. Con el asistente, cada uno de esos mensajes se responde al instante, toma la reserva y la confirma, mientras el equipo sigue concentrado en la cocina. Y esto no es solo para restaurantes: una clínica dental lo usa para agendar y mandar recordatorios (para que nadie falte a la cita), y una tienda de ropa para responder por WhatsApp y de paso contestar los DM de Instagram. Lo mejor para tu discurso: no son proyectos eternos, un caso así suele quedar funcionando en 1 a 3 semanas.',
    vender: 'Háblale de su día a día, no de tecnología. Tu mejor frase: "cada mensaje sin responder es una venta que se va con la competencia".',
    fig: `<svg viewBox="0 0 700 200" role="img" aria-label="Sin asistente el cliente se va; con asistente responde en menos de 30 segundos y reserva" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<defs>
<marker id="l2r" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9" fill="none" stroke="#ff8f8f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker>
<marker id="l2g" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9" fill="none" stroke="#7ee2a0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker>
</defs>
<rect x="12" y="30" width="96" height="46" rx="12" fill="#ff6b6b" fill-opacity="0.12" stroke="#ff6b6b" stroke-opacity="0.35"/>
<text x="60" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#ffb3b3">SIN</text>
<rect x="140" y="30" width="130" height="46" rx="12" fill="#ffffff" fill-opacity="0.04" stroke="#8b90a0" stroke-opacity="0.4"/><text x="162" y="59" font-size="20">💬</text><text x="188" y="58" font-size="12" fill="#d7dae3">mensaje</text>
<rect x="300" y="30" width="150" height="46" rx="12" fill="#ffffff" fill-opacity="0.04" stroke="#8b90a0" stroke-opacity="0.4"/><text x="318" y="59" font-size="20">🕐</text><text x="344" y="58" font-size="12" fill="#d7dae3">responde tarde</text>
<rect x="480" y="30" width="150" height="46" rx="12" fill="#ff6b6b" fill-opacity="0.12" stroke="#ff6b6b" stroke-opacity="0.4"/><text x="498" y="59" font-size="20">🏃</text><text x="524" y="58" font-size="12" font-weight="700" fill="#ff9d9d">se va a otro</text>
<line x1="272" y1="53" x2="298" y2="53" stroke="#ff8f8f" stroke-width="2" marker-end="url(#l2r)"/><line x1="452" y1="53" x2="478" y2="53" stroke="#ff8f8f" stroke-width="2" marker-end="url(#l2r)"/>
<rect x="12" y="120" width="96" height="46" rx="12" fill="#22c55e" fill-opacity="0.14" stroke="#22c55e" stroke-opacity="0.4"/>
<text x="60" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#a9ecbd">CON</text>
<rect x="140" y="120" width="130" height="46" rx="12" fill="#ffffff" fill-opacity="0.04" stroke="#8b90a0" stroke-opacity="0.4"/><text x="162" y="149" font-size="20">💬</text><text x="188" y="148" font-size="12" fill="#d7dae3">mensaje</text>
<rect x="300" y="120" width="150" height="46" rx="12" fill="#7C3AED" fill-opacity="0.16" stroke="#C4B5FD" stroke-opacity="0.5"><animate attributeName="fill-opacity" values="0.16;0.30;0.16" dur="2s" repeatCount="indefinite"/></rect><text x="316" y="149" font-size="20">⚡</text><text x="342" y="148" font-size="12" font-weight="700" fill="#EDE7FE">&lt; 30 s · 24/7</text>
<rect x="480" y="120" width="150" height="46" rx="12" fill="#22c55e" fill-opacity="0.14" stroke="#22c55e" stroke-opacity="0.45"/><text x="498" y="149" font-size="20">✅</text><text x="524" y="148" font-size="12" font-weight="700" fill="#a9ecbd">reserva hecha</text>
<line x1="272" y1="143" x2="298" y2="143" stroke="#7ee2a0" stroke-width="2" marker-end="url(#l2g)"/><line x1="452" y1="143" x2="478" y2="143" stroke="#7ee2a0" stroke-width="2" marker-end="url(#l2g)"/>
</svg>`,
    figcap: 'Cada mensaje sin responder es una venta que se va. El agente contesta en menos de 30 s, 24/7 — y la reserva queda hecha.',
  },
  {
    n: 3, tag: 'Segmento', title: 'Qué hacemos para Empresas',
    def: 'Una <b>empresa</b> grande juega otro partido: no le duele un solo mensaje, le duelen los <b>procesos de alto volumen</b> (miles de pedidos, cientos de solicitudes) y tener sus sistemas desconectados entre sí. Ahí automatizamos esos procesos, integramos sus sistemas (CRM, ERP) y montamos gestión del conocimiento con IA (RAG), para que haya <b>una sola fuente de verdad</b> y un retorno de inversión (ROI) que se pueda medir desde el primer día.',
    ejemplo: 'Míralo como una fila de fichas de dominó que caen solas. En una empresa que recibe cientos de pedidos, hoy pasa algo así: llega un pedido por WhatsApp, y de ahí una persona lo copia al CRM, otra genera el documento en el ERP, otra le avisa al cliente que ya va en camino... horas de trabajo y varios puntos donde algo se puede traspapelar. Con la automatización que montamos, ese mismo pedido entra por WhatsApp y las fichas caen solas: se registra en el CRM, se genera el documento en el ERP y el cliente recibe la notificación al instante, sin que nadie escriba nada a mano. El resultado no es magia, es matemática: hasta la mitad menos de tiempo en tareas administrativas y muchísima más capacidad de atender pedidos sin tener que contratar más personal. Y para un gerente, todo eso se traduce en una palabra que le encanta: ROI.',
    frase: 'La IA se prueba en todas partes, pero solo el 28% de los proyectos logra transformar el negocio de verdad (Gartner, 2026). El diferencial no es la IA: es la integración y el acompañamiento.',
    vender: 'Con empresas habla de eficiencia, ROI, integración y seguridad — nunca de "un chatbot". Es otro idioma y otro nivel de conversación.',
    fig: `<svg viewBox="0 0 700 150" role="img" aria-label="Un pedido dispara la cadena: entra, se registra en el CRM, se factura en el ERP y se avisa al cliente" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<defs><marker id="l3a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9" fill="none" stroke="#C4B5FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<rect x="12" y="24" width="150" height="96" rx="14" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.22"/>
<text x="87" y="66" text-anchor="middle" font-size="30">📥</text><text x="87" y="102" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">Pedido entra</text>
<rect x="185" y="24" width="150" height="96" rx="14" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.22"/>
<text x="260" y="66" text-anchor="middle" font-size="30">🗂️</text><text x="260" y="102" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">CRM registra</text>
<rect x="358" y="24" width="150" height="96" rx="14" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.22"/>
<text x="433" y="66" text-anchor="middle" font-size="30">🧾</text><text x="433" y="102" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">ERP factura</text>
<rect x="531" y="24" width="150" height="96" rx="14" fill="#22c55e" fill-opacity="0.12" stroke="#22c55e" stroke-opacity="0.4"/>
<text x="606" y="66" text-anchor="middle" font-size="30">✅</text><text x="606" y="102" text-anchor="middle" font-size="12.5" font-weight="700" fill="#a9ecbd">Cliente avisado</text>
<line x1="164" y1="72" x2="183" y2="72" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l3a)"/>
<line x1="337" y1="72" x2="356" y2="72" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l3a)"/>
<line x1="510" y1="72" x2="529" y2="72" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l3a)"/>
<circle class="lf-dot" r="4" cy="72" fill="#ffffff"><animate attributeName="cx" values="90;606" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;1;0" dur="3s" repeatCount="indefinite"/></circle>
</svg>`,
    figcap: 'En empresas, un pedido dispara toda la cadena solo: se registra, se factura y se avisa al cliente — sin tocar nada a mano.',
  },
  {
    n: 4, tag: 'Concepto clave', title: 'Chatbot vs. Agente de IA',
    def: 'Aquí está la confusión más común, y aclararla te hace ver como un experto. Un <b>chatbot</b> de los de antes es como una máquina de tinto con botones: "marca 1 para reservas, marca 2 para horarios". Si el cliente escribe algo que no está en el menú, se pierde y contesta cualquier cosa. Un <b>agente de IA</b> es de otra categoría: hace tres cosas que un chatbot no puede. <b>ENTIENDE</b> lo que le escriben aunque sea con errores o de mil formas distintas; <b>DECIDE</b> qué conviene hacer según la situación y las reglas del negocio; y <b>ACTÚA</b> de verdad: mira la agenda, revisa si hay stock, aparta la cita, registra al cliente o le pasa la conversación a una persona cuando hace falta.',
    ejemplo: 'Imagina que un cliente le escribe a un consultorio a las 11 de la noche: "uy no, esa hora que me dieron no me sirve, ¿tienen algo el finde?". Mira la diferencia de mundos. El <b>chatbot viejo</b> lee "finde", no lo encuentra en su menú de botones y suelta una bobada: "No entendí. Marca 1 para citas, 2 para horarios" — el cliente se frustra y cierra el chat. El <b>agente de IA</b> hace justo lo contrario, y aquí ves sus tres poderes en acción: entiende que "finde" es fin de semana (ENTIENDE), revisa la agenda real del doctor para ver qué hay libre (DECIDE) y responde "Claro, tengo el sábado a las 10 o el domingo a las 3, ¿cuál te queda mejor?"; cuando el cliente elige, aparta la cita él solo (ACTÚA). Mismo mensaje, dos resultados opuestos: uno espantó a un paciente, el otro cerró una cita a las 11 de la noche sin que nadie del consultorio estuviera despierto.',
    frase: 'El chatbot repite un guion; el agente entiende, decide y actúa. Esa es toda la diferencia.',
    vender: 'A mucha gente la marcó un bot malo y cree que "bot = robot bobo". Tu trabajo es mostrarle que esto es otra cosa: un empleado digital que resuelve, no un menú que enreda.',
    fig: `<svg viewBox="0 0 700 240" role="img" aria-label="Chatbot rígido contra Agente de IA que entiende, decide y actúa" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<rect x="12" y="16" width="320" height="210" rx="16" fill="#8b90a0" fill-opacity="0.07" stroke="#8b90a0" stroke-opacity="0.38"/>
<text x="172" y="45" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="3" fill="#aeb3c2">CHATBOT</text>
<g fill="none" stroke="#8b90a0" stroke-opacity="0.5"><rect x="47" y="58" width="250" height="26" rx="8"/><rect x="47" y="90" width="250" height="26" rx="8"/><rect x="47" y="122" width="250" height="26" rx="8"/></g>
<g font-size="12" fill="#c2c6d2"><text x="61" y="75">1 · Reservar</text><text x="61" y="107">2 · Horarios</text><text x="61" y="139">3 · Ubicación</text></g>
<text x="172" y="170" text-anchor="middle" font-size="12" fill="#d7dae3">Cliente: «¿algo el finde?»</text>
<rect x="47" y="180" width="250" height="40" rx="10" fill="#ff6b6b" fill-opacity="0.10" stroke="#ff6b6b" stroke-opacity="0.34"/>
<text x="172" y="197" text-anchor="middle" font-size="12" font-weight="700" fill="#ff9d9d">✕ No entiendo</text>
<text x="172" y="213" text-anchor="middle" font-size="11" fill="#ffb3b3">«Marca 1, 2 o 3»</text>
<rect x="368" y="16" width="320" height="210" rx="16" fill="#7C3AED" fill-opacity="0.12" stroke="#C4B5FD" stroke-opacity="0.30"/>
<text x="528" y="45" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="2" fill="#C4B5FD">AGENTE DE IA</text>
<text x="528" y="72" text-anchor="middle" font-size="12" fill="#EDE7FE">Cliente: «¿algo el finde?»</text>
<rect x="380" y="86" width="90" height="28" rx="14" fill="#7C3AED"/><text x="425" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">ENTIENDE</text>
<rect x="483" y="86" width="90" height="28" rx="14" fill="#7C3AED"/><text x="528" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">DECIDE</text>
<rect x="586" y="86" width="90" height="28" rx="14" fill="#7C3AED"/><text x="631" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">ACTÚA</text>
<path d="M472 100 L481 100" stroke="#C4B5FD" stroke-width="2" stroke-linecap="round"/><path d="M575 100 L584 100" stroke="#C4B5FD" stroke-width="2" stroke-linecap="round"/>
<rect x="380" y="128" width="296" height="80" rx="12" fill="#22c55e" fill-opacity="0.12" stroke="#22c55e" stroke-opacity="0.40"/>
<text x="528" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#a9ecbd">✓ Claro, tengo:</text>
<text x="528" y="174" text-anchor="middle" font-size="12" fill="#d6f2df">Sábado 10am o Domingo 3pm</text>
<text x="528" y="194" text-anchor="middle" font-size="11" fill="#9fd8b0">¿cuál te queda? — y agenda solo</text>
<circle cx="350" cy="120" r="19" fill="#07060B" stroke="#C4B5FD" stroke-opacity="0.6"/><text x="350" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="#C4B5FD">VS</text>
</svg>`,
    figcap: 'Mismo mensaje, dos mundos: el chatbot se rompe con lo que no está en su menú; el agente ENTIENDE, DECIDE y ACTÚA — y cierra la cita.',
  },
  {
    n: 5, tag: 'Tecnología', title: 'LLM y lenguaje natural',
    def: 'No te asustes con la sigla, es más simple de lo que suena. Un <b>LLM</b> es el "cerebro que sabe hablar" detrás de la IA. Se entrenó leyendo cantidades enormes de texto (libros, páginas, conversaciones) hasta que aprendió a adivinar qué palabra sigue, y de tanto leer terminó "entendiendo" cómo hablamos las personas. Lo importante que debes captar: <b>no es un buscador con frases guardadas para copiar y pegar</b>; arma la respuesta en el momento, con sus propias palabras. Por eso puede resumir, explicar y contestar cosas que nunca vio escritas igualito.',
    ejemplo: 'Piénsalo como un empleado nuevo que se leyó media biblioteca del mundo: es cultísimo y entiende todo lo que le digas, pero acaba de llegar y todavía no conoce nada de tu empresa. Por eso hace muy bien una parte y le falta la otra. La parte que hace increíble: da igual si un cliente escribe "kiero agndar pa mñn", "¿tienen citas para mañana?" o "buenas, será q hay campo mñn" — capta la intención en las tres, porque entiende cómo habla la gente de verdad, con errores y modismos. Es el mismo tipo de cerebro que mueve a ChatGPT. La parte que le falta: por sí solo sabe del mundo en general, pero no sabe tus precios, tus horarios ni tus políticas. Si le preguntan "¿cuánto cuesta el tratamiento X?", el cerebro solo no tiene ni idea. Para eso hay que conectarlo a tus datos — y esa conexión es justo lo que verás en la siguiente lección.',
    frase: 'LLM = Large Language Model (Gran Modelo de Lenguaje). Es el motor que entiende y redacta; para que hable de tu negocio, se le conectan tus datos.',
    vender: 'Por eso conversa natural y no con respuestas de robot. Un tip honesto: aclara que "solo el cerebro" no basta — hay que enchufarlo a la información del cliente para que sirva de verdad.',
    fig: `<svg viewBox="0 0 700 200" role="img" aria-label="El LLM entiende frases escritas de mil formas y capta la misma intención: agendar" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<defs><marker id="l5a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9" fill="none" stroke="#C4B5FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<rect x="14" y="26" width="230" height="40" rx="12" fill="#ffffff" fill-opacity="0.04" stroke="#8b90a0" stroke-opacity="0.4"/><text x="30" y="51" font-size="12.5" fill="#d7dae3">«kiero agndar pa mñn»</text>
<rect x="14" y="80" width="230" height="40" rx="12" fill="#ffffff" fill-opacity="0.04" stroke="#8b90a0" stroke-opacity="0.4"/><text x="30" y="105" font-size="12.5" fill="#d7dae3">«¿citas para mañana?»</text>
<rect x="14" y="134" width="230" height="40" rx="12" fill="#ffffff" fill-opacity="0.04" stroke="#8b90a0" stroke-opacity="0.4"/><text x="30" y="159" font-size="12.5" fill="#d7dae3">«¿hay campo mñn?»</text>
<line x1="248" y1="46" x2="322" y2="92" stroke="#C4B5FD" stroke-width="2" marker-end="url(#l5a)"/>
<line x1="248" y1="100" x2="322" y2="100" stroke="#C4B5FD" stroke-width="2" marker-end="url(#l5a)"/>
<line x1="248" y1="154" x2="322" y2="108" stroke="#C4B5FD" stroke-width="2" marker-end="url(#l5a)"/>
<circle cx="378" cy="100" r="52" fill="#7C3AED" fill-opacity="0.14" stroke="#C4B5FD" stroke-opacity="0.45"><animate attributeName="stroke-opacity" values="0.45;0.85;0.45" dur="2.4s" repeatCount="indefinite"/></circle>
<text x="378" y="96" text-anchor="middle" font-size="34">🧠</text>
<text x="378" y="140" text-anchor="middle" font-size="11" fill="#C4B5FD">entiende</text>
<line x1="432" y1="100" x2="486" y2="100" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l5a)"/>
<rect x="492" y="66" width="196" height="68" rx="14" fill="#7C3AED" fill-opacity="0.18" stroke="#C4B5FD" stroke-opacity="0.45"/>
<text x="590" y="97" text-anchor="middle" font-size="12" fill="#C4B5FD">misma intención:</text>
<text x="590" y="120" text-anchor="middle" font-size="18" font-weight="700" fill="#ffffff">AGENDAR</text>
</svg>`,
    figcap: 'Escriban como escriban —con errores o modismos— el LLM capta la misma intención. Es el motor de ChatGPT; para tus datos, se combina con RAG.',
  },
  {
    n: 6, tag: 'Tecnología', title: 'RAG: respuestas con los datos reales',
    def: 'Este concepto es oro puro para vender, y es fácil de entender. El cerebro de la IA sabe del mundo, pero no sabe nada de TU empresa: no conoce tus precios, ni tus políticas, ni tu catálogo. <b>RAG</b> es la solución: es como darle a ese empleado un archivador con todos tus documentos y la instrucción de "antes de responder, ve y búscalo aquí". Así, cuando alguien pregunta, la IA primero <b>busca</b> los pedacitos relevantes en tus archivos (manuales, listas de precios, políticas) y solo entonces arma la respuesta usando <b>únicamente</b> eso — y encima te dice de dónde lo sacó.',
    ejemplo: 'Míralo paso a paso en un taller de carros: 1) el cliente pregunta "¿qué cubre la garantía del motor?"; 2) la IA va a tus documentos y encuentra los párrafos de garantía; 3) responde con esa información exacta y muestra la fuente ("📄 Manual de garantías, punto 3.2"). Y lo mejor: si la respuesta no está en tus documentos, lo dice en vez de inventar. Todo en menos de 5 segundos. Para que dimensiones el dolor que resuelve: un empleado pierde casi 2 horas al día buscando información regada (McKinsey).',
    frase: 'RAG = Retrieval-Augmented Generation: "recupera" tu información real y con ella "aumenta" la respuesta. Datos al día sin reentrenar nada.',
    vender: 'Es tu respuesta de oro a "¿y si se inventa cosas?". Además es el corazón de lo que le vendes a empresas: que la IA responda con SU conocimiento, no con suposiciones.',
    fig: `<svg viewBox="0 0 700 212" role="img" aria-label="RAG en 3 pasos: pregunta, busca en tus documentos, responde citando la fuente" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<defs><marker id="ragArw" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9" fill="none" stroke="#C4B5FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<rect x="12" y="20" width="200" height="176" rx="16" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.22"/>
<circle cx="40" cy="48" r="13" fill="#7C3AED"/><text x="40" y="53" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">1</text>
<text x="112" y="112" text-anchor="middle" font-size="38">💬</text>
<text x="112" y="154" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">Pregunta</text>
<text x="112" y="174" text-anchor="middle" font-size="12" fill="#C4B5FD">el cliente escribe</text>
<rect x="250" y="20" width="200" height="176" rx="16" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.22"/>
<circle cx="278" cy="48" r="13" fill="#7C3AED"/><text x="278" y="53" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">2</text>
<text x="350" y="112" text-anchor="middle" font-size="38">🔎</text>
<text x="350" y="150" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">Busca en TUS</text>
<text x="350" y="169" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">documentos</text>
<text x="350" y="187" text-anchor="middle" font-size="12" fill="#C4B5FD">y usa solo eso</text>
<rect x="488" y="20" width="200" height="176" rx="16" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.22"/>
<circle cx="516" cy="48" r="13" fill="#7C3AED"/><text x="516" y="53" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">3</text>
<text x="588" y="112" text-anchor="middle" font-size="38">✅</text>
<text x="588" y="150" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">Responde y</text>
<text x="588" y="169" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">cita la fuente</text>
<text x="588" y="187" text-anchor="middle" font-size="12" fill="#C4B5FD">verificable 📄</text>
<line x1="216" y1="108" x2="246" y2="108" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#ragArw)"/>
<line x1="454" y1="108" x2="484" y2="108" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#ragArw)"/>
<circle class="lf-dot" r="4" cy="108" fill="#ffffff"><animate attributeName="cx" values="216;244" dur="1.5s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="1.5s" repeatCount="indefinite"/></circle>
<circle class="lf-dot" r="4" cy="108" fill="#ffffff"><animate attributeName="cx" values="454;482" dur="1.5s" begin="0.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="1.5s" begin="0.4s" repeatCount="indefinite"/></circle>
</svg>`,
    figcap: 'RAG en 3 pasos: la IA no responde de memoria — primero busca en TUS documentos y te muestra de dónde sacó la respuesta.',
  },
  {
    n: 7, tag: 'Tecnología', title: 'Alucinación',
    def: 'La palabra suena rara, pero entenderla te da mucha credibilidad. Una <b>alucinación</b> es cuando la IA, al no tener un dato, llena el hueco con algo que suena muy convincente pero es falso. No es que "mienta con maldad": es como ese conocido que, con tal de no decir "no sé", se inventa una respuesta y la dice con toda seguridad. El punto clave que debes transmitir es que esto <b>se conoce, se anticipa y se controla</b>.',
    ejemplo: 'Vamos con un ejemplo que primero asusta y luego tranquiliza. Una clienta le pregunta al asistente de una tienda: "¿tienen la promo 2x1 en zapatos?". Resulta que esa promo no existe. Una IA sin control, con tal de no quedar mal, podría "inventársela" y responder "¡Sí, claro, 2x1 toda la semana!" — y ahora la tienda tiene una clienta furiosa exigiendo un descuento que nunca ofreció. Así de real es el riesgo. ¿Cómo lo evitamos? Con tres candados que trabajan juntos: <b>1) RAG</b>, para que solo responda con tus documentos y precios reales y, si algo no está, avise en vez de inventar; <b>2) límites</b> claros de qué puede y qué no puede decir; y <b>3) un humano</b> que toma el control en los temas delicados (precios, salud, dinero). Con esos candados, ante la pregunta del 2x1 el asistente diría "déjame confirmarte esa promoción con el equipo" en lugar de inventar. La IA trabaja tranquila y tú también.',
    frase: 'No se "elimina" a la IA; se le ponen barandas: fuentes reales (RAG) + límites + un humano supervisando lo crítico.',
    vender: 'Cuando te digan "no confío, ¿y si contesta mal?", no pidas fe: enséñale los tres candados. Reconocer el riesgo y mostrar cómo lo controlas vende mucho más que negarlo.',
    fig: `<svg viewBox="0 0 700 200" role="img" aria-label="El riesgo de que la IA invente se controla con tres candados: RAG, límites y un humano" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<defs><marker id="l7a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9" fill="none" stroke="#C4B5FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<rect x="12" y="52" width="164" height="96" rx="14" fill="#ff6b6b" fill-opacity="0.10" stroke="#ff6b6b" stroke-opacity="0.35"/>
<text x="94" y="92" text-anchor="middle" font-size="30">⚠️</text>
<text x="94" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ff9d9d">Riesgo: podría</text>
<text x="94" y="140" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ff9d9d">inventar</text>
<rect x="242" y="20" width="216" height="46" rx="12" fill="#7C3AED" fill-opacity="0.14" stroke="#C4B5FD" stroke-opacity="0.4"/><text x="262" y="48" font-size="18">🔒</text><text x="288" y="48" font-size="12" fill="#EDE7FE">RAG · solo tus fuentes</text>
<rect x="242" y="77" width="216" height="46" rx="12" fill="#7C3AED" fill-opacity="0.14" stroke="#C4B5FD" stroke-opacity="0.4"/><text x="262" y="105" font-size="18">🔒</text><text x="288" y="105" font-size="12" fill="#EDE7FE">Límites claros</text>
<rect x="242" y="134" width="216" height="46" rx="12" fill="#7C3AED" fill-opacity="0.14" stroke="#C4B5FD" stroke-opacity="0.4"/><text x="262" y="162" font-size="18">🔒</text><text x="288" y="162" font-size="12" fill="#EDE7FE">Humano en lo crítico</text>
<line x1="178" y1="100" x2="240" y2="100" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l7a)"/>
<line x1="460" y1="100" x2="518" y2="100" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l7a)"/>
<rect x="524" y="52" width="164" height="96" rx="14" fill="#22c55e" fill-opacity="0.12" stroke="#22c55e" stroke-opacity="0.42"/>
<text x="606" y="92" text-anchor="middle" font-size="30">✅</text>
<text x="606" y="126" text-anchor="middle" font-size="12.5" font-weight="700" fill="#a9ecbd">Respuesta</text>
<text x="606" y="142" text-anchor="middle" font-size="12.5" font-weight="700" fill="#a9ecbd">confiable</text>
</svg>`,
    figcap: 'La IA puede rellenar con algo falso. Se controla con 3 candados que trabajan juntos: fuentes reales (RAG), límites y un humano en lo crítico.',
  },
  {
    n: 8, tag: 'Datos', title: 'Base de datos',
    def: 'Tranquilo, esta es de las más sencillas. Una <b>base de datos</b> es simplemente el lugar donde vive, ordenada, toda la información del negocio: los clientes, los productos, los pedidos, el historial. Ni más ni menos.',
    ejemplo: 'Piénsalo como un archivador perfecto, o como un Excel gigante muy bien organizado: cada cliente en su fila, con su teléfono, lo que compró y cuándo. En una clínica dental, la base de datos es la lista de todos los pacientes con sus citas y tratamientos. ¿Y por qué te importa como vendedor? Porque la IA es tan buena como los datos que le das: si el cliente tiene todo regado en papelitos y chats, ordenar esa información ya es un primer paso valioso — y ahí ya le estás resolviendo algo.',
    frase: 'Sin datos ordenados no hay buena IA. A veces el primer gran favor que le haces al cliente es ayudarlo a poner la casa en orden.',
    vender: 'Si el cliente dice "tengo todo hecho un desorden", eso no es un obstáculo: es una oportunidad. Ordenar los datos es un servicio en sí mismo y la base de todo lo demás.',
    fig: `<svg viewBox="0 0 700 200" role="img" aria-label="Pasar del desorden de papelitos y chats a una tabla ordenada de clientes" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<defs><marker id="l8a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9" fill="none" stroke="#C4B5FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<g transform="rotate(-9 90 55)"><rect x="40" y="34" width="110" height="42" rx="8" fill="#ffd27a" fill-opacity="0.12" stroke="#ffd27a" stroke-opacity="0.4"/><text x="95" y="60" text-anchor="middle" font-size="11" fill="#ffe0a3">📝 papelito</text></g>
<g transform="rotate(7 110 120)"><rect x="55" y="100" width="110" height="42" rx="8" fill="#8bd0ff" fill-opacity="0.10" stroke="#8bd0ff" stroke-opacity="0.4"/><text x="110" y="126" text-anchor="middle" font-size="11" fill="#bfe4ff">💬 en el chat</text></g>
<g transform="rotate(-5 120 172)"><rect x="70" y="150" width="120" height="42" rx="8" fill="#ff9db0" fill-opacity="0.10" stroke="#ff9db0" stroke-opacity="0.4"/><text x="130" y="176" text-anchor="middle" font-size="11" fill="#ffc2cd">🧠 de memoria</text></g>
<line x1="250" y1="100" x2="330" y2="100" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l8a)"/>
<rect x="356" y="30" width="330" height="140" rx="14" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.28"/>
<rect x="356" y="30" width="330" height="34" rx="14" fill="#7C3AED" fill-opacity="0.22"/>
<text x="384" y="52" font-size="11.5" font-weight="700" fill="#EDE7FE">Cliente</text><text x="520" y="52" font-size="11.5" font-weight="700" fill="#EDE7FE">Teléfono</text><text x="620" y="52" font-size="11.5" font-weight="700" fill="#EDE7FE">Compró</text>
<line x1="356" y1="98" x2="686" y2="98" stroke="#C4B5FD" stroke-opacity="0.16"/><line x1="356" y1="134" x2="686" y2="134" stroke="#C4B5FD" stroke-opacity="0.16"/>
<g font-size="11.5" fill="#cfc8e8"><text x="384" y="86">Ana Ruiz</text><text x="520" y="86">300 12…</text><text x="620" y="86">Corte</text>
<text x="384" y="122">Luis Peña</text><text x="520" y="122">301 45…</text><text x="620" y="122">Tinte</text>
<text x="384" y="158">Sara Gil</text><text x="520" y="158">302 78…</text><text x="620" y="158">Barba</text></g>
</svg>`,
    figcap: 'La base de datos es el archivador ordenado del negocio. Pasar del desorden (papelitos, chats, memoria) a una tabla clara es la base de una buena IA.',
  },
  {
    n: 9, tag: 'Sistemas', title: 'CRM',
    def: 'CRM significa <b>Customer Relationship Management</b>, pero olvídate de la sigla y quédate con esto: es la <b>libreta inteligente de clientes</b> del negocio. Ahí queda guardado cada contacto: quién es, qué habló, qué compró y en qué etapa va (nuevo → interesado → cotizado → cerrado). Sirve para que ningún cliente se pierda ni se olvide, y para hacer seguimiento ordenado en vez de andar pensando "creo que a ese ya lo llamé... ¿o no?".',
    ejemplo: 'Imagínate a Andrés, asesor de una inmobiliaria, en una semana buena: le entran 40 interesados por los portales, WhatsApp e Instagram. Sin CRM, ¿qué pasa? Unos quedan anotados en un cuaderno, otros en las notas del celular, otros solo en el chat. Para el viernes ya no se acuerda a quién llamó ni a quién le prometió mandar fotos, y la mitad de esos interesados se enfría y se va con otra inmobiliaria. Ahora con CRM la película cambia: cada persona que escribe queda registrada sola, con su nombre, su presupuesto y la zona que busca; el sistema la asigna a un asesor y le pone una etiqueta de en qué etapa va. Y todavía más: le recuerda a Andrés "a Marta no la contactas hace 3 días" y "a Pedro le cotizaste y no ha respondido, hazle seguimiento". Cuando el agente de IA atiende, él mismo crea esa ficha y arranca el seguimiento sin que Andrés mueva un dedo. Pasó de "creo que a ese ya lo llamé" a "no se me escapa ni uno".',
    frase: 'Sin CRM, los clientes viven en la cabeza del vendedor o en un chat perdido; con CRM, viven en un sistema que nunca olvida.',
    vender: 'Conectamos el agente al CRM para que cada cliente quede anotado y con seguimiento automático. Es pasar de "se me traspapeló" a "no se me escapa ni uno".',
    fig: `<svg viewBox="0 0 700 150" role="img" aria-label="El CRM mueve a cada cliente por etapas: nuevo, interesado, cotizado, cerrado" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<defs><marker id="l9a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9" fill="none" stroke="#C4B5FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<rect x="12" y="34" width="150" height="82" rx="14" fill="#7C3AED" fill-opacity="0.08" stroke="#C4B5FD" stroke-opacity="0.20"/>
<text x="87" y="72" text-anchor="middle" font-size="12" fill="#C4B5FD">Etapa 1</text><text x="87" y="96" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">Nuevo</text>
<rect x="185" y="34" width="150" height="82" rx="14" fill="#7C3AED" fill-opacity="0.12" stroke="#C4B5FD" stroke-opacity="0.26"/>
<text x="260" y="72" text-anchor="middle" font-size="12" fill="#C4B5FD">Etapa 2</text><text x="260" y="96" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">Interesado</text>
<rect x="358" y="34" width="150" height="82" rx="14" fill="#7C3AED" fill-opacity="0.16" stroke="#C4B5FD" stroke-opacity="0.32"/>
<text x="433" y="72" text-anchor="middle" font-size="12" fill="#C4B5FD">Etapa 3</text><text x="433" y="96" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">Cotizado</text>
<rect x="531" y="34" width="150" height="82" rx="14" fill="#22c55e" fill-opacity="0.14" stroke="#22c55e" stroke-opacity="0.42"/>
<text x="606" y="72" text-anchor="middle" font-size="12" fill="#a9ecbd">Etapa 4</text><text x="606" y="96" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">Cerrado ✅</text>
<line x1="164" y1="75" x2="183" y2="75" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l9a)"/>
<line x1="337" y1="75" x2="356" y2="75" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l9a)"/>
<line x1="510" y1="75" x2="529" y2="75" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l9a)"/>
<circle class="lf-dot" r="5" cy="30" fill="#C4B5FD"><animate attributeName="cx" values="87;260;433;606" dur="4s" repeatCount="indefinite"/></circle>
</svg>`,
    figcap: 'El CRM es la libreta que no olvida: cada cliente avanza por etapas (nuevo → interesado → cotizado → cerrado) y ninguno se pierde en el camino.',
  },
  {
    n: 10, tag: 'Sistemas', title: 'ERP (empresas)',
    def: 'Otra sigla que asusta y no debería. <b>ERP</b> (Enterprise Resource Planning) es el <b>sistema nervioso</b> de las empresas medianas y grandes: el programa central que conecta el inventario, las compras, la facturación y la contabilidad en un solo lugar, para que todo cuadre y no haya cinco versiones distintas de la verdad regadas en cinco hojas de cálculo.',
    ejemplo: 'Vamos con una distribuidora de licores que mueve cientos de pedidos al día. Entra un pedido de 20 cajas. Sin un ERP, alguien tiene que hacer, a mano, toda esta cadena: revisar si hay stock, descontarlo en una hoja aparte, pasarle los datos a facturación para emitir la factura y después registrarlo en contabilidad. Cuatro personas, cuatro momentos para equivocarse, y a fin de mes los números no cuadran y nadie sabe por qué. Con un ERP, ese mismo pedido dispara todo de un solo golpe: descuenta las 20 cajas del inventario, genera la factura con los impuestos correctos y lo registra en la contabilidad al instante — una sola fuente de verdad, sin retrabajos. ¿Y dónde entra la IA? El agente no reemplaza ese ERP (cambiarlo sería carísimo y arriesgado): recibe el pedido por WhatsApp, lo ordena y se lo "entrega" listo al ERP para que haga su trabajo. Truco para no confundirte nunca: el CRM mira hacia afuera (el cliente y la venta), el ERP mira hacia adentro (la operación de la empresa).',
    frase: 'El CRM cuida al cliente; el ERP cuida la operación. Nos integramos con ambos, no los reemplazamos.',
    vender: 'A una empresa dile con calma: "no venimos a cambiar su ERP —eso sería carísimo y arriesgado—; venimos a conectarnos para que el agente trabaje dentro de lo que usted ya tiene".',
    fig: `<svg viewBox="0 0 700 200" role="img" aria-label="El ERP es el centro que conecta inventario, facturación y contabilidad en una sola fuente de verdad" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<line x1="350" y1="104" x2="350" y2="60" stroke="#C4B5FD" stroke-opacity="0.5" stroke-width="2"/>
<line x1="300" y1="118" x2="205" y2="150" stroke="#C4B5FD" stroke-opacity="0.5" stroke-width="2"/>
<line x1="400" y1="118" x2="495" y2="150" stroke="#C4B5FD" stroke-opacity="0.5" stroke-width="2"/>
<rect x="280" y="22" width="140" height="40" rx="12" fill="#7C3AED" fill-opacity="0.12" stroke="#C4B5FD" stroke-opacity="0.35"/><text x="350" y="47" text-anchor="middle" font-size="12.5" fill="#EDE7FE">📦 Inventario</text>
<rect x="60" y="150" width="160" height="42" rx="12" fill="#7C3AED" fill-opacity="0.12" stroke="#C4B5FD" stroke-opacity="0.35"/><text x="140" y="176" text-anchor="middle" font-size="12.5" fill="#EDE7FE">🧾 Facturación</text>
<rect x="480" y="150" width="170" height="42" rx="12" fill="#7C3AED" fill-opacity="0.12" stroke="#C4B5FD" stroke-opacity="0.35"/><text x="565" y="176" text-anchor="middle" font-size="12.5" fill="#EDE7FE">📊 Contabilidad</text>
<circle cx="350" cy="110" r="46" fill="#7C3AED" fill-opacity="0.22" stroke="#C4B5FD" stroke-opacity="0.5"><animate attributeName="stroke-opacity" values="0.5;0.9;0.5" dur="2.6s" repeatCount="indefinite"/></circle>
<text x="350" y="106" text-anchor="middle" font-size="18" font-weight="700" fill="#ffffff">ERP</text>
<text x="350" y="126" text-anchor="middle" font-size="9.5" fill="#C4B5FD">1 fuente de verdad</text>
</svg>`,
    figcap: 'El ERP conecta inventario, facturación y contabilidad en una sola fuente de verdad. (Truco: el CRM mira al cliente; el ERP, la operación interna.)',
  },
  {
    n: 11, tag: 'Integración', title: 'Integración / API',
    def: '<b>Sin integración</b>, el agente es una isla: conversa bonito pero no puede hacer nada por ti. <b>Integrado</b>, ejecuta de verdad. ¿Y cómo se conecta? Por una <b>API</b>, que es más fácil de entender de lo que parece: imagínala como la <b>ventanilla de un banco</b>. Tú no entras a la bóveda; hablas con la ventanilla, que tiene sus reglas, y por ahí pides o entregas cosas. La API es esa ventanilla que cada sistema deja abierta, y el agente "va a la ventanilla" para consultar o guardar información. <b>Ahora, el detalle honesto y clave:</b> solo podemos conectarnos si esa herramienta TIENE ventanilla (una API, un conector oficial, o al menos poder exportar e importar datos). Si un sistema es totalmente cerrado, no hay conexión directa — y eso se verifica ANTES de prometer nada.',
    ejemplo: 'Sigamos con la ventanilla, en un spa. Una clienta escribe: "¿tienen cita mañana a las 4 con Laura?". El agente, para responder de verdad y no adivinar, se asoma a tres ventanillas distintas: primero a la <b>ventanilla de la agenda</b> y pregunta "¿Laura está libre mañana a las 4?"; le contestan que sí, entonces <b>escribe la cita ahí mismo</b>. Luego va a la <b>ventanilla del CRM</b> y deja registrada a la clienta con su historial. Y de una vez podría asomarse a la <b>ventanilla del inventario</b> para confirmar que hay el producto del tratamiento. Todo en segundos, con datos reales, sin que nadie del spa toque nada. Por eso nos conectamos con lo que ya usan —WhatsApp, Salesforce, HubSpot, Zoho, SAP, Shopify, Google Calendar, Excel/Sheets…— siempre que tengan esa ventanilla abierta. ¿Y si el cliente tiene un programa viejito "hecho en casa" que no tiene ninguna ventanilla? Entonces buscamos otra vía (por ejemplo, exportar e importar los datos cada cierto tiempo) o se lo decimos con franqueza. Lo que nunca hacemos es prometer una conexión que no existe.',
    frase: 'No reemplazamos lo que ya tienes: lo conectamos por su ventanilla (API) — cuando la tiene. Por eso el diagnóstico primero revisa qué se puede conectar.',
    vender: 'Jamás digas "nos integramos con todo": suena a promesa vacía y te puede explotar en la cara. Di "nos integramos con lo que tenga cómo conectarse, y en el diagnóstico lo confirmamos". La honestidad genera más confianza que la promesa total.',
    fig: `<svg viewBox="0 0 700 204" role="img" aria-label="El agente se conecta por la ventanilla (API) de la agenda, el CRM y el inventario" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<defs><marker id="l11a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9" fill="none" stroke="#C4B5FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<rect x="22" y="76" width="150" height="56" rx="14" fill="#7C3AED" fill-opacity="0.16" stroke="#C4B5FD" stroke-opacity="0.45"/>
<text x="97" y="102" text-anchor="middle" font-size="22">🤖</text><text x="97" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Agente</text>
<rect x="430" y="16" width="252" height="50" rx="14" fill="#7C3AED" fill-opacity="0.12" stroke="#C4B5FD" stroke-opacity="0.34"/><text x="556" y="46" text-anchor="middle" font-size="13" fill="#EDE7FE">🗓️  Ventanilla · Agenda</text>
<rect x="430" y="79" width="252" height="50" rx="14" fill="#7C3AED" fill-opacity="0.12" stroke="#C4B5FD" stroke-opacity="0.34"/><text x="556" y="109" text-anchor="middle" font-size="13" fill="#EDE7FE">🗂️  Ventanilla · CRM</text>
<rect x="430" y="142" width="252" height="50" rx="14" fill="#7C3AED" fill-opacity="0.12" stroke="#C4B5FD" stroke-opacity="0.34"/><text x="556" y="172" text-anchor="middle" font-size="13" fill="#EDE7FE">📦  Ventanilla · Inventario</text>
<line x1="174" y1="94" x2="428" y2="42" stroke="#C4B5FD" stroke-width="2" marker-end="url(#l11a)"/>
<line x1="174" y1="104" x2="428" y2="104" stroke="#C4B5FD" stroke-width="2" marker-end="url(#l11a)"/>
<line x1="174" y1="114" x2="428" y2="166" stroke="#C4B5FD" stroke-width="2" marker-end="url(#l11a)"/>
</svg>`,
    figcap: 'El agente "toca la ventanilla" (API) de cada sistema para consultar o guardar: agenda una cita, registra en el CRM, confirma stock… si esa ventanilla existe.',
  },
  {
    n: 12, tag: 'Canales', title: 'Los canales: WhatsApp y muchos más',
    def: 'Aquí hay un error que debes evitar a toda costa: creer que esto es "solo WhatsApp". La verdad es mucho más poderosa. El agente es <b>un solo cerebro que atiende por muchas puertas a la vez</b>. En Colombia la puerta más usada es WhatsApp (por eso casi siempre arrancamos ahí), pero el mismo agente atiende igual de bien en: el chat de tu página web, Instagram (mensajes directos y comentarios), Facebook Messenger, y otros como Telegram, el correo o hasta el teléfono. El cliente escribe por donde quiera y no tiene que repetir nada, porque es el mismo asistente con la misma información en todos lados. Eso se llama ser <b>omnicanal</b>.',
    ejemplo: 'Sigue a una sola clienta, María, comprando en una tienda de ropa. El martes ve una chaqueta en <b>Instagram</b> y pregunta por DM "¿la tienen en talla M?"; el agente le responde ahí mismo que sí. El jueves, ya decidida, le escribe por <b>WhatsApp</b> "bueno, sí la quiero"; y aquí está lo mágico: el agente <b>recuerda toda la conversación anterior</b> —no la hace repetir nada, sabe exactamente de cuál chaqueta habla— y le pasa el link de pago. El sábado María entra a la <b>página web</b> a mirar qué más hay y abre el chat: es el mismo asistente, que ya la conoce. Un solo cerebro atendió tres puertas distintas sin una sola costura. Un detalle técnico para que suenes experto: en WhatsApp, la App gratis sirve para atender a mano, pero para que el agente responda solo y a escala se usa la <b>WhatsApp Business API</b>; en la web, Instagram y Facebook se conecta por las APIs oficiales de cada plataforma.',
    frase: 'Un cerebro, muchas puertas. No vendes "un bot de WhatsApp": vendes un asistente que atiende donde sea que te escriban tus clientes.',
    vender: 'Nunca asumas el canal: PREGUNTA "¿por dónde te escriben hoy tus clientes?". Si es Instagram, la web o Facebook, ahí lo montas. WhatsApp es lo más común, no lo único.',
    fig: `<svg viewBox="0 0 700 210" role="img" aria-label="Un solo agente atiende varios canales: WhatsApp, página web, Instagram y Facebook" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<line x1="350" y1="105" x2="150" y2="52" stroke="#C4B5FD" stroke-opacity="0.45" stroke-width="2"/>
<line x1="350" y1="105" x2="550" y2="52" stroke="#C4B5FD" stroke-opacity="0.45" stroke-width="2"/>
<line x1="350" y1="105" x2="150" y2="158" stroke="#C4B5FD" stroke-opacity="0.45" stroke-width="2"/>
<line x1="350" y1="105" x2="550" y2="158" stroke="#C4B5FD" stroke-opacity="0.45" stroke-width="2"/>
<rect x="60" y="30" width="180" height="44" rx="14" fill="#22c55e" fill-opacity="0.14" stroke="#22c55e" stroke-opacity="0.45"/><text x="150" y="57" text-anchor="middle" font-size="12.5" font-weight="700" fill="#a9ecbd">💬 WhatsApp · principal</text>
<rect x="460" y="30" width="180" height="44" rx="14" fill="#7C3AED" fill-opacity="0.12" stroke="#C4B5FD" stroke-opacity="0.4"/><text x="550" y="57" text-anchor="middle" font-size="12.5" fill="#EDE7FE">📷 Instagram</text>
<rect x="60" y="136" width="180" height="44" rx="14" fill="#7C3AED" fill-opacity="0.12" stroke="#C4B5FD" stroke-opacity="0.4"/><text x="150" y="163" text-anchor="middle" font-size="12.5" fill="#EDE7FE">🌐 Página web</text>
<rect x="460" y="136" width="180" height="44" rx="14" fill="#7C3AED" fill-opacity="0.12" stroke="#C4B5FD" stroke-opacity="0.4"/><text x="550" y="163" text-anchor="middle" font-size="12.5" fill="#EDE7FE">👍 Facebook</text>
<circle cx="350" cy="105" r="48" fill="#7C3AED" fill-opacity="0.22" stroke="#C4B5FD" stroke-opacity="0.55"><animate attributeName="r" values="48;51;48" dur="2.4s" repeatCount="indefinite"/></circle>
<text x="350" y="100" text-anchor="middle" font-size="28">🧠</text>
<text x="350" y="126" text-anchor="middle" font-size="10.5" fill="#C4B5FD">un solo agente</text>
</svg>`,
    figcap: 'Un solo cerebro atiende muchas puertas: WhatsApp (la principal), la web, Instagram, Facebook… El cliente escribe por donde quiera y no repite nada.',
  },
  {
    n: 13, tag: 'Procesos', title: 'Automatización de procesos (flujos)',
    def: '<b>Automatizar</b> es encadenar tareas para que sucedan solas, sin que una persona tenga que empujar cada paso. Es la diferencia entre lavar la loza a mano y meterla al lavaplatos: el resultado es el mismo, pero uno te consume la tarde y el otro trabaja por ti mientras haces otra cosa.',
    ejemplo: 'Sigamos una sola cadena, completa y automática, en una peluquería. Son las 9 de la noche, ya cerraron, y entra un mensaje: "¿tienen cita mañana para corte?". <b>Paso 1:</b> el agente responde al instante y ofrece los horarios libres. <b>Paso 2:</b> la clienta elige uno y el agente aparta la cita en la agenda. <b>Paso 3:</b> le manda la confirmación con la hora y la dirección. <b>Paso 4:</b> registra a la clienta en el sistema con su historial. <b>Paso 5:</b> al día siguiente, unas horas antes, le envía solo el recordatorio para que no falte. Nadie del equipo estaba despierto, y sin embargo no se perdió la cita, no se perdió la clienta y hasta bajó el riesgo de que faltara. Ahora multiplica esa cadena por 200 mensajes al mes: ahí es donde se ahorra tiempo y dinero de verdad, no en un mensaje suelto.',
    frase: 'Automatizar no es quitarle el trabajo a la gente: es quitarle el trabajo aburrido y repetitivo para que se dedique a lo que de verdad importa.',
    vender: 'Aquí está el ahorro real. Ayuda al cliente a ver la cadena completa de una tarea que hoy hace a mano, paso por paso, y muéstrale cómo pasaría a suceder sola.',
    fig: `<svg viewBox="0 0 700 138" role="img" aria-label="Una acción dispara la cadena: llega, agenda, confirma, registra y recuerda" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<defs><marker id="l13a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9" fill="none" stroke="#C4B5FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<rect x="12" y="30" width="120" height="72" rx="13" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.24"/><text x="72" y="66" text-anchor="middle" font-size="22">💬</text><text x="72" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Llega</text>
<rect x="150" y="30" width="120" height="72" rx="13" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.24"/><text x="210" y="66" text-anchor="middle" font-size="22">📅</text><text x="210" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Agenda</text>
<rect x="288" y="30" width="120" height="72" rx="13" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.24"/><text x="348" y="66" text-anchor="middle" font-size="22">✅</text><text x="348" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Confirma</text>
<rect x="426" y="30" width="120" height="72" rx="13" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.24"/><text x="486" y="66" text-anchor="middle" font-size="22">🗂️</text><text x="486" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Registra</text>
<rect x="564" y="30" width="120" height="72" rx="13" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.24"/><text x="624" y="66" text-anchor="middle" font-size="22">🔔</text><text x="624" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Recuerda</text>
<line x1="134" y1="66" x2="148" y2="66" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l13a)"/>
<line x1="272" y1="66" x2="286" y2="66" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l13a)"/>
<line x1="410" y1="66" x2="424" y2="66" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l13a)"/>
<line x1="548" y1="66" x2="562" y2="66" stroke="#C4B5FD" stroke-width="2.5" marker-end="url(#l13a)"/>
<circle class="lf-dot" r="4.5" cy="26" fill="#C4B5FD"><animate attributeName="cx" values="72;210;348;486;624" dur="4s" repeatCount="indefinite"/></circle>
</svg>`,
    figcap: 'Automatizar = las fichas caen solas. Una acción dispara toda la cadena: llega → agenda → confirma → registra → recuerda, sin que nadie empuje.',
  },
  {
    n: 14, tag: 'Empresas', title: 'Seguridad de datos',
    def: 'En empresas, esta es la pregunta que más miedo da y, a la vez, la que más confianza genera si la respondes bien. La seguridad no es un extra que se agrega al final: va <b>por diseño</b>, desde el primer día, y descansa en 4 pilares fáciles de explicar. <b>Acceso por rol:</b> cada persona ve solo lo que le corresponde (el cajero no ve lo del gerente). <b>Cifrado:</b> la información viaja y se guarda "en clave", ilegible para quien no debe verla. <b>Trazabilidad:</b> queda registro de quién hizo qué, cuándo y con qué dato. <b>Residencia:</b> se define dónde viven los datos. Todo alineado con la <b>Ley 1581 de 2012</b>, que es la ley colombiana de protección de datos personales.',
    ejemplo: 'Pongámoslo en una financiera que maneja datos delicados de miles de personas. No llegamos el primer día a soltar la IA sobre todo; arrancamos en un <b>ambiente controlado</b>, como una sala aparte con llave. Ahí aplicamos los cuatro pilares en la práctica: el analista junior solo ve los datos de sus clientes, no los de toda la empresa (<b>acceso por rol</b>); la información viaja "en clave", así que si alguien la intercepta no puede leerla (<b>cifrado</b>); cada vez que alguien —o la propia IA— consulta o cambia algo, queda un registro con nombre, fecha y hora (<b>trazabilidad</b>); y se define que esos datos vivan en un lugar específico y no se compartan hacia afuera (<b>residencia</b>). Si mañana llega una auditoría, se puede mostrar exactamente quién tocó qué y cuándo. Es el mismo criterio con el que un banco cuida una bóveda: nunca es un solo candado, son varios trabajando juntos.',
    frase: 'La seguridad es parte del diseño, no un parche que se pone al final.',
    vender: 'Es la objeción #1 en empresas. Nombra la Ley 1581 y la trazabilidad con calma y seguridad, nunca a la defensiva. Responder esto bien tranquiliza y cierra.',
    fig: `<svg viewBox="0 0 700 210" role="img" aria-label="La seguridad se sostiene en 4 pilares sobre la base de la Ley 1581" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<rect x="40" y="20" width="620" height="34" rx="10" fill="#7C3AED" fill-opacity="0.20" stroke="#C4B5FD" stroke-opacity="0.4"/>
<text x="350" y="42" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1.5" fill="#EDE7FE">SEGURIDAD POR DISEÑO</text>
<rect x="50" y="66" width="140" height="104" rx="12" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.28"/><text x="120" y="106" text-anchor="middle" font-size="24">🔑</text><text x="120" y="136" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Acceso</text><text x="120" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">por rol</text>
<rect x="205" y="66" width="140" height="104" rx="12" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.28"/><text x="275" y="106" text-anchor="middle" font-size="24">🔐</text><text x="275" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Cifrado</text>
<rect x="360" y="66" width="140" height="104" rx="12" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.28"/><text x="430" y="106" text-anchor="middle" font-size="24">🧾</text><text x="430" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Trazabilidad</text>
<rect x="515" y="66" width="140" height="104" rx="12" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.28"/><text x="585" y="106" text-anchor="middle" font-size="24">📍</text><text x="585" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Residencia</text>
<rect x="40" y="180" width="620" height="26" rx="8" fill="#22c55e" fill-opacity="0.12" stroke="#22c55e" stroke-opacity="0.38"/>
<text x="350" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="#a9ecbd">Base legal: Ley 1581 de 2012 (protección de datos · Colombia)</text>
</svg>`,
    figcap: 'La seguridad se sostiene en 4 pilares —acceso por rol, cifrado, trazabilidad y residencia— sobre la base de la Ley 1581. Nunca es un solo candado.',
  },
  {
    n: 15, tag: 'Empresas', title: '¿Dónde viven los datos? Nube vs. local',
    def: 'Esta lección te vuelve experto en algo que casi ningún vendedor sabe explicar, y es más fácil con una imagen: piensa en <b>dónde guardas tus cosas de valor</b>. La IA y los datos que usa pueden vivir en dos lugares, y el cliente elige. <b>1) En la nube:</b> corre en los servidores de un proveedor. Es como <b>alquilar una caja fuerte</b> en la bóveda de otra empresa — cómodo, rápido y económico, sin comprar nada. <b>2) Local (u on-premise):</b> corre en los servidores de la propia empresa, en su casa. Es como tener tu <b>caja fuerte propia, bajo tu techo</b>. La diferencia que importa: en el modo local, los datos que la empresa decida <b>nunca salen de sus paredes</b>. Para la mayoría de los negocios la nube va perfecta; pero cuando los datos son muy sensibles (un banco, una clínica), poder elegir la opción local es lo que da tranquilidad total.',
    ejemplo: 'Aquí está el detalle que confunde a casi todos —y donde tú vas a brillar—, contado con una sola imagen: la caja fuerte. Un banco decide guardar sus datos "en la nube, pero en un centro de datos aquí en Colombia", y respira tranquilo. El problema es que esa empresa de nube casi siempre es <b>extranjera</b> (por ejemplo, estadounidense). Es como alquilarle la caja fuerte a una empresa de otro país: <b>aunque la caja esté en Bogotá, la empresa dueña de la bóveda obedece las leyes de SU país</b>. Y existe una ley estadounidense, el <b>CLOUD Act</b>, que puede obligar a esa empresa a abrir la caja y entregarle los datos a su gobierno si se los pide — sin importar que la caja esté físicamente en Colombia. En una frase: tus datos están aquí, pero quien los guarda responde a leyes de afuera. ¿La salida cuando un banco no puede permitirse eso? Que la caja fuerte sea <b>propia y esté en su propia casa</b>: eso es el despliegue <b>local / on-premise</b> — la IA corre en los servidores del propio banco, bajo su control, y ahí de verdad nadie de afuera puede obligar a un tercero a abrir nada, porque no hay un tercero. Por eso, cuando hay datos sensibles, en el diagnóstico revisamos la infraestructura del cliente (servidores, almacenamiento y capacidad de cómputo) para dejar los datos justo donde deban quedarse.',
    frase: 'Soberanía de datos = tú decides dónde viven tus datos y bajo qué ley. Nube para velocidad; local/on-premise para máximo control.',
    vender: 'En banca, salud o gobierno esta objeción cierra o pierde la venta. No prometas "nube y ya": ofrece la opción local y explica, con tranquilidad, que la nube extranjera puede quedar sujeta a leyes de afuera aunque el servidor esté aquí.',
    fig: `<svg viewBox="0 0 700 210" role="img" aria-label="Nube es una caja fuerte alquilada; local es tu caja fuerte propia en tu casa" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<rect x="12" y="16" width="320" height="180" rx="16" fill="#ffd27a" fill-opacity="0.06" stroke="#ffd27a" stroke-opacity="0.32"/>
<text x="172" y="44" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="2" fill="#ffe0a3">NUBE</text>
<text x="172" y="98" text-anchor="middle" font-size="40">☁️</text>
<text x="172" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">Caja fuerte alquilada</text>
<text x="172" y="149" text-anchor="middle" font-size="11.5" fill="#C4B5FD">rápida y económica, sin comprar nada</text>
<text x="172" y="178" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffcf8f">⚠️ el dueño guarda copia de la llave</text>
<rect x="368" y="16" width="320" height="180" rx="16" fill="#7C3AED" fill-opacity="0.12" stroke="#C4B5FD" stroke-opacity="0.4"/>
<text x="528" y="44" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1.5" fill="#C4B5FD">LOCAL (ON-PREMISE)</text>
<text x="528" y="98" text-anchor="middle" font-size="40">🏠</text>
<text x="528" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">Tu caja fuerte, en tu casa</text>
<text x="528" y="149" text-anchor="middle" font-size="11.5" fill="#C4B5FD">los datos no salen de tus paredes</text>
<text x="528" y="178" text-anchor="middle" font-size="11.5" font-weight="700" fill="#a9ecbd">🔑 solo tú tienes la llave</text>
</svg>`,
    figcap: 'Nube = caja fuerte alquilada (rápida, pero el dueño guarda copia de la llave). Local = tu caja en tu casa (solo tú la llave). Tú eliges.',
  },
  {
    n: 16, tag: 'Estrategia', title: 'El modelo "land &amp; expand"',
    def: '<b>Land &amp; expand</b> ("aterriza y crece") es nuestra estrategia, y entenderla te quita la ansiedad de sentir que "tienes que venderlo todo de una". Entramos con algo concreto y de victoria rápida (normalmente el bot que atiende y agenda), demostramos valor, y desde esa confianza vamos creciendo: integraciones, automatización de más procesos, RAG. El bot es la entrada, no el destino final.',
    ejemplo: 'Sigue a un mismo cliente, una cadena de gimnasios, a lo largo de un año. <b>Mes 1 (aterrizas):</b> arrancas con algo pequeño y de victoria rápida — el bot que responde y agenda las clases de prueba por WhatsApp. Funciona, deja de perder prospectos, y el cliente ve el valor con sus propios ojos. <b>Mes 3 (creces):</b> ya que confía, integras su sistema de membresías para que cada inscripción quede registrada sola. <b>Mes 6:</b> automatizas la reactivación — el agente detecta quién no ha ido en 3 semanas y le escribe con una motivación para que no se dé de baja. <b>Mes 9:</b> le sumas un panel donde el dueño ve, en tiempo real, cuántos se inscribieron y cuántos renovaron. Cada paso resolvió un dolor nuevo y más grande que el anterior, y nunca tuviste que venderle todo el primer día. Esa es la magia: el bot fue la entrada, no el destino.',
    frase: 'Aterriza con una victoria rápida y crece desde la confianza. No lo prometas todo el primer día.',
    vender: 'No abrumes con el menú completo de una. Escucha cuál es el siguiente dolor del cliente y propón solo el siguiente paso. Menos ansiedad para ti, más cierres.',
    fig: `<svg viewBox="0 0 700 210" role="img" aria-label="Land and expand: se aterriza con el bot y se crece mes a mes en escalera" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
<defs><marker id="l16a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9" fill="none" stroke="#C4B5FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<rect x="20" y="150" width="160" height="46" rx="10" fill="#7C3AED" fill-opacity="0.10" stroke="#C4B5FD" stroke-opacity="0.25"/><text x="100" y="171" text-anchor="middle" font-size="11" fill="#C4B5FD">Mes 1</text><text x="100" y="188" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">Bot agenda</text>
<rect x="186" y="116" width="160" height="80" rx="10" fill="#7C3AED" fill-opacity="0.13" stroke="#C4B5FD" stroke-opacity="0.28"/><text x="266" y="137" text-anchor="middle" font-size="11" fill="#C4B5FD">Mes 3</text><text x="266" y="154" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">Integra</text>
<rect x="352" y="82" width="160" height="114" rx="10" fill="#7C3AED" fill-opacity="0.16" stroke="#C4B5FD" stroke-opacity="0.32"/><text x="432" y="103" text-anchor="middle" font-size="11" fill="#C4B5FD">Mes 6</text><text x="432" y="120" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">Reactiva</text>
<rect x="518" y="48" width="160" height="148" rx="10" fill="#7C3AED" fill-opacity="0.20" stroke="#C4B5FD" stroke-opacity="0.4"/><text x="598" y="69" text-anchor="middle" font-size="11" fill="#C4B5FD">Mes 9</text><text x="598" y="86" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">Dashboards</text>
<path d="M100 138 L266 104 L432 70 L598 36" fill="none" stroke="#C4B5FD" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#l16a)"/>
<circle class="lf-dot" r="5" fill="#ffffff"><animateMotion path="M100 138 L266 104 L432 70 L598 36" dur="3.5s" repeatCount="indefinite"/></circle>
</svg>`,
    figcap: 'Land &amp; expand: aterrizas con una victoria rápida (el bot) y creces desde la confianza, paso a paso. El bot es la entrada, no el destino.',
  },
  {
    n: 17, tag: 'El "cómo"', title: 'Cómo lo montamos (la metodología)',
    def: 'Nuestra metodología real tiene 4 fases, con entregables incrementales para ver valor temprano y evitar "proyectos eternos". El cliente pone poco esfuerzo técnico.',
    steps: [
      ['Diagnóstico', 'levantamos procesos: tareas repetitivas, puntos de fricción, sistemas y prioridades.'],
      ['Arquitectura', 'definimos cómo funciona, qué sistemas se integran, qué datos usa y cómo se controla el riesgo.'],
      ['Implementación / Piloto', 'construimos por partes, integramos, probamos en real y tú apruebas antes de salir en vivo.'],
      ['Operación', 'soporte, mejora continua y nuevos casos de uso. No entregamos y desaparecemos.'],
    ],
    ejemplo: 'Antes de construir dejamos claros 5 entregables: mapeo de procesos, diseño funcional, arquitectura de datos, plan de fases y criterios de éxito. De ti: tu información, acceso a tus canales y tu feedback en el piloto.',
    frase: 'Tiempo real: un caso acotado suele quedar activo en 1 a 3 semanas; un piloto en producción de empresa, en 4 a 8 semanas por fases.',
    vender: 'Cuando pregunten "¿y cómo funciona?", ya tienes la metodología clara. El diagnóstico inicial es gratis.',
  },
  {
    n: 18, tag: 'Estrategia', title: 'A qué podemos escalar',
    def: 'Desde el asistente inicial, los siguientes pasos típicos.',
    route: ['Asistente en su canal (WhatsApp/web/IG)', 'Agenda / CRM', 'Automatizar procesos', 'RAG (conocimiento)', 'Sumar más canales', 'Reportes / dashboards'],
    ejemplo: 'Cuando el cliente pregunta "¿y después qué?", ya tienes la ruta y le muestras el siguiente paso que le resuelve un dolor más grande.',
    vender: 'La ruta de expansión es tu argumento de valor a largo plazo.',
  },
  {
    n: 19, tag: 'Guion', title: 'Preguntas del cliente sobre el "cómo"',
    def: 'Ten la respuesta lista para las cuatro preguntas más comunes.',
    qa: [
      ['"¿Cómo me lo montan?"', 'El proceso de 7 pasos; tú no tocas nada técnico.'],
      ['"¿Qué necesitan de mí?"', 'Tu información, acceso a tus canales y tu feedback.'],
      ['"¿Cuánto tarda?"', 'Un caso acotado, de 1 a 3 semanas; empresas, varias semanas por fases.'],
      ['"¿Y después qué?"', 'Las rutas de escalamiento: integraciones, automatización, RAG, más canales, reportes.'],
    ],
    vender: 'Responder con seguridad estas cuatro cierra la mayoría de dudas.',
  },
];

/* Glosario rápido (una pantalla) */
SP.glossary = [
  ['Agente de IA', 'Empleado digital que entiende, conversa y ejecuta acciones.'],
  ['Chatbot', 'Bot rígido de árbol de opciones fijas.'],
  ['LLM', 'Modelo de lenguaje: el "cerebro" que entiende y genera texto.'],
  ['Lenguaje natural', 'El cliente escribe como habla; la IA lo entiende.'],
  ['RAG', 'La IA responde con los documentos y datos reales de la empresa.'],
  ['Alucinación', 'Cuando la IA inventa algo falso que suena convincente.'],
  ['Base de datos', 'El archivador ordenado con la info del negocio.'],
  ['CRM', 'Sistema para gestionar clientes y ventas.'],
  ['ERP', 'Sistema grande de operación: inventario, compras, facturación.'],
  ['API', 'La forma en que dos sistemas se hablan entre sí.'],
  ['Integración', 'El puente que conecta al agente con las herramientas que ya usan — posible solo si esa herramienta permite conectarse (tiene API/conector).'],
  ['Automatización', 'Encadenar tareas para que pasen solas.'],
  ['Nube (cloud)', 'Ejecutar la IA en servidores de un proveedor. Rápido de montar y escala solo.'],
  ['Local / On-premise', 'Ejecutar la IA en la infraestructura de la empresa: los datos nunca salen de sus instalaciones.'],
  ['Soberanía de datos', 'La empresa decide dónde viven sus datos y bajo qué ley — clave en sectores regulados.'],
  ['Omnicanal', 'Un mismo agente atiende por varios canales (WhatsApp, web, Instagram, Facebook…) sin que el cliente repita nada.'],
  ['Canal', 'El medio por el que te escribe el cliente: WhatsApp, chat web, Instagram, Facebook, Telegram, correo…'],
  ['WhatsApp Business API', 'Lo que permite que el agente responda solo y a escala en WhatsApp (el canal más común en Colombia).'],
  ['Piloto', 'Prueba controlada y medible antes de escalar.'],
  ['ROI', 'Retorno de la inversión: cuánto recuperas por lo que inviertes.'],
];

/* Rutas de escalamiento por sector (land & expand) */
SP.routes = {
  pyme: [
    { s: 'Restaurante', flow: ['Bot reservas y pedidos', 'Pedidos a cocina/POS', 'Dashboard de ventas y demanda por hora', 'Alertas de inventario', 'Fidelización del frecuente'] },
    { s: 'Clínica dental', flow: ['Bot agenda y recuerda', 'Historia clínica', 'Dashboard de ocupación e inasistencias', 'Reactivación de inactivos', 'Recordatorios de control'] },
    { s: 'Inmobiliaria', flow: ['Bot califica leads', 'CRM asigna al asesor', 'Inventario de inmuebles', 'Dashboard de conversión', 'Alertas de bajada de precio'] },
    { s: 'Estética / Spa / Gym', flow: ['Bot agenda y vende paquetes', 'Membresías y pagos', 'Dashboard de ocupación y renovaciones', 'Recordatorios de renovación', 'Reporte de utilidad por servicio'] },
    { s: 'Retail / e-commerce', flow: ['Bot atiende y vende', 'Tienda/inventario (recupera carritos)', 'Dashboard de ventas y top productos', 'Postventa y recompra', 'Segmentación para campañas'] },
    { s: 'Taller / concesionario', flow: ['Bot agenda y cotiza', 'Órdenes de servicio', 'Dashboard de citas y facturación', 'Recordatorios de mantenimiento', 'Historial por vehículo'] },
    { s: 'Educación / academia', flow: ['Bot responde inscripciones', 'Plataforma académica (matrícula)', 'Dashboard de cupos y cartera', 'Recordatorios de pago', 'Reporte de retención'] },
  ],
  empresa: [
    { s: 'Distribución / logística', flow: ['Automatiza atención de pedidos', 'Integra el ERP (actualiza inventario)', 'Dashboard operativo', 'RAG para dudas internas', 'Automatiza conciliaciones'] },
    { s: 'Servicios financieros', flow: ['Agente con seguridad', 'RAG con políticas y normativa (trazable)', 'Dashboard de cumplimiento', 'Automatiza backoffice', 'Integración segura con el core'] },
    { s: 'Manufactura / retail cadena', flow: ['Automatiza proceso de alto volumen (PQRS)', 'Integra sistemas', 'Dashboard gerencial en tiempo real', 'RAG de conocimiento interno', 'Automatiza reportes'] },
  ],
};

SP.routesLesson = 'El bot es la ENTRADA —normalmente por WhatsApp, pero también web, Instagram o Facebook— y esa entrada alimenta procesos internos, integraciones y dashboards. El comercial NUNCA asume el canal: pregunta por dónde le escriben, arranca ahí y luego suma más canales. NO promete todo de una: escucha, detecta el siguiente dolor, y pinta la ruta.';

/* Cifras que venden — datos REALES con fuente (tomados de sinpiloto.co).
   Úsalas como munición, con calma y sin exagerar. */
SP.metrics = {
  intro: 'Datos reales para respaldar tu discurso. Cítalos con calma: no prometas resultados exactos, úsalos para dimensionar el problema y el valor.',
  groups: [
    {
      title: 'El problema (crea urgencia)',
      items: [
        ['70%', 'de los carritos de compra se abandonan antes de pagar (retail/e-commerce).'],
        ['21x', 'más probable convertir un lead si respondes en los primeros 5 minutos vs. media hora después (MIT).'],
        ['1,8 h', 'al día pierde cada colaborador buscando información dispersa (~9 h/semana — McKinsey).'],
        ['90%', 'de las personas valoran una respuesta inmediata cuando tienen una duda (HubSpot).'],
        ['Solo 28%', 'de los proyectos de IA logra transformar el negocio / entregar ROI (Gartner, 2026).'],
      ],
    },
    {
      title: 'El resultado (respalda el valor)',
      items: [
        ['< 30 s', 'tiempo de respuesta del agente, 24/7.'],
        ['+22%', 'ocupación de agenda en odontología con confirmación activa.'],
        ['−40%', 'inasistencias (no-show) con recordatorios + confirmación.'],
        ['−24% / +24%', 'menos inasistencias y más recompra de paquetes en estética/spa.'],
        ['+20%', 'conversión al recuperar carritos abandonados (retail).'],
        ['−50% / +400%', 'menos tiempo en procesos administrativos y más capacidad sin sumar personal (empresas).'],
        ['−85%', 'tiempo de procesamiento por documento; ciclo de cobro hasta 60% más corto.'],
      ],
    },
    {
      title: 'Confianza y seguridad',
      items: [
        ['< 5 s / 100%', 'respuestas de conocimiento interno (RAG), verificables y con su fuente citada.'],
        ['Ley 1581/2012', 'cumplimiento de protección de datos (Colombia), permisos y control de acceso desde el diseño.'],
        ['Nube o local', 'el cliente elige dónde vive su IA; en modo local/on-premise los datos no salen de la empresa ni quedan bajo leyes extranjeras.'],
        ['Trazabilidad', 'sabes quién hizo qué, cuándo y con qué dato.'],
        ['1 a 3 semanas', 'para dejar activo un caso acotado (4 a 8 semanas un piloto de empresa).'],
      ],
    },
  ],
  frases: [
    '"Más que un chatbot: tu aliado de automatización con IA."',
    '"Cada mensaje sin responder es una venta que se va."',
    '"El cupo / la mesa / el lead se lo lleva quien responde primero."',
    '"No reemplazamos lo que ya tienes: lo integramos."',
    '"La idea es que se pague solo, no que firmes por firmar."',
    '"No entregamos y desaparecemos: monitoreamos, ajustamos y sostenemos."',
  ],
};
