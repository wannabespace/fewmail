import type { Rich } from '../locales'
import { formatMinutes, plural } from '../locales'
import type { Messages } from './en'

export const es: Messages = {
  agent: {
    decideOnHome: 'Responde en el chat de Fewmail Bot',
    fromAgent: 'Lo pide el agente',
    mcpAsks: (client: string) => `${client} pide a través de MCP`,
    calendar: (email: string) => `En el calendario de ${email}`,
    cc: (recipients: string) => `CC ${recipients}`,
    confirm: {
      dismiss_action: '¿Omitir esta tarjeta?',
      create_event: '¿Añadir este evento?',
      delete_event: '¿Eliminar este evento?',
      update_event: '¿Cambiar este evento?',
      approve_action: '¿Hacer esta acción?',
      archive_thread: '¿Archivar esta conversación?',
      clear_out: '¿Limpiar estos grupos de correo de la bandeja?',
      undo_clear_out: '¿Devolver a la bandeja todo lo limpiado?',
      create_bot: '¿Crear este bot?',
      update_bot: '¿Cambiar este bot?',
      reply: '¿Enviar esta respuesta?',
      send_email: '¿Enviar este correo?',
      snooze_thread: '¿Posponer esta conversación?',
      unsubscribe: '¿Darte de baja de este remitente?',
      tidy_mail: '¿Ordenar estos correos tranquilos?',
      trash_thread: '¿Mover este hilo a la papelera?',
      report_spam: '¿Marcar este remitente como spam?',
      mark_not_spam: '¿Sacar este hilo del spam?',
      move_to_inbox: '¿Devolver este hilo a la bandeja de entrada?',
    },
    retry: 'Reintentar',
    steps: {
      create_event: 'Añadiendo un evento',
      delete_event: 'Eliminando el evento',
      list_events: 'Mirando el calendario',
      update_event: 'Cambiando el evento',
      list_subscriptions: 'Revisando listas de correo',
      approve_action: 'Aprobando',
      archive_thread: 'Archivando',
      get_reading: 'Leyendo los boletines',
      get_wrapped: 'Contando tu correo',
      clear_out: 'Limpiando la bandeja',
      preview_clear_out: 'Leyendo toda la bandeja',
      undo_clear_out: 'Devolviendo el correo limpiado',
      create_bot: 'Creando un bot',
      update_bot: 'Cambiando un bot',
      dismiss_action: 'Omitiendo',
      draft_reply: 'Redactando una respuesta',
      create_draft: 'Guardando un borrador',
      find_people: 'Buscando la dirección',
      get_person: 'Buscando a la persona',
      get_today: 'Revisando hoy',
      list_handled: 'Revisando lo gestionado',
      list_mail: 'Buscando en el correo',
      get_bot_chat: 'Leyendo el chat',
      list_bots: 'Leyendo tus bots',
      read_thread: 'Leyendo la conversación',
      redraft_action: 'Reescribiendo el borrador',
      refresh: 'Buscando correo nuevo',
      remind_later: 'Programando un recordatorio',
      send_email: 'Enviando',
      snooze_thread: 'Posponiendo',
      unsubscribe: 'Dando de baja',
      tidy_mail: 'Ordenando',
      trash_thread: 'Moviendo a la papelera',
      report_spam: 'Marcando como spam',
      mark_not_spam: 'Sacando del spam',
      move_to_inbox: 'Moviendo a la bandeja de entrada',
      list_promises: 'Revisando promesas',
      set_promise_status: 'Actualizando la promesa',
    },
    to: (recipients: string) => `Para ${recipients}`,
    until: (time: string) => `Hasta ${time}`,
    yes: {
      dismiss_action: 'Omitir',
      create_event: 'Añadir',
      delete_event: 'Eliminar',
      update_event: 'Guardar',
      approve_action: 'Aprobar',
      archive_thread: 'Archivar',
      clear_out: 'Limpiar',
      undo_clear_out: 'Devolver',
      create_bot: 'Crear bot',
      update_bot: 'Guardar',
      reply: 'Enviar',
      send_email: 'Enviar',
      snooze_thread: 'Posponer',
      unsubscribe: 'Darme de baja',
      tidy_mail: 'Ordenar',
      trash_thread: 'A la papelera',
      report_spam: 'Es spam',
      mark_not_spam: 'No es spam',
      move_to_inbox: 'Devolver',
    },
  },
  compose: {
    attach: 'Adjuntar archivos',
    attachmentsTooLarge: (limit: string) =>
      `Los adjuntos pueden sumar hasta ${limit}.`,
    dropFiles: 'Suelta los archivos para adjuntarlos',
    removeAttachment: 'Quitar',
    discarded: 'Borrador descartado',
    backInQueue:
      'Cancelado. El borrador vuelve a esperar en el chat de su bot.',
    canceled: 'Cancelado. Tu correo vuelve a estar en el editor.',
    cc: 'Cc',
    discard: 'Descartar',
    draftSaved: 'Borrador guardado',
    forward: 'Reenviar',
    forwardedMessage: 'Mensaje reenviado',
    from: 'De',
    invalidRecipients: 'Añade al menos una dirección válida.',
    later: {
      inHour: 'En una hora',
      monday: 'El lunes por la mañana',
      pick: 'Elegir fecha y hora',
      schedule: 'Programar',
      time: 'Hora',
      tomorrow: 'Mañana por la mañana',
    },
    new: 'Nuevo correo',
    placeholder: 'Escribe tu correo…',
    remind: {
      days: (total: number) =>
        plural('es', total, {
          one: () => 'Recuérdame si no responden en un día',
          many: (n) => `Recuérdame si no responden en ${n} días`,
          other: (n) => `Recuérdame si no responden en ${n} días`,
        }),
      label: 'Recordarme',
      off: 'Sin recordatorio',
    },
    reply: 'Responder',
    scheduledFor: (date: string) => `Programado para el ${date}`,
    send: 'Enviar',
    sendLater: 'Enviar más tarde',
    sendingIn: (seconds: number) => `Enviando en ${seconds} s`,
    subject: 'Asunto',
    to: 'Para',
    undo: 'Deshacer',
    undoing: 'Deshaciendo…',
    writeForMe: 'Escríbelo por mí',
    writing: 'Escribiendo…',
  },
  composer: {
    acceptSuggestion: 'Tab para aceptar',
    bold: 'Negrita',
    bulletList: 'Lista con viñetas',
    italic: 'Cursiva',
    link: 'Enlace',
    linkPlaceholder: 'Pega o escribe un enlace',
    noSnippets: 'Ningún fragmento coincide.',
    removeLink: 'Quitar enlace',
  },
  reminders: {
    followUp: 'Hacer seguimiento',
    noReply: 'Aún sin respuesta',
  },
  site: {
    meta: {
      assistant:
        'Fewmail es un asistente de correo con IA para Gmail que lee primero cada email, redacta respuestas con tu voz y te muestra solo lo que requiere tu atención. Empieza gratis.',
      assistantTitle: 'Asistente de correo con IA para Gmail',
      compare:
        'Cómo se compara Fewmail con Superhuman, Shortwave y SaneBox: un agente de IA que lee tu correo en lugar de una forma más rápida de leerlo tú.',
      compareTitle: 'Asistentes de correo con IA comparados',
      home: 'Fewmail es un asistente de correo con IA para Gmail: lee cada email, redacta respuestas con tu voz y te muestra solo lo que requiere tu atención.',
      login:
        'Fewmail lee tu Gmail por ti, responde con tu voz y solo te muestra lo que de verdad requiere tu atención.',
      mcp: 'Conecta Fewmail a Claude, ChatGPT, Claude Code o Cursor como servidor MCP: lee y ordena tu Gmail desde la IA que ya usas.',
      motto: 'solo lo que importa en tu bandeja',
      pricing: (trialDays: number) =>
        `Fewmail es gratis para siempre para los bots, ordenar y protección contra spam. Pro, el agente completo, empieza con ${trialDays} días gratis y sin tarjeta.`,
      tagline: 'el agente de correo con IA para Gmail',
    },
    chapters: {
      pricing: {
        description:
          'Los bots, ordenar el correo y la protección son gratis para siempre. Lite, Pro y Max añaden todo lo que lee y escribe por ti; los planes mayores simplemente hacen más.',
        label: 'Precios',
        title: (usd: number) => `Ordenar es gratis. El agente, desde $${usd}.`,
      },
      questions: {
        description:
          'Las respuestas cortas. Las largas están en la política de privacidad.',
        label: 'Preguntas',
        title: 'Antes de conectar Gmail.',
      },
    },
    closing: {
      lead: 'Conecta Gmail en un minuto. Fewmail empieza con el correo de los últimos tres días, así que las primeras decisiones ya te están esperando.',
      title: 'Recupera tus mañanas.',
    },
    mcp: {
      answer:
        'El contrato firmado, antes del arranque del viernes. Ya hay una respuesta redactada que espera tu aprobación en Fewmail.',
      clients: 'Funciona con',
      emphasis: 'Claude y ChatGPT.',
      free: 'Leer tu correo y la clasificación del agente son gratis.',
      label: 'MCP',
      lead: 'Conecta Fewmail como servidor MCP y pregunta por tu correo desde el asistente que ya usas. Todo lo que envía o cambia algo en Gmail sigue esperando tu aprobación.',
      question: '¿Qué necesita Anna de mí esta semana?',
      setup: 'Conéctalo en un minuto',
      title: 'Tu correo, dentro de Claude y ChatGPT.',
    },
    mcpPage: {
      copy: 'Copiar URL',
      lead: 'Conecta Fewmail como servidor MCP y pregunta por tu correo desde la IA que ya usas. Leer tu correo y la clasificación del agente son gratis; borradores, envíos y bots que escriben vienen con Pro.',
      safety:
        'Todo lo que envía un correo o cambia Gmail te pide aprobación antes. Un correo que intenta dar órdenes al asistente se marca antes de que lo lea. Tu correo nunca entrena modelos y puedes desconectar cualquier app en Ajustes.',
      steps: {
        chatgpt:
          'En Settings, añade un conector (app) con esta URL y luego inicia sesión en Fewmail.',
        claude:
          'En Settings → Connectors, añade un conector personalizado con esta URL y luego inicia sesión en Fewmail.',
        code: 'Ejecuta esto una vez en una terminal e inicia sesión en Fewmail cuando Claude Code lo pida.',
        cursor:
          'Añade esto a tu mcp.json e inicia sesión en Fewmail cuando Cursor lo pida.',
      },
      title: 'Fewmail dentro de Claude, ChatGPT y tus herramientas.',
    },
    assistantPage: {
      abilities: {
        ask: {
          description:
            'Pregunta «¿a qué hora sale mi vuelo?» y recibe la respuesta con los correos de los que viene, en Fewmail, Telegram o WhatsApp, o desde Claude y ChatGPT.',
          title: 'Respuestas desde tu correo',
        },
        drafts: {
          description:
            'Las respuestas se escriben por adelantado, con tu tono y en el idioma del remitente, y esperan en el chat de su bot hasta que las apruebas.',
          title: 'Redacta respuestas con tu voz',
        },
        protection: {
          description:
            'Datos bancarios cambiados, dominios que imitan a otros y estafas conocidas activan un aviso antes de que actúes.',
          title: 'Avisa del phishing',
        },
        reading: {
          description:
            'Los boletines del día se convierten en un solo resumen por tema, con cada frase enlazada al correo del que sale.',
          title: 'Boletines en un solo resumen',
        },

        bots: {
          description:
            'Describe en una frase qué debe pasar con cierto correo y se convierte en un bot con su propio chat. Solo los bots a los que dejas actuar lo hacen por su cuenta.',
          title: 'Bots en palabras sencillas',
        },
        sorting: {
          description:
            'Cada correo recibe un resumen y una puntuación de importancia: lo urgente sube y los recibos, las notificaciones y las promociones dejan de estorbarte.',
          title: 'Lee y ordena cada correo',
        },
      },
      abilitiesDescription:
        'Todo ocurre en el Gmail que ya usas, y cada cosa que hace el agente queda anotada con su motivo.',
      abilitiesLabel: 'Lo que hace',
      abilitiesTitle: 'Un asistente, no otra bandeja de entrada.',
      compareTitle: 'Cómo se compara con otras herramientas de correo con IA.',
      faq: (trialDays: number) => [
        {
          answer:
            'Un software que usa IA para leer, ordenar y responder tu correo por ti. La mayoría añade resúmenes y ayuda para escribir a una bandeja que sigues leyendo tú. Fewmail va más allá: lo lee todo primero, así que solo ves lo que requiere tu atención.',
          question: '¿Qué es un asistente de correo con IA?',
        },
        {
          answer:
            'Fewmail cifra asuntos, cuerpos, resúmenes y borradores en su base de datos, nunca usa tu correo para entrenar modelos y nunca envía ni cambia nada en Gmail sin tu aprobación. Puedes desconectarlo y borrarlo todo cuando quieras.',
          question: '¿Es seguro dejar que la IA lea mi correo?',
        },
        {
          answer:
            'Las escribe por ti, pero nunca envía una por su cuenta. Cada borrador espera en el chat de su bot hasta que dices que sí, con palabras o por voz, y cada envío necesita su propio sí.',
          question: '¿Puede responder correos automáticamente?',
        },
        {
          answer: `Sí. El plan Gratis ordena cada correo, reúne lo que requiere tu atención en los chats de tus bots, hace funcionar tus bots y te protege del spam y el phishing, para siempre. Los borradores, los resúmenes y el resto del agente vienen con los planes de pago, y cada cuenta empieza con ${trialDays} días de Pro, sin tarjeta.`,
          question: '¿Hay un asistente de correo con IA gratis para Gmail?',
        },
      ],
      faqTitle: 'Sobre los asistentes de correo con IA.',
      lead: 'Fewmail lee cada correo de tu Gmail en cuanto llega, quita el ruido, redacta respuestas con tu voz y te trae solo las pocas cosas que necesitan tu decisión. Nada se envía ni se cambia sin tu aprobación.',
      title: 'El asistente de correo con IA que lee tu Gmail antes que tú.',
    },
    comparePage: {
      lead: 'Los clientes de correo te ayudan a leer cada correo más rápido. Los filtros mueven el correo a carpetas. Fewmail es un agente: lee el correo, decide qué puede esperar y solo te pregunta por el resto.',
      title: 'Fewmail frente a los demás.',
    },
    comparison: {
      custom: 'A medida',
      features: 'Función por función',
      groups: {
        agent: 'Leer y responder',
        day: 'Tu día',
        reach: 'Dónde funciona',
        safety: 'Protección',
      },
      labels: {
        ask: 'Pregúntale lo que quieras a tu correo',
        home: 'Lo que requiere tu atención, en un solo lugar',
        calendar: 'Calendario',
        drafts: 'Respuestas redactadas para ti',
        followUps: 'Recordatorios de seguimiento',
        gmail: 'Gmail y Google Workspace',
        handOver: 'Delegar un hilo',
        importance: 'Ordenado por importancia',
        keepApp: 'Sigue con tu app de correo',
        mcp: 'MCP para tus propias herramientas',
        memory: 'Recuerda promesas y personas',
        otherProviders: 'iCloud, Yahoo y otro correo IMAP',
        outlook: 'Outlook y Microsoft 365',
        phishing: 'Avisos de phishing y de cambios de pago',
        phone: 'En tu móvil',
        bots: 'Bots en palabras sencillas',
        snooze: 'Posponer',
        spamShield: 'Escudo antispam comunitario',
        summaries: 'Resúmenes de correos',
        teams: 'Bandeja de equipo',
        unsubscribe: 'Baja con un clic',
      },
      more: 'Más comparaciones',
      no: 'No',
      noFreePlan: 'Sin plan gratuito',
      ours: {
        ask: 'Con Pro',
        home: 'En vivo, respondes con palabras, gratis',
        drafts: 'Con tu voz, enviadas solo cuando las apruebas, con Pro',
        followUps: 'Automáticos, en correos que esperan respuesta',
        handOver: 'El agente lo lleva hasta su objetivo, con Pro',
        importance: 'Cada correo puntuado, gratis',
        keepApp: 'Todo aparece en Gmail',
        mcp: 'Con Pro',
        memory: 'Con Pro',
        phone: 'Telegram y WhatsApp, con voz, con Pro',
        bots: 'Archivar, marcar como leído o darse de baja, gratis',
        summaries: 'Con Pro',
        unsubscribe: 'Quien lo ignore acaba en spam',
      },
      plans: 'Planes y precios',
      read: 'Leer la comparación',
      source: (name: string, date: string) =>
        `Los datos de ${name} vienen de su web pública, consultada en ${date}. Los precios y las funciones cambian; consulta su web para ver la oferta actual.`,
      title: (name: string) => `Fewmail vs ${name}`,
      tryFree: 'Prueba Fewmail gratis',
      which: '¿Cuál es para ti?',
      yes: 'Sí',
    },
    comparisons: {
      sanebox: {
        plans: {
          dinner: '4 buzones y todas las funciones, AI Bundle incluido',
          lunch: '2 buzones, posponer y recordatorios',
          snack: '1 buzón y filtrado básico',
        },
        summary:
          'SaneBox ordena el correo en carpetas y, en su plan más alto, también redacta y resume. Fewmail lo lee todo primero y reúne en una sola página las pocas decisiones que solo tú puedes tomar.',
        them: {
          home: 'Un boletín diario del correo filtrado',
          drafts: 'SaneDrafts, con Dinner',
          followUps: 'SaneNoReplies',
          importance: 'El correo poco importante va a SaneLater',
          keepApp: 'Funciona con carpetas',
          otherProviders: 'Cualquier servidor IMAP o Exchange',
          phone: 'A través de tu app de correo',
          bots: 'Se entrena moviendo correo entre carpetas',
          snooze: 'Desde Lunch',
          summaries: 'SaneSummary, con Dinner',
          unsubscribe: 'Carpeta SaneBlackHole',
        },
        verdict:
          'Elige SaneBox si tu correo está fuera de Gmail y te bastan las carpetas. Elige Fewmail si usas Gmail y quieres que el correo importante se lea, se resuma y se responda.',
      },
      shortwave: {
        plans: {
          business: 'Por usuario',
          free: 'Casi todas las funciones y el asistente',
          max: 'Por usuario, los modelos más potentes',
          premier: 'Por usuario, modelos más potentes',
          pro: 'Historial completo, búsqueda y redacción con IA',
        },
        summary:
          'Shortwave es un cliente de correo con un asistente de IA con el que hablas. Fewmail es un agente que lee primero y solo te pregunta lo que no puede decidir.',
        them: {
          ask: 'Asistente de IA y búsqueda',
          drafts: 'Cuando lo pides',
          importance: 'Splits y agrupaciones',
          keepApp: 'Sustituye tu app de correo',
          memory: 'Memoria de IA',
          otherProviders: 'Reenviado a Gmail',
          outlook: 'Microsoft 365 no compatible',
          phone: 'Apps para iOS y Android',
          bots: 'Filtros de IA, de 3 a 50 según el plan',
          summaries: 'Encima de cada correo',
          teams: 'Hilos y comentarios compartidos',
          unsubscribe: 'Con bloqueo en un clic',
        },
        verdict:
          'Elige Shortwave si quieres una bandeja nueva con un asistente de chat. Elige Fewmail si quieres mirar menos correos, en el Gmail que ya usas.',
      },
      superhuman: {
        plans: {
          business:
            'Por miembro, $33 con pago anual. Añade Auto Drafts y Ask AI',
          enterprise: 'SSO y controles de administración',
          starter: 'Por miembro, $25 con pago anual',
        },
        summary:
          'Superhuman te hace más rápido revisando cada correo. Fewmail los revisa por ti y solo te enseña lo que requiere tu atención.',
        them: {
          ask: 'Ask AI, con Business',
          drafts: 'Auto Drafts, con Business',
          followUps: 'Auto Reminders',
          importance: 'Split Inbox y Auto Labels',
          keepApp: 'Sustituye tu app de correo',
          mcp: 'Con Business',
          phone: 'Apps para iOS y Android',
          bots: 'Custom Auto Labels, con Business',
          spamShield: 'El filtro de tu proveedor',
          summaries: 'Auto Summarize',
          teams: 'Borradores y comentarios compartidos',
        },
        verdict:
          'Elige Superhuman si quieres tocar cada correo tú mismo, pero más rápido. Elige Fewmail si prefieres no ver la mayoría.',
      },
    },
    faq: (trialDays: number) => [
      {
        answer:
          'Muchas herramientas de correo con IA son una bandeja nueva con un chat: sigues leyendo cada email, ahora con un resumen encima. Fewmail es un agente de IA sobre el Gmail que ya usas. Lee primero cada email, redacta respuestas con tu voz y te trae solo las pocas decisiones que requieren tu atención.',
        question:
          '¿En qué se diferencia Fewmail de otros asistentes de correo con IA?',
      },
      {
        answer:
          'No. Fewmail funciona sobre Gmail. Todo lo que hace se ve también en Gmail, y puedes seguir usando cualquier app de Gmail a la vez.',
        question: '¿Tengo que dejar Gmail?',
      },
      {
        answer:
          'Nunca sin ti. Las respuestas esperan en el chat de su bot hasta que las apruebas, y un bot archiva, marca como leído o se da de baja por su cuenta solo cuando tú se lo permites. Todo lo que hizo queda en su chat, con el motivo.',
        question: '¿Puede enviar o borrar correo por su cuenta?',
      },
      {
        answer:
          'Asuntos, cuerpos, resúmenes y borradores se guardan cifrados en nuestra base de datos. Tu correo nunca se usa para entrenar modelos, y el escudo antispam solo comparte hashes con clave entre usuarios, nunca direcciones ni contenido.',
        question: '¿Qué pasa con mi correo?',
      },
      {
        answer: `Cada cuenta nueva recibe ${trialDays} días de Pro, sin tarjeta. Cuando terminan, simplemente sigues en Gratis: no se borra nada y no se cobra nada.`,
        question: '¿Qué pasa después de la prueba?',
      },
      {
        answer:
          'Los borradores se escriben en el idioma del correo al que respondes. La app, los resúmenes y el bot de Telegram hablan el idioma que elijas, entre quince.',
        question: '¿Qué idiomas habla?',
      },
      {
        answer:
          'Por ahora, cuentas de Gmail y Google Workspace. Añade varios buzones a un mismo Fewmail y su correo llega a los mismos bots y a la misma bandeja. Un buzón añadido se puede desactivar y volver a activar más tarde.',
        question: '¿Qué cuentas de correo funcionan?',
      },
    ],
    features: {
      description:
        'Las partes del correo que antes te llevaban una tarde, hechas en segundo plano y anotadas donde puedes revisarlas.',
      items: {
        calendar: {
          description:
            'El calendario de cada buzón en una sola vista. Una reunión propuesta en un correo se convierte en evento cuando la apruebas.',
          title: 'Calendario',
        },
        codes: {
          description:
            'Un código reciente espera arriba en cada página y junto a su correo, listo para copiar sin abrir nada. Gratis.',
          title: 'Códigos de acceso',
        },
        messengers: {
          description:
            'El correo urgente te llega al momento por Telegram o WhatsApp. Pregunta por tu correo y aprueba borradores desde allí, escribiendo o por voz.',
          title: 'Telegram y WhatsApp',
        },
        reading: {
          description:
            'Cada mañana, un número con los boletines de ayer: las noticias por tema, cada frase enlazada a su fuente, y los que vale la pena leer enteros.',
          title: 'Lectura',
        },
        shield: {
          description:
            'Denuncia a un spammer una vez y todos los usuarios de Fewmail quedan más protegidos. Lo que el escudo detecta espera tu aprobación antes de moverse. Gratis.',
          title: 'Escudo antispam',
        },
        subscriptions: {
          description:
            'Cada lista que te escribió este mes, con cuántos de sus correos abriste de verdad. Date de baja de cualquiera con una tecla. Gratis.',
          title: 'Listas de correo',
        },
        voice: {
          description:
            'Haz que te lean el resumen de tus boletines. Envía un mensaje de voz por Telegram o WhatsApp y el agente te responde en voz alta.',
          title: 'Escucha en vez de leer',
        },
        wrapped: {
          description:
            'Tu mes o tu año en el correo: lo que llegó, lo que se gestionó y cuánto tiempo recuperaste. Para compartir, nunca con un nombre.',
          title: 'Tu año en el correo',
        },
      },
      label: 'Y todo lo demás',
      title: 'Todo lo demás que haría un asistente.',
    },
    footer: {
      legal: 'Legal',
      product: 'Producto',
      tagline:
        'El agente de correo con IA que lee tu Gmail y solo te enseña lo que requiere tu atención.',
      versus: (name: string) => `vs ${name}`,
    },
    gone: {
      emphasis: 'dejas de tener.',
      label: 'Lo que desaparece',
      rows: [
        {
          fix: 'Pídele a Fewmail Bot que limpie todo lo acumulado: anuncios viejos, notificaciones leídas, listas que nunca abres, todo fuera de una vez. Un solo clic devuelve cada correo.',
          problem: 'Miles de correos que nadie va a leer nunca.',
        },
        {
          fix: 'Las respuestas se escriben con antelación, con tu voz y en su idioma. Cada una sale cuando lo dices, con palabras o por voz.',
          problem: 'Contestar correos a medianoche.',
        },
        {
          fix: 'Una tecla te da de baja como lo haría una persona: un clic, la página de baja o un correo. Quien sigue escribiendo queda detectado y se propone como spam.',
          problem: 'Boletines a los que nunca te suscribiste.',
        },
        {
          fix: 'Cada mañana, Lectura convierte los boletines de ayer en un solo número por temas, con los que vale la pena leer enteros señalados.',
          problem: 'Boletines que pensabas leer.',
        },
        {
          fix: 'Los datos de pago cambiados, los dominios que imitan a otros y el phishing conocido muestran un aviso antes de que actúes.',
          problem: 'Una factura con datos bancarios nuevos.',
        },
        {
          fix: 'El Tablero anota lo que prometiste y lo que te deben, y te lo trae de vuelta el día que toca. Las conversaciones que nadie contestó reciben un seguimiento.',
          problem: 'Lo que prometiste y se te olvidó.',
        },
        {
          fix: 'Solo el correo urgente te llega a Telegram o WhatsApp. El resto te espera en los chats de tus bots, ya ordenado, para cuando quieras mirarlo.',
          problem: 'Mirar el correo en plena cena, por si acaso.',
        },
      ],
      title: 'Problemas de correo que dejas de tener.',
    },
    hero: {
      needs: {
        emphasis: 'requieren tu atención.',
        lead: (handled: string, bot: string) =>
          `Anna espera el contrato, la factura de Northwind vence la semana que viene y Marco quiere el jueves. Tus bots se encargaron de ${handled} boletines y notificaciones, y estas tres cosas te esperan en ${bot}.`,
        tag: (bot: string) => `${bot} · jueves, 08:12`,
        title: 'Tres cosas requieren tu atención.',
      },
      fates: {
        archived: 'Archivado',
        markedRead: 'Marcado como leído',
        spam: 'Spam',
        summarised: 'Resumido',
        unsubscribed: 'Dado de baja',
      },
      handled: ((slots) => [
        slots.count,
        ' gestionados, cada uno con su motivo',
      ]) as Rich<'count'>,
      inbox: 'Bandeja de entrada',
      lead: 'Boletines, recibos, avisos, un enlace de phishing y, en algún lugar entre todo eso, los tres correos que de verdad importan. Fewmail es el agente de IA que lo lee todo por ti.',
      needYou: ((slots) => [
        slots.count,
        ' requieren tu atención',
      ]) as Rich<'count'>,
      queue: [
        {
          reason: 'El contrato vence mañana',
          summary:
            'Necesita el contrato firmado antes del arranque del viernes.',
        },
        {
          reason: 'Factura · $1,240, vence el 20 de nov.',
          summary:
            'Factura de octubre por el rediseño de la web. Los mismos datos bancarios que la última vez.',
        },
        {
          reason: 'Propuesta de reunión',
          summary:
            'Propone el jueves a las 15:00. Estás libre desde las 16:00, así que el borrador propone las cuatro.',
        },
      ],
      reading: {
        emphasis: 'todos.',
        lead: 'Archiva el ruido, te da de baja de lo que nunca abres y deja la estafa en la puerta. Cada cosa que hace queda anotada con su motivo, para que puedas revisarla.',
        title: 'Fewmail los lee todos.',
      },
      remindPlan: 'La añade a tus facturas y te lo recuerda el 19 de nov.',
      start: 'Empieza gratis con Google',
      title: 'El correo no es tu trabajo.',
      seeBots: 'Conoce los bots',
      unread: ((slots) => [slots.count, ' sin leer']) as Rich<'count'>,
      unreadInbox: ((slots) => [
        slots.count,
        ' sin leer en tu bandeja',
      ]) as Rich<'count'>,
    },
    nav: {
      assistant: 'Asistente de correo con IA',
      compare: 'Comparar',
      features: 'Funciones',
      mcp: 'Servidor MCP',
      pricing: 'Precios',
      signIn: 'Iniciar sesión',
    },
    bots: {
      again: 'Empezar de nuevo',
      board: {
        coming: {
          state: 'pasa a ser de pago · 28 de nov.',
          text: 'Prueba de Coursely',
        },
        owed: {
          state: 'pendiente · antes del 22 de nov.',
          text: 'Northwind: reembolso de $120 por el cobro doble',
        },
        promised: {
          state: 'para el jueves',
          text: 'Enviar a Marco las diapositivas antes de la revisión',
        },
      },
      emphasis: 'cada tipo de correo.',
      fewmail: {
        yes: 'Sí, créalo',
        ask: 'Facturas de Hetzner: márcalas como leídas',
        botName: 'Facturas de Hetzner',
        digest: (total: number, people: number) =>
          `${plural('es', total, {
            one: () => 'Un correo',
            other: (n) => `${n} correos`,
          })} en el último día. Sobre todo boletines y notificaciones, y ${plural(
            'es',
            people,
            {
              one: () => 'solo uno de una persona',
              other: (n) => `solo ${n} de personas`,
            }
          )}.`,
        proposal:
          'Aquí está el bot: marca como leídas las facturas de Hetzner y pregunta antes. Di que sí y empieza con el correo nuevo.',
      },
      label: 'Bots',
      later: 'Cuatro cosas que conviene saber, nada que decidir.',
      lead: 'Cada bot lee su tipo de correo en cuanto llega y te cuenta en su chat qué hizo y qué te espera. Respondes con palabras o por voz. Recórrelos con un clic o con [ y ].',
      points: [
        {
          description:
            'Cada correo va al bot que se encarga de él: Importante, Puede esperar, Rápido o uno que creaste tú. Lo que no toma ningún bot se queda con Fewmail Bot.',
          title: 'Ordenan el correo en cuanto llega.',
        },
        {
          description:
            'Un bot pregunta antes de tocar cada correo hasta que le dejas actuar por su cuenta. Todo lo que hizo queda en su chat, con el motivo.',
          title: 'Preguntan hasta que confías en ellos.',
        },
        {
          description:
            'Dile a Fewmail Bot «facturas de Hetzner: márcalas como leídas» y di que sí al bot que crea. Pausa, cambia o elimina uno de la misma forma.',
          title: 'Crea uno con una frase.',
        },
      ],
      quick:
        'Mira, de Growthly, es prospección en frío: una desconocida que te vende algo, y tú nunca le escribiste.',
      reply: '1 envía, 2 recuérdamelo, 3 sáltalo',
      settled: {
        remind: 'recordatorio creado',
        send: 'respuesta enviada',
        skip: 'omitido',
      },
      title: 'Un chat para cada tipo de correo.',
    },
    plans: {
      agent: 'El agente',
      details: 'Ver todos los planes en detalle',
      usage: 'Límite del agente al mes',
      everyPlan: 'En todos los planes',
      oneAllowance:
        'Un solo saldo para todo lo que hace el agente: pagas lo que usas y el ruido nunca cuenta',
      forever: 'para siempre',
      free: {
        description:
          'Los bots, la clasificación y la protección. Para siempre.',
      },
      max: {
        description: 'El mismo agente para una bandeja con mucho movimiento.',
      },
      monthly: 'Mensual',
      per: { month: 'al mes', year: 'al año' },
      lite: {
        description: 'El agente completo: lee, escribe y recuerda.',
      },
      pro: {
        description: 'El mismo agente con espacio para más correo.',
      },
      tryFree: (days: number) => `Pruébalo gratis ${days} días`,
      yearly: 'Anual · 2 meses gratis',
    },
    pricingPage: {
      lead: (trialDays: number) =>
        `Los bots en palabras sencillas, la clasificación y la protección son gratis para siempre. Pro es el agente que lee, escribe y recuerda por ti; Max es el mismo agente con espacio para una bandeja con mucho movimiento. Cada cuenta empieza con ${trialDays} días de Pro, y cuando terminan simplemente sigues en Gratis.`,
      otherTool: '¿Estás pensando en otra herramienta?',
      title: 'Paga por el agente, no por la bandeja.',
    },
    startFree: 'Empieza gratis',
    trialNote: (days: number) =>
      `${days} días de Pro, sin tarjeta. Después, gratis todo el tiempo que quieras.`,
    trust: {
      emphasis: 'Pregunta',
      label: 'Tu correo, tu decisión',
      places: 'Funciona sobre el Gmail que ya usas y te encuentra en',
      title: 'Pregunta antes de actuar.',
      vows: [
        {
          description:
            'Los borradores te esperan. Un bot mueve correo por su cuenta solo cuando tú se lo permites, y todo lo que hizo queda en su chat con el motivo.',
          title: 'Nada se envía sin tu aprobación.',
        },
        {
          description:
            'Asuntos, cuerpos, resúmenes y borradores se guardan cifrados en nuestra base de datos. Los borradores guardados se quedan en Gmail, nunca con nosotros.',
          title: 'Cifrado en reposo.',
        },
        {
          description:
            'El escudo antispam aprende de todos mediante hashes con clave. No se comparte ni una dirección ni una palabra de tu correo.',
          title: 'Nunca se usa para entrenar modelos.',
        },
      ],
    },
  },
  skills: {
    bills: 'Facturas y pagos pendientes',
    cancel: 'Cancelar una suscripción de pago',
    cleanup: 'Boletines para limpiar',
    followups: 'Quién te debe una respuesta',
    reading: 'Los boletines del día en un resumen',
    today: 'Lo que requiere tu atención hoy',
    waiting: 'Quién espera tu respuesta',
    week: 'Tu semana en el correo',
  },
  snooze: {
    laterToday: 'Más tarde hoy',
    nextWeek: 'La próxima semana',
    title: 'Posponer',
    tomorrow: 'Mañana',
    unsnooze: 'Volver a recibidos',
    until: (date: string) => `Pospuesto hasta el ${date}`,
    weekend: 'Este fin de semana',
  },
  actionDone: {
    heads_up: 'Entendido',
    commitment: 'Hecho',
    confirm: 'Ya lo confirmé',
    follow_up: 'Ya hice seguimiento',
    pay: 'Ya lo pagué',
    read: 'Ya lo leí',
    renew: 'Ya lo renové',
    schedule: 'Ya lo agendé',
    security: 'Ya lo comprobé',
    sign: 'Ya lo firmé',
  },
  actionLink: {
    confirm: 'Confirmar',
    pay: 'Pagar',
    read: 'Leer',
    renew: 'Renovar',
    sign: 'Firmar',
  },
  actionKind: {
    heads_up: 'Aviso',
    cleanup: 'Darse de baja de todos',
    consent: 'Aprobar',
    commitment: 'Prometido',
    security: 'Compruébalo',
    spam: 'Mover a spam',
    trash: 'Mover a la papelera',
    archive: 'Archivar',
    follow_up: 'Hacer seguimiento',
    mark_read: 'Marcar leído',
    pay: 'Pagar',
    read: 'Vale la pena leer',
    reply: 'Responder',
    schedule: 'Agendar',
    unsubscribe: 'Darse de baja',
  },
  actionStatus: {
    auto_done: 'hecho por su cuenta',
    dismissed: 'omitido',
    done: 'hecho',
    failed: 'falló',
    pending: 'te espera',
  },
  byBot: 'por un bot',
  calendar: {
    tomorrow: 'Mañana',
    allDay: 'Todo el día',
    calendar: 'Calendario',
    create: 'Añadir evento',
    delete: 'Eliminar',
    deleted: 'Evento eliminado',
    description: 'Descripción',
    editEvent: 'Editar evento',
    endBeforeStart: 'El evento termina antes de empezar',
    ends: 'Termina',
    location: 'Ubicación',
    newEvent: 'Nuevo evento',
    next: 'Siguiente',
    openInGoogle: 'Abrir en Google Calendar',
    previous: 'Anterior',
    save: 'Guardar',
    saved: 'Evento guardado',
    saving: 'Guardando el evento…',
    scope: {
      this: 'Solo este evento',
      following: 'Este y los siguientes eventos',
      all: 'Todos los eventos',
    },
    starts: 'Empieza',
    title: 'Calendario',
    titlePlaceholder: 'Añade un título',
    today: 'Hoy',
    untitled: '(Sin título)',
    views: {
      day: 'Día',
      week: 'Semana',
      month: 'Mes',
      year: 'Año',
    },
  },
  category: {
    calendar: 'Calendario',
    finance: 'Finanzas',
    newsletter: 'Newsletter',
    notification: 'Notificación',
    other: 'Otro',
    person: 'Persona',
    promotion: 'Promoción',
    receipt: 'Recibo',
    security: 'Seguridad',
    travel: 'Viajes',
    work: 'Trabajo',
  },
  command: {
    compose: 'Nuevo correo',
    appearance: 'Apariencia',
    upgrade: 'Pasar a Pro',
    theme: {
      dark: 'Oscuro',
      light: 'Claro',
      system: 'Sistema',
    },
  },
  importance: [
    'Ruido',
    'Bueno saberlo',
    'Requiere tu atención pronto',
    'Urgente',
  ],
  justNow: 'justo ahora',
  errors: {
    crashTitle: 'Fewmail tropezó con esta página',
    crashLead:
      'Tu correo está a salvo y nada cambió en Gmail. Recarga; si vuelve a pasar, ya lo sabemos.',
    missingTitle: 'No hay nada en esta dirección',
    calendarAccess:
      'Fewmail no tiene acceso a este calendario. Permítelo en la página Calendario.',
    failed: 'Algo salió mal. Inténtalo de nuevo.',
    needsPro: 'Esto requiere Fewmail Pro.',
    alreadySent: 'Ya se envió; es tarde para deshacerlo.',
    consentChanged:
      'Esto cambió desde que se pidió. Míralo de nuevo y decide en el chat de su bot.',
    notFound: 'Esto ya no existe; puede que se haya eliminado.',
    offline: 'No se puede conectar con Fewmail. Revisa tu conexión.',
  },
  desktop: {
    confirm: 'Iniciar sesión en la app',
    confirmLead: (code: string) =>
      `Fewmail en tu equipo pide iniciar sesión. Comprueba que muestra ${code}.`,
    confirmTitle: '¿Iniciar sesión en la app?',
    expired: 'Este inicio de sesión caducó. Vuelve a empezarlo en la app.',
    lead: 'Ya iniciaste sesión en tu equipo. Puedes cerrar esta pestaña.',
    title: 'Vuelve a la app',
    waiting: (code: string) =>
      `Continúa en tu navegador y comprueba que muestra ${code}.`,
  },
  update: {
    available: 'Hay una nueva versión de Fewmail.',
    reload: 'Recargar',
  },
  keys: {
    forget: 'olvidar',
    reopen: 'reabrir',
    attach: 'adjuntar',
    done: 'hecho',
    openLink: 'abrir enlace',
    writeReminder: 'escribir un recordatorio',
    summary: 'resumen',
    fromSender: 'más del remitente',
    approvePicked: (n: number) => `aprobar ${n} seleccionados`,
    pick: 'seleccionar',
    pickAll: 'seleccionar todo',
    markRead: 'marcar leído',
    markUnread: 'marcar no leído',
    unpick: 'quitar selección',
    pin: 'fijar',
    unpin: 'desfijar',
    copyCode: 'copiar código',
    restore: 'a la bandeja de entrada',
    calendarToday: 'hoy',
    newEvent: 'nuevo evento',
    period: 'anterior / siguiente',
    view: 'vista',
    skills: 'habilidades',
    unsubscribe: 'darse de baja',
    filter: 'filtro',
    reply: 'responder',
    snooze: 'posponer',
    trash: 'papelera',
    archive: 'archivar',
    approve: 'aprobar',
    approveAll: (n: number) => `aprobar las ${n} de este tipo`,
    close: 'cerrar',
    draftReply: 'borrador',
    edit: 'editar',
    expand: 'desplegar / plegar',
    move: 'mover',
    stackEmail: 'correo siguiente / anterior',
    open: 'abrir',
    rename: 'renombrar',
    clearFilter: 'quitar filtro',
    search: 'buscar',
    send: 'enviar',
    skip: 'omitir',
    keep: 'conservar',
    stopEditing: 'dejar de editar',
    rewrite: 'reescribir',
    save: 'guardar',
    deleteEvent: 'eliminar',
  },
  legal: {
    privacy: 'Política de privacidad',
    englishOnly:
      'Este documento se ofrece en inglés, que es la versión vinculante.',
    terms: 'Términos del servicio',
    updated: (date: string) => `Última actualización: ${date}`,
  },
  limits: {
    usage: (date: string) =>
      `Se acabó el uso del agente de este mes. Vuelve el ${date}.`,
  },
  notices: {
    freeUpSpace: 'Liberar espacio',
    mailLost:
      'Fewmail perdió el acceso a tu Gmail y no está leyendo el correo nuevo.',
    mailboxLost: (email: string) => `Fewmail perdió el acceso a ${email}.`,
    reconnect: 'Volver a conectar',
    sendLimit: (email: string, when: string) =>
      `${email} alcanzó el límite diario de envío de Gmail. Podrás enviar de nuevo ${when}.`,
    signInAgain: 'Volver a entrar',
    storageFull: (email: string) =>
      `${email} se quedó sin almacenamiento de Google, así que Gmail rechaza el correo nuevo.`,
    storageFullHint:
      'Libera espacio o consigue más almacenamiento para volver a recibir correo.',
  },
  login: {
    needsGmail:
      'Fewmail necesita acceso a tu Gmail. Vuelve a entrar y deja marcada la casilla de Gmail en la pantalla de Google.',
    agree: ((slots) => [
      'Al continuar aceptas los ',
      slots.terms,
      ' y la ',
      slots.privacy,
      '.',
    ]) as Rich<'privacy' | 'terms'>,
    consent:
      'Nada se envía ni se archiva sin tu permiso. El calendario y los contactos son opcionales.',
    continue: 'Continuar con Google',
    lead: 'Fewmail lee tu correo y solo te muestra lo que requiere tu atención.',
    title: 'Solo lo que importa.',
  },
  mail: {
    inThread: (emails: string) => `${emails} en esta conversación`,
    moreFrom: (name: string) => `Más de ${name}`,
    draftDeleted: 'Borrador eliminado',
    unsubscribeConfirm: (name: string) => `¿Darte de baja de ${name}?`,
    unsubscribeHint:
      'Fewmail te da de baja de la lista y archiva esta conversación. Darse de baja no se puede deshacer.',
    unsubscribing: 'Dándote de baja…',
    pin: 'Fijar',
    unpin: 'Desfijar',
    pinned: 'Fijados',
    showAll: (n: number) => `Ver los ${n}`,
    showFewer: 'Ver menos',
    inboxTotal: (count: string) => `${count} en total`,
    markShownRead: (total: number) =>
      plural('es', total, {
        one: (n) => `Marcar ${n} como leído`,
        other: (n) => `Marcar ${n} como leídos`,
      }),
    oneTimeCode: {
      copied: 'Código copiado',
      copy: 'Copiar código',
    },
    openUnsubscribePage: 'Abrir página',
    unsubscribeYourself:
      'Para dejar esta lista tienes que terminar en su página. Mientras tanto, su correo queda archivado.',
    allMailboxes: 'Todos los buzones',
    filterAbout: {
      focused: 'Lo importante y las personas primero, avisos plegados',
      unread: 'Lo que aún no has leído, por tipo',
      categories:
        'Toda la bandeja por tipo, lo que requiere tu atención primero',
      inbox: 'Todo, lo más reciente primero',
    },
    find: {
      recent: 'Búsquedas recientes',
      tips: 'Consejos',
      clearRecent: 'Borrar',
      describeExample: 'facturas de Anna del mes pasado',
      searching: 'Buscando en tu correo…',
      tip: {
        from: 'Correos de Anna',
        subject: 'El asunto menciona «invoice»',
        attachment: 'Con adjuntos',
        pdf: 'Con un PDF adjunto',
        unread: 'Conversaciones sin leer',
        week: 'De los últimos 7 días',
        describe: 'O descríbelo con tus palabras',
      },
    },
    group: {
      named: 'Remitente o asunto',
      mentioned: 'Mencionado en el texto',
      read: 'Leídos',
      earlier: 'Anteriores',
      important: 'Importantes',
      people: 'Personas',
      plans: 'Agenda y viajes',
      money: 'Dinero',
      updates: 'Notificaciones',
      newsletters: 'Boletines',
      promotions: 'Promociones',
    },
    unread: 'No leído',
    block: 'Bloquear remitente',
    ignoresUnsubscribe: (name: string) => `${name} ignora las bajas`,
    ignoresUnsubscribeHint:
      'Fewmail pidió la baja, pero se sabe que este remitente sigue escribiendo. ¿Enviar su correo a la papelera a partir de ahora? Lo hará un bot, y puedes eliminarlo entre tus bots.',
    blocked: 'Bloqueado. Sus correos ahora van a la papelera.',
    forward: 'Reenviar',
    more: 'Más',
    close: 'Cerrar',
    reply: 'Responder',
    trash: 'Mover a la papelera',
    trashed: 'Movido a la papelera',
    movedToInbox: 'Devuelto a la bandeja de entrada. Gracias por avisar.',
    moveToInbox: 'A la bandeja de entrada',
    backInInbox: 'Movido a la bandeja de entrada',
    deleteDraft: 'Eliminar borrador',
    notSent: 'No enviado: ábrelo para reintentar',
    noRecipients: 'Sin destinatarios',
    notSpam: 'No es spam',
    reportSpam: 'Marcar como spam',
    reportedSpam: 'Marcado. Sus correos ahora van a spam.',
    archive: 'Archivar',
    archived: 'Archivado',
    markedRead: 'Marcado como leído',
    markUnread: 'Marcar como no leído',
    markedUnread: 'Marcado como no leído',
    attachment: 'adjunto',
    draftReply: 'Redactar respuesta',
    due: (date: string) => `vence el ${date}`,
    dueHint: 'Plazo que el agente encontró en este correo',
    empty: {
      focused: 'Bandeja vacía',
      unread: 'Todo leído',
      categories: 'Bandeja vacía',
      inbox: 'Bandeja vacía',
      snoozed: 'Nada pospuesto',
      sent: 'Aún no has enviado nada',
      drafts: 'No hay borradores',
      archive: 'El archivo está vacío',
      spam: 'No hay spam',
      trash: 'La papelera está vacía',
    },
    emptyHint: {
      focused: 'Los correos nuevos aparecerán aquí en cuanto lleguen.',
      unread: 'Los correos nuevos aparecerán aquí en cuanto lleguen.',
      categories: 'Los correos nuevos aparecerán aquí en cuanto lleguen.',
      inbox: 'Los correos nuevos aparecerán aquí en cuanto lleguen.',
      snoozed:
        'Pospón un correo para apartarlo hasta más tarde: volverá a Recibidos sin leer.',
      sent: 'Los correos que envíes aparecerán aquí.',
      drafts: 'Los correos que empieces y no envíes esperan aquí.',
      archive: 'Los correos archivados salen de Recibidos y esperan aquí.',
      spam: 'El spam llega aquí, fuera de tu bandeja.',
      trash: 'Los correos eliminados se quedan aquí 30 días.',
    },
    noResults: 'No se encontró nada',
    noResultsHint: 'Prueba con otras palabras o en otra carpeta.',
    expectsReply: 'Espera respuesta',
    filter: {
      categories: 'Categorías',
      archive: 'Archivo',
      trash: 'Papelera',
      drafts: 'Borradores',
      spam: 'Spam',
      inbox: 'Recibidos',
      snoozed: 'Pospuestos',
      sent: 'Enviados',
      focused: 'Enfoque',
      unread: 'No leídos',
    },
    instruction: 'Dile al agente cómo responder, o pulsa Enter',
    open: 'Abrir',
    search: 'Busca o describe',
    openInGmail: 'Abrir en Gmail',
    openInNewTab: 'Abrir en una pestaña nueva',
    unsubscribe: 'Darse de baja',
    unsubscribed: 'Baja hecha',
    unsubscribeFailed:
      'Este remitente no ofrece una baja que Fewmail pueda usar, así que el correo se archivó, pero sigues en la lista.',
    you: 'Tú',
    sent: 'Enviado',
    writeReply: 'Escribe una respuesta…',
    replyTo: 'Responder a',
    date: 'Fecha',
    authentication: 'Autenticación',
    toLine: (recipients: string) => `para ${recipients}`,
  },
  subscriptions: {
    leftBy: (percent: number) =>
      `${percent} % de sus lectores en Fewmail se dieron de baja`,
    unsubscribeHint:
      'Fewmail te da de baja de la lista y archiva todo lo que envió. Darse de baja no se puede deshacer.',
    archivedOnly:
      'Este remitente no ofrece una baja que Fewmail pueda usar, así que se archivó su correo, pero sigues en la lista y seguirán llegando correos nuevos.',
    count: (total: number) => `Listas de correo: ${total}`,
    empty: 'Ninguna lista de correo te escribió este mes.',
    lead: 'Boletines, promociones y otras listas de correo que te escribieron este mes, las más activas primero. Date de baja de lo que nunca lees: Fewmail sale de la lista y archiva todo lo que envió.',
    opened: (total: number) =>
      total === 0 ? 'ninguno abierto' : `${total} abiertos`,
    title: 'Listas de correo',
    unsubscribe: 'Darse de baja',
    unsubscribed: 'Baja hecha',
  },
  nav: {
    board: 'Tablero',
    menu: 'Menú',
    collapseSidebar: 'Contraer la barra lateral',
    expandSidebar: 'Expandir la barra lateral',
    labels: 'Etiquetas',
    folders: 'Carpetas',
    calendar: 'Calendario',
    subscriptions: 'Listas de correo',
    wrapped: 'Resumen',
    people: 'Personas',
    findPerson: 'Buscar a alguien',
    personMail: 'Ver correos',
    deleteContact: 'Eliminar contacto',
    contactDeleted: 'Contacto eliminado',
    clearSearch: 'Borrar búsqueda',
    mail: 'Correo',
    reading: 'Lectura',
    settings: 'Ajustes',
    syncFailed: 'Falló la sincronización con Gmail, reintentando',
    syncing: 'Leyendo tu bandeja…',
    loading: 'Cargando',
    syncFailedIn: (email: string) =>
      `Falló la sincronización de ${email}, reintentando`,
    syncingIn: (email: string) => `Leyendo ${email}…`,
    home: 'Bots',
    trialLeft: (total: number) =>
      plural('es', total, {
        one: (n) => `Prueba de Pro · queda ${n} día`,
        many: (n) => `Prueba de Pro · quedan ${n} días`,
        other: (n) => `Prueba de Pro · quedan ${n} días`,
      }),
    usage: (percent: number) => `Agente · ${percent} % del mes usado`,
    watching: 'El agente vigila tu bandeja',
  },
  notifications: {
    many: (total: number) =>
      plural('es', total, {
        other: (n) => `${n} novedades de Fewmail`,
      }),
    testBody: 'Así aparecerá el correo urgente.',
    testTitle: 'Las notificaciones funcionan',
  },
  plan: {
    used: (percent: number) => `${percent} % usado`,
    base: 'El límite mensual básico del agente.',
    times: (times: number) => `Límite mensual ${times}× mayor.`,
    free: 'Gratis',
    freeDescription:
      'Correo rápido y tranquilo con reglas simples. Gratis todo el tiempo que quieras.',
    includes:
      'Cada plan de pago añade el agente: cada correo leído y resumido, respuestas redactadas con tu voz, reglas en palabras sencillas, Telegram y MCP.',
    manage: 'Gestionar facturación',
    price: (usd: number) => `$${usd} / mes`,
    priceYearly: (usd: number) => `$${usd} / año`,
    lite: 'Lite',
    max: 'Max',
    pro: 'Pro',
    cancels: (plan: string, date: string) =>
      `${plan} hasta el ${date}, después Gratis.`,
    choose: (plan: string) => `Elegir ${plan}`,
    proRenews: (date: string) => `Se renueva el ${date}.`,
    resets: (date: string) => `Se reinicia el ${date}.`,
    title: 'Plan',
    trial: 'Prueba de Pro',
    welcome: (plan: string) =>
      `Te damos la bienvenida a ${plan}. El agente vuelve a estar en marcha.`,
    yearly: 'Pagar anualmente',
    yearlyHint: 'Dos meses gratis.',
    trialDescription: (date: string) =>
      `Todo Pro hasta el ${date}, luego gratis. Sin tarjeta.`,
    upgrade: 'Otros planes',
    usage: 'Este mes',
  },
  queue: {
    addToCalendar: 'Añadir al calendario',
    pick: 'Seleccionar',
    picked: (n: number) => `${n} seleccionados`,
    unpick: 'Quitar',
    askedByYou: 'Lo pediste tú',
    shorterInstruction: 'Hazlo más corto.',
  },
  decide: {
    changed: (items: string) =>
      `${items} cambió mientras respondías: míralo otra vez.`,
    did: {
      always_archive: 'a partir de ahora un bot archiva su correo',
      always_mark_read: 'a partir de ahora un bot marca su correo como leído',
      approve: 'hecho',
      cancel: 'detenido, vuelve a esperarte',
      keep: 'se queda como siempre',
      rewrite: 'respuesta reescrita',
      shorter: 'respuesta más corta',
      skip: 'omitido',
      unsubscribe: 'baja hecha',
    },
    done: (items: string) => `Hecho: ${items}.`,
    draft: 'Mi respuesta:',
    failed: (items: string) => `No pude hacerlo con ${items}: sigue esperando.`,
    heard: (text: string) => `He oído: «${text}».`,
    hint: (a: string, b: string) =>
      `Responde con palabras, por ejemplo «${a}, ${b}».`,
    limit: (count: number, date: string) =>
      `En el plan gratuito entiendo ${count} respuestas con palabras al mes, y se han agotado hasta el ${date}. Con una suscripción respondes cuanto quieras, también por voz.`,
    newSender: (name: string, count: number, opened: number) =>
      `Nuevo de ${name}: ${plural('es', count, { one: (n) => `${n} correo`, other: (n) => `${n} correos` })} en dos semanas, ${opened} abiertos. ¿Darte de baja, archivar siempre o dejarlo como siempre?`,
    oneByOne: (items: string) =>
      `Envío un correo por aprobación. ¿Cuál primero: ${items}?`,
    say: {
      send: 'envía',
      skip: 'omite',
      unsubscribe: 'cancela la suscripción',
      yes: 'sí',
    },
    sending: (to: string) => `Enviando a ${to}`,
    sendingIn: (to: string, seconds: number) =>
      `Envío a ${to} en ${seconds} s. Escribe «cancela» para detenerlo.`,
    suggestion: (
      name: string,
      count: number,
      effect: 'archive' | 'mark_read'
    ) =>
      effect === 'archive'
        ? `${name}: ${plural('es', count, { one: (n) => `${n} correo`, other: (n) => `${n} correos` })} este mes y ninguno te necesitó. ¿Hago un bot que los archive solo?`
        : `${name}: ${plural('es', count, { one: (n) => `${n} correo`, other: (n) => `${n} correos` })} este mes y ninguno te necesitó. ¿Hago un bot que los marque como leídos solo?`,
    preset: (name: string, job: string) =>
      `¿Hago un bot ya listo, ${name}? Su tarea: «${job}».`,
    presetBoard: (name: string) =>
      `¿Hago un bot ya listo, ${name}? Guarda las promesas y las fechas límite de tu correo y te avisa cuando vence una.`,
    tidy: (count: number) =>
      plural('es', count, {
        one: (n) =>
          `¿Ordeno ${n} correo tranquilo como propongo (archivar o marcar como leído)?`,
        other: (n) =>
          `¿Ordeno ${n} correos tranquilos como propongo (archivar o marcar como leído)?`,
      }),
    unclear: (items: string) =>
      `No entendí a cuál te refieres: ${items}. Escribe su número.`,
    unclearOne: (item: string) =>
      `No entendí qué hacer con ${item}: escribe sí o no.`,
    waiting: (count: number) =>
      plural('es', count, {
        one: (n) => `${n} cosa te espera:`,
        other: (n) => `${n} cosas te esperan:`,
      }),
    whenDone: (said: string) => `Escribe «${said}» cuando lo hayas hecho.`,
  },
  bots: {
    voiceMessage: 'Mensaje de voz',
    record: 'Grabar un mensaje de voz',
    stopRecording: 'Enviar el mensaje de voz',
    cancelRecording: 'Descartar el mensaje de voz',
    micDenied:
      'Fewmail no puede usar el micrófono. Permítelo en la configuración del sitio de tu navegador.',
    hearFailed: 'No lo entendí. Inténtalo otra vez o escríbelo.',
    profile: 'Lo que hago',
    closeProfile: 'Cerrar',
    since: (date: string) => `Trabajando desde el ${date}`,
    status: {
      acts: 'Actúa por su cuenta',
      asks: 'Pregunta antes de cada correo',
      last: (time: string) => `último a las ${time}`,
      paused: (date: string) => `En pausa hasta el ${date}`,
      reading: (n: number) =>
        plural('es', n, {
          one: () => `leyendo un correo nuevo`,
          many: (count) => `leyendo ${count} correos nuevos`,
          other: (count) => `leyendo ${count} correos nuevos`,
        }),
      waiting: (n: number) =>
        plural('es', n, {
          one: () => `Una cosa te espera`,
          many: (count) => `${count} cosas te esperan`,
          other: (count) => `${count} cosas te esperan`,
        }),
      watching: 'Vigila tu correo',
    },
    intro: {
      acts: 'Actúo por mi cuenta, sin ti: todo lo que hago aparece aquí y puedes deshacerlo.',
      asks: 'Antes de tocar un correo, te pregunto aquí. Déjame actuar por mi cuenta y me encargaré sin ti.',
      board:
        '¡Hola! Llevo las promesas y fechas límite de tu correo: lo que te deben, lo que prometiste y lo que vence pronto, y te lo recuerdo cuando llega la fecha. Pregúntame quién te debe qué.',
      changeInProfile:
        'Para cambiar lo que hago, pulsa mi nombre arriba y abre «Lo que hago».',
      change: 'Escríbeme para cambiar lo que hago o para que te recuerde algo.',
      fewmail:
        'Hola, soy Fewmail Bot. Leo todo el correo que no toma ninguno de tus bots y te muestro solo lo que te necesita. Nada cambia en Gmail sin tu aprobación. Pregúntame lo que quieras sobre tu correo, pídeme que te recuerde algo o que cree un bot que se encargue de parte de él sin ti.',
      own: (name: string) => `Hola, soy ${name}. Esto es lo que cuido:`,
    },
    pause: {
      day: 'Hasta mañana',
      hint: 'En pausa no toma correos; se los queda Fewmail Bot.',
      month: 'Un mes',
      resume: 'Reanudar',
      title: 'Pausar',
      week: 'Una semana',
    },
    week: {
      approved: 'con tu aprobación',
      auto: 'por su cuenta',
      title: 'Últimos 7 días',
      waiting: 'te esperan',
    },
    lately: 'Lo último',
    notifications: 'Notificaciones',
    quiet: {
      hide: 'Ocultar',
      show: 'Mostrar',
      week: (n: number) =>
        plural('es', n, {
          one: () => `Un cambio en tu correo en los últimos 7 días`,
          many: (count) =>
            `${count} cambios en tu correo en los últimos 7 días`,
          other: (count) =>
            `${count} cambios en tu correo en los últimos 7 días`,
        }),
    },
    chatMenu: 'Acciones del chat',
    clear: 'Borrar historial',
    clearConfirm: (name: string) => `¿Borrar el chat con ${name}?`,
    clearHint:
      'Sus mensajes se borran para siempre. Lo que hizo en tu correo se queda, igual que los recordatorios que puso.',
    cleared: 'Historial borrado',
    deleteFolder: 'Eliminar carpeta',
    deleteFolderConfirm: (name: string) => `¿Eliminar la carpeta ${name}?`,
    deleteFolderHint:
      'Sus bots se quedan en la lista, fuera de cualquier carpeta.',
    moveTo: 'Mover a carpeta',
    newFolder: 'Carpeta nueva',
    noFolder: 'Sin carpeta',
    pin: 'Fijar',
    rename: 'Renombrar',
    renameFolder: 'Renombrar carpeta',
    unpin: 'Desfijar',
    add: 'Nuevo bot',
    answering: 'Escribiendo…',
    cancelReply: 'Cancelar respuesta',
    cards: {
      autoDone: (n: number) =>
        plural('es', n, {
          one: () => 'Hice uno por mi cuenta.',
          many: (count) => `Hice ${count} por mi cuenta.`,
          other: (count) => `Hice ${count} por mi cuenta.`,
        }),
      dismissed: (n: number) =>
        plural('es', n, {
          one: () => 'Te saltaste uno.',
          many: (count) => `Te saltaste ${count}.`,
          other: (count) => `Te saltaste ${count}.`,
        }),
      done: (n: number) =>
        plural('es', n, {
          one: () => 'Uno está hecho, aprobado por ti.',
          many: (count) => `${count} están hechos, aprobados por ti.`,
          other: (count) => `${count} están hechos, aprobados por ti.`,
        }),
      failed: (n: number) =>
        plural('es', n, {
          one: () => 'Gmail rechazó uno.',
          many: (count) => `Gmail rechazó ${count}.`,
          other: (count) => `Gmail rechazó ${count}.`,
        }),
      pending: (n: number) =>
        plural('es', n, {
          one: () => 'Uno te espera.',
          many: (count) => `${count} te esperan.`,
          other: (count) => `${count} te esperan.`,
        }),
    },
    composer: (name: string) => `Escribe a ${name} sobre su correo`,
    copied: 'Copiado',
    copy: 'Copiar',
    created: 'Bot creado. Lee el correo nuevo desde ahora.',
    delete: 'Eliminar bot',
    deleteConfirm: (name: string) => `¿Eliminar ${name}?`,
    deleteHint:
      'Su chat se va con él. Su correo se queda donde está, y el correo nuevo parecido irá a Fewmail.',
    deleted: 'Bot eliminado',
    earlier: 'Mostrar anteriores',
    edit: 'Ajustes del bot',
    effect: {
      always_show: 'Mostrarme cada uno',
      archive: 'Archivarlo',
      collect: 'Solo reunirlo',
      draft_reply: 'Redactar respuesta',
      mark_read: 'Marcarlo como leído',
      promises: 'Las promesas y fechas límite que sigo',
      tidy: 'Ordenarlo',
      trash: 'Moverlo a la papelera',
      unsubscribe: 'Darse de baja',
    },
    empty: 'Aún no hay nada. Cuando llegue correo mío, escribiré aquí.',
    enabled: 'Actúa por su cuenta',
    enabledHint: {
      off: 'Apagado, primero te pide aprobar cada correo.',
      on: 'Encendido, actúa sin preguntar; todo lo que hace aparece en su chat.',
    },
    instruction: 'Qué correos y qué hacer con ellos',
    purpose: {
      again:
        'Eso aún no dice qué correos son míos. Dime de qué correo me ocupo y, si quieres, qué hago con él, p. ej. «Facturas de Hetzner, márcalas como leídas». Hasta entonces no tomo ningún correo.',
      ask: 'Dime para qué soy',
      intro: (name: string) =>
        `Hola, soy ${name}. Dime para qué soy: qué correos son míos y qué hacer con ellos. Hasta entonces no tomo ningún correo.`,
      placeholder: 'p. ej. Facturas de Hetzner, márcalas como leídas',
      status: 'Espera saber para qué es',
      taken: (effect: string, inWords: boolean) =>
        `Entendido, ese correo es mío a partir de ahora. Qué hago con él: «${effect}». ${inWords ? 'Escríbeme para cambiarlo.' : 'Para cambiarlo, pulsa mi nombre arriba y abre «Lo que hago».'}`,
    },
    instructionPlaceholder:
      'p. ej. Marcar como leídas las facturas de Hetzner o archivar las notificaciones de LinkedIn',
    mute: 'Silenciar',
    muted: 'Silenciado: sin notificaciones de este bot',
    name: 'Nombre',
    namePlaceholder: 'p. ej. Facturas',
    noPlan:
      'No puedo responderte: en el plan gratuito no tengo tokens para una conversación. Suscríbete y soy todo tuyo.',
    now: 'Esperando ahora',
    suggestions: 'Sugerencias',
    nudge: {
      noReply: 'Aún no hay respuesta en esa conversación.',
      replied: 'Desde entonces llegó una respuesta en esa conversación.',
    },
    promises: (n: number) =>
      plural('es', n, {
        one: () => 'Anoté una promesa.',
        many: (count) => `Anoté ${count} promesas.`,
        other: (count) => `Anoté ${count} promesas.`,
      }),
    react: 'Reaccionar',
    reaction: 'Reacción',
    reply: 'Responder',
    save: 'Guardar',
    saved: 'Guardado',
    simple: {
      title: {
        from: (value: string) => `De «${value}»`,
        mailingList: () => 'Cualquier lista de correo',
        subject: (value: string) => `El asunto contiene «${value}»`,
      },
    },
    spent: (date: string) =>
      `No puedo responder hasta el ${date}: se agotó el uso de este mes.`,
    steps: (n: number) =>
      plural('es', n, {
        one: () => 'Un paso',
        many: (count) => `${count} pasos`,
        other: (count) => `${count} pasos`,
      }),
    subscribe: 'Suscribirse',
    fewmail: 'Fewmail Bot',
    fewmailJob: 'Crea tus bots, encuentra correos y responde preguntas',
    title: 'Bots',
    toLatest: 'Ir a lo más reciente',
    unmute: 'Quitar silencio',
    whatItDoes: 'Qué hace con ellos',
    you: 'Tú',
  },
  settings: {
    disconnectConfirm: (name: string) => `¿Desconectar ${name}?`,
    messengerDisconnectHint:
      'El bot dejará de escribirte. Para volver a conectarlo hará falta un enlace nuevo de esta página.',
    knowledge: {
      description:
        'Precios, direcciones, disponibilidad, cómo te gusta responder. El agente lo usa en borradores y autocompletado.',
      placeholder:
        'p. ej. La consultoría cuesta $150/h. Los viernes no atiendo llamadas. Mi dirección es…',
      title: 'Lo que el agente debe saber',
    },
    labels: {
      description:
        'Ordena el correo en etiquetas Fewmail/… para que Gmail en tu móvil muestre el mismo orden.',
      title: 'Etiquetas del agente en Gmail',
    },
    snippets: {
      deleted: 'Fragmento eliminado',
      add: 'Añadir fragmento',
      body: 'Texto',
      delete: 'Eliminar',
      description:
        'Escribe ; en el editor para insertar un fragmento por su nombre.',
      name: 'Nombre',
      title: 'Fragmentos',
    },
    account: 'Cuenta',
    agent: 'Agente',
    deleteAccount: 'Eliminar cuenta',
    deleteConfirm: 'Eliminar todo',
    deleteDescription:
      'Elimina de inmediato tu cuenta, el correo sincronizado, borradores y bots de Fewmail. Tu Gmail no se toca. Un plan de pago se cancela de inmediato.',
    deleteFailed: 'La cuenta no se eliminó. Inténtalo de nuevo en un minuto.',
    deleteSignIn:
      'Para confirmar que eres tú, vuelve a iniciar sesión con Google y luego elimina la cuenta.',
    deleteTitle: '¿Eliminar tu cuenta de Fewmail?',
    cancel: 'Cancelar',
    integrations: 'Integraciones',
    language: 'Idioma',
    languageSearch: 'Buscar idioma',
    languageDescription:
      'App, bot y resúmenes. Las respuestas siguen al correo.',
    legal: 'Legal',
    mailboxes: {
      removeConfirm: (email: string) => `¿Quitar ${email}?`,
      removeHint:
        'Fewmail deja de leer este buzón y olvida lo que leyó. En Gmail no cambia nada.',
      add: 'Añadir Gmail',
      addDescription:
        'El correo de otra cuenta de Gmail llega a los mismos bots y a la misma bandeja. Nunca sirve para entrar aquí: iniciar sesión con ella abre un Fewmail aparte.',
      added: 'Buzón añadido. Su correo aparecerá en un minuto.',
      failed:
        'No se pudo añadir el buzón. Permite el acceso a Gmail e inténtalo de nuevo.',
      lost: 'Se perdió el acceso a Gmail. Añádelo de nuevo para reconectarlo.',
      off: 'Desactivado. Fewmail no lo lee y oculta su correo hasta que lo actives.',
      reading: 'Leyendo el correo…',
      remove: 'Quitar',
      retrying:
        'Gmail no responde ahora mismo. Fewmail lo volverá a intentar solo.',
      signIn: 'Inicias sesión con esta',
      signInChosen: 'Es la cuenta con la que inicias sesión. Elige otra.',
      signInLost:
        'Se perdió el acceso a Gmail. Vuelve a iniciar sesión para reconectarlo.',
      synced: (ago: string) => `Sincronizado ${ago}`,
      title: 'Buzones',
    },
    mcp: {
      disconnectHint:
        'Dejará de poder leer tu correo hasta que lo vuelvas a conectar.',
      allow: 'Permitir',
      connected: (ago: string) => `Conectado ${ago}`,
      copy: 'Copiar URL',
      defaultName: 'Cliente MCP',
      deny: 'Rechazar',
      description:
        'Pueden leer tu correo, redactar respuestas y enviarlas cuando confirmes.',
      disconnect: 'Desconectar',
      paste:
        'Añade esta URL como conector en tu app e inicia sesión en Fewmail.',
      request: (app: string) => `${app} quiere usar tu Fewmail`,
      title: 'Conecta Claude, Cursor o cualquier cliente MCP',
    },
    signedInWithGoogle: 'Sesión iniciada con Google',
    signOut: 'Cerrar sesión',
    notifications: {
      blocked:
        'Las notificaciones están bloqueadas. Permítelas en la configuración del sitio del navegador.',
      browser: 'Este navegador',
      desktop: 'Este equipo',
      messengerOff: 'El correo urgente se queda en Fewmail.',
      messengerOn: 'El correo urgente llega al chat al momento.',
      notConfigured:
        'Las notificaciones del navegador no están configuradas en este servidor.',
      off: 'Recibe aquí el correo urgente, incluso con Fewmail cerrado.',
      on: 'El correo urgente aparece aquí. Varios a la vez llegan como uno.',
      title: 'Notificaciones',
      test: 'Enviar una prueba',
      testFailed:
        'No llegó. Desactiva las notificaciones y vuelve a activarlas.',
      testSent:
        'Enviada. ¿No la ves? Permite las notificaciones de tu navegador en los ajustes de tu ordenador.',
      testSentDesktop:
        'Enviada. ¿No la ves? Permite las notificaciones de Fewmail en los ajustes de tu ordenador.',
      unsupported: 'Este navegador no puede mostrar notificaciones.',
    },
    telegram: {
      connect: 'Conectar Telegram',
      disconnect: 'Desconectar',
      linked:
        'El correo urgente llega al momento. Aprueba y edita borradores desde el chat.',
      linkedQuiet: 'Aprueba y edita borradores desde el chat.',
      notConfigured: 'El bot de Telegram no está configurado en este servidor.',
      unlinked: 'Recibe el correo urgente y aprueba borradores desde Telegram.',
    },
    whatsapp: {
      connect: 'Conectar WhatsApp',
      disconnect: 'Desconectar',
      linked:
        'El correo urgente llega al momento. Aprueba y edita borradores desde el chat.',
      linkedQuiet: 'Aprueba y edita borradores desde el chat.',
      notConfigured: 'El bot de WhatsApp no está configurado en este servidor.',
      unlinked: 'Recibe el correo urgente y aprueba borradores desde WhatsApp.',
    },
    title: 'Ajustes',
  },
  spam: {
    reasonList: 'En una lista pública de dominios de spam',
    reasonPattern: {
      auth: 'Falló la autenticación del remitente: la dirección es falsa',
      infra:
        'Enviado desde una red que varios usuarios de Fewmail marcaron como spam',
      link: 'Enlaces a sitios que varios usuarios de Fewmail marcaron como spam',
      signals: 'Dominio nuevo, dirección rara y autenticación débil a la vez',
      template:
        'El mismo texto que varios usuarios de Fewmail marcaron como spam',
    },
    reasonCommunity: 'Varios usuarios de Fewmail lo marcaron como spam',
    reasonYou: 'Marcaste a este remitente como spam',
    suspect: 'Parece spam',
    imagesHidden: 'Las imágenes están ocultas en el spam.',
    openFile: {
      action: 'Abrir',
      description:
        'Este correo está en spam. Abre sus archivos solo si confías en el remitente.',
      title: (name: string) => `¿Abrir ${name}?`,
    },
    showImages: 'Mostrar imágenes',
  },
  starterBots: {
    board: { name: 'Tablero' },
    important: {
      instruction:
        'Lo que necesita un paso mío: personas que esperan mi respuesta, facturas por pagar, alertas de seguridad, cualquier cosa de mi banco o del gobierno. Mostrarme cada uno',
      name: 'Importante',
    },
    later: {
      instruction:
        'Bueno saberlo, pero sin decidir nada: novedades de servicios que uso, envíos, eventos y fechas',
      name: 'Puede esperar',
    },
    quick: {
      instruction:
        'Ruido que borraría sin leer: notificaciones, recibos, boletines, promociones y ventas en frío. Ordenarlos: archivar, marcar como leído o darse de baja, lo que encaje',
      name: 'Rápido',
    },
  },
  telegram: {
    approveAlike: 'Aprobar a la vez todas las tarjetas de un tipo:',
    chatTaken:
      'Este chat ya está conectado a otra cuenta de Fewmail. Desconecta Telegram allí primero (Ajustes → Integraciones) y vuelve a abrir el enlace.',
    queueChanged:
      'Las tarjetas cambiaron desde entonces. Esto es lo que requiere tu atención ahora:',
    heard: (text: string) => `He oído: «${text}»`,
    voiceFailed: 'No lo he entendido. Inténtalo de nuevo o escríbelo.',
    help: 'Escribe o di lo que necesitas:\n• pregunta por tu correo: «¿cuándo se renueva Netflix?»\n• di qué responder: «dile a Ana que firmo mañana»\n• pídeme algo: «archiva siempre los boletines de Medium»\n• responde a uno de mis borradores para cambiarlo',
    canceled: 'Cancelado. El borrador vuelve a tu cola.',
    sendingIn: (seconds: number) => `Enviando en ${seconds} s`,
    undo: 'Deshacer',
    commands: { queue: 'Lo que requiere tu atención' },
    connectFirst: (url: string) =>
      `¡Hola! Soy Fewmail. Aquí en Telegram te aviso cuando llega correo urgente, te muestro lo que requiere tu atención y envío las respuestas que apruebes.\n\nEste chat aún no está conectado a tu Fewmail. Lleva un minuto:\n1. Abre los ajustes de Fewmail: ${url}\n2. En Integraciones, toca «Conectar Telegram» (es parte de Fewmail Pro).\n3. Telegram te traerá de vuelta aquí: pulsa Iniciar y listo.`,
    connected:
      'Conectado. Te avisaré cuando llegue algo urgente.\n\n/queue: lo que requiere tu atención',
    done: 'Hecho',
    draft: 'Borrador:',
    edit: 'Editar',
    editPrompt:
      'Envíame el texto que quieres usar, o dime cómo cambiarlo empezando por «/», p. ej. «/más formal».',
    newDraft: 'Nuevo borrador:',
    nothing: 'Ahora mismo nada requiere tu atención.',
    proOnly:
      'Telegram forma parte de Fewmail Pro. Abre Ajustes → Plan en Fewmail para pasarte.',
    draftClipped:
      'Recortado aquí. «Enviar» envía el borrador completo: léelo en Fewmail.',
    rewriting: 'Reescribiendo…',
    send: 'Enviar',
    sendThis: 'Enviar esto',
    shorter: 'Más corto',
    skip: 'Omitir',
    skipped: 'Omitido',
    somethingWrong: 'Algo salió mal',
    urgent: 'Urgente',
    willSend: 'Enviaré:',
  },
  today: {
    working: 'En ello…',
    botSuggestion: {
      done: {
        archive:
          'Un bot nuevo archiva desde ahora el correo de este remitente.',
        mark_read:
          'Un bot nuevo marca desde ahora como leído el correo de este remitente.',
      },
      label: 'Bot sugerido',
      lead: (count: number, effect: 'archive' | 'mark_read') =>
        effect === 'archive'
          ? `${count} correos este mes, y el agente archivaría cada uno`
          : `${count} correos este mes, y el agente marcaría cada uno como leído`,
      no: 'No, gracias',
      yes: {
        archive: 'Archivar siempre',
        mark_read: 'Marcar siempre como leído',
      },
    },
    newSender: {
      archive: 'Archivar siempre',
      archived: 'Un bot nuevo archiva desde ahora el correo de este remitente.',
      keep: 'Mantener como siempre',
      label: 'Remitente nuevo',
      lead: (count: number, opened: number) =>
        `${count} correos en dos semanas, ${opened === 0 ? 'ninguno abierto' : `${opened} abiertos`}`,
    },
    readingNow: (total: number) =>
      plural('es', total, {
        one: () => 'El agente está leyendo un correo nuevo',
        many: (n) => `El agente está leyendo ${n} correos nuevos`,
        other: (n) => `El agente está leyendo ${n} correos nuevos`,
      }),
    allDone: 'Todo listo. No tienes nada pendiente.',
    allDoneLead:
      'Sigo leyendo el correo nuevo. Todo lo que requiera tu atención aparecerá aquí.',
    allowanceSpent: (date: string) =>
      `Se acabó el uso del agente de este mes: los resúmenes y borradores vuelven el ${date}. Hasta entonces sigo anotando promesas y fechas límite.`,
    waitingIn: 'En los chats:',
    byBots: (n: number) => `Tus bots se encargaron de ${n}.`,
    decisions: 'Decisiones',
    journal: {
      approved: 'Aprobado por ti',
      byBot: (bot: string) => `Tu bot: ${bot}`,
      failed: 'No funcionó',
      lead: 'Los últimos 7 días. Cada cambio en tu correo o calendario lo aprobaste tú o lo hizo un bot al que dejaste actuar por su cuenta.',
      title: 'Hecho en tu correo',
    },
    progress: (done: number, total: number) => `${done} de ${total}`,
    mostlyNoise: (people: number) =>
      people === 0
        ? 'Todo son boletines y notificaciones.'
        : `Casi todo boletines y notificaciones; solo ${people} de personas.`,
    worth: {
      awaiting: (total: number) =>
        plural('es', total, {
          one: () => '1 esperando respuesta',
          other: (n) => `${n} esperando respuesta`,
        }),
      dated: (total: number) =>
        plural('es', total, {
          one: () => '1 con fecha',
          other: (n) => `${n} con fecha`,
        }),
    },
    worthKnowing: 'Para tener en cuenta',
    canWait: 'Puede esperar',
    canWaitEmpty: {
      lead: 'Aquí se reúnen los correos para leer cuando tengas un momento y las respuestas que esperas.',
      title: 'Nada en espera.',
    },
    improve: {
      empty: {
        lead: 'Cuando el agente vea que tratas a un remitente siempre igual, te ofrecerá un bot aquí.',
        title: 'Ninguna sugerencia por ahora.',
      },
      lead: (total: number) =>
        plural('es', total, {
          one: () => 'Un bot que el agente podría crear para ti.',
          many: (n) => `${n} bots que el agente podría crear para ti.`,
          other: (n) => `${n} bots que el agente podría crear para ti.`,
        }),
      title: 'El agente sugiere',
    },
    quick: 'Rápido',
    needsLook: 'Requiere tu atención',
    tidy: {
      failed: (emails: string) =>
        `Gmail no cambió ${emails}. Inténtalo de nuevo en un momento.`,
      confirm: (emails: string) => `¿Ordenar ${emails}?`,
      running: 'Ordenando…',
      unsubscribeHint:
        'Algunos son listas de las que Fewmail te dará de baja, y eso no se puede deshacer.',
      review: 'Revisar',
      reviewLead:
        'Propongo quitar estos correos; junto a cada uno, el porqué. Apruébalos todos a la vez o conserva los que deban quedarse.',
      reviewTitle: 'Revisa lo que propone el agente',
      done: (n: number) => `${n} ordenados`,
      keep: 'Conservar',
      run: 'Aprobar todo',
      untilYouApprove: 'Nada cambia en tu correo hasta que lo apruebes',
    },
    pauseListening: 'Pausar',
    resumeListening: 'Reanudar',
    awaiting: 'Esperando respuesta',
    hint: {
      messengers: {
        lead: 'Recibe el correo urgente y aprueba borradores en el mensajero que ya usas.',
        title: 'Telegram o WhatsApp',
      },
      notNow: 'Ahora no',
      setUp: 'Configurar',
      turnOn: 'Activar',
    },
    dates: 'Fechas y reuniones',
    done: 'Hecho',
    firstRead:
      'Empezamos por tu correo de los últimos tres días. Todo lo que requiera tu atención aparecerá aquí automáticamente.',
    approvedMany: (n: number) => `${n} aprobadas`,
    listen: 'Escuchar',
    handled: {
      spam: (n: number) => `A spam: ${n}`,
      archived: (n: number) => `Archivados: ${n}`,
      markedRead: (n: number) => `Marcados como leídos: ${n}`,
      review: 'Revisar',
      total: (n: number) => `Gestionados: ${n}`,
      unsubscribed: (n: number) => `Bajas: ${n}`,
    },
    headline: (total: number) =>
      total === 0
        ? 'Todo en calma.'
        : plural('es', total, {
            one: () => 'Una cosa requiere tu atención.',
            other: (n) => `${n} cosas requieren tu atención.`,
          }),
    period: (days: number) =>
      days === 1 ? 'en el último día' : `en los últimos ${days} días`,
    pulse: {
      lists: (n: number) => `${n} de listas de correo`,
      people: (n: number) => `${n} de personas`,
      total: (total: number, period: string) =>
        plural('es', total, {
          one: (n) => `${n} correo ${period}`,
          other: (n) => `${n} correos ${period}`,
        }),
    },
    saved: (minutes: number) =>
      `Fewmail te ahorró cerca de ${formatMinutes('es', minutes)} esta semana`,
    recent: (period: string) => `También ${period}`,
    sent: 'Enviado',
  },
  bulk: {
    badge: (n: number) => `Enviado a más de ${n} usuarios de Fewmail`,
    reason: (n: number) =>
      `Envío masivo: más de ${n} usuarios de Fewmail recibieron el mismo texto`,
  },
  cold: {
    reason: 'Contacto en frío: alguien a quien nunca escribiste te ofrece algo',
  },
  board: {
    lead: {
      coming: (total: number) =>
        plural('es', total, {
          one: () => 'Se acerca una fecha límite.',
          other: (n) => `Se acercan ${n} fechas límite.`,
        }),
      owed: (amounts: string) => `Te deben ${amounts}.`,
      promised: (total: number) =>
        plural('es', total, {
          one: () => 'Prometiste una cosa.',
          other: (n) => `Prometiste ${n} cosas.`,
        }),
      waiting: (total: number) =>
        plural('es', total, {
          one: () => 'Una promesa que te hicieron sigue abierta.',
          other: (n) => `${n} promesas que te hicieron siguen abiertas.`,
        }),
    },
    section: {
      coming: 'Se acerca',
      owed: 'Te deben',
      promised: 'Prometiste',
    },
    state: {
      acknowledged: 'respondieron, aún sin hacer',
      broken: 'no pasó',
      cancelled: 'cancelado',
      fulfilled: 'hecho',
      in_progress: 'en camino',
      open: 'esperando',
      overdue: 'vencido',
    },
    by: (date: string) => `hasta el ${date}`,
    lastDay: (date: string) => `fecha límite: ${date}`,
    done: 'Hecho',
    forget: 'Olvidar',
    reopen: 'Reabrir',
    markedDone: 'Marcado como hecho',
    forgotten: 'Olvidado',
    reopened: 'Reabierto',
  },
  cleanup: {
    emails: (total: number) =>
      plural('es', total, {
        one: () => '1 correo',
        many: (n) => `${n} correos`,
        other: (n) => `${n} correos`,
      }),
    reason: (total: number) => `${total} correos este mes, ninguno abierto`,
    title: (total: number) =>
      plural('es', total, {
        one: () => 'Darse de baja de un boletín que nunca abres',
        many: (n) => `Darse de baja de ${n} boletines que nunca abres`,
        other: (n) => `Darse de baja de ${n} boletines que nunca abres`,
      }),
  },
  clearOut: {
    partial:
      'Gmail detuvo parte de la limpieza. Lo que ya se movió puede volver.',
    groups: {
      lists: 'Boletines que nunca abres',
      notifications: 'Notificaciones leídas, de más de un mes',
      old: 'Todo lo de hace más de un año',
      promotions: 'Publicidad y redes sociales, de más de 3 días',
    },
    done: (emails: string) => `${emails} limpiados`,
    empty: 'Nada que limpiar: la bandeja ya está en orden.',
    lead: (emails: string) => `${emails} en la bandeja. Esto puede irse.`,
    leadCapped: (emails: string) =>
      `Más de ${emails} en la bandeja. Esto puede irse.`,
    left: (emails: string) => `Quedan ${emails} en la bandeja`,
    listsFrom: (names: string, more: number) =>
      more ? `${names} y ${more} más` : names,
    ready: (emails: string) => `Se pueden quitar ${emails}`,
    review: 'Revisar',
    run: (emails: string) => `Limpiar ${emails}`,
    safe: 'No se borra nada. El correo limpiado se archiva con la etiqueta Fewmail/Cleared y vuelve con un clic; además, te das de baja de los boletines.',
    scanning: 'Leo toda la bandeja, solo los encabezados. Hasta un minuto.',
    title: 'Limpiar la bandeja de entrada',
    undo: 'Devolverlo todo',
    undone: (emails: string) => `${emails} de vuelta en la bandeja`,
  },
  wrapped: {
    busiest: (day: string, hours: string) =>
      `Día con más correo: ${day} · hora con más correo: ${hours}`,
    copied: 'Enlace copiado',
    copyLink: 'Copiar enlace',
    cta: 'Consigue el tuyo con Fewmail',
    emails: 'correos recibidos',
    empty:
      'Aún no hay correo suficiente para contar la historia. Vuelve en unos días.',
    handled: 'correos gestionados por Fewmail',
    handledHint:
      'Fewmail no cambia nada en Gmail sin tu aprobación. Deja que un bot actúe por su cuenta y gestionará este correo por ti.',
    people: 'Quién escribió más',
    period: { month: 'Este mes', year: 'Este año' },
    replies: 'respuestas redactadas por Fewmail y enviadas',
    saveImage: 'Guardar imagen',
    saved: 'ahorrados por Fewmail',
    shareNote:
      'El enlace y la imagen muestran solo estas cifras, nunca nombres ni direcciones.',
    shared: { month: 'Un mes en el correo', year: 'Un año en el correo' },
    spam: 'correos de spam frenados',
    split: (people: string, lists: string, other: string) =>
      `${people} de personas · ${lists} de boletines · ${other} otros`,
    title: { month: 'Tu mes en el correo', year: 'Tu año en el correo' },
    unsubscribed: 'boletines abandonados',
  },
  reading: {
    markAllRead: 'Marcar todo como leído',
    summary: 'Lo que dicen tus boletines',
    worth: 'Vale la pena leerlo entero',
    leftOut: (n: number) => `Fuera del resumen: ${n}, nada nuevo.`,
    note: {
      inSummary: 'En el resumen',
      leftOut: 'Fuera del resumen',
    },
    digest: (n: number) => `Boletines: ${n}`,
    lead: 'Los boletines de un día en un solo lugar, para que no llenen la bandeja.',
    issues: 'Todas las ediciones',
    empty: 'Aún no hay boletines',
    emptyHint:
      'Cada mañana el agente escribirá aquí las noticias de tus boletines, cada línea enlazada al correo del que salió.',
    title: 'Lectura',
  },
  commitments: {
    title: 'Lo prometiste',
  },
  headsUp: {
    deadline: 'Último día pronto',
    notYet: 'No ha llegado nada desde entonces',
    price: 'Subió el precio',
    priceUp: (what: string, from: string, to: string) =>
      `${what}: ${to} en vez de ${from}`,
    promised: 'Te lo prometieron',
  },
  risk: {
    prompt_injection: (domain: string) =>
      `${domain} escondió en este correo instrucciones para asistentes que leen el correo. El agente las ignora; no lo reenvíes ni hagas lo que pide.`,
    known_phishing: (domain: string) =>
      `${domain} está en una lista pública de sitios de phishing activos. No abras enlaces, no inicies sesión ni pagues.`,
    credential_phishing: (domain: string) =>
      `${domain} te pide iniciar sesión o introducir datos de tu tarjeta o cuenta. Los bancos y servicios nunca lo piden por correo: no hagas clic en enlaces ni introduzcas nada.`,
    lookalike_domain: (domain: string) =>
      `Parece ${domain}, pero es otra dirección. No hagas clic en enlaces ni pagues.`,
    new_sender_payment: (domain: string) =>
      `Primer correo de ${domain} y pide dinero. Compruébalo por un canal en el que ya confíes.`,
    spoofed_sender: (domain: string) =>
      `Dice venir de ${domain}, pero ${domain} no lo envió. No hagas clic en enlaces ni pagues.`,
    payment_change: (domain: string) =>
      `Nuevos datos de pago de ${domain}. Confírmalo por teléfono antes de pagar.`,
    title: 'Compruébalo antes de actuar',
  },
  upgrade: {
    hints: {
      board:
        'Parte de Fewmail Pro: el agente anota lo que te prometieron, lo que prometiste y las fechas límite de tu correo, y sigue cada una hasta que se cumple.',
      chat: 'Parte de Fewmail Pro: habla con tus bots sobre su correo, y vuelven contigo cuando dijeron que lo harían.',
      drafts:
        'Parte de Fewmail Pro: el agente escribe la respuesta con tu estilo, y tú la editas y la envías.',
    },
  },
  whatsapp: {
    phoneTaken:
      'Este número ya está conectado a otra cuenta de Fewmail. Desconecta WhatsApp allí primero (Ajustes → Integraciones) y vuelve a enviar el mensaje.',
    connectFirst: (url: string) =>
      `¡Hola! Soy Fewmail. Aquí en WhatsApp te aviso cuando llega correo urgente, te muestro lo que requiere tu atención y envío las respuestas que apruebes.\n\nEste número aún no está conectado a tu Fewmail. Lleva un minuto:\n1. Abre los ajustes de Fewmail: ${url}\n2. En Integraciones, toca «Conectar WhatsApp» (es parte de Fewmail Pro).\n3. WhatsApp se abre con un mensaje listo: envíalo y listo.`,
    connected:
      'Conectado. Te escribiré cuando llegue algo urgente. Envía texto o un mensaje de voz para responder cualquier correo.',
    proOnly:
      'WhatsApp forma parte de Fewmail Pro. Abre Ajustes → Plan en Fewmail para pasarte.',
  },
  zombie: {
    badge: (share: number) => `Ignora las bajas del ${share}% de la gente`,
    reason: 'Siguió escribiéndote después de darte de baja',
  },
}
