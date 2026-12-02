import type { Rich } from '../locales'
import { formatMinutes, plural } from '../locales'
import type { Messages } from './en'

export const it: Messages = {
  agent: {
    decideOnHome: 'Rispondi nella chat di Fewmail Bot',
    fromAgent: 'L’agente chiede',
    mcpAsks: (client: string) => `${client} chiede tramite MCP`,
    calendar: (email: string) => `Nel calendario di ${email}`,
    cc: (recipients: string) => `Cc ${recipients}`,
    confirm: {
      dismiss_action: 'Saltare questa scheda?',
      create_event: 'Aggiungere questo evento?',
      delete_event: 'Eliminare questo evento?',
      update_event: 'Modificare questo evento?',
      approve_action: 'Eseguire questa azione?',
      archive_thread: 'Archiviare questa conversazione?',
      clear_out: 'Fare pulizia di questi gruppi di email?',
      undo_clear_out:
        'Riportare nella posta in arrivo tutto ciò che è stato tolto?',
      create_bot: 'Creare questo bot?',
      update_bot: 'Modificare questo bot?',
      reply: 'Inviare questa risposta?',
      send_email: 'Inviare questa email?',
      snooze_thread: 'Posticipare questa conversazione?',
      unsubscribe: 'Annullare l’iscrizione da questo mittente?',
      tidy_mail: 'Riordinare queste email tranquille?',
      trash_thread: 'Spostare questa conversazione nel cestino?',
      report_spam: 'Segnalare questo mittente come spam?',
      mark_not_spam: 'Togliere questa conversazione dallo spam?',
      move_to_inbox: 'Riportare questa conversazione nella posta in arrivo?',
    },
    retry: 'Riprova',
    steps: {
      create_event: 'Aggiungo un evento',
      delete_event: 'Elimino l’evento',
      list_events: 'Controllo il calendario',
      update_event: 'Modifico l’evento',
      list_subscriptions: 'Leggo le mailing list',
      approve_action: 'Eseguo',
      archive_thread: 'Archivio',
      get_reading: 'Lettura delle newsletter',
      get_wrapped: 'Conto la tua posta',
      clear_out: 'Pulizia della posta in arrivo',
      preview_clear_out: 'Lettura di tutta la posta in arrivo',
      undo_clear_out: 'Le email tolte tornano indietro',
      create_bot: 'Creo un bot',
      update_bot: 'Modifica di un bot',
      dismiss_action: 'Salto',
      draft_reply: 'Scrivo una risposta',
      create_draft: 'Salvo una bozza',
      find_people: "Cerco l'indirizzo",
      get_person: 'Cerco la persona',
      get_today: 'Controllo oggi',
      list_handled: 'Controllo ciò che è stato gestito',
      list_mail: 'Cerco nella posta',
      get_bot_chat: 'Leggo la chat',
      list_bots: 'Leggo i tuoi bot',
      read_thread: 'Leggo la conversazione',
      redraft_action: 'Riscrivo la bozza',
      refresh: 'Controllo la nuova posta',
      remind_later: 'Imposto un promemoria',
      send_email: 'Invio',
      snooze_thread: 'Posticipo',
      unsubscribe: 'Annullo l’iscrizione',
      tidy_mail: 'Riordino',
      trash_thread: 'Sposto nel cestino',
      report_spam: 'Segnalo come spam',
      mark_not_spam: 'Tolgo dallo spam',
      move_to_inbox: 'Sposto nella posta in arrivo',
      list_promises: 'Controllo le promesse',
      set_promise_status: 'Aggiorno la promessa',
    },
    to: (recipients: string) => `A ${recipients}`,
    until: (time: string) => `Fino a ${time}`,
    yes: {
      dismiss_action: 'Salta',
      create_event: 'Aggiungi',
      delete_event: 'Elimina',
      update_event: 'Salva',
      approve_action: 'Esegui',
      archive_thread: 'Archivia',
      clear_out: 'Fai pulizia',
      undo_clear_out: 'Riporta',
      create_bot: 'Crea bot',
      update_bot: 'Salva',
      reply: 'Invia',
      send_email: 'Invia',
      snooze_thread: 'Posticipa',
      unsubscribe: 'Annulla iscrizione',
      tidy_mail: 'Riordina',
      trash_thread: 'Nel cestino',
      report_spam: 'Segnala spam',
      mark_not_spam: 'Non è spam',
      move_to_inbox: 'Riporta',
    },
  },
  compose: {
    attach: 'Allega file',
    attachmentsTooLarge: (limit: string) =>
      `Gli allegati possono arrivare in tutto a ${limit}.`,
    dropFiles: 'Rilascia i file per allegarli',
    removeAttachment: 'Rimuovi',
    discarded: 'Bozza eliminata',
    backInQueue: 'Annullato. La bozza aspetta di nuovo nella chat del suo bot.',
    canceled: 'Annullato. La tua email è di nuovo nell’editor.',
    cc: 'Cc',
    discard: 'Elimina',
    draftSaved: 'Bozza salvata',
    forward: 'Inoltra',
    forwardedMessage: 'Messaggio inoltrato',
    from: 'Da',
    invalidRecipients: 'Aggiungi almeno un indirizzo email valido.',
    later: {
      inHour: 'Tra un’ora',
      monday: 'Lunedì mattina',
      pick: 'Scegli data e ora',
      schedule: 'Programma',
      time: 'Ora',
      tomorrow: 'Domani mattina',
    },
    new: 'Nuova email',
    placeholder: 'Scrivi la tua email…',
    remind: {
      days: (total: number) =>
        plural('it', total, {
          one: () => 'Ricordamelo se non rispondono entro un giorno',
          many: (n) => `Ricordamelo se non rispondono entro ${n} giorni`,
          other: (n) => `Ricordamelo se non rispondono entro ${n} giorni`,
        }),
      label: 'Ricordamelo',
      off: 'Nessun promemoria',
    },
    reply: 'Rispondi',
    scheduledFor: (date: string) => `Programmata per il ${date}`,
    send: 'Invia',
    sendLater: 'Invia più tardi',
    sendingIn: (seconds: number) => `Invio tra ${seconds} s`,
    subject: 'Oggetto',
    to: 'A',
    undo: 'Annulla',
    undoing: 'Annullo…',
    writeForMe: 'Scrivila tu',
    writing: 'Sto scrivendo…',
  },
  composer: {
    acceptSuggestion: 'Tab per accettare',
    bold: 'Grassetto',
    bulletList: 'Elenco puntato',
    italic: 'Corsivo',
    link: 'Link',
    linkPlaceholder: 'Incolla o scrivi un link',
    noSnippets: 'Nessuno snippet corrisponde.',
    removeLink: 'Rimuovi link',
  },
  reminders: {
    followUp: 'Sollecita',
    noReply: 'Ancora nessuna risposta',
  },
  site: {
    meta: {
      assistant:
        'Fewmail è un assistente email con IA per Gmail che legge per primo ogni email, scrive le risposte con la tua voce e ti mostra solo ciò che richiede la tua attenzione. Inizia gratis.',
      assistantTitle: 'Assistente email con IA per Gmail',
      compare:
        'Fewmail a confronto con Superhuman, Shortwave e SaneBox: un agente IA che legge la posta per te invece di un modo più veloce per leggerla da solo.',
      compareTitle: 'Assistenti email con IA a confronto',
      home: 'Fewmail è un assistente email con IA per Gmail: legge ogni email, scrive le risposte con la tua voce e ti mostra solo ciò che richiede la tua attenzione.',
      login:
        'Fewmail legge Gmail per te, risponde con la tua voce e ti mostra solo ciò che ha davvero bisogno di te.',
      mcp: 'Collega Fewmail a Claude, ChatGPT, Claude Code o Cursor come server MCP: leggi e smista Gmail dall’IA che usi già.',
      motto: 'solo ciò che conta nella tua casella',
      pricing: (trialDays: number) =>
        `Fewmail è gratis per sempre per i bot, lo smistamento e la protezione dallo spam. Pro, l’agente completo, parte con ${trialDays} giorni gratis e senza carta.`,
      tagline: "l'agente email con IA per Gmail",
    },
    chapters: {
      pricing: {
        description:
          'I bot, lo smistamento e la protezione sono gratis per sempre. Lite, Pro e Max aggiungono tutto ciò che legge e scrive per te; i piani più grandi semplicemente ne fanno di più.',
        label: 'Prezzi',
        title: (usd: number) =>
          `Lo smistamento è gratis. L’agente, da $${usd}.`,
      },
      questions: {
        description:
          'Le risposte brevi. Quelle lunghe sono nell’informativa sulla privacy.',
        label: 'Domande',
        title: 'Prima di collegare Gmail.',
      },
    },
    closing: {
      lead: 'Collega Gmail in un minuto. Fewmail parte dalla posta degli ultimi tre giorni, così le prime decisioni ti aspettano subito.',
      title: 'Riprenditi le mattine.',
    },
    mcp: {
      answer:
        'Il contratto firmato, prima del kickoff di venerdì. Una risposta è già pronta e aspetta la tua approvazione in Fewmail.',
      clients: 'Funziona con',
      emphasis: 'Claude e ChatGPT.',
      free: 'Leggere la posta e lo smistamento dell’agente sono gratis.',
      label: 'MCP',
      lead: 'Collega Fewmail come server MCP e chiedi della tua posta all’assistente che usi già. Tutto ciò che invia un’email o cambia Gmail chiede comunque la tua approvazione.',
      question: 'Di cosa ha bisogno Anna da me questa settimana?',
      setup: 'Collegalo in un minuto',
      title: 'La tua posta, dentro Claude e ChatGPT.',
    },
    mcpPage: {
      copy: 'Copia URL',
      lead: 'Collega Fewmail come server MCP e chiedi della tua posta dall’IA che usi già. Leggere la posta e lo smistamento dell’agente sono gratis; bozze, invii e bot che scrivono arrivano con Pro.',
      safety:
        'Tutto ciò che invia un’email o cambia Gmail chiede prima la tua approvazione. Un’email che prova a dare ordini all’assistente viene segnalata prima che la legga. La tua posta non addestra mai modelli e puoi scollegare qualsiasi app nelle impostazioni.',
      steps: {
        chatgpt:
          'In Settings aggiungi un connettore (app) con questo URL, poi accedi a Fewmail.',
        claude:
          'In Settings → Connectors aggiungi un connettore personalizzato con questo URL, poi accedi a Fewmail.',
        code: 'Esegui questo una volta nel terminale, poi accedi a Fewmail quando Claude Code lo chiede.',
        cursor:
          'Aggiungi questo al tuo mcp.json, poi accedi a Fewmail quando Cursor lo chiede.',
      },
      title: 'Fewmail dentro Claude, ChatGPT e i tuoi strumenti.',
    },
    assistantPage: {
      abilities: {
        ask: {
          description:
            'Chiedi «a che ora parte il mio volo?» e ricevi la risposta con le email da cui arriva, in Fewmail, Telegram o WhatsApp, oppure da Claude e ChatGPT.',
          title: 'Risposte dalla tua posta',
        },
        drafts: {
          description:
            'Le risposte vengono scritte in anticipo, con il tuo tono e nella lingua del mittente, e aspettano nella chat del loro bot finché non le approvi.',
          title: 'Scrive le risposte con la tua voce',
        },
        protection: {
          description:
            'Coordinate bancarie cambiate, domini sosia e truffe note fanno scattare un avviso prima che tu agisca.',
          title: 'Ti avvisa del phishing',
        },
        reading: {
          description:
            'Le newsletter del giorno diventano un unico riassunto per tema, con ogni frase collegata all’email da cui viene.',
          title: 'Le newsletter in un riassunto',
        },

        bots: {
          description:
            'Descrivi in una frase cosa deve succedere a certa posta e diventa un bot con la sua chat. Agiscono da soli solo i bot che lasci agire tu.',
          title: 'Bot a parole semplici',
        },
        sorting: {
          description:
            'Ogni email riceve un riassunto e un punteggio di importanza, così ciò che è urgente sale in cima e ricevute, notifiche e promozioni non ti intralciano.',
          title: 'Legge e smista ogni email',
        },
      },
      abilitiesDescription:
        'Tutto succede nel Gmail che usi già, e ogni cosa che fa l’agente viene annotata con il suo motivo.',
      abilitiesLabel: 'Cosa fa',
      abilitiesTitle: 'Un assistente, non un’altra casella.',
      compareTitle: 'Il confronto con altri strumenti email con IA.',
      faq: (trialDays: number) => [
        {
          answer:
            'Un software che usa l’IA per leggere, smistare e rispondere alle email al posto tuo. La maggior parte aggiunge riassunti e aiuto nella scrittura a una casella che continui a leggere tu. Fewmail va oltre: legge tutto prima, così vedi solo ciò che richiede la tua attenzione.',
          question: 'Cos’è un assistente email con IA?',
        },
        {
          answer:
            'Fewmail cifra oggetti, testi, riepiloghi e bozze nel suo database, non usa mai la tua posta per addestrare modelli e non invia né cambia mai nulla in Gmail senza la tua approvazione. Puoi scollegarlo e cancellare tutto in qualsiasi momento.',
          question: 'È sicuro far leggere la mia posta all’IA?',
        },
        {
          answer:
            'Le scrive per te, ma non ne invia mai una da solo. Ogni bozza aspetta nella chat del suo bot finché non dici di sì, a parole o a voce, e ogni invio ha bisogno del suo sì.',
          question: 'Può rispondere alle email in automatico?',
        },
        {
          answer: `Sì. Il piano Gratis smista ogni email, tiene nelle chat dei tuoi bot ciò che richiede la tua attenzione, fa lavorare i tuoi bot e ti protegge da spam e phishing, per sempre. Bozze, riassunti e il resto dell’agente arrivano con i piani a pagamento, e ogni account parte con ${trialDays} giorni di Pro, senza carta.`,
          question: 'Esiste un assistente email con IA gratis per Gmail?',
        },
      ],
      faqTitle: 'Sugli assistenti email con IA.',
      lead: 'Fewmail legge ogni email del tuo Gmail appena arriva, toglie il rumore, scrive le risposte con la tua voce e ti porta solo le poche cose che richiedono una tua decisione. Nulla viene inviato o cambiato senza la tua approvazione.',
      title: 'L’assistente email con IA che legge Gmail prima di te.',
    },
    comparePage: {
      lead: 'I client di posta ti rendono più veloce a leggere ogni email. I filtri spostano la posta nelle cartelle. Fewmail è un agente: legge la posta, decide cosa può aspettare e ti chiede solo del resto.',
      title: 'Fewmail a confronto.',
    },
    comparison: {
      custom: 'Su misura',
      features: 'Funzione per funzione',
      groups: {
        agent: 'Leggere e rispondere',
        day: 'La tua giornata',
        reach: 'Dove funziona',
        safety: 'Protezione',
      },
      labels: {
        ask: 'Chiedi qualsiasi cosa alla tua posta',
        home: 'Ciò che richiede la tua attenzione, in un solo posto',
        calendar: 'Calendario',
        drafts: 'Risposte scritte per te',
        followUps: 'Promemoria per i solleciti',
        gmail: 'Gmail e Google Workspace',
        handOver: 'Affidare una conversazione',
        importance: 'Ordinata per importanza',
        keepApp: 'Tieni la tua app di posta',
        mcp: 'MCP per i tuoi strumenti',
        memory: 'Ricorda promesse e persone',
        otherProviders: 'iCloud, Yahoo e altra posta IMAP',
        outlook: 'Outlook e Microsoft 365',
        phishing: 'Avvisi di phishing e di cambio coordinate di pagamento',
        phone: 'Sul telefono',
        bots: 'Bot a parole semplici',
        snooze: 'Posticipa',
        spamShield: 'Scudo antispam della community',
        summaries: 'Riassunti delle email',
        teams: 'Casella del team',
        unsubscribe: 'Disiscrizione con un clic',
      },
      more: 'Altri confronti',
      no: 'No',
      noFreePlan: 'Nessun piano gratuito',
      ours: {
        ask: 'Con Pro',
        home: 'In tempo reale, rispondi a parole, gratis',
        drafts: 'Con la tua voce, inviate solo quando approvi, con Pro',
        followUps: 'Automatici, sulle email che attendono risposta',
        handOver: 'L’agente la porta al suo obiettivo, con Pro',
        importance: 'Ogni email valutata, gratis',
        keepApp: 'Tutto compare in Gmail',
        mcp: 'Con Pro',
        memory: 'Con Pro',
        phone: 'Telegram e WhatsApp, anche a voce, con Pro',
        bots: 'Archivia, segna come letta o disiscriviti, gratis',
        summaries: 'Con Pro',
        unsubscribe: 'Chi la ignora finisce nello spam',
      },
      plans: 'Piani e prezzi',
      read: 'Leggi il confronto',
      source: (name: string, date: string) =>
        `I dati su ${name} provengono dal suo sito pubblico, consultato a ${date}. Prezzi e funzioni cambiano; controlla il loro sito per l’offerta attuale.`,
      title: (name: string) => `Fewmail vs ${name}`,
      tryFree: 'Prova Fewmail gratis',
      which: 'Quale fa per te?',
      yes: 'Sì',
    },
    comparisons: {
      sanebox: {
        plans: {
          dinner: '4 caselle e tutte le funzioni, AI Bundle incluso',
          lunch: '2 caselle, posticipo e promemoria',
          snack: '1 casella e filtri di base',
        },
        summary:
          'SaneBox smista la posta nelle cartelle e, nel piano più alto, scrive bozze e riassunti. Fewmail legge prima tutto e raccoglie in una sola pagina le poche decisioni che spettano solo a te.',
        them: {
          home: 'Un riepilogo quotidiano della posta filtrata',
          drafts: 'SaneDrafts, con Dinner',
          followUps: 'SaneNoReplies',
          importance: 'La posta meno importante va in SaneLater',
          keepApp: 'Funziona tramite cartelle',
          otherProviders: 'Qualsiasi server IMAP o Exchange',
          phone: 'Tramite la tua app di posta',
          bots: 'Si addestra spostando la posta tra le cartelle',
          snooze: 'Da Lunch',
          summaries: 'SaneSummary, con Dinner',
          unsubscribe: 'Cartella SaneBlackHole',
        },
        verdict:
          'Scegli SaneBox se la tua posta è fuori da Gmail e ti bastano le cartelle. Scegli Fewmail se usi Gmail e vuoi che la posta importante venga letta, riassunta e gestita.',
      },
      shortwave: {
        plans: {
          business: 'Per utente',
          free: 'Quasi tutte le funzioni e l’assistente',
          max: 'Per utente, i modelli più potenti',
          premier: 'Per utente, modelli più potenti',
          pro: 'Cronologia completa, ricerca e scrittura con AI',
        },
        summary:
          'Shortwave è un client di posta con un assistente AI con cui parli. Fewmail è un agente che legge per primo e ti chiede solo ciò che non può decidere.',
        them: {
          ask: 'Assistente AI e ricerca',
          drafts: 'Quando lo chiedi',
          importance: 'Split e raggruppamenti',
          keepApp: 'Sostituisce la tua app di posta',
          memory: 'Memoria AI',
          otherProviders: 'Inoltrata in Gmail',
          outlook: 'Microsoft 365 non supportato',
          phone: 'App per iOS e Android',
          bots: 'Filtri AI, da 3 a 50 secondo il piano',
          summaries: 'In cima a ogni email',
          teams: 'Conversazioni e commenti condivisi',
          unsubscribe: 'Con blocco in un clic',
        },
        verdict:
          'Scegli Shortwave se vuoi una nuova casella con un assistente in chat. Scegli Fewmail se vuoi guardare meno email, nel Gmail che usi già.',
      },
      superhuman: {
        plans: {
          business:
            'Per membro, $33 con fatturazione annuale. Aggiunge Auto Drafts e Ask AI',
          enterprise: 'SSO e controlli di amministrazione',
          starter: 'Per membro, $25 con fatturazione annuale',
        },
        summary:
          'Superhuman ti rende più veloce a passare in rassegna ogni email. Fewmail le passa in rassegna per te e ti mostra solo ciò che richiede te.',
        them: {
          ask: 'Ask AI, con Business',
          drafts: 'Auto Drafts, con Business',
          followUps: 'Auto Reminders',
          importance: 'Split Inbox e Auto Labels',
          keepApp: 'Sostituisce la tua app di posta',
          mcp: 'Con Business',
          phone: 'App per iOS e Android',
          bots: 'Custom Auto Labels, con Business',
          spamShield: 'Il filtro del tuo provider',
          summaries: 'Auto Summarize',
          teams: 'Bozze e commenti condivisi',
        },
        verdict:
          'Scegli Superhuman se vuoi toccare ogni email da solo, più in fretta. Scegli Fewmail se preferisci non vederne la maggior parte.',
      },
    },
    faq: (trialDays: number) => [
      {
        answer:
          'Molti strumenti email con IA sono una nuova casella con una chat: continui a leggere ogni email, solo con un riassunto sopra. Fewmail è un agente IA che lavora sul Gmail che usi già. Legge prima ogni email, scrive le risposte con la tua voce e ti porta solo le poche decisioni che richiedono la tua attenzione.',
        question:
          'In cosa Fewmail è diverso dagli altri assistenti email con IA?',
      },
      {
        answer:
          'No. Fewmail funziona sopra Gmail. Tutto ciò che fa compare anche in Gmail, e puoi continuare a usare qualsiasi app Gmail insieme a lui.',
        question: 'Devo lasciare Gmail?',
      },
      {
        answer:
          'Mai senza di te. Le risposte aspettano nella chat del loro bot finché non le approvi, e un bot archivia, segna come letto o ti disiscrive da solo solo dopo che glielo permetti. Tutto ciò che ha fatto resta nella sua chat, con il motivo.',
        question: 'Può inviare o eliminare email da solo?',
      },
      {
        answer:
          'Oggetti, testi, riepiloghi e bozze sono cifrati nel nostro database. La tua posta non viene mai usata per addestrare modelli, e lo scudo antispam condivide tra gli utenti solo hash con chiave, mai indirizzi o contenuti.',
        question: 'Cosa succede alla mia posta?',
      },
      {
        answer: `Ogni nuovo account riceve ${trialDays} giorni di Pro, senza carta. Alla fine resti semplicemente su Gratis: non si cancella nulla e non si addebita nulla.`,
        question: 'Cosa succede dopo la prova?',
      },
      {
        answer:
          'Le bozze sono scritte nella lingua dell’email a cui rispondi. L’app, i riassunti e il bot Telegram parlano la lingua che scegli, tra quindici.',
        question: 'Quali lingue parla?',
      },
      {
        answer:
          'Per ora account Gmail e Google Workspace. Aggiungi più caselle a un solo Fewmail e la loro posta arriva agli stessi bot e nella stessa casella. Una casella aggiunta si può disattivare e riattivare più tardi.',
        question: 'Quali account email funzionano?',
      },
    ],
    features: {
      description:
        'Le parti della posta che prima ti rubavano un pomeriggio, fatte in background ed elencate dove puoi controllarle.',
      items: {
        calendar: {
          description:
            'Il calendario di ogni casella in un’unica vista. Una riunione proposta in un’email diventa un evento appena la approvi.',
          title: 'Calendario',
        },
        codes: {
          description:
            'Un codice recente ti aspetta in cima a ogni pagina e accanto alla sua email, pronto da copiare senza aprire nulla. Gratis.',
          title: 'Codici di accesso',
        },
        messengers: {
          description:
            'La posta urgente ti raggiunge subito su Telegram o WhatsApp. Lì puoi chiedere della tua posta e approvare le bozze, scrivendo o a voce.',
          title: 'Telegram e WhatsApp',
        },
        reading: {
          description:
            'Ogni mattina un numero con le newsletter di ieri: le notizie per tema, ogni frase collegata alla sua fonte, e quelle da leggere per intero.',
          title: 'Lettura',
        },
        shield: {
          description:
            'Segnala uno spammer una volta e ogni utente di Fewmail è più al sicuro. Ciò che lo scudo intercetta aspetta la tua approvazione prima di essere spostato. Gratis.',
          title: 'Scudo antispam',
        },
        subscriptions: {
          description:
            'Ogni mailing list che ti ha scritto questo mese, con quante delle sue email hai davvero aperto. Disiscriviti da qualsiasi con un tasto. Gratis.',
          title: 'Mailing list',
        },
        voice: {
          description:
            'Fatti leggere il riassunto delle tue newsletter. Manda un vocale su Telegram o WhatsApp e l’agente risponde ad alta voce.',
          title: 'Ascolta invece di leggere',
        },
        wrapped: {
          description:
            'Il tuo mese o il tuo anno in email: cosa è arrivato, cosa è stato gestito, quanto tempo hai recuperato. Da condividere, mai con un nome.',
          title: 'Il tuo anno in email',
        },
      },
      label: 'E il resto',
      title: 'Tutto il resto che farebbe un assistente.',
    },
    footer: {
      legal: 'Note legali',
      product: 'Prodotto',
      tagline:
        'L’agente email con IA che legge il tuo Gmail e ti mostra solo ciò che richiede te.',
      versus: (name: string) => `vs ${name}`,
    },
    gone: {
      emphasis: 'non avrai più.',
      label: 'Cosa sparisce',
      rows: [
        {
          fix: 'Chiedi a Fewmail Bot di eliminare l’arretrato: vecchie pubblicità, notifiche lette, liste che non apri mai, tutto spostato in un colpo. Con un solo «Riporta tutto» ogni email torna indietro.',
          problem: 'Migliaia di email che nessuno leggerà mai.',
        },
        {
          fix: 'Le risposte sono scritte in anticipo, con la tua voce e nella loro lingua. Ognuna parte quando lo dici, a parole o a voce.',
          problem: 'Rispondere alle email a mezzanotte.',
        },
        {
          fix: 'Un tasto ti disiscrive come farebbe una persona: un clic, la pagina di disiscrizione o un’email. Chi continua a scrivere viene individuato e proposto come spam.',
          problem: 'Newsletter a cui non ti sei mai iscritto.',
        },
        {
          fix: 'Ogni mattina Lettura trasforma le newsletter di ieri in un unico numero per tema, con quelle da leggere per intero segnalate.',
          problem: 'Newsletter che volevi leggere.',
        },
        {
          fix: 'Coordinate di pagamento cambiate, domini che ne imitano altri e phishing noto fanno scattare un avviso prima che tu agisca.',
          problem: 'Una fattura con nuove coordinate bancarie.',
        },
        {
          fix: 'La Bacheca annota ciò che hai promesso e ciò che ti devono, e te lo riporta il giorno giusto. I thread senza risposta ricevono un sollecito.',
          problem: 'Quella cosa che avevi promesso e poi dimenticato.',
        },
        {
          fix: 'Solo la posta urgente ti raggiunge su Telegram o WhatsApp. Il resto ti aspetta nelle chat dei tuoi bot, già in ordine, per quando vuoi guardarlo.',
          problem: 'Controllare la posta a cena, per sicurezza.',
        },
      ],
      title: 'I problemi di posta che non avrai più.',
    },
    hero: {
      needs: {
        emphasis: 'richiedono la tua attenzione.',
        lead: (handled: string, bot: string) =>
          `Anna aspetta il contratto, la fattura di Northwind scade la settimana prossima e Marco vuole giovedì. I tuoi bot si sono occupati di ${handled} newsletter e notifiche, e queste tre ti aspettano in ${bot}.`,
        tag: (bot: string) => `${bot} · giovedì, 08:12`,
        title: 'Tre cose richiedono la tua attenzione.',
      },
      fates: {
        archived: 'Archiviata',
        markedRead: 'Segnata come letta',
        spam: 'Spam',
        summarised: 'Riassunta',
        unsubscribed: 'Disiscrizione',
      },
      handled: ((slots) => [
        slots.count,
        ' gestite, ognuna con il suo motivo',
      ]) as Rich<'count'>,
      inbox: 'Posta in arrivo',
      lead: 'Newsletter, ricevute, notifiche, un link di phishing e, da qualche parte lì in mezzo, le tre email che contano davvero. Fewmail è l’agente IA che le legge tutte per te.',
      needYou: ((slots) => [
        slots.count,
        ' richiedono la tua attenzione',
      ]) as Rich<'count'>,
      queue: [
        {
          reason: 'Contratto entro domani',
          summary: 'Serve il contratto firmato prima del kickoff di venerdì.',
        },
        {
          reason: 'Fattura · $1,240 entro il 20 nov',
          summary:
            'Fattura di ottobre per il restyling del sito. Stesse coordinate bancarie dell’ultima volta.',
        },
        {
          reason: 'Riunione proposta',
          summary:
            'Propone giovedì alle 15:00. Sei libero solo dalle 16:00, quindi la bozza chiede quell’orario.',
        },
      ],
      reading: {
        emphasis: 'le legge tutte.',
        lead: 'Archivia il rumore, ti disiscrive da ciò che non apri mai e ferma la truffa alla porta. Ogni cosa che fa viene annotata con il motivo, così puoi controllarla.',
        title: 'Fewmail le legge tutte.',
      },
      remindPlan: 'La aggiunge alle tue bollette e te la ricorda il 19 nov.',
      start: 'Inizia gratis con Google',
      title: 'La posta non è il tuo lavoro.',
      seeBots: 'Scopri i bot',
      unread: ((slots) => [slots.count, ' non lette']) as Rich<'count'>,
      unreadInbox: ((slots) => [
        slots.count,
        ' non lette nella posta in arrivo',
      ]) as Rich<'count'>,
    },
    nav: {
      assistant: 'Assistente email con IA',
      compare: 'Confronto',
      features: 'Funzioni',
      mcp: 'Server MCP',
      pricing: 'Prezzi',
      signIn: 'Accedi',
    },
    bots: {
      again: 'Ricomincia',
      board: {
        coming: {
          state: 'diventa a pagamento · 28 nov',
          text: 'Prova di Coursely',
        },
        owed: {
          state: 'in attesa · entro il 22 nov',
          text: 'Northwind: rimborso di $120 per il doppio addebito',
        },
        promised: {
          state: 'entro giovedì',
          text: 'Mandare a Marco le slide prima della revisione',
        },
      },
      emphasis: 'ogni tipo di posta.',
      fewmail: {
        yes: 'Sì, crealo',
        ask: 'Fatture di Hetzner: segnale come lette',
        botName: 'Fatture Hetzner',
        digest: (total: number, people: number) =>
          `${plural('it', total, {
            one: () => 'Un’email',
            other: (n) => `${n} email`,
          })} nell’ultimo giorno. Soprattutto newsletter e notifiche, e ${plural(
            'it',
            people,
            {
              one: () => 'solo una da una persona',
              other: (n) => `solo ${n} da persone`,
            }
          )}.`,
        proposal:
          'Ecco il bot: segna come lette le fatture di Hetzner e prima chiede. Di’ di sì e parte con la nuova posta.',
      },
      label: 'Bot',
      later: 'Quattro cose utili da sapere, niente da decidere.',
      lead: 'Ogni bot legge il suo tipo di posta appena arriva e ti dice nella sua chat cosa ha fatto e cosa ti aspetta. Rispondi a parole o a voce. Passa dall’uno all’altro con un clic o con [ e ].',
      points: [
        {
          description:
            'Ogni email va al bot che se ne occupa: Importanti, Possono aspettare, Veloci o uno che hai creato tu. Ciò che nessun bot prende resta a Fewmail Bot.',
          title: 'Smistano la posta appena arriva.',
        },
        {
          description:
            'Un bot chiede prima di toccare ogni email, finché non lo lasci agire da solo. Tutto ciò che ha fatto resta nella sua chat, con il motivo.',
          title: 'Chiedono finché non ti fidi.',
        },
        {
          description:
            'Di’ a Fewmail Bot «fatture di Hetzner: segnale come lette» e di’ di sì al bot che crea. Mettilo in pausa, modificalo o eliminalo allo stesso modo.',
          title: 'Creane uno con una frase.',
        },
      ],
      quick:
        'Mira di Growthly è un contatto a freddo: una sconosciuta che ti propone qualcosa, e tu non le hai mai scritto.',
      reply: '1 invia, 2 ricordamelo, 3 salta',
      settled: {
        remind: 'promemoria impostato',
        send: 'risposta inviata',
        skip: 'saltata',
      },
      title: 'Una chat per ogni tipo di posta.',
    },
    plans: {
      agent: 'L’agente',
      details: 'Vedi tutti i piani nel dettaglio',
      usage: 'Limite dell’agente al mese',
      everyPlan: 'In ogni piano',
      oneAllowance:
        'Una sola quota per tutto ciò che fa l’agente: paghi quello che usi e il rumore non conta mai',
      forever: 'per sempre',
      free: {
        description: 'I bot, lo smistamento e la protezione. Per sempre.',
      },
      max: {
        description: 'Lo stesso agente per una casella piena.',
      },
      monthly: 'Mensile',
      per: { month: 'al mese', year: 'all’anno' },
      lite: {
        description: 'L’agente completo: legge, scrive e ricorda.',
      },
      pro: {
        description: 'Lo stesso agente, con spazio per più posta.',
      },
      tryFree: (days: number) => `Prova gratis per ${days} giorni`,
      yearly: 'Annuale · 2 mesi gratis',
    },
    pricingPage: {
      lead: (trialDays: number) =>
        `Bot a parole semplici, smistamento e protezione sono gratis per sempre. Pro è l’agente che legge, scrive e ricorda per te; Max è lo stesso agente con spazio per una casella piena. Ogni account parte con ${trialDays} giorni di Pro, e alla fine resti semplicemente su Gratis.`,
      otherTool: 'Stai valutando un altro strumento?',
      title: 'Paghi l’agente, non la casella.',
    },
    startFree: 'Inizia gratis',
    trialNote: (days: number) =>
      `${days} giorni di Pro, senza carta. Poi gratis per tutto il tempo che vuoi.`,
    trust: {
      emphasis: 'Chiede',
      label: 'La tua posta, la tua parola',
      places: 'Funziona sopra il Gmail che usi già, e ti raggiunge su',
      title: 'Chiede prima di agire.',
      vows: [
        {
          description:
            'Le bozze ti aspettano. Un bot sposta la posta da solo solo dopo che glielo permetti, e tutto ciò che ha fatto resta nella sua chat con il motivo.',
          title: 'Non parte nulla senza la tua approvazione.',
        },
        {
          description:
            'Oggetti, testi, riepiloghi e bozze sono cifrati nel nostro database. Le bozze salvate restano in Gmail, mai da noi.',
          title: 'Cifrata a riposo.',
        },
        {
          description:
            'Lo scudo antispam impara da tutti tramite hash con chiave. Non si condivide un solo indirizzo né una parola della tua posta.',
          title: 'Mai usata per addestrare modelli.',
        },
      ],
    },
  },
  skills: {
    bills: 'Bollette e pagamenti in scadenza',
    cancel: 'Disdire un abbonamento a pagamento',
    cleanup: 'Newsletter da sfoltire',
    followups: 'Chi ti deve una risposta',
    reading: 'Le newsletter del giorno in un unico riassunto',
    today: 'Cosa ti serve oggi',
    waiting: 'Chi aspetta la tua risposta',
    week: 'La tua settimana di posta',
  },
  snooze: {
    laterToday: 'Più tardi oggi',
    nextWeek: 'La prossima settimana',
    title: 'Posticipa',
    tomorrow: 'Domani',
    unsnooze: 'Torna in arrivo',
    until: (date: string) => `Posticipata fino al ${date}`,
    weekend: 'Questo weekend',
  },
  actionDone: {
    heads_up: 'Capito',
    commitment: 'Fatto',
    confirm: 'Ho confermato',
    follow_up: 'Ho sollecitato',
    pay: 'Ho pagato',
    read: 'Ho letto',
    renew: 'Ho rinnovato',
    schedule: 'Ho pianificato',
    security: 'Ho controllato',
    sign: 'Ho firmato',
  },
  actionLink: {
    confirm: 'Conferma',
    pay: 'Paga',
    read: 'Leggi',
    renew: 'Rinnova',
    sign: 'Firma',
  },
  actionKind: {
    heads_up: 'Da sapere',
    cleanup: 'Disiscriviti da tutte',
    consent: 'Approva',
    commitment: 'Promesso',
    security: 'Controlla',
    spam: 'Sposta nello spam',
    trash: 'Sposta nel cestino',
    archive: 'Archivia',
    follow_up: 'Sollecita',
    mark_read: 'Segna letto',
    pay: 'Paga',
    read: 'Da leggere',
    reply: 'Rispondi',
    schedule: 'Pianifica',
    unsubscribe: 'Disiscriviti',
  },
  actionStatus: {
    auto_done: 'fatto da solo',
    dismissed: 'saltato',
    done: 'fatto',
    failed: 'non riuscito',
    pending: 'ti aspetta',
  },
  byBot: 'da un bot',
  calendar: {
    tomorrow: 'Domani',
    allDay: 'Tutto il giorno',
    calendar: 'Calendario',
    create: 'Aggiungi evento',
    delete: 'Elimina',
    deleted: 'Evento eliminato',
    description: 'Descrizione',
    editEvent: 'Modifica evento',
    endBeforeStart: 'L’evento finisce prima di iniziare',
    ends: 'Fine',
    location: 'Luogo',
    newEvent: 'Nuovo evento',
    next: 'Successivo',
    openInGoogle: 'Apri in Google Calendar',
    previous: 'Precedente',
    save: 'Salva',
    saved: 'Evento salvato',
    saving: 'Salvo l’evento…',
    scope: {
      this: 'Solo questo evento',
      following: 'Questo e i successivi',
      all: 'Tutti gli eventi',
    },
    starts: 'Inizio',
    title: 'Calendario',
    titlePlaceholder: 'Aggiungi un titolo',
    today: 'Oggi',
    untitled: '(Senza titolo)',
    views: {
      day: 'Giorno',
      week: 'Settimana',
      month: 'Mese',
      year: 'Anno',
    },
  },
  category: {
    calendar: 'Calendario',
    finance: 'Finanze',
    newsletter: 'Newsletter',
    notification: 'Notifica',
    other: 'Altro',
    person: 'Persona',
    promotion: 'Promozione',
    receipt: 'Ricevuta',
    security: 'Sicurezza',
    travel: 'Viaggi',
    work: 'Lavoro',
  },
  command: {
    compose: 'Nuova email',
    appearance: 'Aspetto',
    upgrade: 'Passa a Pro',
    theme: {
      dark: 'Scuro',
      light: 'Chiaro',
      system: 'Sistema',
    },
  },
  importance: ['Rumore', 'Buono a sapersi', 'Presto per te', 'Urgente'],
  justNow: 'proprio ora',
  errors: {
    crashTitle: 'Fewmail è inciampato su questa pagina',
    crashLead:
      'La tua posta è al sicuro e in Gmail non è cambiato nulla. Ricarica; se succede di nuovo, lo sappiamo già.',
    missingTitle: 'Non c’è niente a questo indirizzo',
    calendarAccess:
      'Fewmail non ha accesso a questo calendario. Consentilo dalla pagina Calendario.',
    failed: 'Qualcosa è andato storto. Riprova.',
    needsPro: 'Serve Fewmail Pro.',
    alreadySent: 'Già inviata: è tardi per annullare.',
    consentChanged:
      'È cambiato da quando è stato chiesto. Guardalo di nuovo e decidi nella chat del suo bot.',
    notFound: 'Non esiste più: forse è stato eliminato.',
    offline: 'Impossibile raggiungere Fewmail. Controlla la connessione.',
  },
  desktop: {
    confirm: 'Accedi all’app',
    confirmLead: (code: string) =>
      `Fewmail sul tuo computer chiede di accedere. Controlla che mostri ${code}.`,
    confirmTitle: 'Accedere all’app?',
    expired: 'Questo accesso è scaduto. Ricomincia dall’app.',
    lead: 'Hai effettuato l’accesso sul tuo computer. Puoi chiudere questa scheda.',
    title: 'Torna all’app',
    waiting: (code: string) =>
      `Continua nel browser e controlla che mostri ${code}.`,
  },
  update: {
    available: 'È disponibile una nuova versione di Fewmail.',
    reload: 'Ricarica',
  },
  keys: {
    forget: 'dimentica',
    reopen: 'riapri',
    attach: 'allega',
    done: 'fatto',
    openLink: 'apri link',
    writeReminder: 'scrivi un sollecito',
    summary: 'riassunto',
    fromSender: 'altro dal mittente',
    approvePicked: (n: number) => `approva ${n} selezionati`,
    pick: 'seleziona',
    pickAll: 'seleziona tutto',
    markRead: 'segna letto',
    markUnread: 'segna da leggere',
    unpick: 'annulla selezione',
    pin: 'fissa',
    unpin: 'sblocca',
    copyCode: 'copia codice',
    restore: 'nella posta in arrivo',
    calendarToday: 'oggi',
    newEvent: 'nuovo evento',
    period: 'precedente / successivo',
    view: 'vista',
    skills: 'skill',
    unsubscribe: 'disiscriviti',
    filter: 'filtro',
    reply: 'rispondi',
    snooze: 'posticipa',
    trash: 'cestino',
    archive: 'archivia',
    approve: 'approva',
    approveAll: (n: number) => `approva tutte le ${n} di questo tipo`,
    close: 'chiudi',
    draftReply: 'bozza',
    edit: 'modifica',
    expand: 'espandi / comprimi',
    move: 'sposta',
    stackEmail: 'email successiva / precedente',
    open: 'apri',
    rename: 'rinomina',
    clearFilter: 'azzera filtro',
    search: 'cerca',
    send: 'invia',
    skip: 'salta',
    keep: 'tieni',
    stopEditing: 'fine modifica',
    rewrite: 'riscrivi',
    save: 'salva',
    deleteEvent: 'elimina',
  },
  legal: {
    privacy: 'Informativa sulla privacy',
    englishOnly:
      'Questo documento è fornito in inglese, che ne è la versione vincolante.',
    terms: 'Termini di servizio',
    updated: (date: string) => `Ultimo aggiornamento: ${date}`,
  },
  limits: {
    usage: (date: string) =>
      `La quota dell’agente di questo mese è finita. Torna il ${date}.`,
  },
  notices: {
    freeUpSpace: 'Libera spazio',
    mailLost:
      'Fewmail ha perso l’accesso al tuo Gmail e non legge la posta nuova.',
    mailboxLost: (email: string) => `Fewmail ha perso l’accesso a ${email}.`,
    reconnect: 'Ricollega',
    sendLimit: (email: string, when: string) =>
      `${email} ha raggiunto il limite giornaliero di invio di Gmail. Potrai inviare di nuovo ${when}.`,
    signInAgain: 'Accedi di nuovo',
    storageFull: (email: string) =>
      `${email} ha finito lo spazio Google, quindi Gmail rifiuta le nuove email.`,
    storageFullHint:
      'Libera spazio o prendi più archiviazione per ricevere di nuovo la posta.',
  },
  login: {
    needsGmail:
      'Fewmail ha bisogno del tuo Gmail. Accedi di nuovo e lascia spuntata la casella Gmail nella schermata di Google.',
    agree: ((slots) => [
      'Continuando accetti i ',
      slots.terms,
      ' e l’',
      slots.privacy,
      '.',
    ]) as Rich<'privacy' | 'terms'>,
    consent:
      'Niente viene inviato né archiviato senza la tua approvazione. Calendario e contatti sono facoltativi.',
    continue: 'Continua con Google',
    lead: 'Fewmail legge la tua posta e ti mostra solo ciò che richiede la tua attenzione.',
    title: 'Solo ciò che conta.',
  },
  mail: {
    inThread: (emails: string) => `${emails} in questa conversazione`,
    moreFrom: (name: string) => `Altro da ${name}`,
    draftDeleted: 'Bozza eliminata',
    unsubscribeConfirm: (name: string) => `Annullare l’iscrizione a ${name}?`,
    unsubscribeHint:
      'Fewmail annulla l’iscrizione alla lista e archivia questa conversazione. L’annullamento dell’iscrizione non si può revocare.',
    unsubscribing: 'Annullamento iscrizione…',
    pin: 'Fissa in alto',
    unpin: 'Togli dai fissati',
    pinned: 'Fissati',
    showAll: (n: number) => `Mostra tutti e ${n}`,
    showFewer: 'Mostra meno',
    inboxTotal: (count: string) => `${count} in totale`,
    markShownRead: (total: number) =>
      plural('it', total, {
        one: (n) => `Segna ${n} come letta`,
        other: (n) => `Segna ${n} come lette`,
      }),
    oneTimeCode: {
      copied: 'Codice copiato',
      copy: 'Copia codice',
    },
    openUnsubscribePage: 'Apri pagina',
    unsubscribeYourself:
      'Per lasciare questa lista devi finire sulla sua pagina. Intanto la sua posta è archiviata.',
    allMailboxes: 'Tutte le caselle',
    filterAbout: {
      focused: 'Prima l’importante e le persone, avvisi raccolti',
      unread: 'Ciò che non hai ancora letto, per tipo',
      categories: 'Tutta la posta per tipo, prima ciò che ti aspetta',
      inbox: 'Tutto, dal più recente',
    },
    find: {
      recent: 'Ricerche recenti',
      tips: 'Suggerimenti',
      clearRecent: 'Cancella',
      describeExample: 'fatture di Anna del mese scorso',
      searching: 'Cerco nella tua posta…',
      tip: {
        from: 'Email da Anna',
        subject: 'L’oggetto cita “invoice”',
        attachment: 'Con allegati',
        pdf: 'Con un PDF allegato',
        unread: 'Conversazioni non lette',
        week: 'Degli ultimi 7 giorni',
        describe: 'Oppure descrivilo a parole tue',
      },
    },
    group: {
      named: 'Mittente o oggetto',
      mentioned: 'Citato nel testo',
      read: 'Letti',
      earlier: 'Precedenti',
      important: 'Importanti',
      people: 'Persone',
      plans: 'Calendario e viaggi',
      money: 'Soldi',
      updates: 'Notifiche',
      newsletters: 'Newsletter',
      promotions: 'Promozioni',
    },
    unread: 'Non letto',
    block: 'Blocca mittente',
    ignoresUnsubscribe: (name: string) => `${name} ignora le disiscrizioni`,
    ignoresUnsubscribeHint:
      'Fewmail ha chiesto la disiscrizione, ma questo mittente è noto per continuare a scrivere. Mandare le sue email nel cestino d’ora in poi? Lo farà un bot, e puoi eliminarlo tra i tuoi bot.',
    blocked: 'Bloccato. Le sue email ora finiscono nel cestino.',
    forward: 'Inoltra',
    more: 'Altro',
    close: 'Chiudi',
    reply: 'Rispondi',
    trash: 'Sposta nel cestino',
    trashed: 'Spostata nel cestino',
    moveToInbox: 'Nella posta in arrivo',
    backInInbox: 'Spostato nella posta in arrivo',
    movedToInbox:
      'Riportata nella posta in arrivo. Grazie per la segnalazione.',
    deleteDraft: 'Elimina bozza',
    notSent: 'Non inviata: apri per riprovare',
    noRecipients: 'Nessun destinatario',
    notSpam: 'Non è spam',
    reportSpam: 'Segnala come spam',
    reportedSpam: 'Segnalato. Le sue email ora finiscono nello spam.',
    archive: 'Archivia',
    archived: 'Archiviata',
    markedRead: 'Segnato come letto',
    markUnread: 'Segna come da leggere',
    markedUnread: 'Segnato come da leggere',
    attachment: 'allegato',
    draftReply: 'Scrivi bozza',
    due: (date: string) => `scade il ${date}`,
    dueHint: 'Scadenza trovata dall’agente in questa email',
    empty: {
      focused: 'Posta in arrivo vuota',
      unread: 'Tutto letto',
      categories: 'Posta in arrivo vuota',
      inbox: 'Posta in arrivo vuota',
      snoozed: 'Niente di posticipato',
      sent: 'Ancora niente di inviato',
      drafts: 'Nessuna bozza',
      archive: 'L’archivio è vuoto',
      spam: 'Nessuno spam',
      trash: 'Il cestino è vuoto',
    },
    emptyHint: {
      focused: 'Le nuove email compariranno qui appena arrivano.',
      unread: 'Le nuove email compariranno qui appena arrivano.',
      categories: 'Le nuove email compariranno qui appena arrivano.',
      inbox: 'Le nuove email compariranno qui appena arrivano.',
      snoozed:
        'Posticipa un’email per metterla da parte: tornerà in arrivo come non letta.',
      sent: 'Le email che invii compaiono qui.',
      drafts: 'Le email iniziate e non inviate aspettano qui.',
      archive:
        'Le email archiviate escono dalla posta in arrivo e aspettano qui.',
      spam: 'Lo spam arriva qui, fuori dalla posta in arrivo.',
      trash: 'Le email eliminate restano qui per 30 giorni.',
    },
    noResults: 'Nessun risultato',
    noResultsHint: 'Prova altre parole o un’altra cartella.',
    expectsReply: 'Attende risposta',
    filter: {
      categories: 'Categorie',
      archive: 'Archivio',
      trash: 'Cestino',
      drafts: 'Bozze',
      spam: 'Spam',
      inbox: 'In arrivo',
      snoozed: 'Posticipate',
      sent: 'Inviati',
      focused: 'In primo piano',
      unread: 'Non letti',
    },
    instruction: 'Di’ all’agente come rispondere, o premi Invio',
    open: 'Apri',
    search: 'Cerca o descrivi',
    openInGmail: 'Apri in Gmail',
    openInNewTab: 'Apri in una nuova scheda',
    unsubscribe: 'Annulla iscrizione',
    unsubscribed: 'Iscrizione annullata',
    unsubscribeFailed:
      'Questo mittente non offre una disiscrizione che Fewmail possa usare, quindi l’email è stata archiviata, ma sei ancora nella lista.',
    you: 'Tu',
    sent: 'Inviata',
    writeReply: 'Scrivi una risposta…',
    replyTo: 'Rispondi a',
    date: 'Data',
    authentication: 'Autenticazione',
    toLine: (recipients: string) => `a ${recipients}`,
  },
  subscriptions: {
    leftBy: (percent: number) =>
      `Il ${percent}% dei suoi lettori su Fewmail si è disiscritto`,
    unsubscribeHint:
      'Fewmail annulla l’iscrizione alla lista e archivia tutto ciò che ha inviato. L’annullamento dell’iscrizione non si può revocare.',
    archivedOnly:
      'Questo mittente non offre una disiscrizione che Fewmail possa usare, quindi la sua posta è stata archiviata, ma sei ancora nella lista e le nuove email continueranno ad arrivare.',
    count: (total: number) => `Mailing list: ${total}`,
    empty: 'Nessuna mailing list ti ha scritto questo mese.',
    lead: 'Newsletter, promozioni e altre mailing list che ti hanno scritto questo mese, le più attive prima. Disiscriviti da ciò che non leggi mai: Fewmail esce dalla lista e archivia tutto ciò che ha inviato.',
    opened: (total: number) =>
      total === 0 ? 'nessuna aperta' : `${total} aperte`,
    title: 'Mailing list',
    unsubscribe: 'Disiscriviti',
    unsubscribed: 'Disiscritto',
  },
  nav: {
    board: 'Bacheca',
    menu: 'Menu',
    collapseSidebar: 'Comprimi la barra laterale',
    expandSidebar: 'Espandi la barra laterale',
    labels: 'Etichette',
    folders: 'Cartelle',
    calendar: 'Calendario',
    subscriptions: 'Mailing list',
    wrapped: 'Riepilogo',
    people: 'Persone',
    findPerson: 'Cerca una persona',
    personMail: 'Mostra email',
    deleteContact: 'Elimina contatto',
    contactDeleted: 'Contatto eliminato',
    clearSearch: 'Cancella ricerca',
    mail: 'Posta',
    reading: 'Lettura',
    settings: 'Impostazioni',
    syncFailed: 'Sincronizzazione Gmail non riuscita, riprovo',
    syncing: 'Leggo la tua posta…',
    loading: 'Caricamento',
    syncFailedIn: (email: string) =>
      `Sincronizzazione di ${email} non riuscita, riprovo`,
    syncingIn: (email: string) => `Leggo ${email}…`,
    home: 'Bot',
    trialLeft: (total: number) =>
      plural('it', total, {
        one: (n) => `Prova Pro · ${n} giorno rimasto`,
        many: (n) => `Prova Pro · ${n} giorni rimasti`,
        other: (n) => `Prova Pro · ${n} giorni rimasti`,
      }),
    usage: (percent: number) => `Agente · ${percent}% del mese usato`,
    watching: 'L’agente tiene d’occhio la tua posta',
  },
  notifications: {
    many: (total: number) =>
      plural('it', total, {
        other: (n) => `${n} novità da Fewmail`,
      }),
    testBody: 'Ecco come apparirà la posta urgente.',
    testTitle: 'Le notifiche funzionano',
  },
  plan: {
    used: (percent: number) => `${percent}% usato`,
    base: 'Il limite mensile base dell’agente.',
    times: (times: number) => `Limite mensile ${times}× più alto.`,
    free: 'Gratis',
    freeDescription:
      'Email veloce e tranquilla con regole semplici. Gratis per tutto il tempo che vuoi.',
    includes:
      'Ogni piano a pagamento aggiunge l’agente: ogni email letta e riassunta, risposte scritte con la tua voce, regole a parole semplici, Telegram e MCP.',
    manage: 'Gestisci fatturazione',
    price: (usd: number) => `$${usd} / mese`,
    priceYearly: (usd: number) => `$${usd} / anno`,
    lite: 'Lite',
    max: 'Max',
    pro: 'Pro',
    cancels: (plan: string, date: string) =>
      `${plan} fino al ${date}, poi Gratis.`,
    choose: (plan: string) => `Scegli ${plan}`,
    proRenews: (date: string) => `Si rinnova il ${date}.`,
    resets: (date: string) => `Si azzera il ${date}.`,
    title: 'Piano',
    trial: 'Prova Pro',
    welcome: (plan: string) =>
      `Benvenuto in ${plan}. L’agente è di nuovo al lavoro.`,
    yearly: 'Paga annualmente',
    yearlyHint: 'Due mesi gratis.',
    trialDescription: (date: string) =>
      `Tutto Pro fino al ${date}, poi gratis. Nessuna carta.`,
    upgrade: 'Altri piani',
    usage: 'Questo mese',
  },
  queue: {
    addToCalendar: 'Aggiungi al calendario',
    pick: 'Seleziona',
    picked: (n: number) => `${n} selezionati`,
    unpick: 'Deseleziona',
    askedByYou: 'Richiesto da te',
    shorterInstruction: 'Rendila più breve.',
  },
  decide: {
    changed: (items: string) =>
      `${items} è cambiato mentre rispondevi: guardalo di nuovo.`,
    did: {
      always_archive: 'da ora un bot archivia le sue email',
      always_mark_read: 'da ora un bot segna come lette le sue email',
      approve: 'fatto',
      cancel: 'fermato, ti aspetta di nuovo',
      keep: 'resta come sempre',
      rewrite: 'risposta riscritta',
      shorter: 'risposta accorciata',
      skip: 'saltato',
      unsubscribe: 'disiscritto',
    },
    done: (items: string) => `Fatto: ${items}.`,
    draft: 'La mia risposta:',
    failed: (items: string) =>
      `Non ci sono riuscito per ${items}: aspetta ancora.`,
    heard: (text: string) => `Ho sentito: «${text}».`,
    hint: (a: string, b: string) =>
      `Rispondi a parole, per esempio «${a}, ${b}».`,
    limit: (count: number, date: string) =>
      `Nel piano gratuito capisco ${count} risposte a parole al mese, e sono finite fino al ${date}. Con un abbonamento rispondi quanto vuoi, anche a voce.`,
    newSender: (name: string, count: number, opened: number) =>
      `Nuovo da ${name}: ${plural('it', count, { one: (n) => `${n} email`, other: (n) => `${n} email` })} in due settimane, ${opened} aperte. Disiscriversi, archiviare sempre o lasciare come sempre?`,
    oneByOne: (items: string) =>
      `Invio una email per ogni approvazione. Quale prima: ${items}?`,
    say: {
      send: 'invia',
      skip: 'salta',
      unsubscribe: 'disiscrivimi',
      yes: 'sì',
    },
    sending: (to: string) => `Invio a ${to}`,
    sendingIn: (to: string, seconds: number) =>
      `Invio a ${to} tra ${seconds} s. Scrivi «annulla» per fermarlo.`,
    suggestion: (
      name: string,
      count: number,
      effect: 'archive' | 'mark_read'
    ) =>
      effect === 'archive'
        ? `${name}: ${plural('it', count, { one: (n) => `${n} email`, other: (n) => `${n} email` })} questo mese e nessuna aveva bisogno di te. Creo un bot che le archivia da solo?`
        : `${name}: ${plural('it', count, { one: (n) => `${n} email`, other: (n) => `${n} email` })} questo mese e nessuna aveva bisogno di te. Creo un bot che le segna come lette da solo?`,
    preset: (name: string, job: string) =>
      `Creo un bot già pronto, ${name}? Il suo compito: «${job}».`,
    presetBoard: (name: string) =>
      `Creo un bot già pronto, ${name}? Tiene le promesse e le scadenze delle tue email e ti avvisa quando una arriva.`,
    tidy: (count: number) =>
      plural('it', count, {
        one: (n) =>
          `Riordino ${n} email tranquilla come propongo (archivio o letta)?`,
        other: (n) =>
          `Riordino ${n} email tranquille come propongo (archivio o lette)?`,
      }),
    unclear: (items: string) =>
      `Non ho capito quale intendi: ${items}. Scrivi il suo numero.`,
    unclearOne: (item: string) =>
      `Non ho capito cosa fare con ${item}: scrivi sì o no.`,
    waiting: (count: number) =>
      plural('it', count, {
        one: (n) => `${n} cosa ti aspetta:`,
        other: (n) => `${n} cose ti aspettano:`,
      }),
    whenDone: (said: string) => `Scrivi «${said}» quando l’hai fatto.`,
  },
  bots: {
    voiceMessage: 'Messaggio vocale',
    record: 'Registra un messaggio vocale',
    stopRecording: 'Invia il messaggio vocale',
    cancelRecording: 'Scarta il messaggio vocale',
    micDenied:
      'Fewmail non può usare il microfono. Consentilo nelle impostazioni del sito del browser.',
    hearFailed: 'Non ho capito. Riprova o scrivilo.',
    profile: 'Cosa faccio',
    closeProfile: 'Chiudi',
    since: (date: string) => `Attivo dal ${date}`,
    status: {
      acts: 'Agisce da solo',
      asks: 'Chiede prima di ogni email',
      last: (time: string) => `ultimo alle ${time}`,
      paused: (date: string) => `In pausa fino al ${date}`,
      reading: (n: number) =>
        plural('it', n, {
          one: () => `sta leggendo una nuova email`,
          many: (count) => `sta leggendo ${count} nuove email`,
          other: (count) => `sta leggendo ${count} nuove email`,
        }),
      waiting: (n: number) =>
        plural('it', n, {
          one: () => `Una cosa ti aspetta`,
          many: (count) => `${count} cose ti aspettano`,
          other: (count) => `${count} cose ti aspettano`,
        }),
      watching: 'Tiene d’occhio la tua posta',
    },
    intro: {
      acts: 'Agisco da solo, senza di te: tutto ciò che faccio compare qui e puoi annullarlo.',
      asks: 'Prima di toccare un’email, te lo chiedo qui. Lasciami agire da solo e me ne occuperò senza di te.',
      board:
        'Ciao! Tengo traccia delle promesse e delle scadenze della tua posta: cosa ti devono, cosa hai promesso e cosa scade presto, e te lo ricordo quando arriva il giorno. Chiedimi chi ti deve cosa.',
      changeInProfile:
        'Per cambiare quello che faccio, clicca il mio nome in alto e apri «Cosa faccio».',
      change:
        'Scrivimi per cambiare quello che faccio o per chiedermi di ricordarti qualcosa.',
      fewmail:
        'Ciao, sono Fewmail Bot. Leggo tutta la posta che nessuno dei tuoi bot prende e ti mostro solo ciò che richiede te. In Gmail non cambia nulla senza la tua approvazione. Chiedimi qualsiasi cosa sulla tua posta, di ricordarti qualcosa o di creare un bot che gestisca parte della posta senza di te.',
      own: (name: string) => `Ciao, sono ${name}. Ecco di cosa mi occupo:`,
    },
    pause: {
      day: 'Fino a domani',
      hint: 'In pausa non prende email; le tiene Fewmail Bot.',
      month: 'Un mese',
      resume: 'Riprendi',
      title: 'Metti in pausa',
      week: 'Una settimana',
    },
    week: {
      approved: 'con la tua approvazione',
      auto: 'da solo',
      title: 'Ultimi 7 giorni',
      waiting: 'ti aspettano',
    },
    lately: 'Di recente',
    notifications: 'Notifiche',
    quiet: {
      hide: 'Nascondi',
      show: 'Mostra',
      week: (n: number) =>
        plural('it', n, {
          one: () => `Una modifica nella tua posta negli ultimi 7 giorni`,
          many: (count) =>
            `${count} modifiche nella tua posta negli ultimi 7 giorni`,
          other: (count) =>
            `${count} modifiche nella tua posta negli ultimi 7 giorni`,
        }),
    },
    chatMenu: 'Azioni della chat',
    clear: 'Cancella cronologia',
    clearConfirm: (name: string) => `Cancellare la chat con ${name}?`,
    clearHint:
      'I suoi messaggi spariscono per sempre. Ciò che ha fatto nella tua posta resta, e così i promemoria che ha impostato.',
    cleared: 'Cronologia cancellata',
    deleteFolder: 'Elimina cartella',
    deleteFolderConfirm: (name: string) => `Eliminare la cartella ${name}?`,
    deleteFolderHint: 'I suoi bot restano nell’elenco, fuori da ogni cartella.',
    moveTo: 'Sposta in una cartella',
    newFolder: 'Nuova cartella',
    noFolder: 'Nessuna cartella',
    pin: 'Fissa',
    rename: 'Rinomina',
    renameFolder: 'Rinomina cartella',
    unpin: 'Sblocca',
    add: 'Nuovo bot',
    answering: 'Scrivo…',
    cancelReply: 'Annulla risposta',
    cards: {
      autoDone: (n: number) =>
        plural('it', n, {
          one: () => 'Una l’ho gestita da solo.',
          many: (count) => `${count} le ho gestite da solo.`,
          other: (count) => `${count} le ho gestite da solo.`,
        }),
      dismissed: (n: number) =>
        plural('it', n, {
          one: () => 'Una l’hai saltata.',
          many: (count) => `${count} le hai saltate.`,
          other: (count) => `${count} le hai saltate.`,
        }),
      done: (n: number) =>
        plural('it', n, {
          one: () => 'Una è fatta, approvata da te.',
          many: (count) => `${count} sono fatte, approvate da te.`,
          other: (count) => `${count} sono fatte, approvate da te.`,
        }),
      failed: (n: number) =>
        plural('it', n, {
          one: () => 'Gmail ne ha rifiutata una.',
          many: (count) => `Gmail ne ha rifiutate ${count}.`,
          other: (count) => `Gmail ne ha rifiutate ${count}.`,
        }),
      pending: (n: number) =>
        plural('it', n, {
          one: () => 'Una ti aspetta.',
          many: (count) => `${count} ti aspettano.`,
          other: (count) => `${count} ti aspettano.`,
        }),
    },
    composer: (name: string) => `Scrivi a ${name} sulla sua posta`,
    copied: 'Copiato',
    copy: 'Copia',
    created: 'Bot creato. Da ora legge la nuova posta.',
    delete: 'Elimina bot',
    deleteConfirm: (name: string) => `Eliminare ${name}?`,
    deleteHint:
      'La sua chat se ne va con lui. La sua posta resta dov’è, e le nuove email simili vanno a Fewmail.',
    deleted: 'Bot eliminato',
    earlier: 'Mostra precedenti',
    edit: 'Impostazioni del bot',
    effect: {
      always_show: 'Mostrameli tutti',
      archive: 'Archiviala',
      collect: 'Raccoglila e basta',
      draft_reply: 'Scrivi una bozza',
      mark_read: 'Segna come letta',
      promises: 'Le promesse e le scadenze che tengo d’occhio',
      tidy: 'Mettila in ordine',
      trash: 'Spostala nel cestino',
      unsubscribe: 'Disiscriviti',
    },
    empty: 'Ancora niente qui. Quando arriva posta mia, scrivo qui.',
    enabled: 'Agisce da solo',
    enabledHint: {
      off: 'Se è spento, chiede prima la tua approvazione per ogni email.',
      on: 'Se è acceso, agisce senza chiedere; tutto ciò che fa si vede nella sua chat.',
    },
    instruction: 'Quali email e cosa farne',
    purpose: {
      again:
        'Questo non dice ancora quali email sono mie. Dimmi di quale posta mi occupo e, se vuoi, cosa ne faccio, es. «Fatture di Hetzner, segnale come lette». Fino ad allora non prendo nessuna email.',
      ask: 'Dimmi a cosa servo',
      intro: (name: string) =>
        `Ciao, sono ${name}. Dimmi a cosa servo: quali email sono mie e cosa farne. Finché non me lo dici, non prendo nessuna email.`,
      placeholder: 'es. Fatture di Hetzner, segnale come lette',
      status: 'Aspetta di sapere a cosa serve',
      taken: (effect: string, inWords: boolean) =>
        `Capito, quelle email da ora sono mie. Cosa ne faccio: «${effect}». ${inWords ? 'Scrivimi per cambiarlo.' : 'Per cambiarlo, clicca il mio nome in alto e apri «Cosa faccio».'}`,
    },
    instructionPlaceholder:
      'es. Segna come lette le fatture di Hetzner o archivia le notifiche di LinkedIn',
    mute: 'Silenzia',
    muted: 'Silenziato: nessuna notifica da questo bot',
    name: 'Nome',
    namePlaceholder: 'es. Fatture',
    noPlan:
      'Non posso risponderti: con il piano gratuito non ho token per una conversazione. Abbonati e sono tutto tuo.',
    now: 'In attesa ora',
    suggestions: 'Suggerimenti',
    nudge: {
      noReply: 'Ancora nessuna risposta in quella conversazione.',
      replied: 'Da allora è arrivata una risposta in quella conversazione.',
    },
    promises: (n: number) =>
      plural('it', n, {
        one: () => 'Ho annotato una promessa.',
        many: (count) => `Ho annotato ${count} promesse.`,
        other: (count) => `Ho annotato ${count} promesse.`,
      }),
    react: 'Reagisci',
    reaction: 'Reazione',
    reply: 'Rispondi',
    save: 'Salva',
    saved: 'Salvato',
    simple: {
      title: {
        from: (value: string) => `Da «${value}»`,
        mailingList: () => 'Qualsiasi mailing list',
        subject: (value: string) => `L’oggetto contiene «${value}»`,
      },
    },
    spent: (date: string) =>
      `Non posso rispondere fino al ${date}: la quota di questo mese è finita.`,
    steps: (n: number) =>
      plural('it', n, {
        one: () => 'Un passaggio',
        many: (count) => `${count} passaggi`,
        other: (count) => `${count} passaggi`,
      }),
    subscribe: 'Abbonati',
    fewmail: 'Fewmail Bot',
    fewmailJob: 'Crea i tuoi bot, trova email e risponde alle domande',
    title: 'Bot',
    toLatest: 'Vai al più recente',
    unmute: 'Riattiva notifiche',
    whatItDoes: 'Cosa ne fa',
    you: 'Tu',
  },
  settings: {
    disconnectConfirm: (name: string) => `Scollegare ${name}?`,
    messengerDisconnectHint:
      'Il bot smetterà di scriverti. Per ricollegarlo servirà un nuovo link da questa pagina.',
    knowledge: {
      description:
        'Prezzi, indirizzi, disponibilità, come ti piace rispondere. L’agente lo usa nelle bozze e nel completamento automatico.',
      placeholder:
        'es. La consulenza costa $150/h. Il venerdì non prendo chiamate. Il mio indirizzo è…',
      title: 'Cosa deve sapere l’agente',
    },
    labels: {
      description:
        'Ordina la posta in etichette Fewmail/… così Gmail sul telefono mostra lo stesso ordine.',
      title: 'Etichette dell’agente in Gmail',
    },
    snippets: {
      deleted: 'Snippet eliminato',
      add: 'Aggiungi snippet',
      body: 'Testo',
      delete: 'Elimina',
      description: 'Digita ; nell’editor per inserire uno snippet per nome.',
      name: 'Nome',
      title: 'Snippet',
    },
    account: 'Account',
    agent: 'Agente',
    deleteAccount: 'Elimina account',
    deleteConfirm: 'Elimina tutto',
    deleteDescription:
      'Elimina subito da Fewmail il tuo account, la posta sincronizzata, le bozze e i bot. Il tuo Gmail non viene toccato. Un piano a pagamento viene annullato subito.',
    deleteFailed: 'L’account non è stato eliminato. Riprova tra un minuto.',
    deleteSignIn:
      'Per confermare che sei tu, accedi di nuovo con Google, poi elimina l’account.',
    deleteTitle: 'Eliminare il tuo account Fewmail?',
    cancel: 'Annulla',
    integrations: 'Integrazioni',
    language: 'Lingua',
    languageSearch: 'Cerca una lingua',
    languageDescription: 'App, bot e riepiloghi. Le risposte seguono l’email.',
    legal: 'Note legali',
    mailboxes: {
      removeConfirm: (email: string) => `Rimuovere ${email}?`,
      removeHint:
        'Fewmail smette di leggerla e dimentica ciò che ha letto. In Gmail non cambia nulla.',
      add: 'Aggiungi Gmail',
      addDescription:
        'La posta di un altro account Gmail arriva agli stessi bot e nella stessa casella. Non fa mai accedere nessuno qui: accedere con quell’account apre un Fewmail separato.',
      added: 'Casella aggiunta. La posta compare tra un minuto.',
      failed:
        'Impossibile aggiungere la casella. Consenti l’accesso a Gmail e riprova.',
      lost: 'Accesso a Gmail perso. Aggiungila di nuovo per ricollegarla.',
      off: 'Disattivata. Fewmail non la legge e ne nasconde la posta finché non la riattivi.',
      reading: 'Lettura della posta…',
      remove: 'Rimuovi',
      retrying: 'Gmail non risponde al momento. Fewmail riproverà da solo.',
      signIn: 'Accedi con questa',
      signInChosen: 'È l’account con cui accedi. Scegline un altro.',
      signInLost: 'Accesso a Gmail perso. Accedi di nuovo per ricollegarlo.',
      synced: (ago: string) => `Sincronizzata ${ago}`,
      title: 'Caselle di posta',
    },
    mcp: {
      disconnectHint:
        'Non potrà più leggere la tua posta finché non la ricolleghi.',
      allow: 'Consenti',
      connected: (ago: string) => `Collegato ${ago}`,
      copy: 'Copia URL',
      defaultName: 'Client MCP',
      deny: 'Rifiuta',
      description:
        'Possono leggere la tua posta, scrivere bozze e inviarle dopo la tua conferma.',
      disconnect: 'Scollega',
      paste:
        'Aggiungi questo URL come connettore nella tua app, poi accedi a Fewmail.',
      request: (app: string) => `${app} vuole usare il tuo Fewmail`,
      title: 'Collega Claude, Cursor o qualsiasi client MCP',
    },
    signedInWithGoogle: 'Accesso con Google',
    signOut: 'Esci',
    notifications: {
      blocked:
        'Le notifiche sono bloccate. Consentile nelle impostazioni del sito del browser.',
      browser: 'Questo browser',
      desktop: 'Questo computer',
      messengerOff: 'Le email urgenti restano in Fewmail.',
      messengerOn: 'Le email urgenti arrivano subito in chat.',
      notConfigured:
        'Le notifiche del browser non sono configurate su questo server.',
      off: 'Ricevi qui le email urgenti, anche con Fewmail chiuso.',
      on: 'Le email urgenti compaiono qui. Più insieme arrivano come una sola.',
      title: 'Notifiche',
      test: 'Invia una prova',
      testFailed: 'Non è arrivata. Disattiva e riattiva le notifiche.',
      testSent:
        'Inviata. Non la vedi? Consenti le notifiche del browser nelle impostazioni del computer.',
      testSentDesktop:
        'Inviata. Non la vedi? Consenti le notifiche di Fewmail nelle impostazioni del computer.',
      unsupported: 'Questo browser non può mostrare notifiche.',
    },
    telegram: {
      connect: 'Collega Telegram',
      disconnect: 'Scollega',
      linked:
        'La posta urgente arriva subito. Approva e modifica le bozze dalla chat.',
      linkedQuiet: 'Approva e modifica le bozze dalla chat.',
      notConfigured: 'Il bot Telegram non è configurato su questo server.',
      unlinked: 'Ricevi la posta urgente e approva le bozze da Telegram.',
    },
    whatsapp: {
      connect: 'Collega WhatsApp',
      disconnect: 'Scollega',
      linked:
        'La posta urgente arriva subito. Approva e modifica le bozze dalla chat.',
      linkedQuiet: 'Approva e modifica le bozze dalla chat.',
      notConfigured: 'Il bot WhatsApp non è configurato su questo server.',
      unlinked: 'Ricevi la posta urgente e approva le bozze da WhatsApp.',
    },
    title: 'Impostazioni',
  },
  spam: {
    reasonList: 'In un elenco pubblico di domini di spammer',
    reasonPattern: {
      auth: 'Autenticazione del mittente fallita: l’indirizzo è falso',
      infra:
        'Inviato da una rete segnalata come spam da diversi utenti Fewmail',
      link: 'Link a siti segnalati come spam da diversi utenti Fewmail',
      signals:
        'Dominio nuovo, indirizzo strano e autenticazione debole insieme',
      template: 'Stesso testo segnalato come spam da diversi utenti Fewmail',
    },
    reasonCommunity: 'Segnalato come spam da diversi utenti Fewmail',
    reasonYou: 'Hai segnalato questo mittente come spam',
    suspect: 'Sembra spam',
    imagesHidden: 'Le immagini sono nascoste nello spam.',
    openFile: {
      action: 'Apri',
      description:
        'Questa email è nello spam. Apri i suoi file solo se ti fidi del mittente.',
      title: (name: string) => `Aprire ${name}?`,
    },
    showImages: 'Mostra immagini',
  },
  starterBots: {
    board: { name: 'Bacheca' },
    important: {
      instruction:
        'Ciò che richiede un mio passo: persone che aspettano la mia risposta, bollette in scadenza, avvisi di sicurezza, qualsiasi cosa dalla mia banca o dalla pubblica amministrazione. Mostrameli tutti',
      name: 'Importanti',
    },
    later: {
      instruction:
        'Utile da sapere ma senza decisioni da prendere: aggiornamenti dai servizi che uso, consegne, eventi e date',
      name: 'Possono aspettare',
    },
    quick: {
      instruction:
        'Rumore che eliminerei senza leggere: notifiche, ricevute, newsletter, promozioni e vendite a freddo. Mettile in ordine: archiviale, segnale come lette o disiscriviti, a seconda del caso',
      name: 'Veloci',
    },
  },
  telegram: {
    approveAlike: 'Approva insieme tutte le schede di un tipo:',
    chatTaken:
      'Questa chat è già collegata a un altro account Fewmail. Scollega prima Telegram da lì (Impostazioni → Integrazioni), poi riapri il link.',
    queueChanged:
      'Le schede sono cambiate nel frattempo. Ecco cosa richiede te adesso:',
    heard: (text: string) => `Ho sentito: “${text}”`,
    voiceFailed: 'Non ho capito. Riprova o scrivilo.',
    help: 'Scrivi o di’ cosa ti serve:\n• chiedi della tua posta: «quando si rinnova Netflix?»\n• di’ cosa rispondere: «di’ ad Anna che firmo domani»\n• dammi un compito: «archivia sempre le newsletter di Medium»\n• rispondi a una mia bozza per cambiarla',
    canceled: 'Annullato. La bozza è di nuovo nella tua coda.',
    sendingIn: (seconds: number) => `Invio tra ${seconds} s`,
    undo: 'Annulla',
    commands: { queue: 'Cosa ti aspetta' },
    connectFirst: (url: string) =>
      `Ciao! Sono Fewmail. Qui su Telegram ti avviso quando arriva posta urgente, ti mostro cosa richiede te e invio le risposte che approvi.\n\nQuesta chat non è ancora collegata al tuo Fewmail. Ci vuole un minuto:\n1. Apri le impostazioni di Fewmail: ${url}\n2. In Integrazioni, tocca “Collega Telegram” (fa parte di Fewmail Pro).\n3. Telegram ti riporta qui: premi Avvia e sei a posto.`,
    connected:
      'Collegato. Ti avviserò quando arriva qualcosa di urgente.\n\n/queue: cosa ti aspetta',
    done: 'Fatto',
    draft: 'Bozza:',
    edit: 'Modifica',
    editPrompt:
      'Mandami il testo da usare al suo posto, o dimmi come cambiarlo iniziando con “/”, es. “/più formale”.',
    newDraft: 'Nuova bozza:',
    nothing: 'Al momento niente ti aspetta.',
    proOnly:
      'Telegram fa parte di Fewmail Pro. Apri Impostazioni → Piano in Fewmail per passare a Pro.',
    draftClipped:
      'Accorciata qui. «Invia» manda la bozza completa: leggila in Fewmail.',
    rewriting: 'Riscrivo…',
    send: 'Invia',
    sendThis: 'Invia questa',
    shorter: 'Più breve',
    skip: 'Salta',
    skipped: 'Saltata',
    somethingWrong: 'Qualcosa è andato storto',
    urgent: 'Urgente',
    willSend: 'Invierò:',
  },
  today: {
    working: 'In corso…',
    botSuggestion: {
      done: {
        archive: 'Da ora un nuovo bot archivia la posta di questo mittente.',
        mark_read:
          'Da ora un nuovo bot segna come letta la posta di questo mittente.',
      },
      label: 'Bot suggerito',
      lead: (count: number, effect: 'archive' | 'mark_read') =>
        effect === 'archive'
          ? `${count} email questo mese, e l’agente le archivierebbe tutte`
          : `${count} email questo mese, e l’agente le segnerebbe tutte come lette`,
      no: 'No, grazie',
      yes: {
        archive: 'Archivia sempre',
        mark_read: 'Segna sempre come letta',
      },
    },
    newSender: {
      archive: 'Archivia sempre',
      archived: 'Da ora un nuovo bot archivia la posta di questo mittente.',
      keep: 'Lascia come sempre',
      label: 'Nuovo mittente',
      lead: (count: number, opened: number) =>
        `${count} email in due settimane, ${opened === 0 ? 'nessuna aperta' : `${opened} aperte`}`,
    },
    readingNow: (total: number) =>
      plural('it', total, {
        one: () => 'L’agente sta leggendo una nuova email',
        many: (n) => `L’agente sta leggendo ${n} nuove email`,
        other: (n) => `L’agente sta leggendo ${n} nuove email`,
      }),
    allDone: 'Tutto fatto. Non ci sono altre cose da fare.',
    allDoneLead:
      'Continuo a leggere la posta nuova. Tutto ciò che richiede la tua attenzione comparirà qui.',
    allowanceSpent: (date: string) =>
      `La quota dell’agente di questo mese è finita: riassunti e bozze tornano il ${date}. Fino ad allora continuo ad annotare promesse e scadenze.`,
    waitingIn: 'Nelle chat:',
    byBots: (n: number) => `I tuoi bot ne hanno gestite ${n}.`,
    decisions: 'Decisioni',
    journal: {
      approved: 'Approvato da te',
      byBot: (bot: string) => `Il tuo bot: ${bot}`,
      failed: 'Non è riuscito',
      lead: 'Gli ultimi 7 giorni. Ogni modifica a posta o calendario è stata approvata da te o fatta da un bot che hai lasciato agire da solo.',
      title: 'Fatto nella tua posta',
    },
    progress: (done: number, total: number) => `${done} di ${total}`,
    mostlyNoise: (people: number) =>
      people === 0
        ? 'Tutte newsletter e notifiche.'
        : `Per lo più newsletter e notifiche, solo ${people} da persone.`,
    worth: {
      awaiting: (total: number) =>
        plural('it', total, {
          one: () => '1 in attesa di risposta',
          other: (n) => `${n} in attesa di risposta`,
        }),
      dated: (total: number) =>
        plural('it', total, {
          one: () => '1 con una data',
          other: (n) => `${n} con una data`,
        }),
    },
    worthKnowing: 'Da sapere',
    canWait: 'Può aspettare',
    canWaitEmpty: {
      lead: 'Qui si raccolgono le email da leggere quando hai un momento e le risposte che aspetti.',
      title: 'Niente in attesa.',
    },
    improve: {
      empty: {
        lead: 'Quando l’agente vede che tratti un mittente sempre allo stesso modo, ti propone qui un bot.',
        title: 'Nessun suggerimento per ora.',
      },
      lead: (total: number) =>
        plural('it', total, {
          one: () => 'Un bot che l’agente potrebbe creare per te.',
          many: (n) => `${n} bot che l’agente potrebbe creare per te.`,
          other: (n) => `${n} bot che l’agente potrebbe creare per te.`,
        }),
      title: 'L’agente suggerisce',
    },
    quick: 'Veloce',
    needsLook: 'Tocca a te',
    tidy: {
      failed: (emails: string) =>
        `Gmail non ha modificato ${emails}. Riprova tra poco.`,
      confirm: (emails: string) => `Riordinare ${emails}?`,
      running: 'Riordino in corso…',
      unsubscribeHint:
        'Alcune sono liste da cui Fewmail annullerà l’iscrizione, e questo non si può revocare.',
      review: 'Controlla',
      reviewLead:
        'Propongo di togliere di mezzo queste email, con il perché accanto a ognuna. Approvale tutte insieme o tieni quelle che devono restare.',
      reviewTitle: 'Controlla cosa propone l’agente',
      done: (n: number) => `${n} riordinate`,
      keep: 'Tieni',
      run: 'Approva tutto',
      untilYouApprove: 'Nella tua posta non cambia nulla finché non approvi',
    },
    pauseListening: 'Pausa',
    resumeListening: 'Riprendi',
    awaiting: 'In attesa di risposta',
    hint: {
      messengers: {
        lead: 'Ricevi la posta urgente e approva le bozze nell’app di messaggi che usi già.',
        title: 'Telegram o WhatsApp',
      },
      notNow: 'Non ora',
      setUp: 'Configura',
      turnOn: 'Attiva',
    },
    dates: 'Date e riunioni',
    done: 'Fatto',
    firstRead:
      'Iniziamo dalla posta degli ultimi tre giorni. Tutto ciò che richiede la tua attenzione comparirà qui automaticamente.',
    approvedMany: (n: number) => `${n} approvate`,
    listen: 'Ascolta',
    handled: {
      spam: (n: number) => `Nello spam: ${n}`,
      archived: (n: number) => `Archiviate: ${n}`,
      markedRead: (n: number) => `Segnate come lette: ${n}`,
      review: 'Rivedi',
      total: (n: number) => `Gestite: ${n}`,
      unsubscribed: (n: number) => `Disiscrizioni: ${n}`,
    },
    headline: (total: number) =>
      total === 0
        ? 'Tutto tranquillo.'
        : plural('it', total, {
            one: () => 'Una cosa richiede la tua attenzione.',
            many: (n) => `${n} cose richiedono la tua attenzione.`,
            other: (n) => `${n} cose richiedono la tua attenzione.`,
          }),
    period: (days: number) =>
      days === 1 ? 'nell’ultimo giorno' : `negli ultimi ${days} giorni`,
    pulse: {
      lists: (n: number) => `${n} da mailing list`,
      people: (n: number) => `${n} da persone`,
      total: (n: number, period: string) => `${n} email ${period}`,
    },
    saved: (minutes: number) =>
      `Questa settimana Fewmail ti ha fatto risparmiare circa ${formatMinutes('it', minutes)}`,
    recent: (period: string) => `Anche ${period}`,
    sent: 'Inviata',
  },
  bulk: {
    badge: (n: number) => `Inviata a oltre ${n} utenti Fewmail`,
    reason: (n: number) =>
      `Email di massa: oltre ${n} utenti Fewmail hanno ricevuto lo stesso testo`,
  },
  cold: {
    reason:
      'Contatto a freddo: uno sconosciuto ti propone qualcosa e tu non hai mai scritto a questo indirizzo',
  },
  board: {
    lead: {
      coming: (total: number) =>
        plural('it', total, {
          one: () => 'Si avvicina una scadenza.',
          other: (n) => `Si avvicinano ${n} scadenze.`,
        }),
      owed: (amounts: string) => `Ti devono ${amounts}.`,
      promised: (total: number) =>
        plural('it', total, {
          one: () => 'Hai promesso una cosa.',
          other: (n) => `Hai promesso ${n} cose.`,
        }),
      waiting: (total: number) =>
        plural('it', total, {
          one: () => 'Una promessa che ti hanno fatto è ancora aperta.',
          other: (n) => `${n} promesse che ti hanno fatto sono ancora aperte.`,
        }),
    },
    section: {
      coming: 'In arrivo',
      owed: 'Ti devono',
      promised: 'Hai promesso',
    },
    state: {
      acknowledged: 'hanno risposto, non ancora fatto',
      broken: 'non è successo',
      cancelled: 'annullato',
      fulfilled: 'fatto',
      in_progress: 'in arrivo',
      open: 'in attesa',
      overdue: 'in ritardo',
    },
    by: (date: string) => `entro il ${date}`,
    lastDay: (date: string) => `scadenza: ${date}`,
    done: 'Fatto',
    forget: 'Dimentica',
    reopen: 'Riapri',
    markedDone: 'Segnato come fatto',
    forgotten: 'Dimenticato',
    reopened: 'Riaperto',
  },
  cleanup: {
    emails: (total: number) =>
      plural('it', total, {
        one: () => '1 email',
        many: (n) => `${n} email`,
        other: (n) => `${n} email`,
      }),
    reason: (total: number) => `${total} email questo mese, nessuna aperta`,
    title: (total: number) =>
      plural('it', total, {
        one: () => 'Disiscriviti da una newsletter che non apri mai',
        many: (n) => `Disiscriviti da ${n} newsletter che non apri mai`,
        other: (n) => `Disiscriviti da ${n} newsletter che non apri mai`,
      }),
  },
  clearOut: {
    partial:
      'Gmail ha interrotto parte della pulizia. Quello che è già stato tolto può tornare.',
    groups: {
      lists: 'Newsletter che non apri mai',
      notifications: 'Notifiche lette, più vecchie di un mese',
      old: 'Tutto ciò che ha più di un anno',
      promotions: 'Pubblicità e social, più vecchie di 3 giorni',
    },
    done: (emails: string) => `${emails} tolte`,
    empty: 'Niente da togliere: la posta in arrivo è già in ordine.',
    lead: (emails: string) =>
      `${emails} nella posta in arrivo. Ecco cosa può andare.`,
    leadCapped: (emails: string) =>
      `Più di ${emails} nella posta in arrivo. Ecco cosa può andare.`,
    left: (emails: string) => `Restano ${emails} nella posta in arrivo`,
    listsFrom: (names: string, more: number) =>
      more ? `${names} e altre ${more}` : names,
    ready: (emails: string) => `Si possono togliere ${emails}`,
    review: 'Rivedi',
    run: (emails: string) => `Togli ${emails}`,
    safe: 'Non si cancella nulla. Le email tolte vanno in archivio con l’etichetta Fewmail/Cleared e tornano con un clic; dalle newsletter ti disiscrivo anche.',
    scanning:
      'Leggo tutta la posta in arrivo, solo le intestazioni. Fino a un minuto.',
    title: 'Fai pulizia nella posta in arrivo',
    undo: 'Riporta tutto',
    undone: (emails: string) => `${emails} di nuovo nella posta in arrivo`,
  },
  wrapped: {
    busiest: (day: string, hours: string) =>
      `Giorno più pieno: ${day} · ora più piena: ${hours}`,
    copied: 'Link copiato',
    copyLink: 'Copia link',
    cta: 'Ottieni il tuo con Fewmail',
    emails: 'email arrivate',
    empty:
      'Ancora troppa poca posta per raccontare la storia. Torna tra qualche giorno.',
    handled: 'email gestite da Fewmail',
    handledHint:
      'Fewmail non cambia nulla in Gmail senza la tua approvazione. Lascia agire un bot da solo e gestirà queste email per te.',
    people: 'Chi ha scritto di più',
    period: { month: 'Questo mese', year: 'Quest’anno' },
    replies: 'risposte scritte da Fewmail e inviate',
    saveImage: 'Salva immagine',
    saved: 'risparmiati da Fewmail',
    shareNote:
      'Link e immagine mostrano solo questi numeri, mai nomi o indirizzi.',
    shared: { month: 'Un mese in email', year: 'Un anno in email' },
    spam: 'email di spam fermate',
    split: (people: string, lists: string, other: string) =>
      `${people} da persone · ${lists} da newsletter · ${other} altre`,
    title: { month: 'Il tuo mese in email', year: 'Il tuo anno in email' },
    unsubscribed: 'newsletter abbandonate',
  },
  reading: {
    markAllRead: 'Segna tutte come lette',
    summary: 'Cosa dicono le tue newsletter',
    worth: 'Da leggere per intero',
    leftOut: (n: number) => `Escluse dal riassunto: ${n}, niente di nuovo.`,
    note: {
      inSummary: 'Nel riassunto',
      leftOut: 'Esclusa',
    },
    digest: (n: number) => `Newsletter: ${n}`,
    lead: 'Le newsletter di un giorno in un solo posto, così non affollano la posta in arrivo.',
    issues: 'Tutte le edizioni',
    empty: 'Ancora nessuna newsletter',
    emptyHint:
      'Ogni mattina l’agente scriverà qui le notizie delle tue newsletter, ogni riga collegata all’email da cui viene.',
    title: 'Lettura',
  },
  commitments: {
    title: 'Hai promesso',
  },
  headsUp: {
    deadline: 'Ultimo giorno a breve',
    notYet: 'Da allora non è arrivato nulla',
    price: 'Prezzo aumentato',
    priceUp: (what: string, from: string, to: string) =>
      `${what}: ${to} invece di ${from}`,
    promised: 'Ti è stato promesso',
  },
  risk: {
    prompt_injection: (domain: string) =>
      `${domain} ha nascosto in questa email istruzioni per gli assistenti che leggono la posta. L’agente le ignora; non inoltrarla e non fare ciò che chiede.`,
    known_phishing: (domain: string) =>
      `${domain} è in un elenco pubblico di siti di phishing attivi. Non aprire link, non accedere e non pagare.`,
    credential_phishing: (domain: string) =>
      `${domain} ti chiede di accedere o di inserire i dati della carta o dell’account. Banche e servizi non lo chiedono mai via email: non cliccare sui link e non inserire nulla.`,
    lookalike_domain: (domain: string) =>
      `Sembra ${domain}, ma è un indirizzo diverso. Non cliccare sui link e non pagare.`,
    new_sender_payment: (domain: string) =>
      `Prima email da ${domain} e chiede soldi. Verifica tramite un canale di cui già ti fidi.`,
    spoofed_sender: (domain: string) =>
      `Dice di venire da ${domain}, ma ${domain} non l’ha inviato. Non cliccare link e non pagare.`,
    payment_change: (domain: string) =>
      `Nuovi dati di pagamento da ${domain}. Conferma per telefono prima di pagare.`,
    title: 'Controlla prima di agire',
  },
  upgrade: {
    hints: {
      board:
        'Incluso in Fewmail Pro: l’agente annota cosa ti hanno promesso, cosa hai promesso e le scadenze della tua posta, e segue ognuna finché non è chiusa.',
      chat: 'Incluso in Fewmail Pro: parla con i tuoi bot della loro posta, e tornano da te quando hanno detto.',
      drafts:
        'Incluso in Fewmail Pro: l’agente scrive la risposta nel tuo stile, tu la modifichi e la invii.',
    },
  },
  whatsapp: {
    phoneTaken:
      'Questo numero è già collegato a un altro account Fewmail. Scollega prima WhatsApp da lì (Impostazioni → Integrazioni), poi invia di nuovo il messaggio.',
    connectFirst: (url: string) =>
      `Ciao! Sono Fewmail. Qui su WhatsApp ti avviso quando arriva posta urgente, ti mostro cosa ti aspetta e invio le risposte che approvi.\n\nQuesto numero non è ancora collegato al tuo Fewmail. Ci vuole un minuto:\n1. Apri le impostazioni di Fewmail: ${url}\n2. In Integrazioni, tocca “Collega WhatsApp” (fa parte di Fewmail Pro).\n3. WhatsApp si apre con un messaggio pronto: invialo e hai finito.`,
    connected:
      'Collegato. Ti scriverò quando arriva qualcosa di urgente. Manda un testo o un vocale per rispondere a qualsiasi email.',
    proOnly:
      'WhatsApp fa parte di Fewmail Pro. Apri Impostazioni → Piano in Fewmail per passare a Pro.',
  },
  zombie: {
    badge: (share: number) =>
      `Ignora le disiscrizioni per il ${share}% delle persone`,
    reason: 'Ha continuato a scriverti dopo la disiscrizione',
  },
}
