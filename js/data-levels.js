/* ============================================================
   Academia SinPiloto — Los 10 niveles del Simulador
   Cada nivel = una reunión con un cliente-personaje.
   turns[].options: quality = 'best' (óptima) | 'weak' (tentadora pero floja) | 'bad' (mala)
   El motor ALEATORIZA el orden de las opciones en cada turno.
   {name} se reemplaza por el nombre del jugador.
   ============================================================ */
window.SP = window.SP || {};

SP.levels = [
  /* ---------- NIVEL 1 — Julio (restaurante) ---------- */
  {
    id: 1, name: 'Julio', avatar: '🧔', biz: 'La Parrilla de Julio', role: 'Dueño · Restaurante',
    segment: 'pyme', startPatience: 58, timePerTurn: 20, passRatio: 0.7,
    intro: 'Ocupado y algo escéptico. Te da 5 minutos entre el almuerzo y la cena.',
    tip: 'Entiende el dolor ANTES de cotizar. Nunca sueltes un precio al aire: reencuadra al costo de no responder. En hora pico, cada mensaje sin contestar es una mesa o un domicilio que se va; el agente responde en menos de 30 s, 24/7.',
    turns: [
      { who: 'Julio', text: 'Hola {name}, tengo 5 minutos. Me dijeron que hacen unos bots. No sé si eso sirve para un restaurante.',
        options: [
          { quality: 'best', t: 'Antes de venderte nada: un viernes a las 8 p.m., ¿quién responde los mensajes mientras la cocina está a tope?', explain: 'Perfecto: primero entiendes el dolor real. Vender empieza por escuchar, no por ofrecer producto.' },
          { quality: 'weak', t: 'Sí, hacemos bots de WhatsApp, te instalo uno de una.', explain: 'Suena resolutivo, pero vendes producto antes de entender el negocio. Cortas la conversación de valor.' },
          { quality: 'bad', t: 'Es lo último en IA, todo el mundo lo usa.', explain: 'Frase vacía de moda. No dice nada del negocio de Julio ni genera confianza.' },
        ] },
      { who: 'Julio', text: 'Uf... se nos acumulan. A veces contestamos al otro día y ya reservaron en otro lado.',
        options: [
          { quality: 'best', t: 'Eso resolvemos: un asistente que responde al instante, toma la reserva y contesta el menú 24/7, sin que tu equipo pare la cocina.', explain: 'Conectas el dolor con la solución en su lenguaje. Concreto y sin tecnicismos.' },
          { quality: 'weak', t: 'Te instalo el bot y listo, se acabó el problema.', explain: '"Y listo" promete de más y suena a herramienta suelta. Falta explicar el valor concreto.' },
          { quality: 'bad', t: 'Deberías contratar más meseros para que contesten.', explain: 'Le propones gastar más y no resuelves nada. No es tu producto ni su necesidad.' },
        ] },
      { who: 'Julio', text: '¿Y eso cuánto cuesta? No tengo para tecnología cara.',
        options: [
          { quality: 'best', t: 'Depende de lo que necesites, no quiero darte un número al aire. ¿Cuántas reservas perdiste el mes pasado por no responder? Eso te recupera. El diagnóstico es gratis.', explain: 'Reencuadras al costo de NO hacerlo y ofreces el diagnóstico gratis. Nunca cotizas sin entender.' },
          { quality: 'weak', t: 'No damos precios todavía, primero toca una reunión larga.', explain: 'Evasivo y burocrático. No reencuadras el valor y lo dejas con la duda intacta.' },
          { quality: 'bad', t: 'Cuesta $800.000, pero te hago descuento.', explain: 'Soltaste una cifra al aire sin entender el caso. Anclas en precio y pierdes la venta de valor.' },
        ] },
      { who: 'Julio', text: 'A mis clientes les gusta que los atienda una persona, no un robot frío.',
        options: [
          { quality: 'best', t: 'Por eso lo configuramos con el tono de tu marca; responde al instante y cuando algo necesita un humano, le pasa la conversación a tu equipo. Peor es dejarlo esperando.', explain: 'Reencuadras: no reemplaza, potencia. Y lo que el cliente valora es la respuesta inmediata.' },
          { quality: 'weak', t: 'La gente ya se acostumbró a los bots, no te preocupes.', explain: 'Minimiza la objeción sin resolverla. No explica el tono de marca ni el escalado a humano.' },
          { quality: 'bad', t: 'Tranquilo, se nota tan natural que tus clientes ni se darán cuenta de que es un bot.', explain: 'Prometer que "nadie lo notará" es arriesgado: si un cliente lo descubre, pierdes credibilidad. Mejor ser transparente y vender el valor: respuesta al instante y escalado a un humano cuando hace falta.' },
        ] },
      { who: 'Julio', text: '¿Es complicado de montar? Yo de tecnología, nada.',
        options: [
          { quality: 'best', t: 'Cero. Nosotros lo montamos por ti, tú no tocas nada técnico. Somos tu aliado, no un software que te dejan solo.', explain: 'Le quitas el miedo técnico y posicionas el diferencial: aliado, no herramienta.' },
          { quality: 'weak', t: 'Te mando un manual y tú lo vas configurando con calma.', explain: 'Le pasas la carga técnica al cliente. Justo lo que teme; contradice el valor de aliado.' },
          { quality: 'bad', t: 'Te dejamos una capacitación y tú mismo lo vas configurando, es intuitivo.', explain: 'Suena servicial, pero le devuelves la carga técnica a alguien que dijo "de tecnología, nada". El diferencial es que NOSOTROS lo montamos por él.' },
        ] },
      { who: 'Julio', text: 'Igual yo ya vendo por Rappi y por Instagram. ¿Para qué quiero otra cosa?',
        options: [
          { quality: 'best', t: 'No es otra cosa: el mismo asistente te atiende WhatsApp e Instagram, toma el pedido directo y así te ahorras la comisión que Rappi te cobra por los domicilios que podrías atender tú.', explain: 'Conectas con su margen real (las apps cobran 20-30% por pedido) y unificas sus canales en un cerebro, en vez de sumar otra herramienta suelta.' },
          { quality: 'weak', t: 'Deja Rappi e Instagram y véndelo todo por WhatsApp conmigo.', explain: 'Pedirle abandonar canales que ya le venden es agresivo y arriesgado. El agente se suma a lo que tiene, no lo obliga a cortar.' },
          { quality: 'bad', t: 'Entre más canales tengas mejor, no importa cómo los manejes.', explain: 'Vago y sin criterio. No demuestra que entiendes su operación ni le cuidas el margen.' },
        ] },
      { who: 'Julio', curveball: true, text: '¿Y si se equivoca y despacha un pedido mal? Eso me cuesta plata y una mala reseña.',
        options: [
          { quality: 'best', t: 'Por eso confirma el pedido y repite la dirección con el cliente antes de cerrarlo; y si algo se sale del libreto, te lo pasa a ti. Comete menos errores que tu equipo con el afán de la hora pico.', explain: 'Reconoces el riesgo real (un error = reseña mala) y das control: confirmación + escalado. Lo comparas con el error humano del pico, que él ya sufre.' },
          { quality: 'weak', t: 'Tranquilo, la IA es tan precisa que casi nunca se equivoca.', explain: '"Casi nunca" no da control. El dueño quiere el mecanismo (confirmar, repetir, escalar), no una promesa.' },
          { quality: 'bad', t: 'Si algo sale mal, el cliente reclama y lo arreglas después.', explain: 'Suena descuidado con su reputación. Le confirmas el miedo en vez de resolverlo.' },
        ] },
      { who: 'Julio', text: 'En temporada baja tengo pocas mesas. ¿Igual me sirve pagar esto?',
        options: [
          { quality: 'best', t: 'Ahí es cuando más peleas cada cliente: el asistente reactiva a los que ya te compraron con una promo y te llena mesas los días flojos. Trabaja para ti también en la baja, no solo en el pico.', explain: 'Reencuadras el costo: en temporada baja el activo trabaja MÁS (reactivación y recompra). Abres la ruta hacia fidelización.' },
          { quality: 'weak', t: 'En temporada baja lo apagas y ya, no pagas de más.', explain: 'Desperdicias el mayor valor: en la baja es cuando más necesita recuperar clientes. Subvendes la solución.' },
          { quality: 'bad', t: 'Igual el mes se paga completo, con mesas o sin mesas.', explain: 'Respuesta fría que ancla en costo. No muestra el valor que genera justo en la temporada baja.' },
        ] },
      { who: 'Julio', close: true, text: 'Me interesa. ¿Qué sigue?',
        options: [
          { quality: 'best', t: 'Agendemos el diagnóstico gratis esta semana; veo cómo atienden hoy y te llevo una propuesta a tu medida. ¿El jueves te sirve?', explain: '¡CIERRE! Propones el siguiente paso concreto, gratis y con fecha. Así se cierra.' },
          { quality: 'weak', t: 'Piénsalo con calma y cuando quieras me escribes.', explain: 'Dejas el cierre en sus manos y enfrías el interés. Un buen comercial propone el paso.' },
          { quality: 'bad', t: 'Te paso la factura y arrancamos mañana mismo.', explain: 'Te saltas el diagnóstico y presionas con dinero. Rompe la confianza que construiste.' },
        ] },
    ],
  },

  /* ---------- NIVEL 2 — Dra. Marcela (clínica dental) ---------- */
  {
    id: 2, name: 'Dra. Marcela', avatar: '👩‍⚕️', biz: 'Clínica Dental Sonrisa', role: 'Odontóloga · Dueña',
    segment: 'pyme', startPatience: 56, timePerTurn: 20, passRatio: 0.7,
    intro: 'Profesional y cuidadosa con la imagen de su clínica. Le preocupa la experiencia del paciente.',
    tip: 'Ante "¿y si responde mal?", tu respuesta es: se entrena con SU info, ella aprueba, tiene límites y escala a un humano. La confirmación activa (recordatorio 48 h + 24 h) baja las inasistencias hasta −40% y sube la ocupación de agenda (+22%). Empezar con un piloto controlado tranquiliza.',
    turns: [
      { who: 'Dra. Marcela', text: 'Hola {name}. Me interesa, pero mi mayor miedo es que la IA le responda mal a un paciente y dañe la reputación de la clínica.',
        options: [
          { quality: 'best', t: 'Miedo válido. Se entrena solo con TU información, tú apruebas las respuestas, tiene límites claros y escala a una persona cuando hay duda. Y arrancamos con un piloto controlado.', explain: 'Atacas el miedo de frente con control: su info, su aprobación, límites, escalado y piloto. Así se genera confianza.' },
          { quality: 'weak', t: 'Tranquila, la IA hoy es muy avanzada y casi nunca falla.', explain: '"Casi nunca falla" no da control real. Minimiza el miedo en vez de resolverlo con mecanismos concretos.' },
          { quality: 'bad', t: 'Te garantizo que no va a cometer ni un error con tus pacientes.', explain: 'Garantizar cero errores es una promesa que no puedes sostener y te deja expuesta. Da control real: se entrena con su info, ella aprueba, tiene límites y escala a un humano.' },
        ] },
      { who: 'Dra. Marcela', text: 'Bien. ¿Y qué haría exactamente en mi clínica día a día?',
        options: [
          { quality: 'best', t: 'Responde al instante, agenda citas según tu disponibilidad real y manda recordatorios para bajar las inasistencias. Todo por WhatsApp, sin que tu recepción pare.', explain: 'Concreto y en su lenguaje: agenda, recordatorios, menos inasistencias. Un dolor real de las clínicas.' },
          { quality: 'weak', t: 'Automatiza procesos con IA de última generación e integra tus sistemas.', explain: 'Demasiado técnico y genérico. No aterriza en el día a día de la clínica.' },
          { quality: 'bad', t: 'Lo que tú quieras, hace de todo.', explain: 'Vago y sin foco. No demuestra que entiendes su operación.' },
        ] },
      { who: 'Dra. Marcela', text: 'Es que ya tengo una recepcionista que atiende el teléfono y el WhatsApp.',
        options: [
          { quality: 'best', t: 'Perfecto, no la reemplaza: la potencia. El agente atiende 24/7 lo repetitivo y le pasa a ella lo importante, para que dedique su tiempo al paciente que está en la silla.', explain: 'Reencuadras: potencia al equipo, no lo reemplaza. Liberas a la recepcionista de lo repetitivo.' },
          { quality: 'weak', t: 'Con esto podrías ahorrarte el sueldo de la recepcionista.', explain: 'Tentador por el "ahorro", pero vender despidos genera rechazo y miedo. No es el enfoque SinPiloto.' },
          { quality: 'bad', t: 'Así dejas de depender de que tu recepcionista esté disponible.', explain: 'Plantearlo como "dejar de depender" de su empleada la pone a la defensiva. El mensaje ganador es potenciar al equipo, no restarle valor.' },
        ] },
      { who: 'Dra. Marcela', text: 'Entiendo. ¿Y el costo? Manejo un presupuesto ajustado.',
        options: [
          { quality: 'best', t: 'Depende de lo que necesites, prefiero no darte un número al aire. ¿Cuántos pacientes no vuelven porque no cuadraron cita a tiempo, o cuántas citas se caen por olvido? Eso es lo que recuperas. El diagnóstico es gratis.', explain: 'Reencuadras al costo de las inasistencias y citas perdidas. Diagnóstico gratis. Nunca cotizas sin entender.' },
          { quality: 'weak', t: 'Tenemos planes desde un precio muy accesible, no te preocupes.', explain: '"Muy accesible" sin datos no reencuadra el valor y anticipa una negociación de precio.' },
          { quality: 'bad', t: 'Son $600.000 mensuales fijos.', explain: 'Cifra al aire sin diagnóstico. Anclas en precio y pierdes la conversación de valor.' },
        ] },
      { who: 'Dra. Marcela', curveball: true, text: 'Son datos de salud de mis pacientes, eso es muy delicado. ¿Cómo los protegen?',
        options: [
          { quality: 'best', t: 'Con permisos y control de acceso, sin compartir la información, y te explicamos dónde vive; cumplimos la ley de protección de datos. La historia clínica se maneja con la misma seriedad que en tu consultorio.', explain: 'Datos de salud = objeción de confianza. Respondes con mecanismos concretos (acceso, no se comparte, cumplimiento) y lo aterrizas a su mundo.' },
          { quality: 'weak', t: 'Tranquila, todo se guarda seguro, nunca ha pasado nada.', explain: 'Minimiza sin explicar el cómo. Con datos de salud, la profesional quiere mecanismos, no promesas.' },
          { quality: 'bad', t: 'Eso lo maneja el sistema solo, no te preocupes por eso.', explain: 'Evasivo ante datos sensibles: una bandera roja para una odontóloga responsable.' },
        ] },
      { who: 'Dra. Marcela', text: 'Muchos de mis pacientes son mayores. ¿Ellos sí van a usar esto?',
        options: [
          { quality: 'best', t: 'Los que ya te escriben por WhatsApp lo usan sin darse cuenta, es una conversación normal; y a quien prefiere llamar, tu recepción lo sigue atendiendo. No obligas a nadie, sumas un canal.', explain: 'No niegas su realidad; segmentas: cubre a quien ya escribe y deja intacto el teléfono. Sumar, no forzar.' },
          { quality: 'weak', t: 'Hoy todo el mundo usa WhatsApp, hasta los mayores.', explain: 'Generalizas y contradices su experiencia. Mejor reconocer y segmentar.' },
          { quality: 'bad', t: 'Los que no usen WhatsApp que aprendan, es lo moderno.', explain: 'Descalifica a sus pacientes. Genera rechazo en alguien que cuida su relación con ellos.' },
        ] },
      { who: 'Dra. Marcela', text: 'Lo que más me duele son las ortodoncias y los implantes que quedan a medias y no vuelven.',
        options: [
          { quality: 'best', t: 'Eso es justo lo que recupera: el asistente hace seguimiento a los tratamientos incompletos y agenda el control, sin que tu recepción persiga a cada paciente. Cada uno que vuelve es un tratamiento de alto valor recuperado.', explain: 'Vas al dinero grande de una clínica (tratamientos de alto valor abandonados). Reactivación automática = ingresos recuperados.' },
          { quality: 'weak', t: 'Podrías llamar tú a esos pacientes uno por uno.', explain: 'Le devuelves el trabajo manual que no hace por falta de tiempo. La automatización es el punto.' },
          { quality: 'bad', t: 'Si no volvieron es porque no querían, déjalos ir.', explain: 'Renuncias a ingresos recuperables. Un mal reflejo comercial.' },
        ] },
      { who: 'Dra. Marcela', close: true, text: 'Me gusta el enfoque. ¿Cómo empezaríamos sin arriesgar la operación?',
        options: [
          { quality: 'best', t: 'Con un diagnóstico gratis: entiendo cómo agendan hoy, configuramos el agente con tu info y lo probamos en un piloto que tú apruebas antes de salir en vivo. ¿Te agendo esta semana?', explain: '¡CIERRE! Piloto controlado + diagnóstico gratis + fecha. Bajo riesgo, justo lo que ella pedía.' },
          { quality: 'weak', t: 'Te mando la info por correo y me dices si te animas.', explain: 'Enfrías un cierre que estaba listo. Ella pidió empezar; propón el paso concreto.' },
          { quality: 'bad', t: 'Firmamos el contrato y en una semana está funcionando en vivo.', explain: 'Saltas el piloto que ella quería y presionas con contrato. Reactivas su miedo inicial.' },
        ] },
    ],
  },

  /* ---------- NIVEL 3 — Andrés (inmobiliaria) ---------- */
  {
    id: 3, name: 'Andrés', avatar: '🧑‍💼', biz: 'Inmobiliaria Andrés & Co.', role: 'Agente inmobiliario',
    segment: 'pyme', startPatience: 54, timePerTurn: 19, passRatio: 0.7,
    intro: 'Comercial nato, maneja muchos leads y se le escapan. Cree que ya sabe de tecnología.',
    tip: 'La diferencia con ChatGPT es integración + datos del negocio + ejecución. El agente no reemplaza al asesor: le entrega leads ya calificados. Dato clave: responder en los primeros 5 minutos hace 21x más probable convertir el lead (MIT).',
    turns: [
      { who: 'Andrés', text: 'Hola {name}. Sinceramente, ¿en qué se diferencia esto de ChatGPT? Yo ya uso ChatGPT para escribir mis anuncios.',
        options: [
          { quality: 'best', t: 'ChatGPT no conoce tus inmuebles, no se conecta a tu WhatsApp ni a tu CRM y no ejecuta acciones. Lo nuestro se integra con tus datos: califica al lead, lo registra y te lo entrega listo.', explain: 'Diferencia clara: integración + datos + ejecución. ChatGPT es genérico; esto vive dentro de tu operación.' },
          { quality: 'weak', t: 'Es como ChatGPT pero mejorado y más profesional.', explain: 'Tentador por simple, pero no explica el verdadero diferencial. Lo dejas creyendo que es "lo mismo".' },
          { quality: 'bad', t: 'Olvídate de ChatGPT, lo nuestro juega en otra liga.', explain: 'Descalificar algo que él ya usa y valora suena soberbio y vacío. El diferencial real es integración con sus datos/WhatsApp/CRM y ejecución de acciones, no "ser mejor".' },
        ] },
      { who: 'Andrés', text: 'Ok, eso tiene sentido. Pero mis clientes quieren hablar con el asesor, no con una máquina, es una compra grande.',
        options: [
          { quality: 'best', t: 'Exacto, y por eso el agente no cierra la venta: filtra y califica al que escribe a medianoche, responde lo básico al instante y te pasa el lead caliente con todo el contexto para que TÚ cierres.', explain: 'Reencuadras: el agente no reemplaza al asesor, le entrega leads calificados y con contexto. Le das más ventas, no menos.' },
          { quality: 'weak', t: 'Igual la gente ya prefiere los bots hoy en día.', explain: 'Falso y descontextualizado en una compra grande. No resuelve la objeción real.' },
          { quality: 'bad', t: 'Con esto hasta podrías atender más leads con menos asesores.', explain: 'Insinuar recortar asesores lo asusta y compite con él. El agente le entrega leads ya calificados para que ÉL cierre: le das más ventas, no menos gente.' },
        ] },
      { who: 'Andrés', text: 'Se me escapan leads los fines de semana, cuando estoy en visitas y no puedo contestar.',
        options: [
          { quality: 'best', t: 'Ese es el punto: el agente atiende 24/7, califica (presupuesto, zona, tipo de inmueble) y te deja el lead listo en tu CRM para el lunes. Ninguno se enfría por esperar.', explain: 'Conectas el dolor con la solución y muestras la ruta: CRM + calificación + seguimiento. Land & expand natural.' },
          { quality: 'weak', t: 'Con el bot ya no se te escapa ninguno, es infalible.', explain: '"Infalible" promete de más. Concreta el valor sin exagerar.' },
          { quality: 'bad', t: 'Con nuestra app tú mismo respondes desde el celular cuando puedas.', explain: 'Le devuelves el trabajo manual que quiere quitarse. El punto es que el agente atiende 24/7 y le deja el lead calificado, sin que él esté pegado al teléfono.' },
        ] },
      { who: 'Andrés', text: 'Todo lo mío está en un Excel gigante. ¿Eso sirve o toca empezar de cero?',
        options: [
          { quality: 'best', t: 'Sirve como punto de partida. Podemos ordenar esos datos y conectarlos, o migrarlos a un CRM para que cada lead quede registrado con seguimiento automático. Lo vemos en el diagnóstico.', explain: 'Bien: sin datos organizados no hay buena IA. Ordenar/conectar datos es un primer paso de valor, y abres la ruta al CRM.' },
          { quality: 'weak', t: 'El Excel no sirve, hay que botarlo y empezar todo de nuevo.', explain: 'Descartar su trabajo lo espanta. Se puede aprovechar como base; no exageres el esfuerzo.' },
          { quality: 'bad', t: 'No te preocupes por el orden, la IA se arregla con lo que sea.', explain: 'Falso: sin datos organizados no hay buena IA. Prometer que "se arregla con cualquier cosa" crea expectativas que después no se cumplen.' },
        ] },
      { who: 'Andrés', text: 'Mis leads me llegan de los portales y de Facebook, ya me entran solos. ¿Qué me cambia?',
        options: [
          { quality: 'best', t: 'Que te entren no es el problema; el problema es contestarlos en minutos. El agente responde al instante, los califica por zona y presupuesto, y te pasa solo los serios. La mitad de la conversión se pierde si no respondes rápido.', explain: 'Reencuadras: el cuello de botella no es generar leads, es la velocidad de respuesta (5 min, MIT). Calificar = menos tiempo perdido.' },
          { quality: 'weak', t: 'Con nosotros te van a llegar muchos más leads todavía.', explain: 'No es tu promesa (no generas los leads): prometes de más. El valor es responder y calificar los que ya llegan.' },
          { quality: 'bad', t: 'Los portales no sirven, cámbiate solo a nuestro sistema.', explain: 'Descalificas su fuente principal de leads sin sustento. Pierdes credibilidad.' },
        ] },
      { who: 'Andrés', text: 'Pero un bot no puede llevar a la gente a ver el apartamento.',
        options: [
          { quality: 'best', t: 'Cierto, y no busca hacerlo: filtra, resuelve dudas de precio y requisitos, y agenda la visita en tu calendario para que TÚ hagas lo que sabes: mostrar y cerrar. Llegas a la cita con el lead ya calificado.', explain: 'Reconoces el límite real y reencuadras: el agente prepara la visita, el asesor cierra. Le quitas lo repetitivo, no su trabajo de valor.' },
          { quality: 'weak', t: 'Con fotos y videos el bot casi que muestra el inmueble solo.', explain: 'Exageras la capacidad. Mejor ser honesto: agenda la visita, no la reemplaza.' },
          { quality: 'bad', t: 'La gente ya casi ni visita, compran por internet.', explain: 'Falso en una compra grande como vivienda. Te desconecta de su realidad.' },
        ] },
      { who: 'Andrés', text: 'Y después de la visita viene el papeleo: documentos, codeudor, estudio... eso es un dolor.',
        options: [
          { quality: 'best', t: 'Eso también se automatiza: el agente le manda al interesado la lista de documentos, los recibe ordenados y te avisa qué falta, para que el estudio y la firma no se retrasen. Menos negocios que se caen por demoras.', explain: 'Muestras la ruta de expansión (gestión documental) con un dolor real: demoras que cuestan comisión/canon.' },
          { quality: 'weak', t: 'El papeleo mejor hazlo tú, es muy delicado para un bot.', explain: 'Descartas una expansión valiosa. El agente recolecta y organiza; tú revisas y firmas.' },
          { quality: 'bad', t: 'El papeleo es rápido, no es para tanto.', explain: 'Minimizas un dolor real que él acaba de nombrar. No conectas.' },
        ] },
      { who: 'Andrés', close: true, text: 'Me convenciste. ¿Cuál es el siguiente paso?',
        options: [
          { quality: 'best', t: 'Un diagnóstico gratis: reviso cómo llegan y gestionas tus leads hoy y te llevo una propuesta con el agente y la conexión a tu CRM. ¿Te va bien el miércoles?', explain: '¡CIERRE! Paso concreto, gratis, con fecha y mostrando la ruta de expansión (CRM). Impecable.' },
          { quality: 'weak', t: 'Cuando tengas un rato libre me escribes y lo vemos.', explain: 'Dejas el cierre en el aire justo cuando estaba listo. Propón tú el paso.' },
          { quality: 'bad', t: 'Perfecto, te mando el contrato hoy mismo.', explain: 'Saltas el diagnóstico. Presionar con contrato enfría la confianza.' },
        ] },
    ],
  },

  /* ---------- NIVEL 4 — Valentina (spa / estética) ---------- */
  {
    id: 4, name: 'Valentina', avatar: '💆‍♀️', biz: 'Spa Valentina', role: 'Dueña · Estética y Spa',
    segment: 'pyme', startPatience: 52, timePerTurn: 18, passRatio: 0.7,
    intro: 'Ya la quemó un mal bot y está a la defensiva. Cuida mucho la experiencia premium de su spa.',
    tip: 'Los bots viejos eran árboles rígidos; esto es un agente que entiende y conversa, con acompañamiento. Diferénciate del mal recuerdo, no lo minimices. En estética/spa la confirmación activa baja inasistencias (−24%) y la renovación oportuna sube la recompra de paquetes (+24%): "una conversación, dos ingresos".',
    turns: [
      { who: 'Valentina', text: 'Hola {name}. Te soy honesta: ya probé un chatbot y fue un desastre, respondía cualquier cosa y mis clientas se quejaron.',
        options: [
          { quality: 'best', t: 'Te entiendo, y esos casos son comunes. Eso era un bot rígido de árbol de opciones; esto es un agente de IA que entiende y conversa natural, entrenado con tu info y acompañado por nosotros, no te lo dejamos solo.', explain: 'Diferencias el producto (agente vs bot rígido) y sumas el acompañamiento. Validas su mala experiencia sin minimizarla.' },
          { quality: 'weak', t: 'Ese bot seguro estaba mal hecho, el nuestro es mejor.', explain: 'Tentador pero flojo: "el nuestro es mejor" sin explicar por qué no cambia su percepción.' },
          { quality: 'bad', t: 'Todos los bots fallan un poco, es normal, te acostumbras.', explain: 'Le confirmas su peor miedo. Le das razones para NO comprar.' },
        ] },
      { who: 'Valentina', text: 'Mmm. ¿Y en qué se notaría la diferencia con mis clientas?',
        options: [
          { quality: 'best', t: 'Responde al instante y con el tono premium de tu marca, agenda según tu disponibilidad real y vende tus paquetes. Y si algo se sale del guion, le pasa la conversación a tu equipo.', explain: 'Aterrizas el valor en su marca premium: tono, agenda real, paquetes y escalado a humano. Justo su preocupación.' },
          { quality: 'weak', t: 'Se nota en que es mucho más inteligente que el anterior.', explain: 'Genérico. No demuestra cómo se traduce en la experiencia de sus clientas.' },
          { quality: 'bad', t: 'Tus clientas ni notarán que es un bot, es idéntico a un humano.', explain: 'Promesa exagerada y arriesgada. Si una clienta lo nota, quedas mal.' },
        ] },
      { who: 'Valentina', text: 'A veces me escriben a las 11 de la noche preguntando por precios y disponibilidad, y para el otro día ya reservaron en otro lado.',
        curveball: true,
        options: [
          { quality: 'best', t: 'Ese es justo el dinero que se te escapa. El agente responde a esa hora, muestra la disponibilidad real y deja la cita agendada. Recuperas reservas que hoy pierdes dormida.', explain: 'Conviertes su queja en el argumento de venta: recuperas ingresos que hoy pierdes por no responder de noche.' },
          { quality: 'weak', t: 'Deberías poner a alguien a contestar de noche entonces.', explain: 'Le propones más costo de personal en vez de tu solución. Desaprovechas el dolor.' },
          { quality: 'bad', t: 'Es normal, de noche nadie contesta, no te preocupes por eso.', explain: 'Normalizas la pérdida de dinero. Le quitas la razón para comprar.' },
        ] },
      { who: 'Valentina', text: 'Suena bien pero el presupuesto me preocupa, esto de tecnología suele ser caro.',
        options: [
          { quality: 'best', t: 'No quiero darte un número al aire. ¿Cuántas citas se te caen al mes por no responder a tiempo o de noche? Eso es lo que esto te recupera. Empezamos con un diagnóstico gratis y algo medible.', explain: 'Reencuadras al costo de no responder y ofreces diagnóstico gratis + algo medible. Nunca cotizas sin entender.' },
          { quality: 'weak', t: 'Es más barato de lo que crees, tenemos buenos precios.', explain: 'No reencuadra el valor; invita a regatear. Falta el diagnóstico.' },
          { quality: 'bad', t: 'Cuesta $1.200.000, pero vale cada peso.', explain: 'Cifra al aire sin diagnóstico. Anclas en precio con una clienta ya sensible al costo.' },
        ] },
      { who: 'Valentina', text: 'Mis clientas son exigentes, esperan un trato exclusivo, no una máquina.',
        options: [
          { quality: 'best', t: 'Por eso responde al instante con el tono premium de tu marca y, para lo personal, te lo pasa a ti. Lo exclusivo hoy es no dejarlas en visto tres horas.', explain: 'Reencuadras "exclusivo": la respuesta inmediata ES el lujo. Y el escalado a humano cuida el trato personal.' },
          { quality: 'weak', t: 'A las clientas de hoy no les molesta hablar con un bot.', explain: 'Minimiza su preocupación por la marca premium. Mejor mostrar tono de marca + escalado a humano.' },
          { quality: 'bad', t: 'Un asistente automático se ve más moderno y elegante igual.', explain: 'No responde el miedo real (perder el trato exclusivo). Suena a excusa.' },
        ] },
      { who: 'Valentina', text: 'Tengo varias especialistas con horarios distintos. ¿Eso lo puede manejar?',
        options: [
          { quality: 'best', t: 'Sí: agenda según la disponibilidad real de cada especialista y el servicio, sin choques ni dobles citas. Justo lo que hoy te toca cuadrar a mano.', explain: 'Conectas con un dolor operativo real del spa (agenda por profesional/servicio) y muestras integración con su disponibilidad.' },
          { quality: 'weak', t: 'Agenda todo en un solo calendario general y ya.', explain: 'Un calendario único genera choques entre especialistas. Subvaloras la complejidad de su operación.' },
          { quality: 'bad', t: 'Eso es muy complicado, mejor lo sigues haciendo tú a mano.', explain: 'Renuncias justo al dolor que más tiempo le quita. Mal reflejo.' },
        ] },
      { who: 'Valentina', text: 'Una cosa: mis clientas casi no me escriben por WhatsApp, a mí me llegan por Instagram, ahí es donde ven las fotos de los tratamientos. ¿Eso les sirve o solo hacen WhatsApp?',
        options: [
          { quality: 'best', t: 'El mismo agente atiende tu Instagram —los DM y hasta los comentarios— igual que WhatsApp o el chat de tu web. Es un solo cerebro: donde te escriban tus clientas, responde con tu tono y agenda. Arrancamos por Instagram, que es tu fuerte.', explain: 'Clave: nunca asumas WhatsApp. Reconoces SU canal (Instagram) y muestras que el agente es omnicanal, con un mismo cerebro que atiende donde el cliente ya está.' },
          { quality: 'weak', t: 'Nosotros trabajamos sobre todo WhatsApp, pero podrías pasar a tus clientas para allá.', explain: 'Le pides mover a sus clientas del canal que ya le funciona. El agente se suma a Instagram, no obliga a migrar. WhatsApp es lo más común, no lo único.' },
          { quality: 'bad', t: 'Instagram no es tan serio para vender, mejor te montamos WhatsApp que es lo que sirve.', explain: 'Descalificas su canal principal de ventas. Instagram es un canal válido donde SÍ integramos el agente. Pierdes credibilidad y su realidad.' },
        ] },
      { who: 'Valentina', text: 'Vendo paquetes y bonos, pero muchos se vencen sin que la clienta vuelva.',
        options: [
          { quality: 'best', t: 'Ese es dinero dormido: el asistente avisa antes de que venza el bono y ofrece renovarlo en el momento justo. Una conversación que agenda y, de paso, renueva.', explain: 'Vas a la recompra (con renovación oportuna sube ~+24%). Muestras la ruta hacia membresías y fidelización.' },
          { quality: 'weak', t: 'Podrías mandar tú un mensaje a cada clienta antes de que venza.', explain: 'Le devuelves el trabajo manual que no alcanza a hacer. La automatización es el valor.' },
          { quality: 'bad', t: 'Si no lo renuevan es porque no les interesa, no insistas.', explain: 'Renuncias a ingresos recurrentes recuperables. Mal criterio comercial.' },
        ] },
      { who: 'Valentina', close: true, text: 'Ok, me interesa pero no quiero otra mala experiencia. ¿Cómo lo hacemos seguro?',
        options: [
          { quality: 'best', t: 'Con un piloto controlado: configuramos el agente con tu info, lo pruebas tú primero, ajustamos el tono y solo sale en vivo cuando tú lo apruebes. Diagnóstico gratis esta semana, ¿te parece?', explain: '¡CIERRE! Piloto + tu aprobación + diagnóstico gratis. Le quitas el miedo a repetir el desastre. Cierre a su medida.' },
          { quality: 'weak', t: 'Confía en mí, esta vez sí va a funcionar bien.', explain: 'Le pides fe justo a quien ya la decepcionaron. Necesita mecanismos, no promesas.' },
          { quality: 'bad', t: 'Arranquemos ya y si algo sale mal lo arreglamos sobre la marcha.', explain: 'Le propones improvisar en vivo: exactamente lo que la quemó antes.' },
        ] },
    ],
  },

  /* ---------- NIVEL 5 — Camilo (tienda online) ---------- */
  {
    id: 5, name: 'Camilo', avatar: '🧑‍💻', biz: 'TiendaOnline Camilo', role: 'Fundador · E-commerce',
    segment: 'pyme', startPatience: 50, timePerTurn: 18, passRatio: 0.7,
    intro: 'Joven, analítico, mide todo con números. Le importan el ROI y la seguridad de datos de sus clientes.',
    tip: 'Con Camilo: diferénciate de ChatGPT (integración/datos/acción), habla de ROI concreto y ten lista la respuesta de seguridad. Dato: el 70% de los carritos se abandonan antes de pagar; recuperarlos por WhatsApp sube la conversión ~+20%.',
    turns: [
      { who: 'Camilo', text: 'Hola {name}. Mira, yo ya le pregunto cosas a ChatGPT. ¿En qué es distinto lo que ofrecen ustedes?',
        options: [
          { quality: 'best', t: 'ChatGPT no conoce tu catálogo, tu stock ni tus clientes, y no ejecuta nada. Lo nuestro se integra con tu tienda: confirma stock real, recupera carritos abandonados y registra la venta. Actúa, no solo responde.', explain: 'Diferencia clara y medible: integración con su tienda + acción (stock, carritos, ventas). Eso ChatGPT no lo hace.' },
          { quality: 'weak', t: 'Nosotros usamos una IA más potente que la de ChatGPT.', explain: 'Falso enfoque: no es "más potente", es que se integra y ejecuta. Lo dejas comparando modelos, no valor.' },
          { quality: 'bad', t: 'ChatGPT es un juguete, esto es cosa seria.', explain: 'Descalificar algo que él ya usa y valora resta credibilidad con un cliente analítico. Enfócate en integración + ejecución (stock, carritos, ventas), no en menospreciar.' },
        ] },
      { who: 'Camilo', text: 'Todo lo que hago lo mido. ¿Cuál sería el retorno real de meterle esto?',
        options: [
          { quality: 'best', t: 'Empezamos por lo medible: cuántos carritos abandonados recuperamos, cuánto sube la recompra y cuántas ventas se caen hoy por responder tarde. Definimos esos indicadores y solo escalamos si dan.', explain: 'Hablas ROI en su idioma: métricas concretas y "solo escalamos si da". Exactamente lo que un analítico quiere oír.' },
          { quality: 'weak', t: 'El retorno es enorme, vas a vender muchísimo más, te lo aseguro.', explain: 'A un analítico no le sirve "enorme" sin métricas. Suena a promesa vacía.' },
          { quality: 'bad', t: 'El ROI no se puede medir con estas cosas, es más cualitativo.', explain: 'Falso y le cierras la puerta a quien decide por números. Sí se mide.' },
        ] },
      { who: 'Camilo', text: 'Manejo datos de miles de clientes: nombres, direcciones, compras. ¿Eso queda seguro?',
        options: [
          { quality: 'best', t: 'Sí. Los datos se manejan con controles de acceso, no se comparten y te explicamos dónde viven; podemos trabajar en un ambiente controlado. La seguridad es parte del diseño, no un extra.', explain: 'Respuesta sólida de seguridad: controles de acceso, no se comparten, dónde viven, ambiente controlado. Genera confianza.' },
          { quality: 'weak', t: 'Sí, tranquilo, nunca ha pasado nada con los datos de nadie.', explain: 'Minimiza sin explicar los controles. Un cliente que mide datos quiere mecanismos concretos.' },
          { quality: 'bad', t: 'Eso lo revisamos después, primero probemos si vende.', explain: 'Aplazar la seguridad ante datos de miles de clientes es una bandera roja. Lo pierdes.' },
        ] },
      { who: 'Camilo', text: 'Bien. Y en día a día, ¿qué haría concretamente en mi operación?',
        options: [
          { quality: 'best', t: 'Atiende y vende por WhatsApp e Instagram, confirma stock, recupera carritos y dispara postventa y recompra. Y con dashboards ves ventas por canal y tus productos top en tiempo real.', explain: 'Muestras la ruta completa land & expand: multicanal, integración, automatización y dashboards. Visión de crecimiento.' },
          { quality: 'weak', t: 'Básicamente responde los mensajes por ti, eso es lo principal.', explain: 'Te quedas corto: solo "responder" subvende. Camilo busca impacto en ventas y datos.' },
          { quality: 'bad', t: 'Hace de todo, ni te imaginas la de cosas que puede hacer.', explain: 'Vago y sin foco. No demuestra que entiendes su e-commerce.' },
        ] },
      { who: 'Camilo', text: 'Yo ya vendo bien por Instagram con los mensajes directos. ¿Qué me suma?',
        options: [
          { quality: 'best', t: 'Que a las 11 p.m. o cuando estás despachando, alguien conteste al instante en Instagram Y WhatsApp con el mismo cerebro, confirme stock y cierre la venta. Hoy esos mensajes se te enfrían.', explain: 'Reconoces su canal y muestras el valor: multicanal + 24/7 + cierre. Ataca el "mensaje sin responder = venta perdida".' },
          { quality: 'weak', t: 'Instagram está bien, pero deberías mover todo a WhatsApp.', explain: 'No le pidas abandonar un canal que ya le vende. El agente atiende ambos con un mismo cerebro.' },
          { quality: 'bad', t: 'Con nosotros vas a vender el triple, te lo aseguro.', explain: 'Promesa vacía y sin datos. A un cliente que mide, le suena a humo.' },
        ] },
      { who: 'Camilo', text: 'Tengo mi tienda con el inventario en Shopify. ¿Se conecta o toca todo aparte?',
        options: [
          { quality: 'best', t: 'Se conecta: el agente consulta tu inventario real, así solo ofrece lo que hay y confirma la talla o el color antes de cerrar. Nada de vender algo agotado.', explain: 'Integración concreta (Shopify/inventario). El diferencial es que actúa con datos reales, no una isla aparte.' },
          { quality: 'weak', t: 'Le cargamos los productos a mano cada semana y listo.', explain: 'Cargar a mano no escala ni refleja el stock real. La integración evita vender agotados.' },
          { quality: 'bad', t: 'No importa el inventario, el bot vende y después ves si hay.', explain: 'Vender sin stock real genera cancelaciones y reclamos. Rompe la experiencia y la reseña.' },
        ] },
      { who: 'Camilo', text: 'Lo que más me quita tiempo son los "¿dónde va mi pedido?" y las devoluciones.',
        options: [
          { quality: 'best', t: 'Eso se automatiza: el agente da el estado del envío con la guía y guía la devolución paso a paso, y solo te escala los casos delicados con el contexto listo. Recuperas horas de soporte.', explain: 'Vas a su dolor operativo (postventa) con automatización + escalado con contexto. Ahorro de tiempo medible.' },
          { quality: 'weak', t: 'Esos mensajes contéstalos tú, son rápidos.', explain: 'Son muchos y repetitivos: justo lo que drena a su equipo. Automatizarlos es el punto.' },
          { quality: 'bad', t: 'Las devoluciones mejor ni las facilites, así devuelven menos.', explain: 'Poner trabas daña la experiencia y las reseñas. Mal consejo.' },
        ] },
      { who: 'Camilo', close: true, text: 'Me cuadra. ¿Cómo arrancamos con algo que pueda medir?',
        options: [
          { quality: 'best', t: 'Diagnóstico gratis: definimos 2 o 3 indicadores (carritos, recompra, tiempo de respuesta), montamos un piloto medible y decidimos con datos si escalamos. ¿Te agendo esta semana?', explain: '¡CIERRE! Piloto medible + indicadores + decisión por datos. Hablas su idioma de principio a fin.' },
          { quality: 'weak', t: 'Te paso una cotización y ahí decides.', explain: 'Saltas al precio sin piloto ni métricas. Pierdes el enfoque medible que a él le importa.' },
          { quality: 'bad', t: 'Confía y arrancamos completo, ya después medimos.', explain: 'Le pides fe a quien decide por datos. Empezar sin medir lo espanta.' },
        ] },
    ],
  },

  /* ---------- NIVEL 6 — Don Fernando (taller mecánico) ---------- */
  {
    id: 6, name: 'Don Fernando', avatar: '🧑‍🔧', biz: 'Taller Don Fernando', role: 'Dueño · Taller mecánico',
    segment: 'pyme', startPatience: 50, timePerTurn: 18, passRatio: 0.7,
    intro: 'De la vieja escuela, ocupado y desconfiado de la tecnología. Cree que sus clientes solo llaman.',
    tip: 'A "no soy de tecnología": nosotros lo montamos, él no toca nada. Y aunque llamen, cada vez más escriben por WhatsApp; el agente cubre lo que hoy se pierde, agenda sin saturar la línea y recuerda el mantenimiento (revisión técnico-mecánica). Responder rápido convierte 21x más leads (MIT).',
    turns: [
      { who: 'Don Fernando', text: 'Mire {name}, yo de tecnología no entiendo nada y no tengo tiempo para andar aprendiendo programas.',
        options: [
          { quality: 'best', t: 'Y no tiene que aprender nada. Nosotros lo montamos por usted y usted no toca nada técnico. Por eso somos un aliado, no un programa que le entregan y lo dejan solo.', explain: 'Le quitas el miedo técnico de raíz y posicionas el diferencial de aliado. Habla su lenguaje.' },
          { quality: 'weak', t: 'Es muy fácil, en dos días le agarra la mano al sistema.', explain: 'Le pides que aprenda algo, justo lo que no quiere. Contradice el valor de que tú lo montas.' },
          { quality: 'bad', t: 'Si no se moderniza, se va a quedar atrás en el mercado.', explain: 'Lo regañas y lo asustas. Genera rechazo, no confianza.' },
        ] },
      { who: 'Don Fernando', text: 'Además mis clientes me LLAMAN por teléfono, no andan escribiendo mensajitos.',
        options: [
          { quality: 'best', t: 'Muchos sí, pero cada vez más gente prefiere escribir por WhatsApp, sobre todo los más jóvenes o cuando están en el trabajo. Esos son los que hoy no le contestan y se van a otro taller. Ahí es donde esto le suma.', explain: 'Reconoces su realidad sin negarla y muestras el segmento que hoy pierde. Sumas, no reemplazas el teléfono.' },
          { quality: 'weak', t: 'El teléfono ya nadie lo usa, todo es por WhatsApp ahora.', explain: 'Contradices su experiencia de frente. Se pone a la defensiva.' },
          { quality: 'bad', t: 'Pues dígales a sus clientes que mejor le escriban.', explain: 'Le pides que cambie a sus clientes de años. Poco realista y descolocado.' },
        ] },
      { who: 'Don Fernando', text: 'Ajá, ¿y qué haría el aparato ese exactamente en mi taller?',
        options: [
          { quality: 'best', t: 'Responde por WhatsApp al instante, agenda las citas de revisión y le recuerda al cliente el mantenimiento por kilometraje o fecha. Usted sigue con las manos en el motor, sin parar a contestar.', explain: 'Concreto y en su mundo: agenda, recordatorios de mantenimiento. Le muestras que no le quita tiempo.' },
          { quality: 'weak', t: 'Automatiza sus procesos con inteligencia artificial de punta.', explain: 'Palabras que Don Fernando no entiende. Lo alejas en vez de aterrizar el valor.' },
          { quality: 'bad', t: 'Le maneja todo el taller, hasta la contabilidad si quiere.', explain: 'Prometes de más y sales de foco. Genera desconfianza en alguien ya escéptico.' },
        ] },
      { who: 'Don Fernando', text: 'No sé, no sé... esto suena a que me va a costar un ojo de la cara.',
        options: [
          { quality: 'best', t: 'No le voy a tirar un número al aire. ¿Cuántos clientes al mes no le contestan a tiempo y se van a otro taller? Eso es lo que recupera. Empezamos con un diagnóstico gratis, sin compromiso.', explain: 'Reencuadras al costo de no responder, con diagnóstico gratis. Nunca cotizas sin entender.' },
          { quality: 'weak', t: 'No es tan caro, hay planes para todos los bolsillos.', explain: 'No reencuadra el valor y anticipa el regateo. Falta el diagnóstico.' },
          { quality: 'bad', t: 'Son $500.000 al mes, pero se paga solo.', explain: 'Cifra al aire sin diagnóstico, a un cliente ya sensible al costo. Anclas mal.' },
        ] },
      { who: 'Don Fernando', text: 'La gente me escribe pidiendo el precio de un repuesto y a veces no alcanzo a responder.',
        options: [
          { quality: 'best', t: 'El asistente responde al instante el precio y la disponibilidad del repuesto según tu lista, y si no está, ofrece conseguirlo y le avisa. Cotiza dormido y no pierde esa venta.', explain: 'Conectas con un dolor real del taller (cotizaciones que se enfrían) y muestras respuesta con su lista de precios.' },
          { quality: 'weak', t: 'Que lo llamen y usted les dice el precio por teléfono.', explain: 'Vuelve al teléfono saturado que ya le falla. El agente responde al instante sin que él pare.' },
          { quality: 'bad', t: 'Deles un precio aproximado y después ajusta.', explain: 'Cotizar al aire genera desconfianza y reclamos. Mejor el precio real de su lista.' },
        ] },
      { who: 'Don Fernando', text: 'Los clientes vienen una vez y no vuelven hasta que se les daña algo.',
        options: [
          { quality: 'best', t: 'El asistente les recuerda el mantenimiento por kilometraje o fecha y la revisión técnico-mecánica, y les agenda la cita. Los hace volver antes de que se les dañe.', explain: 'Muestras la ruta land & expand (recordatorios de mantenimiento) con un dolor real: clientes que no regresan.' },
          { quality: 'weak', t: 'Apunte en un cuaderno cuándo les toca y los llama.', explain: 'Manual y no escala; por eso hoy no los hace volver. La automatización es el valor.' },
          { quality: 'bad', t: 'Si el carro no falla, para qué molestarlos.', explain: 'Renuncias a la recompra y al mantenimiento preventivo. Mal criterio de negocio.' },
        ] },
      { who: 'Don Fernando', text: 'Y llevo todo en papeles, cada carro que entra es un desorden.',
        options: [
          { quality: 'best', t: 'Podemos ordenar eso: el agente registra la orden de servicio y guarda el historial por vehículo, para que sepa qué se le hizo y qué sigue. Empezamos por ahí si quiere.', explain: 'Reconoces que sin datos ordenados no hay buena operación, y ofreces empezar por organizarlos (primer paso de valor).' },
          { quality: 'weak', t: 'El papel funciona, no lo cambie.', explain: 'El desorden que él mismo nombró le cuesta tiempo y errores. Ordenarlo es una mejora real.' },
          { quality: 'bad', t: 'La IA se acomoda a sus papeles como estén.', explain: 'Falso: sin datos organizados no hay buena automatización. Falsa expectativa.' },
        ] },
      { who: 'Don Fernando', close: true, text: 'Bueno... me dejó pensando. ¿Y ahora qué?',
        options: [
          { quality: 'best', t: 'Déjeme hacerle el diagnóstico gratis: veo cómo atiende hoy y le llevo una propuesta sencilla y a su medida. Yo me encargo de todo lo técnico. ¿Le sirve el viernes?', explain: '¡CIERRE! Diagnóstico gratis + "yo me encargo de lo técnico" + fecha. Le quitas la fricción que teme.' },
          { quality: 'weak', t: 'Piénselo con calma y cuando quiera me llama.', explain: 'Con un escéptico, "piénselo" mata el interés. Propón tú el paso concreto.' },
          { quality: 'bad', t: 'Le dejo el contrato y arrancamos el lunes.', explain: 'Presionas con contrato a alguien que apenas se abrió. Rompes la confianza.' },
        ] },
    ],
  },

  /* ---------- NIVEL 7 — Profe Lucía (academia) ---------- */
  {
    id: 7, name: 'Profe Lucía', avatar: '👩‍🏫', biz: 'Academia Saber', role: 'Directora · Academia',
    segment: 'pyme', startPatience: 50, timePerTurn: 17, passRatio: 0.7,
    intro: 'Cercana con su equipo y sus estudiantes. Le preocupa que su personal se sienta reemplazado.',
    tip: 'A "el personal se sentirá reemplazado": libera a la gente de lo repetitivo para lo valioso; no despides, potencias. Ante precio, reencuadra a cupos/matrículas perdidos. En educación, "el cupo se lo lleva quien responde primero" y el 90% valora una respuesta inmediata (HubSpot).',
    turns: [
      { who: 'Profe Lucía', text: 'Hola {name}. Me interesa, pero me preocupa que mi equipo sienta que lo voy a reemplazar por una máquina.',
        options: [
          { quality: 'best', t: 'Preocupación muy válida. El agente los libera de lo repetitivo —responder las mismas preguntas de inscripción cien veces— para que dediquen su tiempo a lo valioso: los estudiantes. No despides, potencias.', explain: 'Reencuadras: potencia al equipo liberándolo de lo repetitivo. Cuidas su relación con su gente. Enfoque SinPiloto puro.' },
          { quality: 'weak', t: 'Bueno, con esto podrías reducir un poco el personal administrativo.', explain: 'Tentador por el ahorro, pero es justo su miedo. Vender despidos rompe la venta.' },
          { quality: 'bad', t: 'Al final esas tareas repetitivas una máquina las hace mejor.', explain: 'Aunque sea cierto para lo repetitivo, dicho así confirma el miedo de que reemplazas a su gente. El mensaje es potenciar: liberarlos de lo repetitivo para lo valioso.' },
        ] },
      { who: 'Profe Lucía', text: 'Me gusta eso de "potenciar". ¿Y qué haría concretamente en época de matrículas?',
        options: [
          { quality: 'best', t: 'Responde al instante las dudas de inscripción y horarios, agenda entrevistas y manda recordatorios de pago de matrícula. En temporada alta, atiende el pico sin que tu equipo colapse.', explain: 'Aterrizas en su dolor estacional: el pico de matrículas. Concreto y en su lenguaje.' },
          { quality: 'weak', t: 'Automatiza la gestión académica con IA integrada.', explain: 'Genérico y técnico. No muestra el valor en su día a día.' },
          { quality: 'bad', t: 'Reemplaza toda la parte administrativa de la academia.', explain: '"Reemplaza" reactiva justo el miedo que acabas de calmar. Error grave.' },
        ] },
      { who: 'Profe Lucía', text: 'En temporada de matrículas se nos saturan los mensajes y perdemos aspirantes que no alcanzamos a contestar.',
        curveball: true,
        options: [
          { quality: 'best', t: 'Ese es el dolor exacto. El agente atiende a todos a la vez, sin colas, y ninguno se queda sin respuesta. Cada aspirante que hoy pierdes por saturación, lo recuperas.', explain: 'Conviertes la saturación en el argumento: atiende el pico completo, cero aspirantes perdidos. Directo al ROI.' },
          { quality: 'weak', t: 'Contrata más personal temporal para esas épocas.', explain: 'Le propones más costo en vez de tu solución. Desaprovechas el dolor.' },
          { quality: 'bad', t: 'Es normal perder algunos, no se puede atender a todos.', explain: 'Normalizas la pérdida de inscripciones (ingresos). Le quitas la razón de comprar.' },
        ] },
      { who: 'Profe Lucía', text: 'Entiendo el valor. ¿Y la inversión? Manejamos márgenes ajustados en educación.',
        options: [
          { quality: 'best', t: 'No quiero darte una cifra al aire. ¿Cuántos aspirantes se pierden por saturación en matrículas? Cada uno es una matrícula completa. Eso es lo que recuperas. El diagnóstico es gratis.', explain: 'Reencuadras al valor de una matrícula perdida, con diagnóstico gratis. Nunca cotizas sin entender.' },
          { quality: 'weak', t: 'Tenemos precios pensados para instituciones educativas.', explain: 'No reencuadra el valor; abre negociación de precio. Falta el diagnóstico.' },
          { quality: 'bad', t: 'Son $700.000 mensuales, es una ganga.', explain: 'Cifra al aire sin diagnóstico. Anclas en precio con márgenes ajustados.' },
        ] },
      { who: 'Profe Lucía', text: 'Los papás quieren hablar con una persona, es la educación de sus hijos.',
        options: [
          { quality: 'best', t: 'Y para lo importante hablan con tu equipo: el asistente resuelve al instante lo repetitivo (horarios, requisitos, fechas) y escala al humano lo delicado. Así tu gente atiende mejor a quien de verdad lo necesita.', explain: 'Reencuadras: el agente filtra lo repetitivo y deja el trato humano para lo que importa. No reemplaza, prioriza.' },
          { quality: 'weak', t: 'Los papás de hoy prefieren respuestas rápidas por WhatsApp.', explain: 'Minimiza su punto. Mejor mostrar el escalado a humano para lo delicado.' },
          { quality: 'bad', t: 'Con el bot te ahorras tener que atenderlos tanto.', explain: 'Suena a evitar a las familias: lo contrario a lo que valora una academia.' },
        ] },
      { who: 'Profe Lucía', text: 'Y el tema delicado es la cartera: cobrar pensiones sin espantar a las familias.',
        options: [
          { quality: 'best', t: 'El asistente manda recordatorios amables antes del vencimiento y da opciones de pago, sin que nadie tenga que hacer la llamada incómoda. Bajas la mora cuidando la relación.', explain: 'Vas a un dolor real (cartera) con tacto: recordatorios automáticos que reducen mora sin fricción humana.' },
          { quality: 'weak', t: 'Que la secretaria llame a cada acudiente que deba.', explain: 'La llamada incómoda es justo lo que nadie quiere hacer; por eso la mora crece. Automatizar con tacto es mejor.' },
          { quality: 'bad', t: 'A los que no paguen, córteles el cupo y ya.', explain: 'Medida agresiva que daña la relación y la reputación. Nada estratégico.' },
        ] },
      { who: 'Profe Lucía', text: 'En matrículas nos llueven mensajes y todo lo llevamos en otra plataforma académica.',
        options: [
          { quality: 'best', t: 'El asistente atiende ese pico sin que tu equipo colapse, y podemos conectarlo con tu plataforma para registrar al aspirante y no repetir datos. Cero cupos perdidos por saturación.', explain: 'Unes dos dolores: pico de matrículas + integración con su sistema. Muestras que no trabajan con datos sueltos.' },
          { quality: 'weak', t: 'En temporada de matrículas contrata más personal temporal.', explain: 'Más costo en vez de tu solución. El agente absorbe el pico.' },
          { quality: 'bad', t: 'Si se pierden algunos aspirantes en el pico, es normal.', explain: 'Cada aspirante es una matrícula (ingreso). Normalizar la pérdida es mal criterio.' },
        ] },
      { who: 'Profe Lucía', close: true, text: 'Me convenció. ¿Cómo damos el primer paso, cuidando a mi equipo?',
        options: [
          { quality: 'best', t: 'Con un diagnóstico gratis. Vemos tu proceso de inscripción, involucramos a tu equipo desde el inicio y montamos un piloto que ellos aprueban. Así lo adoptan porque les quita trabajo. ¿Te agendo esta semana?', explain: '¡CIERRE! Diagnóstico gratis + equipo involucrado + piloto. Cierras cuidando justo lo que a ella le importa.' },
          { quality: 'weak', t: 'Te mando la propuesta por correo y lo consultas con tu equipo.', explain: 'Enfrías un cierre listo y delegas la decisión. Propón el paso concreto.' },
          { quality: 'bad', t: 'Firmamos y lo implementamos sin avisarle al equipo, es sorpresa.', explain: 'Implementar a espaldas de su equipo es lo contrario a lo que ella pidió. Rompe todo.' },
        ] },
    ],
  },

  /* ---------- NIVEL 8 — Sergio (distribución / logística) ---------- */
  {
    id: 8, name: 'Sergio', avatar: '👨‍💼', biz: 'Distribuidora (≈120 empleados)', role: 'Director de Operaciones · EMPRESA',
    segment: 'empresa', startPatience: 44, timePerTurn: 14, passRatio: 0.8,
    intro: 'Analítico y escéptico: ya lo decepcionó un "proyecto de IA". Paciencia baja, poco tiempo. Aquí aparece el upsell a RAG.',
    tip: 'Con empresas: dale la razón en que muchos proyectos de IA fracasan —solo el 28% entrega ROI (Gartner)— por falta de acompañamiento. Define métricas base antes de tocar nada y mídelas después. No reemplazas su ERP: lo integras (SAP, etc.). Automatizar pedidos puede dar −50% de tiempo de proceso. RAG cita su fuente y avisa cuando no sabe.',
    turns: [
      { who: 'Sergio', text: 'Seré directo, {name}: ya intentamos algo de IA y no pasó nada. ¿Por qué debería creerles?',
        options: [
          { quality: 'best', t: 'Le doy la razón: la mayoría de proyectos de IA no dan ROI, pero no por la IA, sino porque venden una herramienta y dejan a la empresa sola. Empezamos por un proceso concreto, lo medimos, y solo escalamos si da resultados. ¿Cuál es el proceso que hoy más horas les consume?', explain: 'Validas su escepticismo (real: solo el 28% de proyectos de IA entrega ROI — Gartner), explicas el porqué del fracaso y propones evidencia medible definiendo métricas base. Y devuelves con una pregunta de diagnóstico.' },
          { quality: 'weak', t: 'Este año la IA ya está más madura, confíe en nosotros.', explain: 'Le pides fe a alguien que ya fue decepcionado. "Confíe" no es evidencia.' },
          { quality: 'bad', t: 'Porque nuestra IA es mejor que la que usaron antes.', explain: 'Sin argumento ni acompañamiento. Es justo lo que le vendieron la vez que falló.' },
        ] },
      { who: 'Sergio', text: 'El de pedidos, es enorme y manual. Pero me preocupa la seguridad: no puedo poner los datos de mis clientes en cualquier lado.',
        options: [
          { quality: 'best', t: 'Preocupación válida. Permisos y control de acceso desde el diseño, datos que no se comparten y cumplimiento de la Ley 1581, con trazabilidad completa: se sabe quién hizo qué, cuándo y con qué dato. Podemos empezar en un ambiente controlado.', explain: 'Respuesta de seguridad sólida y específica: Ley 1581, control de acceso, trazabilidad y ambiente controlado. Seguridad como parte del diseño.' },
          { quality: 'weak', t: 'Tranquilo, nunca pasa nada con los datos, es muy seguro.', explain: 'Minimizar sin mecanismos no calma a un Director de Operaciones. Necesita el "cómo".' },
          { quality: 'bad', t: 'Eso lo vemos después de firmar, primero lo importante.', explain: 'Aplazar la seguridad es una bandera roja en empresas. Lo pierdes.' },
        ] },
      { who: 'Sergio', text: '¿Se integra con nuestro ERP? Tenemos un sistema viejo y todo lo que promete "integrarse" luego no funciona.',
        options: [
          { quality: 'best', t: 'No reemplazamos su ERP, nos conectamos por las vías que ese sistema permita: si tiene API o forma de exportar datos, ahí enganchamos. Por eso el diagnóstico primero verifica qué expone su ERP, y arrancamos por un proceso acotado para probarlo sin arriesgar toda la operación.', explain: 'Honesto y experto: la integración depende de que el sistema PERMITA conectarse (API/exportación). No prometes "con todo": propones verificar qué se puede conectar. Eso da más confianza a un escéptico que una promesa total.' },
          { quality: 'weak', t: 'Seguro que sí, no se preocupe, se integra con todo.', explain: 'Promesa vacía y además falsa: solo nos integramos si el sistema tiene cómo conectarse (API/conector/exportar). A un sistema viejo hay que verificarle qué expone antes de prometer. A un escéptico esto le suena a lo de siempre.' },
          { quality: 'bad', t: 'Lo ideal sería que cambien ese ERP viejo por uno nuevo.', explain: 'Pedirle cambiar el core es carísimo y arriesgado. Contradice tu propuesta de bajo riesgo.' },
        ] },
      { who: 'Sergio', text: 'Tengo equipo de TI. ¿Por qué no lo hacen ellos?',
        options: [
          { quality: 'best', t: 'Trabajamos CON su TI: aportamos la especialización y la implementación para que no carguen con todo y lleguen más rápido, con menos riesgo.', explain: 'No compites con su TI, lo potencias. Aportas especialización y velocidad. Enfoque de aliado.' },
          { quality: 'weak', t: 'Porque nosotros cobramos por hacerlo y ellos están ocupados.', explain: 'Respuesta transaccional que no muestra valor. No convence a un analítico.' },
          { quality: 'bad', t: 'Su TI seguramente está muy saturado para meterse en esto.', explain: 'Presumir sobre su equipo lo pone a la defensiva. El mensaje es trabajar CON su TI, aportando especialización y velocidad, no por encima de ellos.' },
        ] },
      { who: 'Sergio', text: 'Para aprobar esto necesito llevarle números al comité.',
        options: [
          { quality: 'best', t: 'Por eso proponemos un piloto acotado y medible: le damos evidencia real de ROI para que la lleve al comité. Bajo riesgo, decisión con datos.', explain: 'Le das justo lo que necesita: evidencia de ROI para el comité, con un piloto de bajo riesgo.' },
          { quality: 'weak', t: 'Confíe en mí, al comité le va a encantar la idea.', explain: '"Confíe" no son números. El comité pide datos, no fe.' },
          { quality: 'bad', t: 'El comité siempre pone problema, mejor decida usted solo.', explain: 'Le pides saltarse su gobernanza. Poco profesional; lo incomoda.' },
        ] },
      { who: 'Sergio', text: '¿Podría también responder dudas internas de nuestros manuales y políticas? Perdemos mucho tiempo en eso.',
        options: [
          { quality: 'best', t: 'Sí — eso es gestión del conocimiento con IA (RAG): responde con SUS documentos reales, cita la fuente (ej. "manual, sección 3.2") y avisa cuando no encuentra la info, en vez de inventar. Empezamos con pedidos y crecemos al conocimiento interno.', explain: '¡Upsell perfecto (RAG)! Detectas el siguiente dolor y pintas la ruta land & expand. El detalle de citar la fuente y avisar cuando no sabe es clave contra la desconfianza. (Un empleado pierde ~1,8 h/día buscando info — McKinsey.)' },
          { quality: 'weak', t: 'Eso es otro producto distinto, después lo vemos con calma.', explain: 'Desaprovechas una oportunidad de expansión que él mismo abrió. Land & expand vive de estos momentos.' },
          { quality: 'bad', t: 'La IA se sabe todo eso, no hace falta configurar nada.', explain: 'Falso: sin RAG inventaría respuestas. Contradice tu propio discurso anti-alucinación.' },
        ] },
      { who: 'Sergio', text: 'Aunque funcione, mi gente de bodega es reacia a cambiar cómo trabaja.',
        options: [
          { quality: 'best', t: 'Por eso empezamos por lo que les quita trabajo pesado —no por lo que les suma pasos— y los acompañamos con capacitación. Lo adoptan porque les hace el día más fácil, no por orden.', explain: 'Atacas la causa #1 de fracaso (adopción): empezar por lo que alivia al equipo + acompañamiento. Se gana con utilidad.' },
          { quality: 'weak', t: 'Es fácil de usar, en un día le agarran la mano.', explain: 'La facilidad no garantiza adopción. Falta abordar la resistencia y el acompañamiento.' },
          { quality: 'bad', t: 'Usted les da la orden de usarlo y punto.', explain: 'Imponer por orden es justo lo que genera el sistema que nadie usa. Ignoras la causa real.' },
        ] },
      { who: 'Sergio', text: 'Movemos miles de pedidos al mes. ¿Esto aguanta ese volumen o se cae?',
        options: [
          { quality: 'best', t: 'Está pensado para alto volumen: atiende muchas conversaciones a la vez sin colas y, al integrarse al ERP, procesa los pedidos en automático. Empezamos acotado y escalamos con datos.', explain: 'Respondes la duda de escala con arquitectura (concurrencia + integración) y bajo riesgo (piloto acotado). Lenguaje de operaciones.' },
          { quality: 'weak', t: 'Tranquilo, la IA aguanta lo que sea sin problema.', explain: '"Lo que sea" suena ingenuo a un Director de Operaciones. Mejor explicar concurrencia + piloto medible.' },
          { quality: 'bad', t: 'Si se satura, lo vamos viendo sobre la marcha.', explain: 'Improvisar con miles de pedidos es un riesgo operativo. No transmite solidez.' },
        ] },
      { who: 'Sergio', close: true, text: 'Me gusta el enfoque. ¿Cómo arrancamos?',
        options: [
          { quality: 'best', t: 'Agendemos un diagnóstico sin costo, mapeamos el proceso de pedidos y le llevo una propuesta con el ROI estimado y el plan del piloto.', explain: '¡CIERRE! Diagnóstico + mapeo del proceso + propuesta con ROI y plan de piloto. A la medida de un Director analítico.' },
          { quality: 'weak', t: 'Le mando el contrato para que lo revise su equipo legal.', explain: 'Saltas al contrato sin diagnóstico ni ROI. Prematuro para un escéptico.' },
          { quality: 'bad', t: 'Cuando tenga tiempo, me escribe y vemos.', explain: 'Dejas morir un cierre listo. En empresas, propón el siguiente paso con estructura.' },
        ] },
    ],
  },

  /* ---------- NIVEL 9 — Diana (TI, servicios financieros) ---------- */
  {
    id: 9, name: 'Diana', avatar: '👩‍💼', biz: 'Financiera (servicios regulados)', role: 'Directora de TI · EMPRESA',
    segment: 'empresa', startPatience: 42, timePerTurn: 14, passRatio: 0.8,
    intro: 'Rigurosa, técnica y responsable del cumplimiento. Aquí las objeciones vienen combinadas: atiende ambas.',
    tip: 'En financiero manda seguridad + cumplimiento + trazabilidad. Nombra la Ley 1581 de 2012 y "sabes quién hizo qué, cuándo y con qué dato". RAG responde acotado a SUS fuentes, cita el origen (ej. "art. 14 de la política") y avisa cuando no encuentra info. Define gobernanza: límites, supervisión humana y quién responde. No reemplazas el core: te integras.',
    turns: [
      { who: 'Diana', text: 'Hola {name}. Trabajo en un sector regulado. Dos cosas de entrada: ¿dónde viven los datos y cómo garantizan el cumplimiento? Sin eso, no seguimos.',
        curveball: true,
        options: [
          { quality: 'best', t: 'Vamos con las dos. Sobre los datos: control de acceso, no se comparten y definimos con ustedes dónde residen, incluso en un ambiente controlado. Sobre cumplimiento: Ley 1581 y trazabilidad por diseño —quién hizo qué, cuándo y con qué dato—. Lo aterrizamos con su área legal.', explain: 'Atiendes AMBAS objeciones combinadas (dónde viven + cumplimiento) con mecanismos concretos: Ley 1581 y trazabilidad. Justo lo que exige TI en un sector regulado.' },
          { quality: 'weak', t: 'Los datos están seguros y cumplimos con todo, no se preocupe.', explain: 'Genérico y no responde ninguna de las dos preguntas concretas. Para una Directora de TI es insuficiente.' },
          { quality: 'bad', t: 'Los datos viven en la nube y del cumplimiento se encarga usted.', explain: 'Respuesta vaga que además le tira a ella el cumplimiento. Descalificado en un sector regulado.' },
        ] },
      { who: 'Diana', text: 'Un punto que a muchos se les escapa: si esos datos terminan en la nube de un proveedor extranjero, quedan sujetos a leyes de afuera aunque el servidor esté en Colombia. En un sector regulado eso no lo puedo permitir.',
        curveball: true,
        options: [
          { quality: 'best', t: 'Correcto, y por eso usted elige el modelo de despliegue. Podemos correr la IA en la nube (más rápido de montar) o de forma local/on-premise: en su propia infraestructura o una nube privada en el país. Así los datos que ustedes definan nunca salen de la empresa y se rigen solo por la ley colombiana, fuera del alcance de normas extranjeras. En el diagnóstico evaluamos servidores, almacenamiento y cómputo para dejarlo donde el dato deba quedarse.', explain: 'Respuesta experta: reconoces el problema (jurisdicción extranjera tipo CLOUD Act), das la opción local/on-premise que garantiza soberanía, y eres honesta con el trade-off (nube = velocidad). Cierras evaluando su infraestructura.' },
          { quality: 'weak', t: 'Alojamos todo en un centro de datos aquí en Colombia y con eso ya queda bajo la ley de acá, tranquila.', explain: 'Tentador pero incorrecto y es justo lo que dicen casi todos. Un datacenter local de un proveedor extranjero NO basta: por normas como el CLOUD Act, ese proveedor puede ser obligado a entregar los datos aunque el servidor esté aquí. Lo que da soberanía es el despliegue local bajo el control de ELLA.' },
          { quality: 'bad', t: 'Toda la IA seria corre en la nube; ejecutar modelos localmente es inviable, mejor ni lo intentemos.', explain: 'Falso y descalifica una necesidad legítima. Hoy sí se pueden ejecutar modelos de IA de forma local/on-premise sobre su propia infraestructura — es precisamente lo que da soberanía de datos. Negarlo pierde a un cliente regulado.' },
        ] },
      { who: 'Diana', text: 'Otra preocupación seria: si la IA le da un dato equivocado a un cliente sobre su dinero, ¿quién responde?',
        options: [
          { quality: 'best', t: 'Por eso definimos gobernanza: límites claros, supervisión humana en los casos sensibles y trazabilidad de cada respuesta. Ustedes mantienen el control; la IA no decide sola sobre temas críticos.', explain: 'Gobernanza clara: límites, supervisión humana y trazabilidad. Respondes la pregunta de responsabilidad con control real.' },
          { quality: 'weak', t: 'La IA está muy entrenada, prácticamente no se equivoca.', explain: 'No responde "quién responde". Minimizar el riesgo no basta en un tema de dinero regulado.' },
          { quality: 'bad', t: 'La IA no se equivoca si está bien hecha, así que no hay problema.', explain: 'Negar el riesgo en finanzas es descalificante. Diana necesita gobernanza, no promesas.' },
        ] },
      { who: 'Diana', text: 'Y sobre exactitud: no puedo permitir que "invente" políticas o tasas. ¿Cómo lo evitan a escala?',
        options: [
          { quality: 'best', t: 'Con RAG: el agente responde acotado a SUS documentos y datos reales —políticas, normativa, tasas vigentes—, cita la fuente de cada respuesta y, cuando no encuentra info suficiente, lo dice en vez de improvisar. Verificable y auditable.', explain: 'RAG anclado a fuentes verificadas + cita de origen + avisa cuando no sabe. Es la respuesta técnica correcta contra la alucinación a escala en un entorno regulado.' },
          { quality: 'weak', t: 'Le ponemos reglas para que no diga cosas raras.', explain: 'Vago. "Reglas" no explica el mecanismo (RAG + fuentes verificadas + trazabilidad) que ella necesita evaluar.' },
          { quality: 'bad', t: 'Los modelos nuevos ya casi no alucinan, es cosa del pasado.', explain: 'Falso y a escala peligroso. Sin RAG sí inventa; niegas un riesgo real.' },
        ] },
      { who: 'Diana', text: 'Tenemos sistemas legacy, un core bancario antiguo. Todo lo que promete integrarse suele romperse ahí.',
        options: [
          { quality: 'best', t: 'La integración es nuestra especialidad y no reemplazamos su core: nos conectamos por las vías que su arquitectura permita y empezamos por un proceso acotado, probándolo sin tocar la operación crítica.', explain: 'Respetas el legacy, no lo reemplazas, y bajas el riesgo con un alcance acotado. Enfoque correcto con sistemas críticos.' },
          { quality: 'weak', t: 'No se preocupe, nos integramos con cualquier sistema sin problema.', explain: 'Promesa absoluta que a un área de TI le suena ingenua y que además es falsa: la integración depende de que el core exponga una API o vía de conexión. Lo correcto es conectarse "por las vías que su arquitectura permita" y verificarlo antes, no prometer "con cualquier sistema".' },
          { quality: 'bad', t: 'Ese core antiguo tarde o temprano lo van a tener que reemplazar.', explain: 'Proponer tocar el core bancario es altísimo riesgo. Contradice el bajo riesgo que vendes.' },
        ] },
      { who: 'Diana', text: 'Me gustaría avanzar, pero cualquier prueba tiene que ser de muy bajo riesgo y auditable.',
        options: [
          { quality: 'best', t: 'Exacto: un piloto acotado en un ambiente controlado, con trazabilidad para auditoría y sin datos críticos hasta validarlo. Empezamos pequeño, medimos y solo escalamos con evidencia y aprobación de su área.', explain: 'Piloto acotado + auditable + control + escalar con evidencia. A la medida de una Directora de TI en sector regulado.' },
          { quality: 'weak', t: 'Hacemos una prueba rápida y si funciona lo escalamos a todo.', explain: '"A todo" asusta en un entorno regulado. Falta el control, la auditoría y el alcance acotado.' },
          { quality: 'bad', t: 'Con una demo basta, no hace falta tanto proceso de prueba.', explain: 'Minimizar el rigor ante Compliance es un error. Ella necesita justo lo contrario.' },
        ] },
      { who: 'Diana', text: 'Si dependemos de ustedes y mañana desaparecen, quedamos vendidos. ¿Cómo manejan eso?',
        options: [
          { quality: 'best', t: 'Documentamos la solución, definimos gobernanza y dejamos capacidad instalada en su equipo; usted mantiene el control y los datos son suyos. Somos aliado, no una caja negra de la que dependan.', explain: 'Respondes al miedo de vendor lock-in con transferencia de conocimiento, gobernanza y propiedad de los datos.' },
          { quality: 'weak', t: 'Llevamos años en esto, no vamos a desaparecer.', explain: 'La antigüedad no resuelve la dependencia. Mejor hablar de documentación, control y datos propios.' },
          { quality: 'bad', t: 'Para eso firman un contrato de permanencia largo con nosotros.', explain: 'Amarrarla con permanencia aumenta justo el miedo que expresó. Contraproducente.' },
        ] },
      { who: 'Diana', text: 'En seguridad: ¿qué pasa si intentan vulnerar el sistema o filtrar datos?',
        options: [
          { quality: 'best', t: 'Trabajamos con control de acceso por rol, cifrado y trazabilidad de cada acción, en un ambiente controlado y auditable; nada se comparte fuera. La seguridad es parte del diseño, alineada a la Ley 1581.', explain: 'Respondes con mecanismos concretos (acceso por rol, cifrado, trazabilidad, auditoría) y marco legal. Lo que exige TI en finanzas.' },
          { quality: 'weak', t: 'Es muy seguro, nunca hemos tenido un problema.', explain: 'No enumera controles. Una Directora de TI evalúa mecanismos, no historial.' },
          { quality: 'bad', t: 'Ningún sistema es 100% seguro, así que no se puede prometer nada.', explain: 'Aunque sea cierto, dicho así transmite despreocupación. Hay que mostrar los controles concretos.' },
        ] },
      { who: 'Diana', close: true, text: 'De acuerdo. ¿Cuál sería el punto de partida formal?',
        options: [
          { quality: 'best', t: 'Un diagnóstico técnico sin costo con su equipo: revisamos arquitectura, requisitos de seguridad y cumplimiento, y definimos un piloto acotado y auditable con criterios de éxito claros. ¿Coordinamos con su equipo?', explain: '¡CIERRE! Diagnóstico técnico con su equipo + seguridad/cumplimiento + piloto auditable con criterios. Cierre riguroso para TI.' },
          { quality: 'weak', t: 'Le paso una cotización y la revisa cuando pueda.', explain: 'Saltar al precio sin diagnóstico técnico ni piloto ignora todo lo que a ella le importa.' },
          { quality: 'bad', t: 'Arrancamos la prueba esta semana y ya vemos lo demás sobre la marcha.', explain: 'Improvisar en un sector regulado es descalificante. Contradice todo el rigor que construiste.' },
        ] },
    ],
  },

  /* ---------- NIVEL 10 — Marta (manufactura / retail) ---------- */
  {
    id: 10, name: 'Marta', avatar: '👩‍💼', biz: 'Cadena de manufactura y retail', role: 'Gerente General · EMPRESA',
    segment: 'empresa', startPatience: 40, timePerTurn: 13, passRatio: 0.8,
    intro: 'Decide por resultados de negocio. Piensa en ROI, adopción del equipo y en si conviene hacerlo internamente. Poco tiempo, alta exigencia.',
    tip: 'Con la GG: business case y ROI medible (define métricas base antes, mídelas después), adopción del equipo (empezar por lo que les quita trabajo) y el valor de un aliado especializado frente a "hacerlo internamente". Munición: solo el 28% de proyectos de IA transforma el negocio (Gartner); automatizar procesos da hasta −50% de tiempo y +400% de capacidad sin sumar personal.',
    turns: [
      { who: 'Marta', text: 'Hola {name}. Voy al grano: he visto muchas promesas de IA. Necesito un business case, no entusiasmo. ¿Qué me trae en números?',
        options: [
          { quality: 'best', t: 'Justo por eso no le traigo promesas: definimos las métricas base (tiempo de proceso, costos, conversión) antes de tocar nada, las medimos después y solo escalamos si da resultados. ¿Cuál es el proceso que hoy más le cuesta en tiempo o dinero?', explain: 'Hablas en su idioma: métricas base antes/después, ROI medible, escalar solo con resultados. "Si no defines qué medir antes de empezar, no puedes probar el retorno." Y devuelves con diagnóstico.' },
          { quality: 'weak', t: 'El ROI es altísimo, va a transformar toda la compañía.', explain: 'A una GG "altísimo" sin números le suena a las promesas que ya rechazó. Falta lo medible.' },
          { quality: 'bad', t: 'Los números dependen de muchas cosas, mejor confíe en la visión.', explain: 'Le pides fe a quien decide por datos. Descalificado de entrada.' },
        ] },
      { who: 'Marta', text: 'Aunque el número cuadre, mi experiencia es que el equipo no adopta estas herramientas. Terminan siendo software que nadie usa.',
        options: [
          { quality: 'best', t: 'Es la causa #1 de fracaso. Por eso acompañamos con capacitación y empezamos por procesos que les QUITAN trabajo pesado, para que lo adopten porque les sirve, no por obligación.', explain: 'Atacas la adopción de raíz: capacitación + empezar por lo que alivia al equipo. La adopción se gana con utilidad.' },
          { quality: 'weak', t: 'Es muy fácil de usar, cualquiera lo entiende en minutos.', explain: 'La facilidad no garantiza adopción. No abordas la resistencia ni el acompañamiento.' },
          { quality: 'bad', t: 'Pues es cuestión de que usted les ordene usarlo y ya.', explain: 'Imponer por orden es justo lo que genera el software que nadie usa. Ignoras la causa real.' },
        ] },
      { who: 'Marta', text: 'Tengo un área de innovación. ¿Por qué no lo desarrollamos internamente y nos ahorramos el proveedor?',
        options: [
          { quality: 'best', t: 'Pueden, y trabajamos CON ellos. Aportamos especialización e implementación probada para que lleguen en semanas, no en meses, con menos riesgo. Su equipo se enfoca en el negocio; nosotros en que funcione.', explain: 'No compites con su equipo: lo potencias con velocidad y menor riesgo. Reencuadras "hacerlo interno" hacia colaboración.' },
          { quality: 'weak', t: 'Hacerlo interno les va a salir más caro al final, hágame caso.', explain: 'Puede ser cierto, pero afirmarlo sin sustento suena defensivo. Falta el valor de especialización y tiempo.' },
          { quality: 'bad', t: 'Un equipo interno rara vez llega tan lejos en estos proyectos.', explain: 'Subestimar a su gente hace que Marta la defienda. Reencuadra: trabajan CON su equipo aportando implementación probada para llegar más rápido y con menos riesgo.' },
        ] },
      { who: 'Marta', text: 'Y si arrancamos, ¿cómo evito comprometer a toda la operación en algo que aún no está probado?',
        curveball: true,
        options: [
          { quality: 'best', t: 'Empezando acotado: un solo proceso de alto volumen, con métricas claras y bajo riesgo. Medimos, mostramos evidencia y solo entonces escalamos a más procesos. Usted decide cada paso con datos.', explain: 'Piloto acotado + métricas + escalar con evidencia + control de la decisión. Bajo riesgo, justo lo que una GG necesita.' },
          { quality: 'weak', t: 'Lo implementamos en toda la operación de una vez, así ve el impacto completo.', explain: 'Comprometer todo sin probar es el riesgo que ella teme. Land & expand empieza acotado.' },
          { quality: 'bad', t: 'No hay riesgo, esto siempre funciona, arranque tranquila.', explain: '"Siempre funciona" es la promesa vacía que ella ya rechazó. Pierde credibilidad.' },
        ] },
      { who: 'Marta', text: 'Bien. Y a futuro, ¿esto se queda en un proceso o me sirve para la gestión de la compañía?',
        options: [
          { quality: 'best', t: 'Empieza en un proceso y crece: integramos sistemas (una sola fuente de verdad), sumamos RAG para el conocimiento interno y le damos dashboards con indicadores en tiempo real. Automatizar procesos puede dar hasta −50% de tiempo y +400% de capacidad sin sumar personal. El proceso es la entrada; la visibilidad, el valor grande.', explain: 'Pintas la ruta land & expand hasta inteligencia de gestión (dashboards) con cifras reales de eficiencia. Le muestras el valor estratégico, no solo operativo.' },
          { quality: 'weak', t: 'Por ahora enfoquémonos en ese proceso, lo demás después.', explain: 'Te quedas corto: una GG quiere visión estratégica. Desaprovechas mostrar el valor a largo plazo.' },
          { quality: 'bad', t: 'Hace absolutamente todo lo que se le ocurra, no tiene límites.', explain: 'Prometer "todo sin límites" a una GG analítica suena a humo. Pierdes credibilidad.' },
        ] },
      { who: 'Marta', text: 'Todos los proveedores llegan a prometer maravillas. ¿Por qué ustedes serían distintos?',
        options: [
          { quality: 'best', t: 'Porque no arrancamos prometiendo: definimos las métricas antes, hacemos un piloto acotado y le mostramos el resultado real. Si no da, no escala. La diferencia es acompañamiento y evidencia, no discurso.', explain: 'Te diferencias con método (métricas + piloto + evidencia) en vez de más promesas. Justo lo que una GG escéptica quiere.' },
          { quality: 'weak', t: 'Nosotros sí cumplimos, confíe en nuestra experiencia.', explain: '"Confíe" es lo mismo que dicen todos. La diferencia se demuestra con evidencia, no con palabras.' },
          { quality: 'bad', t: 'Le puedo traer testimonios de otros clientes felices.', explain: 'Los testimonios ayudan, pero no responden su escepticismo de fondo: quiere evidencia medible en SU negocio.' },
        ] },
      { who: 'Marta', text: '¿Y en cuánto tiempo vería un retorno? No puedo esperar un año.',
        options: [
          { quality: 'best', t: 'Por eso empezamos por un proceso acotado de alto impacto: el piloto se monta en semanas y mide resultados temprano, para decidir con datos si escalar. Valor pronto, riesgo bajo.', explain: 'Respondes con entregables incrementales y valor temprano (semanas, no un año). Reduces el riesgo percibido.' },
          { quality: 'weak', t: 'Estas cosas toman su tiempo, hay que tener paciencia.', explain: 'A una GG que decide por ROI, "paciencia" la enfría. Mejor mostrar valor temprano y piloto acotado.' },
          { quality: 'bad', t: 'El retorno es inmediato, desde el primer día.', explain: 'Prometer ROI inmediato suena a humo y contradice el enfoque serio de medir. Pierde credibilidad.' },
        ] },
      { who: 'Marta', close: true, text: 'Me interesa. ¿Cuál es el siguiente paso concreto?',
        options: [
          { quality: 'best', t: 'Un diagnóstico sin costo: identificamos el proceso de mayor impacto, definimos el ROI esperado y le presento un plan de piloto con métricas y plan de adopción del equipo. ¿Agendamos con usted y su área?', explain: '¡CIERRE! Diagnóstico + proceso de mayor impacto + ROI + piloto con plan de adopción. Cubre todo lo que a ella le importa.' },
          { quality: 'weak', t: 'Le envío la propuesta comercial y queda en sus manos.', explain: 'Saltas al precio sin diagnóstico ni business case. Enfrías un cierre estratégico.' },
          { quality: 'bad', t: 'Firmemos hoy y arrancamos en toda la operación la próxima semana.', explain: 'Presionar y comprometer toda la operación es justo lo que ella quería evitar. Rompe la venta.' },
        ] },
    ],
  },
];
