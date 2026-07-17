/* ============================================================
   Academia SinPiloto — Mini-quiz de comprensión
   Aprueba con >= 70% para desbloquear el simulador.
   Cada pregunta trae explicación tras responder.
   ============================================================ */
window.SP = window.SP || {};

SP.quiz = {
  passRatio: 0.7,
  questions: [
    {
      q: '¿Cuál es la diferencia clave entre un chatbot tradicional y un agente de IA?',
      options: [
        { t: 'El agente de IA entiende lenguaje natural, conversa y ejecuta acciones; el chatbot solo sigue un árbol de opciones fijas.', ok: true },
        { t: 'Ninguna: son dos nombres para lo mismo.', ok: false },
        { t: 'El chatbot es más avanzado porque responde más rápido.', ok: false },
      ],
      explain: 'El chatbot es un contestador de árbol rígido. El agente entiende, razona y <b>ejecuta</b> (agenda, consulta, actualiza el CRM). Vendes algo superior a "un bot tonto".',
    },
    {
      q: 'Un cliente pregunta: "¿Y si la IA se inventa cosas?". ¿Qué tecnología usamos para que responda con información real de la empresa?',
      options: [
        { t: 'RAG: la IA responde usando los documentos y datos reales del negocio.', ok: true },
        { t: 'Un ERP más grande.', ok: false },
        { t: 'La WhatsApp Business App gratuita.', ok: false },
      ],
      explain: 'RAG ancla las respuestas a los documentos reales (manuales, políticas, catálogos). Es el corazón de la gestión del conocimiento y tu respuesta contra la desconfianza.',
    },
    {
      q: '¿Qué es una "alucinación" de la IA y cómo la controlamos?',
      options: [
        { t: 'Cuando inventa algo falso que suena convincente; la controlamos con RAG y con límites + escalado a un humano.', ok: true },
        { t: 'Cuando la IA se apaga sola; se arregla reiniciando.', ok: false },
        { t: 'Cuando responde demasiado rápido; se controla bajando la velocidad.', ok: false },
      ],
      explain: 'La alucinación es una respuesta falsa pero convincente. Se evita anclando a datos reales (RAG) y con supervisión humana ante la duda.',
    },
    {
      q: '¿Para qué sirve un CRM y qué hacemos con él?',
      options: [
        { t: 'Es donde la empresa gestiona clientes y ventas; conectamos el agente para que cada cliente quede registrado y con seguimiento automático.', ok: true },
        { t: 'Es el inventario de productos; lo reemplazamos por el nuestro.', ok: false },
        { t: 'Es un tipo de chatbot que solo sirve para empresas grandes.', ok: false },
      ],
      explain: 'El CRM guarda contactos, seguimientos y la etapa de cada negocio. Nos integramos con él (no lo reemplazamos) para automatizar el seguimiento.',
    },
    {
      q: 'Un cliente dice: "¿En qué se diferencia esto de ChatGPT?". ¿Cuál es la mejor respuesta?',
      options: [
        { t: 'ChatGPT no conoce tu negocio ni se conecta a tu WhatsApp/agenda/CRM ni ejecuta acciones; nosotros lo integramos con tus datos y procesos.', ok: true },
        { t: 'Es exactamente ChatGPT pero con otro nombre.', ok: false },
        { t: 'ChatGPT es mejor, pero el nuestro es más barato.', ok: false },
      ],
      explain: 'La diferencia es integración + datos del negocio + ejecución de acciones. No vendemos una IA genérica: vendemos una que vive dentro de la operación del cliente.',
    },
    {
      q: '¿Por qué decimos que "el bot es la puerta de entrada, no el destino" (land & expand)?',
      options: [
        { t: 'Porque entramos resolviendo un dolor concreto y luego crecemos con integraciones, automatización y RAG; no vendemos una herramienta suelta.', ok: true },
        { t: 'Porque el bot solo funciona la primera semana y luego hay que cambiarlo.', ok: false },
        { t: 'Porque siempre hay que vender todo el paquete completo desde el primer día.', ok: false },
      ],
      explain: 'Somos un aliado, no una herramienta suelta. Entramos con una victoria concreta y escalamos escuchando el siguiente dolor. Ese acompañamiento nos diferencia.',
    },
  ],
};
