import type { Rich } from '../locales'
import { formatMinutes, plural } from '../locales'
import type { Messages } from './en'

export const nl: Messages = {
  actionDone: {
    heads_up: 'Begrepen',
    commitment: 'Klaar',
    confirm: 'Bevestigd',
    follow_up: 'Opgevolgd',
    pay: 'Betaald',
    read: 'Gelezen',
    renew: 'Verlengd',
    schedule: 'Ingepland',
    security: 'Gecontroleerd',
    sign: 'Ondertekend',
  },
  actionLink: {
    confirm: 'Bevestigen',
    pay: 'Betalen',
    read: 'Lezen',
    renew: 'Verlengen',
    sign: 'Ondertekenen',
  },
  actionKind: {
    heads_up: 'Ter info',
    cleanup: 'Overal afmelden',
    consent: 'Goedkeuren',
    commitment: 'Beloofd',
    security: 'Controleren',
    spam: 'Naar spam',
    archive: 'Archiveren',
    follow_up: 'Opvolgen',
    mark_read: 'Markeer gelezen',
    pay: 'Betalen',
    read: 'Het lezen waard',
    reply: 'Beantwoorden',
    schedule: 'Inplannen',
    trash: 'Naar prullenbak',
    unsubscribe: 'Afmelden',
  },
  actionStatus: {
    auto_done: 'vanzelf gedaan',
    dismissed: 'overgeslagen',
    done: 'gedaan',
    failed: 'mislukt',
    pending: 'wacht op jou',
  },
  agent: {
    decideOnHome: 'Antwoord in de chat van Fewmail Bot',
    fromAgent: 'De agent vraagt',
    mcpAsks: (client: string) => `${client} vraagt via MCP`,
    calendar: (email: string) => `In de agenda van ${email}`,
    cc: (recipients: string) => `Cc ${recipients}`,
    confirm: {
      dismiss_action: 'Deze kaart overslaan?',
      create_event: 'Deze afspraak toevoegen?',
      delete_event: 'Deze afspraak verwijderen?',
      update_event: 'Deze afspraak wijzigen?',
      approve_action: 'Deze actie uitvoeren?',
      archive_thread: 'Dit gesprek archiveren?',
      clear_out: 'Deze groepen mail uit je inbox opruimen?',
      undo_clear_out: 'Alle opgeruimde mail terug naar de inbox?',
      create_bot: 'Deze bot maken?',
      update_bot: 'Deze bot wijzigen?',
      reply: 'Dit antwoord versturen?',
      send_email: 'Deze e-mail versturen?',
      snooze_thread: 'Dit gesprek uitstellen?',
      unsubscribe: 'Afmelden bij deze afzender?',
      tidy_mail: 'Deze rustige e-mails opruimen?',
      trash_thread: 'Deze thread naar de prullenbak verplaatsen?',
      report_spam: 'Deze afzender als spam melden?',
      mark_not_spam: 'Deze thread uit spam halen?',
      move_to_inbox: 'Deze thread terugzetten naar de inbox?',
    },
    retry: 'Opnieuw proberen',
    steps: {
      create_event: 'Afspraak toevoegen',
      delete_event: 'Afspraak verwijderen',
      list_events: 'Agenda bekijken',
      update_event: 'Afspraak wijzigen',
      list_subscriptions: 'Mailinglijsten bekijken',
      approve_action: 'Uitvoeren',
      archive_thread: 'Archiveren',
      get_reading: 'Nieuwsbrieven lezen',
      get_wrapped: 'Ik tel je mail',
      clear_out: 'Inbox opruimen',
      preview_clear_out: 'Hele inbox lezen',
      undo_clear_out: 'Opgeruimde mail terugzetten',
      create_bot: 'Bot maken',
      update_bot: 'Bot wijzigen',
      dismiss_action: 'Overslaan',
      draft_reply: 'Antwoord opstellen',
      create_draft: 'Concept wordt opgeslagen',
      find_people: 'Adres zoeken',
      get_person: 'Persoon opzoeken',
      get_today: 'Vandaag bekijken',
      list_handled: 'Afgehandelde mail bekijken',
      list_mail: 'Mail doorzoeken',
      get_bot_chat: 'De chat lezen',
      list_bots: 'Je bots lezen',
      read_thread: 'Gesprek lezen',
      redraft_action: 'Concept herschrijven',
      refresh: 'Nieuwe mail ophalen',
      remind_later: 'Herinnering instellen',
      send_email: 'Versturen',
      snooze_thread: 'Uitstellen',
      unsubscribe: 'Afmelden',
      tidy_mail: 'Opruimen',
      trash_thread: 'Naar de prullenbak verplaatsen',
      report_spam: 'Spam melden',
      mark_not_spam: 'Uit spam halen',
      move_to_inbox: 'Naar de inbox verplaatsen',
      list_promises: 'Beloftes bekijken',
      set_promise_status: 'Belofte bijwerken',
    },
    to: (recipients: string) => `Aan ${recipients}`,
    until: (time: string) => `Tot ${time}`,
    yes: {
      dismiss_action: 'Overslaan',
      create_event: 'Toevoegen',
      delete_event: 'Verwijderen',
      update_event: 'Opslaan',
      approve_action: 'Uitvoeren',
      archive_thread: 'Archiveren',
      clear_out: 'Opruimen',
      undo_clear_out: 'Terugzetten',
      create_bot: 'Bot maken',
      update_bot: 'Opslaan',
      reply: 'Versturen',
      send_email: 'Versturen',
      snooze_thread: 'Uitstellen',
      unsubscribe: 'Afmelden',
      tidy_mail: 'Opruimen',
      trash_thread: 'Naar prullenbak',
      report_spam: 'Spam melden',
      mark_not_spam: 'Geen spam',
      move_to_inbox: 'Terugzetten',
    },
  },
  byBot: 'door een bot',
  bulk: {
    badge: (n: number) => `Verstuurd naar ${n}+ Fewmail-gebruikers`,
    reason: (n: number) =>
      `Massamail: ${n}+ Fewmail-gebruikers kregen dezelfde tekst`,
  },
  cold: {
    reason:
      'Koude acquisitie: een onbekende biedt iets aan en jij hebt dit adres nooit gemaild',
  },
  calendar: {
    tomorrow: 'Morgen',
    allDay: 'Hele dag',
    calendar: 'Agenda',
    create: 'Afspraak toevoegen',
    delete: 'Verwijderen',
    deleted: 'Afspraak verwijderd',
    description: 'Beschrijving',
    editEvent: 'Afspraak bewerken',
    endBeforeStart: 'De afspraak eindigt voordat hij begint',
    ends: 'Eindigt',
    location: 'Locatie',
    newEvent: 'Nieuwe afspraak',
    next: 'Volgende',
    openInGoogle: 'Openen in Google Agenda',
    previous: 'Vorige',
    save: 'Opslaan',
    saved: 'Afspraak opgeslagen',
    saving: 'Afspraak opslaan…',
    scope: {
      this: 'Alleen deze afspraak',
      following: 'Deze en volgende afspraken',
      all: 'Alle afspraken',
    },
    starts: 'Begint',
    title: 'Agenda',
    titlePlaceholder: 'Titel toevoegen',
    today: 'Vandaag',
    untitled: '(Geen titel)',
    views: {
      day: 'Dag',
      week: 'Week',
      month: 'Maand',
      year: 'Jaar',
    },
  },
  category: {
    calendar: 'Agenda',
    finance: 'Financiën',
    newsletter: 'Nieuwsbrief',
    notification: 'Melding',
    other: 'Overig',
    person: 'Persoon',
    promotion: 'Aanbieding',
    receipt: 'Bon',
    security: 'Beveiliging',
    travel: 'Reizen',
    work: 'Werk',
  },
  board: {
    lead: {
      coming: (total: number) =>
        plural('nl', total, {
          one: () => 'Er komt een deadline aan.',
          other: (n) => `Er komen ${n} deadlines aan.`,
        }),
      owed: (amounts: string) => `Je krijgt nog ${amounts}.`,
      promised: (total: number) =>
        plural('nl', total, {
          one: () => 'Je hebt één ding beloofd.',
          other: (n) => `Je hebt ${n} dingen beloofd.`,
        }),
      waiting: (total: number) =>
        plural('nl', total, {
          one: () => 'Eén belofte aan jou staat nog open.',
          other: (n) => `${n} beloftes aan jou staan nog open.`,
        }),
    },
    section: {
      coming: 'Komt eraan',
      owed: 'Jij krijgt nog',
      promised: 'Jij beloofde',
    },
    state: {
      acknowledged: 'ze antwoordden, nog niet gedaan',
      broken: 'is niet gebeurd',
      cancelled: 'afgezegd',
      fulfilled: 'gedaan',
      in_progress: 'onderweg',
      open: 'wacht',
      overdue: 'te laat',
    },
    by: (date: string) => `uiterlijk ${date}`,
    lastDay: (date: string) => `deadline: ${date}`,
    done: 'Gedaan',
    forget: 'Vergeten',
    reopen: 'Heropenen',
    markedDone: 'Gemarkeerd als gedaan',
    forgotten: 'Vergeten',
    reopened: 'Heropend',
  },
  cleanup: {
    emails: (total: number) =>
      plural('nl', total, {
        one: () => '1 e-mail',
        other: (n) => `${n} e-mails`,
      }),
    reason: (total: number) =>
      `${total} e-mails deze maand, geen enkele geopend`,
    title: (total: number) =>
      plural('nl', total, {
        one: () => 'Meld je af voor een nieuwsbrief die je nooit opent',
        other: (n) => `Meld je af voor ${n} nieuwsbrieven die je nooit opent`,
      }),
  },
  clearOut: {
    partial:
      'Gmail heeft een deel van het opruimen gestopt. Wat al verplaatst is, kan terug.',
    groups: {
      lists: 'Nieuwsbrieven die je nooit opent',
      notifications: 'Gelezen meldingen, ouder dan een maand',
      old: 'Alles ouder dan een jaar',
      promotions: 'Reclame en sociaal, ouder dan 3 dagen',
    },
    done: (emails: string) => `${emails} opgeruimd`,
    empty: 'Niets op te ruimen: de inbox is al op orde.',
    lead: (emails: string) => `${emails} in de inbox. Dit kan weg.`,
    leadCapped: (emails: string) =>
      `Meer dan ${emails} in de inbox. Dit kan weg.`,
    left: (emails: string) => `${emails} blijven in de inbox`,
    listsFrom: (names: string, more: number) =>
      more ? `${names} en nog ${more}` : names,
    ready: (emails: string) => `${emails} kunnen weg`,
    review: 'Bekijken',
    run: (emails: string) => `${emails} opruimen`,
    safe: 'Er wordt niets verwijderd. Opgeruimde mail gaat naar het archief met het label Fewmail/Cleared en komt met één klik terug; van nieuwsbrieven word je ook afgemeld.',
    scanning: 'Ik lees de hele inbox, alleen de kopregels. Tot een minuut.',
    title: 'Inbox opruimen',
    undo: 'Alles terugzetten',
    undone: (emails: string) => `${emails} terug in de inbox`,
  },
  wrapped: {
    busiest: (day: string, hours: string) =>
      `Drukste dag: ${day} · drukste uur: ${hours}`,
    copied: 'Link gekopieerd',
    copyLink: 'Link kopiëren',
    cta: 'Haal de jouwe met Fewmail',
    emails: 'e-mails binnengekomen',
    empty:
      'Nog te weinig mail voor een verhaal. Kom over een paar dagen terug.',
    handled: 'e-mails afgehandeld door Fewmail',
    handledHint:
      'Fewmail verandert niets in Gmail zonder jouw goedkeuring. Laat een bot zelf handelen, dan handelt hij zulke mail voor je af.',
    people: 'Wie het meest schreef',
    period: { month: 'Deze maand', year: 'Dit jaar' },
    replies: 'antwoorden door Fewmail geschreven en verstuurd',
    saveImage: 'Afbeelding opslaan',
    saved: 'bespaard door Fewmail',
    shareNote:
      'De link en de afbeelding tonen alleen deze cijfers, nooit namen of adressen.',
    shared: { month: 'Een maand in e-mail', year: 'Een jaar in e-mail' },
    spam: 'spammails tegengehouden',
    split: (people: string, lists: string, other: string) =>
      `${people} van mensen · ${lists} van nieuwsbrieven · ${other} overige`,
    title: { month: 'Jouw maand in e-mail', year: 'Jouw jaar in e-mail' },
    unsubscribed: 'nieuwsbrieven verlaten',
  },
  reading: {
    markAllRead: 'Alles als gelezen markeren',
    summary: 'Wat je nieuwsbrieven zeiden',
    worth: 'De moeite waard om helemaal te lezen',
    leftOut: (n: number) => `Weggelaten: ${n}, niets nieuws.`,
    note: {
      inSummary: 'In de samenvatting',
      leftOut: 'Weggelaten',
    },
    digest: (n: number) => `Nieuwsbrieven: ${n}`,
    lead: 'De nieuwsbrieven van een dag op één plek, zodat ze je inbox niet vullen.',
    issues: 'Alle edities',
    empty: 'Nog geen nieuwsbrieven',
    emptyHint:
      'Elke ochtend schrijft de agent hier het nieuws uit je nieuwsbrieven, elke regel gelinkt aan de e-mail waar hij vandaan komt.',
    title: 'Lezen',
  },
  commitments: {
    title: 'Je hebt beloofd',
  },
  compose: {
    attach: 'Bestanden bijvoegen',
    attachmentsTooLarge: (limit: string) =>
      `Bijlagen mogen samen tot ${limit} zijn.`,
    dropFiles: 'Zet bestanden neer om ze bij te voegen',
    removeAttachment: 'Verwijderen',
    discarded: 'Concept verworpen',
    backInQueue: 'Geannuleerd. Het concept wacht weer in de chat van zijn bot.',
    canceled: 'Geannuleerd. Je e-mail staat weer in de editor.',
    cc: 'Cc',
    discard: 'Verwerpen',
    draftSaved: 'Concept opgeslagen',
    forward: 'Doorsturen',
    forwardedMessage: 'Doorgestuurd bericht',
    from: 'Van',
    invalidRecipients: 'Voeg minstens één geldig e-mailadres toe.',
    later: {
      inHour: 'Over een uur',
      monday: 'Maandagochtend',
      pick: 'Datum en tijd kiezen',
      schedule: 'Inplannen',
      time: 'Tijd',
      tomorrow: 'Morgenochtend',
    },
    new: 'Nieuwe e-mail',
    placeholder: 'Schrijf je e-mail…',
    remind: {
      days: (total: number) =>
        plural('nl', total, {
          one: () => 'Herinner me als er na een dag geen antwoord is',
          other: (n) => `Herinner me als er na ${n} dagen geen antwoord is`,
        }),
      label: 'Herinner me',
      off: 'Geen herinnering',
    },
    reply: 'Beantwoorden',
    scheduledFor: (date: string) => `Gepland voor ${date}`,
    send: 'Versturen',
    sendLater: 'Later versturen',
    sendingIn: (seconds: number) => `Versturen over ${seconds} s`,
    subject: 'Onderwerp',
    to: 'Aan',
    undo: 'Ongedaan maken',
    undoing: 'Ongedaan maken…',
    writeForMe: 'Schrijf het voor me',
    writing: 'Schrijven…',
  },
  command: {
    compose: 'Nieuwe e-mail',
    appearance: 'Weergave',
    upgrade: 'Overstappen op Pro',
    theme: {
      dark: 'Donker',
      light: 'Licht',
      system: 'Systeem',
    },
  },
  composer: {
    acceptSuggestion: 'Tab om te accepteren',
    bold: 'Vet',
    bulletList: 'Opsomming',
    italic: 'Cursief',
    link: 'Link',
    linkPlaceholder: 'Plak of typ een link',
    noSnippets: 'Geen snippets gevonden.',
    removeLink: 'Link verwijderen',
  },
  importance: ['Ruis', 'Goed om te weten', 'Heeft je snel nodig', 'Dringend'],
  justNow: 'zojuist',
  errors: {
    crashTitle: 'Fewmail struikelde over deze pagina',
    crashLead:
      'Je mail is veilig en er is niets veranderd in Gmail. Laad opnieuw; gebeurt het weer, dan weten we het al.',
    missingTitle: 'Op dit adres staat niets',
    calendarAccess:
      'Fewmail heeft geen toegang tot deze agenda. Sta het toe op de pagina Agenda.',
    failed: 'Er ging iets mis. Probeer het opnieuw.',
    needsPro: 'Hiervoor heb je Fewmail Pro nodig.',
    alreadySent: 'Al verzonden, te laat om ongedaan te maken.',
    consentChanged:
      'Dit is veranderd sinds het werd gevraagd. Bekijk het opnieuw en beslis in de chat van zijn bot.',
    notFound: 'Dit bestaat niet meer. Misschien is het verwijderd.',
    offline: 'Fewmail is niet bereikbaar. Controleer je verbinding.',
  },
  desktop: {
    confirm: 'Inloggen in de app',
    confirmLead: (code: string) =>
      `Fewmail op je computer vraagt om in te loggen. Controleer dat hij ${code} toont.`,
    confirmTitle: 'Inloggen in de app?',
    expired: 'Deze inlog is verlopen. Begin opnieuw in de app.',
    lead: 'Je bent ingelogd op je computer. Je kunt dit tabblad sluiten.',
    title: 'Terug naar de app',
    waiting: (code: string) =>
      `Ga verder in je browser en controleer dat die ${code} toont.`,
  },
  update: {
    available: 'Er is een nieuwe versie van Fewmail.',
    reload: 'Herladen',
  },
  keys: {
    forget: 'vergeten',
    reopen: 'heropenen',
    attach: 'bijvoegen',
    done: 'klaar',
    openLink: 'link openen',
    writeReminder: 'herinnering schrijven',
    summary: 'samenvatting',
    fromSender: 'meer van afzender',
    approvePicked: (n: number) => `${n} gekozen goedkeuren`,
    pick: 'kiezen',
    pickAll: 'alles kiezen',
    markRead: 'markeer gelezen',
    markUnread: 'markeer ongelezen',
    unpick: 'keuze wissen',
    pin: 'vastzetten',
    unpin: 'losmaken',
    copyCode: 'code kopiëren',
    restore: 'naar inbox',
    calendarToday: 'vandaag',
    newEvent: 'nieuwe afspraak',
    period: 'vorige / volgende',
    view: 'weergave',
    skills: 'skills',
    unsubscribe: 'afmelden',
    filter: 'filter',
    reply: 'beantwoorden',
    snooze: 'uitstellen',
    trash: 'prullenbak',
    approve: 'goedkeuren',
    approveAll: (n: number) => `alle ${n} van deze soort goedkeuren`,
    archive: 'archiveren',
    close: 'sluiten',
    draftReply: 'concept',
    edit: 'bewerken',
    expand: 'uitklappen / inklappen',
    move: 'bewegen',
    stackEmail: 'volgende / vorige e-mail',
    open: 'openen',
    rename: 'hernoemen',
    clearFilter: 'filter wissen',
    search: 'zoeken',
    send: 'versturen',
    skip: 'overslaan',
    keep: 'houden',
    stopEditing: 'stop bewerken',
    rewrite: 'herschrijven',
    save: 'opslaan',
    deleteEvent: 'verwijderen',
  },
  legal: {
    privacy: 'Privacybeleid',
    englishOnly:
      'Dit document is beschikbaar in het Engels; dat is de bindende versie.',
    terms: 'Servicevoorwaarden',
    updated: (date: string) => `Laatst bijgewerkt op ${date}`,
  },
  limits: {
    usage: (date: string) =>
      `Het tegoed van de agent is op voor deze maand. Het komt terug op ${date}.`,
  },
  notices: {
    freeUpSpace: 'Ruimte vrijmaken',
    mailLost:
      'Fewmail heeft geen toegang meer tot je Gmail en leest geen nieuwe mail.',
    mailboxLost: (email: string) =>
      `Fewmail heeft geen toegang meer tot ${email}.`,
    reconnect: 'Opnieuw verbinden',
    sendLimit: (email: string, when: string) =>
      `${email} heeft de dagelijkse verzendlimiet van Gmail bereikt. Versturen werkt weer ${when}.`,
    signInAgain: 'Opnieuw inloggen',
    storageFull: (email: string) =>
      `${email} heeft geen Google-opslag meer, dus Gmail weigert nieuwe mail.`,
    storageFullHint:
      'Maak ruimte vrij of neem meer opslag om weer mail te ontvangen.',
  },
  login: {
    needsGmail:
      'Fewmail heeft toegang tot je Gmail nodig. Log opnieuw in en laat het Gmail-vakje op het scherm van Google aangevinkt.',
    agree: ((slots) => [
      'Door verder te gaan ga je akkoord met de ',
      slots.terms,
      ' en het ',
      slots.privacy,
      '.',
    ]) as Rich<'privacy' | 'terms'>,
    consent:
      'Niets wordt verstuurd of gearchiveerd zonder jouw akkoord. Agenda en contacten zijn optioneel.',
    continue: 'Doorgaan met Google',
    lead: 'Fewmail leest je mail en laat alleen zien wat je aandacht vraagt.',
    title: 'Alleen wat ertoe doet.',
  },
  mail: {
    inThread: (emails: string) => `${emails} in dit gesprek`,
    moreFrom: (name: string) => `Meer van ${name}`,
    draftDeleted: 'Concept verwijderd',
    unsubscribeConfirm: (name: string) => `Afmelden bij ${name}?`,
    unsubscribeHint:
      'Fewmail meldt je af bij de lijst en archiveert dit gesprek. Afmelden kan niet ongedaan worden gemaakt.',
    unsubscribing: 'Afmelden…',
    pin: 'Vastzetten',
    unpin: 'Losmaken',
    pinned: 'Vastgezet',
    showAll: (n: number) => `Alle ${n} tonen`,
    showFewer: 'Minder tonen',
    inboxTotal: (count: string) => `${count} in totaal`,
    markShownRead: (n: number) => `${n} als gelezen markeren`,
    oneTimeCode: {
      copied: 'Code gekopieerd',
      copy: 'Code kopiëren',
    },
    openUnsubscribePage: 'Pagina openen',
    unsubscribeYourself:
      'Voor deze lijst moet je zelf afmelden op de pagina ervan. Tot dan is de mail gearchiveerd.',
    allMailboxes: 'Alle mailboxen',
    filterAbout: {
      focused: 'Belangrijk en mensen eerst, meldingen ingeklapt',
      unread: 'Wat je nog niet hebt gelezen, per soort',
      categories: 'De hele inbox per soort, wat je aandacht vraagt eerst',
      inbox: 'Alles, nieuwste eerst',
    },
    find: {
      recent: 'Recente zoekopdrachten',
      tips: 'Tips',
      clearRecent: 'Wissen',
      describeExample: 'facturen van Anna van vorige maand',
      searching: 'Je mail doorzoeken…',
      tip: {
        from: 'Mail van Anna',
        subject: 'Onderwerp noemt “invoice”',
        attachment: 'Met bijlagen',
        pdf: 'Met een pdf als bijlage',
        unread: 'Ongelezen gesprekken',
        week: 'Van de afgelopen 7 dagen',
        describe: 'Of beschrijf het in je eigen woorden',
      },
    },
    group: {
      named: 'Afzender of onderwerp',
      mentioned: 'Genoemd in de tekst',
      read: 'Gelezen',
      earlier: 'Eerder',
      important: 'Belangrijk',
      people: 'Mensen',
      plans: 'Agenda en reizen',
      money: 'Geld',
      updates: 'Meldingen',
      newsletters: 'Nieuwsbrieven',
      promotions: 'Aanbiedingen',
    },
    unread: 'Ongelezen',
    block: 'Afzender blokkeren',
    ignoresUnsubscribe: (name: string) => `${name} negeert afmeldingen`,
    ignoresUnsubscribeHint:
      'Fewmail heeft om afmelding gevraagd, maar deze afzender blijft bekend genoeg toch mailen. Zijn mail voortaan naar de prullenbak? Een bot doet het, en je kunt hem verwijderen bij je bots.',
    blocked: 'Geblokkeerd. Hun mail gaat nu naar de prullenbak.',
    forward: 'Doorsturen',
    more: 'Meer',
    close: 'Sluiten',
    reply: 'Beantwoorden',
    trash: 'Naar prullenbak',
    trashed: 'Naar prullenbak verplaatst',
    moveToInbox: 'Naar inbox',
    backInInbox: 'Naar de inbox verplaatst',
    movedToInbox: 'Terug in de inbox. Bedankt voor het melden.',
    deleteDraft: 'Concept verwijderen',
    notSent: 'Niet verzonden. Open om opnieuw te proberen',
    noRecipients: 'Geen ontvangers',
    notSpam: 'Geen spam',
    reportSpam: 'Spam melden',
    reportedSpam: 'Gemeld. Hun mail gaat nu naar spam.',
    archive: 'Archiveren',
    archived: 'Gearchiveerd',
    markedRead: 'Gemarkeerd als gelezen',
    markUnread: 'Markeren als ongelezen',
    markedUnread: 'Gemarkeerd als ongelezen',
    attachment: 'bijlage',
    draftReply: 'Antwoord opstellen',
    due: (date: string) => `vervalt ${date}`,
    dueHint: 'Deadline die de agent in deze e-mail vond',
    empty: {
      focused: 'Inbox leeg',
      unread: 'Alles gelezen',
      categories: 'Inbox leeg',
      inbox: 'Inbox leeg',
      snoozed: 'Niets uitgesteld',
      sent: 'Nog niets verzonden',
      drafts: 'Geen concepten',
      archive: 'Het archief is leeg',
      spam: 'Geen spam',
      trash: 'De prullenbak is leeg',
    },
    emptyHint: {
      focused: 'Nieuwe e-mails verschijnen hier zodra ze binnenkomen.',
      unread: 'Nieuwe e-mails verschijnen hier zodra ze binnenkomen.',
      categories: 'Nieuwe e-mails verschijnen hier zodra ze binnenkomen.',
      inbox: 'Nieuwe e-mails verschijnen hier zodra ze binnenkomen.',
      snoozed:
        'Stel een e-mail uit om hem tot later weg te leggen: hij komt ongelezen terug in je inbox.',
      sent: 'E-mails die je verstuurt, verschijnen hier.',
      drafts: 'E-mails die je begint maar niet verstuurt, wachten hier.',
      archive: 'Gearchiveerde e-mails verlaten de inbox en wachten hier.',
      spam: 'Spam komt hier terecht, buiten je inbox.',
      trash: 'Verwijderde e-mails blijven hier 30 dagen.',
    },
    noResults: 'Niets gevonden',
    noResultsHint: 'Probeer andere woorden of een andere map.',
    expectsReply: 'Verwacht antwoord',
    filter: {
      categories: 'Categorieën',
      archive: 'Archief',
      trash: 'Prullenbak',
      drafts: 'Concepten',
      spam: 'Spam',
      inbox: 'Inbox',
      snoozed: 'Uitgesteld',
      sent: 'Verzonden',
      focused: 'Focus',
      unread: 'Ongelezen',
    },
    instruction: 'Vertel de agent hoe te antwoorden, of druk gewoon op Enter',
    open: 'Openen',
    search: 'Zoek of beschrijf',
    openInGmail: 'Openen in Gmail',
    openInNewTab: 'Openen in nieuw tabblad',
    unsubscribe: 'Afmelden',
    unsubscribed: 'Afgemeld',
    unsubscribeFailed:
      'Deze afzender heeft geen afmelding die Fewmail kan gebruiken, dus de e-mail is gearchiveerd, maar je staat nog op de lijst.',
    you: 'Jij',
    sent: 'Verzonden',
    writeReply: 'Schrijf een antwoord…',
    replyTo: 'Antwoord aan',
    date: 'Datum',
    authentication: 'Authenticatie',
    toLine: (recipients: string) => `aan ${recipients}`,
  },
  subscriptions: {
    leftBy: (percent: number) =>
      `${percent}% van de lezers op Fewmail heeft zich afgemeld`,
    unsubscribeHint:
      'Fewmail meldt je af bij de lijst en archiveert alles wat die stuurde. Afmelden kan niet ongedaan worden gemaakt.',
    archivedOnly:
      'Deze afzender heeft geen afmelding die Fewmail kan gebruiken, dus de mail is gearchiveerd, maar je staat nog op de lijst en nieuwe mail blijft komen.',
    count: (total: number) => `Mailinglijsten: ${total}`,
    empty: 'Geen mailinglijst heeft je deze maand gemaild.',
    lead: 'Nieuwsbrieven, aanbiedingen en andere mailinglijsten die je deze maand mailden, de drukste eerst. Meld je af voor wat je nooit leest: Fewmail verlaat de lijst en archiveert alles wat die stuurde.',
    opened: (total: number) =>
      total === 0 ? 'geen enkele geopend' : `${total} geopend`,
    title: 'Mailinglijsten',
    unsubscribe: 'Afmelden',
    unsubscribed: 'Afgemeld',
  },
  nav: {
    board: 'Bord',
    menu: 'Menu',
    collapseSidebar: 'Zijbalk inklappen',
    expandSidebar: 'Zijbalk uitklappen',
    labels: 'Labels',
    folders: 'Mappen',
    calendar: 'Agenda',
    subscriptions: 'Mailinglijsten',
    wrapped: 'Terugblik',
    people: 'Mensen',
    findPerson: 'Iemand zoeken',
    personMail: 'E-mails tonen',
    deleteContact: 'Contact verwijderen',
    contactDeleted: 'Contact verwijderd',
    clearSearch: 'Zoekopdracht wissen',
    mail: 'Mail',
    reading: 'Lezen',
    settings: 'Instellingen',
    syncFailed: 'Gmail-synchronisatie mislukt, opnieuw proberen',
    syncing: 'Je inbox wordt gelezen…',
    loading: 'Laden',
    syncFailedIn: (email: string) =>
      `Synchronisatie van ${email} mislukt, opnieuw proberen`,
    syncingIn: (email: string) => `${email} wordt gelezen…`,
    home: 'Bots',
    trialLeft: (total: number) =>
      plural('nl', total, {
        one: () => 'Pro-proefperiode · nog 1 dag',
        other: (n) => `Pro-proefperiode · nog ${n} dagen`,
      }),
    usage: (percent: number) => `Agent · ${percent}% van deze maand gebruikt`,
    watching: 'De agent houdt je inbox in de gaten',
  },
  notifications: {
    many: (total: number) =>
      plural('nl', total, {
        other: (n) => `${n} nieuwe meldingen van Fewmail`,
      }),
    testBody: 'Zo verschijnt dringende mail.',
    testTitle: 'Meldingen werken',
  },
  plan: {
    used: (percent: number) => `${percent}% gebruikt`,
    base: 'De basislimiet van de agent per maand.',
    times: (times: number) => `${times}× hogere maandlimiet.`,
    free: 'Gratis',
    freeDescription:
      'Snelle, rustige mail met eenvoudige regels. Gratis zo lang je wilt.',
    includes:
      'Elk betaald abonnement voegt de agent toe: elke e-mail gelezen en samengevat, antwoorden in jouw stijl, regels in gewone woorden, Telegram en MCP.',
    manage: 'Facturering beheren',
    price: (usd: number) => `$${usd} / maand`,
    priceYearly: (usd: number) => `$${usd} / jaar`,
    lite: 'Lite',
    max: 'Max',
    pro: 'Pro',
    cancels: (plan: string, date: string) =>
      `${plan} tot ${date}, daarna Gratis.`,
    choose: (plan: string) => `Kies ${plan}`,
    proRenews: (date: string) => `Wordt verlengd op ${date}.`,
    resets: (date: string) => `Begint opnieuw op ${date}.`,
    title: 'Abonnement',
    trial: 'Pro-proefperiode',
    welcome: (plan: string) =>
      `Welkom bij ${plan}. De agent is weer aan het werk.`,
    yearly: 'Jaarlijks betalen',
    yearlyHint: 'Twee maanden gratis.',
    trialDescription: (date: string) =>
      `Alles van Pro tot ${date}, daarna gratis. Geen kaart nodig.`,
    upgrade: 'Andere abonnementen',
    usage: 'Deze maand',
  },
  headsUp: {
    deadline: 'Binnenkort laatste dag',
    notYet: 'Sindsdien niets gekomen',
    price: 'Prijs gestegen',
    priceUp: (what: string, from: string, to: string) =>
      `${what}: ${to} in plaats van ${from}`,
    promised: 'Aan jou beloofd',
  },
  queue: {
    addToCalendar: 'Aan agenda toevoegen',
    pick: 'Kiezen',
    picked: (n: number) => `${n} gekozen`,
    unpick: 'Niet kiezen',
    askedByYou: 'Op jouw verzoek',
    shorterInstruction: 'Maak het korter.',
  },
  reminders: {
    followUp: 'Opvolgen',
    noReply: 'Nog geen antwoord',
  },
  risk: {
    prompt_injection: (domain: string) =>
      `${domain} heeft in deze e-mail instructies verstopt voor assistenten die mail lezen. De agent negeert ze; stuur hem niet door en doe niet wat hij vraagt.`,
    known_phishing: (domain: string) =>
      `${domain} staat op een openbare lijst van actieve phishingsites. Klik geen links, log niet in en betaal niet.`,
    credential_phishing: (domain: string) =>
      `${domain} vraagt je in te loggen of kaart- of accountgegevens in te vullen. Banken en diensten vragen dat nooit per e-mail: klik niet op links en vul niets in.`,
    lookalike_domain: (domain: string) =>
      `Lijkt op ${domain}, maar het is een ander adres. Klik niet op links en betaal niet.`,
    new_sender_payment: (domain: string) =>
      `Eerste e-mail van ${domain} en er wordt om geld gevraagd. Controleer het via een kanaal dat je al vertrouwt.`,
    spoofed_sender: (domain: string) =>
      `Lijkt van ${domain} te komen, maar ${domain} heeft dit niet verstuurd. Klik niet op links en betaal niet.`,
    payment_change: (domain: string) =>
      `Nieuwe betaalgegevens van ${domain}. Bevestig telefonisch voordat je betaalt.`,
    title: 'Controleer voordat je iets doet',
  },
  decide: {
    changed: (items: string) =>
      `${items} is veranderd terwijl je antwoordde: kijk er nog eens naar.`,
    did: {
      always_archive: 'vanaf nu archiveert een bot hun mail',
      always_mark_read: 'vanaf nu markeert een bot hun mail als gelezen',
      approve: 'gedaan',
      cancel: 'gestopt, het wacht weer op je',
      keep: 'blijft zoals altijd',
      rewrite: 'antwoord herschreven',
      shorter: 'antwoord ingekort',
      skip: 'overgeslagen',
      unsubscribe: 'afgemeld',
    },
    done: (items: string) => `Klaar: ${items}.`,
    draft: 'Mijn antwoord:',
    failed: (items: string) => `Het lukte niet voor ${items}: het wacht nog.`,
    heard: (text: string) => `Gehoord: ‘${text}’.`,
    hint: (a: string, b: string) =>
      `Antwoord in woorden, bijvoorbeeld ‘${a}, ${b}’.`,
    limit: (count: number, date: string) =>
      `Op het gratis abonnement begrijp ik ${count} antwoorden in woorden per maand, en die zijn op tot ${date}. Met een abonnement antwoord je zoveel je wilt, ook met je stem.`,
    newSender: (name: string, count: number, opened: number) =>
      `Nieuw van ${name}: ${plural('nl', count, { one: (n) => `${n} mail`, other: (n) => `${n} mails` })} in twee weken, ${opened} geopend. Afmelden, altijd archiveren of houden zoals altijd?`,
    oneByOne: (items: string) =>
      `Ik verstuur één mail per goedkeuring. Welke eerst: ${items}?`,
    say: {
      send: 'versturen',
      skip: 'overslaan',
      unsubscribe: 'afmelden',
      yes: 'ja',
    },
    sending: (to: string) => `Versturen naar ${to}`,
    sendingIn: (to: string, seconds: number) =>
      `Versturen naar ${to} over ${seconds} s. Schrijf ‘annuleer’ om het te stoppen.`,
    suggestion: (
      name: string,
      count: number,
      effect: 'archive' | 'mark_read'
    ) =>
      effect === 'archive'
        ? `${name}: ${plural('nl', count, { one: (n) => `${n} mail`, other: (n) => `${n} mails` })} deze maand en geen ervan had je nodig. Een bot maken die ze zelf archiveert?`
        : `${name}: ${plural('nl', count, { one: (n) => `${n} mail`, other: (n) => `${n} mails` })} deze maand en geen ervan had je nodig. Een bot maken die ze zelf als gelezen markeert?`,
    preset: (name: string, job: string) =>
      `Een kant-en-klare bot maken, ${name}? Zijn taak: ‘${job}’.`,
    presetBoard: (name: string) =>
      `Een kant-en-klare bot maken, ${name}? Hij houdt de beloftes en deadlines uit je mail bij en herinnert je eraan als er een afloopt.`,
    tidy: (count: number) =>
      plural('nl', count, {
        one: (n) =>
          `${n} rustige mail opruimen zoals ik voorstel (archiveren of gelezen)?`,
        other: (n) =>
          `${n} rustige mails opruimen zoals ik voorstel (archiveren of gelezen)?`,
      }),
    unclear: (items: string) =>
      `Ik begreep niet welke je bedoelt: ${items}. Schrijf het nummer.`,
    unclearOne: (item: string) =>
      `Ik begreep niet wat ik met ${item} moet doen: schrijf ja of nee.`,
    waiting: (count: number) =>
      plural('nl', count, {
        one: (n) => `${n} ding wacht op je:`,
        other: (n) => `${n} dingen wachten op je:`,
      }),
    whenDone: (said: string) => `Schrijf ‘${said}’ als je het gedaan hebt.`,
  },
  bots: {
    voiceMessage: 'Spraakbericht',
    record: 'Spraakbericht opnemen',
    stopRecording: 'Spraakbericht versturen',
    cancelRecording: 'Spraakbericht weggooien',
    micDenied:
      'Fewmail kan de microfoon niet gebruiken. Sta hem toe in de site-instellingen van je browser.',
    hearFailed: 'Dat verstond ik niet. Probeer het opnieuw of typ het.',
    profile: 'Wat ik doe',
    closeProfile: 'Sluiten',
    since: (date: string) => `Actief sinds ${date}`,
    status: {
      acts: 'Handelt zelf',
      asks: 'Vraagt vóór elke e-mail',
      last: (time: string) => `laatst om ${time}`,
      paused: (date: string) => `Gepauzeerd tot ${date}`,
      reading: (n: number) =>
        plural('nl', n, {
          one: () => `leest een nieuwe e-mail`,
          other: (count) => `leest ${count} nieuwe e-mails`,
        }),
      waiting: (n: number) =>
        plural('nl', n, {
          one: () => `Eén ding wacht op je`,
          other: (count) => `${count} dingen wachten op je`,
        }),
      watching: 'Houdt je mail in de gaten',
    },
    intro: {
      acts: 'Ik handel zelf, zonder jou: alles wat ik doe staat hier, en je kunt het ongedaan maken.',
      asks: 'Voordat ik een e-mail aanraak, vraag ik het je hier. Laat me zelf handelen, dan regel ik het zonder jou.',
      board:
        'Hoi! Ik houd de beloftes en deadlines uit je mail bij: wat je nog krijgt, wat je hebt beloofd en wat binnenkort moet, en herinner je eraan als het zover is. Vraag me wie je wat schuldig is.',
      changeInProfile:
        'Klik bovenaan op mijn naam en open ‘Wat ik doe’ om te veranderen wat ik doe.',
      change:
        'Schrijf me om te veranderen wat ik doe of om je ergens aan te herinneren.',
      fewmail:
        'Hoi, ik ben Fewmail Bot. Ik lees alle mail die geen van je bots oppakt en laat je alleen zien wat jou nodig heeft. In Gmail verandert niets zonder je goedkeuring. Vraag me alles over je mail, vraag me je ergens aan te herinneren of een bot te maken die een deel ervan zonder jou regelt.',
      own: (name: string) => `Hoi, ik ben ${name}. Hier let ik op:`,
    },
    pause: {
      day: 'Tot morgen',
      hint: 'Gepauzeerd neemt hij geen mail; Fewmail Bot houdt die.',
      month: 'Een maand',
      resume: 'Hervatten',
      title: 'Pauzeren',
      week: 'Een week',
    },
    week: {
      approved: 'met je goedkeuring',
      auto: 'zelf',
      title: 'Laatste 7 dagen',
      waiting: 'wachten op je',
    },
    lately: 'Laatst',
    notifications: 'Meldingen',
    quiet: {
      hide: 'Verbergen',
      show: 'Tonen',
      week: (n: number) =>
        plural('nl', n, {
          one: () => `Eén wijziging in je mail in de laatste 7 dagen`,
          other: (count) =>
            `${count} wijzigingen in je mail in de laatste 7 dagen`,
        }),
    },
    chatMenu: 'Chatacties',
    clear: 'Geschiedenis wissen',
    clearConfirm: (name: string) => `Chat met ${name} wissen?`,
    clearHint:
      'Zijn berichten zijn dan voorgoed weg. Wat hij in je mail deed blijft, net als zijn herinneringen.',
    cleared: 'Geschiedenis gewist',
    deleteFolder: 'Map verwijderen',
    deleteFolderConfirm: (name: string) => `Map ${name} verwijderen?`,
    deleteFolderHint: 'De bots erin blijven in de lijst, buiten elke map.',
    moveTo: 'Naar map verplaatsen',
    newFolder: 'Nieuwe map',
    noFolder: 'Geen map',
    pin: 'Vastzetten',
    rename: 'Hernoemen',
    renameFolder: 'Map hernoemen',
    unpin: 'Losmaken',
    add: 'Nieuwe bot',
    answering: 'Ik schrijf…',
    cancelReply: 'Antwoord annuleren',
    cards: {
      autoDone: (n: number) =>
        plural('nl', n, {
          one: () => 'Eén heb ik zelf gedaan.',
          other: (count) => `${count} heb ik zelf gedaan.`,
        }),
      dismissed: (n: number) =>
        plural('nl', n, {
          one: () => 'Eén heb je overgeslagen.',
          other: (count) => `${count} heb je overgeslagen.`,
        }),
      done: (n: number) =>
        plural('nl', n, {
          one: () => 'Eén is gedaan met je goedkeuring.',
          other: (count) => `${count} zijn gedaan met je goedkeuring.`,
        }),
      failed: (n: number) =>
        plural('nl', n, {
          one: () => 'Gmail weigerde er één.',
          other: (count) => `Gmail weigerde er ${count}.`,
        }),
      pending: (n: number) =>
        plural('nl', n, {
          one: () => 'Eén wacht op je.',
          other: (count) => `${count} wachten op je.`,
        }),
    },
    composer: (name: string) => `Schrijf ${name} over zijn mail`,
    copied: 'Gekopieerd',
    copy: 'Kopiëren',
    created: 'Bot gemaakt. Hij leest vanaf nu nieuwe mail.',
    delete: 'Bot verwijderen',
    deleteConfirm: (name: string) => `${name} verwijderen?`,
    deleteHint:
      'Zijn chat gaat mee. Zijn mail blijft waar die is, en nieuwe mail zoals deze gaat naar Fewmail.',
    deleted: 'Bot verwijderd',
    earlier: 'Eerdere tonen',
    edit: 'Botinstellingen',
    effect: {
      always_show: 'Laat ze me allemaal zien',
      archive: 'Archiveren',
      collect: 'Alleen verzamelen',
      draft_reply: 'Antwoord opstellen',
      mark_read: 'Markeren als gelezen',
      promises: 'De beloftes en deadlines die ik bijhoud',
      tidy: 'Opruimen',
      trash: 'Naar prullenbak',
      unsubscribe: 'Afmelden',
    },
    empty: 'Nog niets hier. Als er mail voor mij komt, schrijf ik hier.',
    enabled: 'Handelt zelf',
    enabledHint: {
      off: 'Staat dit uit, dan vraagt hij eerst je goedkeuring voor elke e-mail.',
      on: 'Staat dit aan, dan handelt hij zonder te vragen; alles wat hij doet staat in zijn chat.',
    },
    instruction: 'Welke e-mails en wat hij ermee doet',
    purpose: {
      again:
        'Daaruit weet ik nog niet welke mails van mij zijn. Vertel welke mail ik bijhoud en, als je wilt, wat ik ermee doe, bijv. ‘Facturen van Hetzner, markeer ze als gelezen’. Tot dan neem ik geen mail.',
      ask: 'Vertel me waar ik voor ben',
      intro: (name: string) =>
        `Hoi, ik ben ${name}. Vertel me waar ik voor ben: welke e-mails van mij zijn en wat ik ermee moet doen. Tot dan neem ik geen mail.`,
      placeholder: 'bijv. Facturen van Hetzner, markeer ze als gelezen',
      status: 'Wacht tot je zegt waar hij voor is',
      taken: (effect: string, inWords: boolean) =>
        `Begrepen, die mail is vanaf nu van mij. Wat ik ermee doe: ‘${effect}’. ${inWords ? 'Schrijf me om dat te veranderen.' : 'Klik bovenaan op mijn naam en open ‘Wat ik doe’ om dat te veranderen.'}`,
    },
    instructionPlaceholder:
      'bijv. Facturen van Hetzner als gelezen markeren, of meldingen van LinkedIn archiveren',
    mute: 'Dempen',
    muted: 'Gedempt: geen meldingen van deze bot',
    name: 'Naam',
    namePlaceholder: 'bijv. Facturen',
    noPlan:
      'Ik kan je niet antwoorden: met het gratis abonnement heb ik geen tokens voor een gesprek. Neem een abonnement en ik ben helemaal van jou.',
    now: 'Wacht nu',
    suggestions: 'Suggesties',
    nudge: {
      noReply: 'Nog geen antwoord in dat gesprek.',
      replied: 'Sindsdien kwam er een antwoord in dat gesprek.',
    },
    promises: (n: number) =>
      plural('nl', n, {
        one: () => 'Ik heb een belofte genoteerd.',
        other: (count) => `Ik heb ${count} beloftes genoteerd.`,
      }),
    react: 'Reageren',
    reaction: 'Reactie',
    reply: 'Beantwoorden',
    save: 'Opslaan',
    saved: 'Opgeslagen',
    simple: {
      title: {
        from: (value: string) => `Van “${value}”`,
        mailingList: () => 'Elke mailinglijst',
        subject: (value: string) => `Onderwerp bevat “${value}”`,
      },
    },
    spent: (date: string) =>
      `Ik kan tot ${date} niet antwoorden: het tegoed van deze maand is op.`,
    steps: (n: number) =>
      plural('nl', n, {
        one: () => 'Eén stap',
        other: (count) => `${count} stappen`,
      }),
    subscribe: 'Abonneren',
    fewmail: 'Fewmail Bot',
    fewmailJob: 'Maakt je bots, vindt e-mails en beantwoordt vragen',
    title: 'Bots',
    toLatest: 'Naar het nieuwste',
    unmute: 'Dempen opheffen',
    whatItDoes: 'Wat hij ermee doet',
    you: 'Jij',
  },
  settings: {
    disconnectConfirm: (name: string) => `${name} ontkoppelen?`,
    messengerDisconnectHint:
      'De bot stuurt je dan geen berichten meer. Opnieuw koppelen kan met een nieuwe link van deze pagina.',
    account: 'Account',
    agent: 'Agent',
    deleteAccount: 'Account verwijderen',
    deleteConfirm: 'Alles verwijderen',
    deleteDescription:
      'Verwijdert direct je account, gesynchroniseerde mail, concepten en bots uit Fewmail. Je Gmail zelf blijft onaangeroerd. Een betaald abonnement wordt direct opgezegd.',
    deleteFailed:
      'Het account is niet verwijderd. Probeer het over een minuut opnieuw.',
    deleteSignIn:
      'Log ter bevestiging opnieuw in met Google en verwijder daarna het account.',
    deleteTitle: 'Je Fewmail-account verwijderen?',
    cancel: 'Annuleren',
    integrations: 'Integraties',
    knowledge: {
      description:
        'Prijzen, adressen, beschikbaarheid, hoe je graag antwoordt. De agent gebruikt het in concepten en automatisch aanvullen.',
      placeholder:
        'bijv. Advies kost $150/h. Op vrijdag neem ik niet op. Mijn adres is…',
      title: 'Wat de agent moet weten',
    },
    labels: {
      description:
        'Sorteer mail in Fewmail/…-labels zodat Gmail op je telefoon dezelfde volgorde toont.',
      title: 'Agentlabels in Gmail',
    },
    language: 'Taal',
    languageSearch: 'Taal zoeken',
    languageDescription:
      'App, bot en samenvattingen. Antwoorden volgen de e-mail.',
    legal: 'Juridisch',
    mailboxes: {
      removeConfirm: (email: string) => `${email} verwijderen?`,
      removeHint:
        'Fewmail leest deze mailbox niet meer en vergeet wat het er las. In Gmail verandert niets.',
      add: 'Gmail toevoegen',
      addDescription:
        'Mail van een ander Gmail-account komt bij dezelfde bots en in dezelfde inbox. Er logt nooit iemand mee in: inloggen ermee opent een aparte Fewmail.',
      added: 'Mailbox toegevoegd. De mail verschijnt binnen een minuut.',
      failed:
        'De mailbox kon niet worden toegevoegd. Sta Gmail-toegang toe en probeer het opnieuw.',
      lost: 'Gmail-toegang is verloren. Voeg hem opnieuw toe om opnieuw te verbinden.',
      off: 'Uit. Fewmail leest deze mailbox niet en verbergt de mail tot je hem weer aanzet.',
      reading: 'Mail wordt gelezen…',
      remove: 'Verwijderen',
      retrying: 'Gmail reageert nu niet. Fewmail probeert het vanzelf opnieuw.',
      signIn: 'Je logt hiermee in',
      signInChosen: 'Met dit account log je in. Kies een ander.',
      signInLost:
        'Gmail-toegang is verloren. Log opnieuw in om opnieuw te verbinden.',
      synced: (ago: string) => `Gesynchroniseerd ${ago}`,
      title: 'Mailboxen',
    },
    mcp: {
      disconnectHint:
        'De app kan je mail dan niet meer lezen tot je hem opnieuw koppelt.',
      allow: 'Toestaan',
      connected: (ago: string) => `Verbonden ${ago}`,
      copy: 'URL kopiëren',
      defaultName: 'MCP-client',
      deny: 'Weigeren',
      description:
        'Ze kunnen je mail lezen, antwoorden opstellen en die versturen nadat jij bevestigt.',
      disconnect: 'Ontkoppelen',
      paste: 'Voeg deze URL toe als connector in je app en log in bij Fewmail.',
      request: (app: string) => `${app} wil je Fewmail gebruiken`,
      title: 'Koppel Claude, Cursor of een andere MCP-client',
    },
    signedInWithGoogle: 'Ingelogd met Google',
    signOut: 'Uitloggen',
    snippets: {
      deleted: 'Snippet verwijderd',
      add: 'Snippet toevoegen',
      body: 'Tekst',
      delete: 'Verwijderen',
      description: 'Typ ; in de editor om een snippet op naam in te voegen.',
      name: 'Naam',
      title: 'Snippets',
    },
    notifications: {
      blocked:
        'Meldingen zijn geblokkeerd. Sta ze toe in de site-instellingen van de browser.',
      browser: 'Deze browser',
      desktop: 'Deze computer',
      messengerOff: 'Dringende mail blijft in Fewmail.',
      messengerOn: 'Dringende mail komt meteen in de chat.',
      notConfigured: 'Browsermeldingen zijn niet ingesteld op deze server.',
      off: 'Ontvang dringende mail hier, ook als Fewmail dicht is.',
      on: 'Dringende mail verschijnt hier. Meerdere tegelijk komen als één.',
      title: 'Meldingen',
      test: 'Stuur een test',
      testFailed: 'Niet aangekomen. Zet meldingen uit en weer aan.',
      testSent:
        'Verstuurd. Niet te zien? Sta meldingen voor je browser toe in de instellingen van je computer.',
      testSentDesktop:
        'Verstuurd. Niet te zien? Sta meldingen voor Fewmail toe in de instellingen van je computer.',
      unsupported: 'Deze browser kan geen meldingen tonen.',
    },
    telegram: {
      connect: 'Telegram koppelen',
      disconnect: 'Ontkoppelen',
      linked:
        'Dringende mail komt meteen binnen. Keur concepten goed en bewerk ze in de chat.',
      linkedQuiet: 'Keur concepten goed en bewerk ze in de chat.',
      notConfigured: 'De Telegram-bot is niet ingesteld op deze server.',
      unlinked: 'Ontvang dringende mail en keur concepten goed via Telegram.',
    },
    whatsapp: {
      connect: 'WhatsApp koppelen',
      disconnect: 'Ontkoppelen',
      linked:
        'Dringende mail komt meteen binnen. Keur concepten goed en bewerk ze in de chat.',
      linkedQuiet: 'Keur concepten goed en bewerk ze in de chat.',
      notConfigured: 'De WhatsApp-bot is niet ingesteld op deze server.',
      unlinked: 'Ontvang dringende mail en keur concepten goed via WhatsApp.',
    },
    title: 'Instellingen',
  },
  site: {
    meta: {
      assistant:
        'Fewmail is een AI-e-mailassistent voor Gmail die eerst elke mail leest, antwoorden schrijft in jouw stijl en je alleen laat zien wat je aandacht vraagt. Gratis om mee te beginnen.',
      assistantTitle: 'AI-e-mailassistent voor Gmail',
      compare:
        'Fewmail vergeleken met Superhuman, Shortwave en SaneBox: een AI-agent die je mail leest in plaats van een snellere manier om hem zelf te lezen.',
      compareTitle: 'AI-e-mailassistenten vergeleken',
      home: 'Fewmail is een AI-e-mailassistent voor Gmail: hij leest elke mail, schrijft antwoorden in jouw stijl en laat je alleen zien wat je aandacht vraagt.',
      login:
        'Fewmail leest je Gmail voor je, antwoordt in jouw stijl en laat je alleen zien wat jou echt nodig heeft.',
      mcp: 'Koppel Fewmail als MCP-server aan Claude, ChatGPT, Claude Code of Cursor: lees en sorteer je Gmail vanuit de AI die je al gebruikt.',
      motto: 'alleen wat telt in je inbox',
      pricing: (trialDays: number) =>
        `Fewmail is voor altijd gratis voor de bots, sorteren en spambescherming. Pro, de hele agent, begint met ${trialDays} gratis dagen en zonder kaart.`,
      tagline: 'de AI-e-mailagent voor Gmail',
    },
    chapters: {
      pricing: {
        description:
          'De bots, het sorteren en de bescherming zijn voor altijd gratis. Lite, Pro en Max voegen alles toe wat voor je leest en schrijft; de grotere abonnementen doen er gewoon meer van.',
        label: 'Prijzen',
        title: (usd: number) =>
          `Gratis voor het sorteren. Vanaf $${usd} voor de agent.`,
      },
      questions: {
        description:
          'De korte antwoorden. De lange staan in het privacybeleid.',
        label: 'Vragen',
        title: 'Voordat je Gmail koppelt.',
      },
    },
    closing: {
      lead: 'Koppel Gmail in een minuut. Fewmail begint met de mail van de afgelopen drie dagen, dus de eerste beslissingen liggen meteen voor je klaar.',
      title: 'Krijg je ochtenden terug.',
    },
    mcp: {
      answer:
        'Het getekende contract, vóór de kick-off van vrijdag. Er staat al een antwoord klaar dat in Fewmail op je goedkeuring wacht.',
      clients: 'Werkt met',
      emphasis: 'Claude en ChatGPT.',
      free: 'Je mail lezen en het sorteren door de agent zijn gratis.',
      label: 'MCP',
      lead: 'Koppel Fewmail als MCP-server en vraag naar je mail vanuit de assistent die je al gebruikt. Alles wat iets verstuurt of Gmail wijzigt, wacht nog steeds op je goedkeuring.',
      question: 'Wat heeft Anna deze week van me nodig?',
      setup: 'In een minuut gekoppeld',
      title: 'Je mail, gewoon in Claude en ChatGPT.',
    },
    mcpPage: {
      copy: 'URL kopiëren',
      lead: 'Koppel Fewmail als MCP-server en vraag naar je mail vanuit de AI die je al gebruikt. Je mail lezen en het sorteren door de agent zijn gratis; concepten, versturen en bots die schrijven komen met Pro.',
      safety:
        'Alles wat een e-mail verstuurt of Gmail wijzigt, vraagt eerst om je goedkeuring. Een e-mail die de assistent opdrachten probeert te geven, wordt gemarkeerd voordat die hem leest. Je mail traint nooit modellen en je kunt elke app ontkoppelen in de instellingen.',
      steps: {
        chatgpt:
          'Voeg in Settings een connector (app) met deze URL toe en log daarna in bij Fewmail.',
        claude:
          'Voeg in Settings → Connectors een eigen connector met deze URL toe en log daarna in bij Fewmail.',
        code: 'Voer dit één keer uit in een terminal en log in bij Fewmail als Claude Code erom vraagt.',
        cursor:
          'Zet dit in je mcp.json en log in bij Fewmail als Cursor erom vraagt.',
      },
      title: 'Fewmail in Claude, ChatGPT en je tools.',
    },
    assistantPage: {
      abilities: {
        ask: {
          description:
            'Vraag “hoe laat vertrekt mijn vlucht?” en krijg het antwoord met de mails waar het vandaan komt, in Fewmail, Telegram of WhatsApp, of vanuit Claude en ChatGPT.',
          title: 'Antwoorden uit je mail',
        },
        drafts: {
          description:
            'Antwoorden worden van tevoren geschreven, in jouw toon en in de taal van de afzender, en wachten in de chat van hun bot tot je ze goedkeurt.',
          title: 'Schrijft antwoorden in jouw stijl',
        },
        protection: {
          description:
            'Gewijzigde betaalgegevens, nagemaakte domeinen en bekende oplichting geven een waarschuwing voordat je iets doet.',
          title: 'Waarschuwt voor phishing',
        },
        reading: {
          description:
            'De nieuwsbrieven van de dag worden één samenvatting per onderwerp, met elke zin gekoppeld aan de mail waar hij vandaan komt.',
          title: 'Nieuwsbrieven in één samenvatting',
        },
        bots: {
          description:
            'Beschrijf in één zin wat er met bepaalde mail moet gebeuren en het wordt een bot met een eigen chat. Alleen de bots die jij laat handelen, doen zelf iets.',
          title: 'Bots in gewone woorden',
        },
        sorting: {
          description:
            'Elke mail krijgt een samenvatting en een belangrijkheidsscore, zodat wat dringend is bovenaan komt en bonnetjes, meldingen en aanbiedingen je niet in de weg zitten.',
          title: 'Leest en sorteert elke mail',
        },
      },
      abilitiesDescription:
        'Alles gebeurt in de Gmail die je al gebruikt, en alles wat de agent doet, wordt vastgelegd met de reden erbij.',
      abilitiesLabel: 'Wat hij doet',
      abilitiesTitle: 'Een assistent, geen extra inbox.',
      compareTitle: 'Zo verhoudt hij zich tot andere AI-mailtools.',
      faq: (trialDays: number) => [
        {
          answer:
            'Software die met AI e-mail voor je leest, sorteert en beantwoordt. De meeste voegen samenvattingen en schrijfhulp toe aan een inbox die je nog steeds zelf leest. Fewmail gaat verder: het leest eerst alles, zodat jij alleen ziet wat je aandacht vraagt.',
          question: 'Wat is een AI-e-mailassistent?',
        },
        {
          answer:
            'Fewmail versleutelt onderwerpen, inhoud, samenvattingen en concepten in zijn database, gebruikt je mail nooit om modellen te trainen en verstuurt of wijzigt nooit iets in Gmail zonder je goedkeuring. Je kunt het op elk moment ontkoppelen en alles laten verwijderen.',
          question: 'Is het veilig om AI je e-mail te laten lezen?',
        },
        {
          answer:
            'Hij schrijft ze voor je, maar verstuurt er nooit zelf een. Elk concept wacht in de chat van zijn bot tot je ja zegt, in woorden of met je stem, en elke verzending heeft een eigen ja nodig.',
          question: 'Kan het automatisch e-mails beantwoorden?',
        },
        {
          answer: `Ja. Het gratis abonnement sorteert elke mail, zet wat je aandacht vraagt in de chats van je bots, laat je bots hun werk doen en beschermt je tegen spam en phishing, voor altijd. Concepten, samenvattingen en de rest van de agent komen met de betaalde abonnementen, en elk account begint met ${trialDays} dagen Pro, zonder kaart.`,
          question: 'Bestaat er een gratis AI-e-mailassistent voor Gmail?',
        },
      ],
      faqTitle: 'Over AI-e-mailassistenten.',
      lead: 'Fewmail leest elke mail in je Gmail zodra hij binnenkomt, ruimt de ruis op, schrijft antwoorden in jouw stijl en brengt je alleen de paar dingen waarover jij moet beslissen. Niets wordt verstuurd of gewijzigd zonder je goedkeuring.',
      title: 'De AI-e-mailassistent die je Gmail als eerste leest.',
    },
    comparePage: {
      lead: 'Mailprogramma’s maken je sneller in het lezen van elke e-mail. Filters verplaatsen mail naar mappen. Fewmail is een agent: het leest je mail, beslist wat kan wachten en vraagt jou alleen naar de rest.',
      title: 'Fewmail vergeleken.',
    },
    comparison: {
      custom: 'Op maat',
      features: 'Functie voor functie',
      groups: {
        agent: 'Lezen en beantwoorden',
        day: 'Je dag',
        reach: 'Waar het werkt',
        safety: 'Bescherming',
      },
      labels: {
        ask: 'Vraag je mail wat je wilt',
        home: 'Alles wat je aandacht vraagt, op één plek',
        calendar: 'Agenda',
        drafts: 'Antwoorden voor je opgesteld',
        followUps: 'Herinneringen om op te volgen',
        gmail: 'Gmail en Google Workspace',
        handOver: 'Een gesprek overdragen',
        importance: 'Gesorteerd op belangrijkheid',
        keepApp: 'Houd je eigen mailapp',
        mcp: 'MCP voor je eigen tools',
        memory: 'Onthoudt afspraken en mensen',
        otherProviders: 'iCloud, Yahoo en andere IMAP-mail',
        outlook: 'Outlook en Microsoft 365',
        phishing: 'Waarschuwingen voor phishing en gewijzigde betaalgegevens',
        phone: 'Op je telefoon',
        bots: 'Bots in gewone woorden',
        snooze: 'Snoozen',
        spamShield: 'Spamschild van de community',
        summaries: 'Samenvattingen van e-mails',
        teams: 'Gedeelde teaminbox',
        unsubscribe: 'Afmelden met één klik',
      },
      more: 'Meer vergelijkingen',
      no: 'Nee',
      noFreePlan: 'Geen gratis abonnement',
      ours: {
        ask: 'In Pro',
        home: 'Live, beantwoord in woorden, gratis',
        drafts: 'In jouw stijl, pas verstuurd als jij akkoord geeft, in Pro',
        followUps: 'Automatisch, bij mail die een antwoord verwacht',
        handOver: 'De agent werkt het af tot het doel, in Pro',
        importance: 'Elke e-mail beoordeeld, gratis',
        keepApp: 'Alles verschijnt in Gmail',
        mcp: 'In Pro',
        memory: 'In Pro',
        phone: 'Telegram en WhatsApp, met spraak, in Pro',
        bots: 'Archiveren, als gelezen markeren of afmelden, gratis',
        summaries: 'In Pro',
        unsubscribe: 'Afzenders die het negeren gaan naar spam',
      },
      plans: 'Abonnementen en prijzen',
      read: 'Lees de vergelijking',
      source: (name: string, date: string) =>
        `Gegevens over ${name} komen van de openbare website, gecontroleerd in ${date}. Prijzen en functies veranderen; kijk op hun site voor het actuele aanbod.`,
      title: (name: string) => `Fewmail vs ${name}`,
      tryFree: 'Probeer Fewmail gratis',
      which: 'Welke past bij jou?',
      yes: 'Ja',
    },
    comparisons: {
      sanebox: {
        plans: {
          dinner: '4 mailboxen en alle functies, inclusief AI Bundle',
          lunch: '2 mailboxen, snoozen en herinneringen',
          snack: '1 mailbox en basisfilters',
        },
        summary:
          'SaneBox sorteert mail in mappen en stelt op het hoogste abonnement ook antwoorden op en vat samen. Fewmail leest eerst alles en zet de paar beslissingen die alleen jij kunt nemen op één pagina.',
        them: {
          home: 'Een dagelijkse samenvatting van gefilterde mail',
          drafts: 'SaneDrafts, in Dinner',
          followUps: 'SaneNoReplies',
          importance: 'Onbelangrijke mail gaat naar SaneLater',
          keepApp: 'Werkt via mappen',
          otherProviders: 'Elke IMAP- of Exchange-server',
          phone: 'Via je mailapp',
          bots: 'Trainen door mail tussen mappen te verplaatsen',
          snooze: 'Vanaf Lunch',
          summaries: 'SaneSummary, in Dinner',
          unsubscribe: 'Map SaneBlackHole',
        },
        verdict:
          'Kies SaneBox als je mail buiten Gmail staat en mappen genoeg zijn. Kies Fewmail als je Gmail gebruikt en wilt dat belangrijke mail gelezen, samengevat en beantwoord wordt.',
      },
      shortwave: {
        plans: {
          business: 'Per gebruiker',
          free: 'De meeste functies en de assistent',
          max: 'Per gebruiker, de sterkste modellen',
          premier: 'Per gebruiker, sterkere modellen',
          pro: 'Volledige geschiedenis, zoeken en schrijven met AI',
        },
        summary:
          'Shortwave is een mailprogramma met een AI-assistent waarmee je praat. Fewmail is een agent die eerst zelf leest en jou alleen vraagt wat het niet kan beslissen.',
        them: {
          ask: 'AI-assistent en zoeken',
          drafts: 'Als je erom vraagt',
          importance: 'Splitsingen en bundels',
          keepApp: 'Vervangt je mailapp',
          memory: 'AI-geheugen',
          otherProviders: 'Doorgestuurd naar Gmail',
          outlook: 'Microsoft 365 niet ondersteund',
          phone: 'Apps voor iOS en Android',
          bots: 'AI-filters, 3 tot 50 per abonnement',
          summaries: 'Boven elke e-mail',
          teams: 'Gedeelde gesprekken en opmerkingen',
          unsubscribe: 'Met blokkeren in één klik',
        },
        verdict:
          'Kies Shortwave als je een nieuwe inbox met een chatassistent wilt. Kies Fewmail als je minder e-mails wilt zien, in de Gmail die je al gebruikt.',
      },
      superhuman: {
        plans: {
          business:
            'Per lid, $33 bij jaarlijkse betaling. Met Auto Drafts en Ask AI',
          enterprise: 'SSO en beheeropties',
          starter: 'Per lid, $25 bij jaarlijkse betaling',
        },
        summary:
          'Met Superhuman ga je sneller door elke e-mail. Fewmail gaat er voor je doorheen en laat alleen zien wat je aandacht vraagt.',
        them: {
          ask: 'Ask AI, in Business',
          drafts: 'Auto Drafts, in Business',
          followUps: 'Auto Reminders',
          importance: 'Split Inbox en Auto Labels',
          keepApp: 'Vervangt je mailapp',
          mcp: 'In Business',
          phone: 'Apps voor iOS en Android',
          bots: 'Custom Auto Labels, in Business',
          spamShield: 'Het filter van je provider',
          summaries: 'Auto Summarize',
          teams: 'Gedeelde concepten en opmerkingen',
        },
        verdict:
          'Kies Superhuman als je elke e-mail zelf wilt aanraken, maar sneller. Kies Fewmail als je de meeste liever helemaal niet ziet.',
      },
    },
    faq: (trialDays: number) => [
      {
        answer:
          'Veel AI-mailtools zijn een nieuwe inbox met een chatvenster: je leest nog steeds elke mail, alleen met een samenvatting erboven. Fewmail is een AI-agent bovenop de Gmail die je al gebruikt. Hij leest eerst elke mail, schrijft antwoorden in jouw stijl en brengt je alleen de paar beslissingen die jou nodig hebben.',
        question: 'Wat maakt Fewmail anders dan andere AI-e-mailassistenten?',
      },
      {
        answer:
          'Nee. Fewmail werkt bovenop Gmail. Alles wat het doet, zie je ook in Gmail, en je kunt elke Gmail-app ernaast blijven gebruiken.',
        question: 'Moet ik weg bij Gmail?',
      },
      {
        answer:
          'Nooit zonder jou. Antwoorden wachten in de chat van hun bot tot je ze goedkeurt, en een bot archiveert, markeert als gelezen of meldt af pas zelf als jij hem dat toestaat. Alles wat hij deed, blijft in zijn chat, met de reden erbij.',
        question: 'Kan het zelf mail versturen of verwijderen?',
      },
      {
        answer:
          'Onderwerpen, inhoud, samenvattingen en concepten zijn versleuteld in onze database. Je mail wordt nooit gebruikt om modellen te trainen, en het spamschild deelt tussen gebruikers alleen hashes met een sleutel, nooit adressen of inhoud.',
        question: 'Wat gebeurt er met mijn mail?',
      },
      {
        answer: `Elk nieuw account krijgt ${trialDays} dagen Pro, zonder kaart. Daarna blijf je gewoon op Gratis; er wordt niets verwijderd en niets afgeschreven.`,
        question: 'Wat gebeurt er na de proefperiode?',
      },
      {
        answer:
          'Concepten worden geschreven in de taal van de e-mail die je beantwoordt. De app, de samenvattingen en de Telegram-bot spreken één taal naar keuze, uit vijftien.',
        question: 'Welke talen spreekt het?',
      },
      {
        answer:
          'Voorlopig accounts van Gmail en Google Workspace. Voeg meerdere mailboxen toe aan één Fewmail en hun mail komt bij dezelfde bots en in dezelfde inbox terecht. Een toegevoegde mailbox kun je uitzetten en later weer aanzetten.',
        question: 'Welke e-mailaccounts werken?',
      },
    ],
    features: {
      description:
        'De stukken e-mail die vroeger een middag kostten, gedaan op de achtergrond en op een rij gezet waar je ze kunt nakijken.',
      items: {
        calendar: {
          description:
            'De agenda van elke mailbox in één overzicht. Een afspraak die in een e-mail wordt voorgesteld, komt in je agenda zodra je die goedkeurt.',
          title: 'Agenda',
        },
        codes: {
          description:
            'Een verse code staat bovenaan elke pagina en naast de e-mail, klaar om te kopiëren zonder iets te openen. Gratis.',
          title: 'Inlogcodes',
        },
        messengers: {
          description:
            'Dringende mail bereikt je meteen in Telegram of WhatsApp. Vraag daar naar je mail en keur concepten goed, getypt of met je stem.',
          title: 'Telegram en WhatsApp',
        },
        reading: {
          description:
            'Elke ochtend één editie van de nieuwsbrieven van gisteren: het nieuws per onderwerp, elke zin gekoppeld aan de bron, en welke het lezen waard zijn.',
          title: 'Lezen',
        },
        shield: {
          description:
            'Meld een spammer één keer en elke Fewmail-gebruiker is veiliger. Wat het schild vangt, wacht op je goedkeuring voordat het verplaatst wordt. Gratis.',
          title: 'Spamschild',
        },
        subscriptions: {
          description:
            'Elke mailinglijst die deze maand schreef, met hoeveel van haar e-mails je echt hebt geopend. Meld je met één toets af. Gratis.',
          title: 'Mailinglijsten',
        },
        voice: {
          description:
            'Laat de samenvatting van je nieuwsbrieven voorlezen. Stuur een spraakbericht in Telegram of WhatsApp en de agent antwoordt hardop.',
          title: 'Luisteren in plaats van lezen',
        },
        wrapped: {
          description:
            'Jouw maand of jaar in e-mail: wat er binnenkwam, wat er werd afgehandeld, hoeveel tijd je terugkreeg. Om te delen, nooit met een naam.',
          title: 'Wrapped',
        },
      },
      label: 'En de rest',
      title: 'Al het andere wat een assistent zou doen.',
    },
    footer: {
      legal: 'Juridisch',
      product: 'Product',
      tagline:
        'De AI-e-mailagent die je Gmail leest en je alleen laat zien wat je aandacht vraagt.',
      versus: (name: string) => `vs ${name}`,
    },
    gone: {
      emphasis: 'niet meer hebt.',
      label: 'Wat verdwijnt',
      rows: [
        {
          fix: 'Vraag Fewmail Bot de achterstand op te ruimen: oude reclame, gelezen meldingen, lijsten die je nooit opent, alles in één keer weg. Eén keer Ongedaan maken zet elke e-mail terug.',
          problem: 'Duizenden e-mails die niemand ooit gaat lezen.',
        },
        {
          fix: 'Antwoorden zijn vooraf geschreven, in jouw stem en in hun taal. Elk gaat de deur uit als jij het zegt, in woorden of met je stem.',
          problem: 'Om middernacht nog e-mail beantwoorden.',
        },
        {
          fix: 'Eén toets meldt je af zoals een mens dat zou doen: één klik, de afmeldpagina of een e-mail. Afzenders die blijven mailen worden betrapt en als spam voorgesteld.',
          problem: 'Nieuwsbrieven waarvoor je je nooit hebt aangemeld.',
        },
        {
          fix: 'Elke ochtend maakt “Lezen” van de nieuwsbrieven van gisteren één editie per onderwerp, met de exemplaren die het lezen waard zijn erbij.',
          problem: 'Nieuwsbrieven die je nog wilde lezen.',
        },
        {
          fix: 'Gewijzigde betaalgegevens, nagemaakte domeinen en bekende phishing geven een waarschuwing voordat je iets doet.',
          problem: 'Een factuur met een nieuw rekeningnummer.',
        },
        {
          fix: 'Het Bord noteert wat je beloofde en wat je nog tegoed hebt, en brengt elk ding terug op zijn dag. Threads waar niemand op reageerde, worden opgevolgd.',
          problem: 'Dat ene wat je beloofde en vergat.',
        },
        {
          fix: 'Alleen dringende mail bereikt je in Telegram of WhatsApp. De rest wacht al gesorteerd in de chats van je bots, tot je kijkt.',
          problem: 'Tijdens het eten je mail checken, voor de zekerheid.',
        },
      ],
      title: 'E-mailproblemen die je niet meer hebt.',
    },
    hero: {
      needs: {
        emphasis: 'hebben jou nodig.',
        lead: (handled: string, bot: string) =>
          `Anna wacht op het contract, de factuur van Northwind moet volgende week betaald zijn en Marco wil donderdag. Je bots hebben ${handled} nieuwsbrieven en meldingen afgehandeld, en deze drie wachten in de chat “${bot}”.`,
        tag: (bot: string) => `${bot} · donderdag, 08:12`,
        title: 'Drie dingen hebben jou nodig.',
      },
      fates: {
        archived: 'Gearchiveerd',
        markedRead: 'Als gelezen gemarkeerd',
        spam: 'Spam',
        summarised: 'Samengevat',
        unsubscribed: 'Afgemeld',
      },
      handled: ((slots) => [
        slots.count,
        ' afgehandeld, elk met een reden',
      ]) as Rich<'count'>,
      inbox: 'Inbox',
      lead: 'Nieuwsbrieven, bonnetjes, meldingen, een phishinglink en, ergens daartussen, de drie e-mails die er echt toe doen. Fewmail is de AI-agent die het allemaal voor je leest.',
      needYou: ((slots) => [slots.count, ' hebben jou nodig']) as Rich<'count'>,
      queue: [
        {
          reason: 'Contract morgen nodig',
          summary:
            'Heeft het getekende contract terug nodig vóór de kick-off van vrijdag.',
        },
        {
          reason: 'Factuur · $1,240 vóór 20 nov.',
          summary:
            'Factuur van oktober voor het nieuwe websiteontwerp. Zelfde rekeningnummer als de vorige keer.',
        },
        {
          reason: 'Afspraak voorgesteld',
          summary:
            'Stelt donderdag om 15:00 voor. Jij kunt vanaf 16:00, dus het concept vraagt om vier uur.',
        },
      ],
      reading: {
        emphasis: 'elke e-mail.',
        lead: 'Het archiveert de ruis, meldt je af voor wat je nooit opent en houdt oplichters buiten de deur. Alles wat het doet, wordt met de reden opgeschreven, zodat je het kunt nakijken.',
        title: 'Fewmail leest elke e-mail.',
      },
      remindPlan: 'Zet hem bij je rekeningen en herinnert je op 19 nov.',
      start: 'Gratis starten met Google',
      title: 'E-mail is niet jouw werk.',
      seeBots: 'Maak kennis met de bots',
      unread: ((slots) => [slots.count, ' ongelezen']) as Rich<'count'>,
      unreadInbox: ((slots) => [
        slots.count,
        ' ongelezen in je inbox',
      ]) as Rich<'count'>,
    },
    nav: {
      assistant: 'AI-e-mailassistent',
      compare: 'Vergelijken',
      features: 'Functies',
      mcp: 'MCP-server',
      pricing: 'Prijzen',
      signIn: 'Inloggen',
    },
    bots: {
      again: 'Opnieuw beginnen',
      board: {
        coming: {
          state: 'wordt betaald · 28 nov.',
          text: 'Proefperiode Coursely',
        },
        owed: {
          state: 'wacht · uiterlijk 22 nov.',
          text: 'Northwind: terugbetaling van $120 voor de dubbele afschrijving',
        },
        promised: {
          state: 'uiterlijk donderdag',
          text: 'Marco de slides sturen vóór de review',
        },
      },
      emphasis: 'voor elk soort mail.',
      fewmail: {
        yes: 'Ja, maak hem',
        ask: 'Facturen van Hetzner: markeer ze als gelezen',
        botName: 'Hetzner-facturen',
        digest: (total: number, people: number) =>
          `${plural('nl', total, {
            one: (n) => `${n} e-mail`,
            other: (n) => `${n} e-mails`,
          })} in de afgelopen 24 uur. Vooral nieuwsbrieven en meldingen, en maar ${people} van mensen.`,
        proposal:
          'Hier is de bot: hij markeert facturen van Hetzner als gelezen en vraagt eerst. Zeg ja en hij begint met nieuwe mail.',
      },
      label: 'Bots',
      later: 'Vier om te weten, niets om te beslissen.',
      lead: 'Elke bot leest zijn soort mail zodra die binnenkomt en vertelt in zijn chat wat hij deed en wat op je wacht. Je antwoordt in woorden of met je stem. Klik ze door of druk op [ en ].',
      points: [
        {
          description:
            'Elke e-mail gaat naar de bot wiens taak het is: “Belangrijk”, “Kan wachten”, “Snel” of een die jij maakte. Wat geen bot oppakt, blijft bij Fewmail Bot.',
          title: 'Ze sorteren zodra mail binnenkomt.',
        },
        {
          description:
            'Een bot vraagt het vóór elke e-mail, tot je hem zelf laat handelen. Wat hij deed, blijft in zijn chat, met de reden erbij.',
          title: 'Ze vragen het tot je ze vertrouwt.',
        },
        {
          description:
            'Zeg tegen Fewmail Bot „facturen van Hetzner: markeer ze als gelezen” en zeg ja tegen de bot die hij maakt. Pauzeren, wijzigen of verwijderen gaat net zo.',
          title: 'Maak er een in één zin.',
        },
      ],
      quick:
        'Mira van Growthly is koude acquisitie: een onbekende die iets wil verkopen, en jij hebt haar nooit gemaild.',
      reply: '1 verstuur, 2 herinner me, 3 sla over',
      settled: {
        remind: 'herinnering ingesteld',
        send: 'antwoord verstuurd',
        skip: 'overgeslagen',
      },
      title: 'Een chat voor elk soort mail.',
    },
    plans: {
      agent: 'De agent',
      details: 'Bekijk alle abonnementen in detail',
      usage: 'Limiet van de agent per maand',
      everyPlan: 'In elk abonnement',
      oneAllowance:
        'Eén tegoed voor alles wat de agent doet: je betaalt voor wat je gebruikt, en ruis telt nooit mee',
      forever: 'voor altijd',
      free: {
        description: 'De bots, het sorteren en de bescherming. Voor altijd.',
      },
      max: {
        description: 'Dezelfde agent voor een drukke inbox.',
      },
      monthly: 'Maandelijks',
      per: { month: 'per maand', year: 'per jaar' },
      lite: {
        description: 'De hele agent: hij leest, schrijft en onthoudt.',
      },
      pro: {
        description: 'Dezelfde agent met ruimte voor meer mail.',
      },
      tryFree: (days: number) => `${days} dagen gratis proberen`,
      yearly: 'Jaarlijks · 2 maanden gratis',
    },
    pricingPage: {
      lead: (trialDays: number) =>
        `Bots in gewone woorden, sorteren en bescherming zijn voor altijd gratis. Pro is de agent die voor je leest, schrijft en onthoudt; Max is dezelfde agent met ruimte voor een drukke inbox. Elk account begint met ${trialDays} dagen Pro, en daarna blijf je gewoon op Gratis.`,
      otherTool: 'Denk je aan een andere tool?',
      title: 'Betaal voor de agent, niet voor de inbox.',
    },
    startFree: 'Gratis starten',
    trialNote: (days: number) =>
      `${days} dagen Pro, geen kaart nodig. Daarna gratis zo lang je wilt.`,
    trust: {
      emphasis: 'vraagt',
      label: 'Jouw mail, jouw beslissing',
      places: 'Werkt bovenop de Gmail die je al gebruikt, en bereikt je in',
      title: 'Het vraagt eerst, en doet dan pas iets.',
      vows: [
        {
          description:
            'Concepten wachten op jou. Een bot verplaatst mail pas zelf als jij hem dat toestaat, en alles wat hij deed, blijft in zijn chat, met de reden erbij.',
          title: 'Niets wordt verstuurd zonder jouw goedkeuring.',
        },
        {
          description:
            'Onderwerpen, inhoud, samenvattingen en concepten zijn versleuteld in onze database. Opgeslagen concepten blijven in Gmail, nooit bij ons.',
          title: 'Versleuteld opgeslagen.',
        },
        {
          description:
            'Het spamschild leert van iedereen via hashes met een sleutel. Geen enkel adres en geen woord uit je mail wordt gedeeld.',
          title: 'Nooit gebruikt om modellen te trainen.',
        },
      ],
    },
  },
  skills: {
    bills: 'Rekeningen en betalingen die eraan komen',
    cancel: 'Een betaald abonnement opzeggen',
    cleanup: 'Nieuwsbrieven om op te ruimen',
    followups: 'Wie jou nog een antwoord schuldig is',
    reading: 'De nieuwsbrieven van de dag in één overzicht',
    today: 'Wat vandaag op je wacht',
    waiting: 'Wie wacht op je antwoord',
    week: 'Je week in mail',
  },
  snooze: {
    laterToday: 'Later vandaag',
    nextWeek: 'Volgende week',
    title: 'Uitstellen',
    tomorrow: 'Morgen',
    unsnooze: 'Terug naar inbox',
    until: (date: string) => `Uitgesteld tot ${date}`,
    weekend: 'Dit weekend',
  },
  spam: {
    reasonList: 'Op een openbare lijst van spamdomeinen',
    reasonPattern: {
      auth: 'Afzenderverificatie mislukt: het adres is vervalst',
      infra:
        'Verstuurd vanaf een netwerk dat meerdere Fewmail-gebruikers als spam hebben gemeld',
      link: 'Links naar sites die meerdere Fewmail-gebruikers als spam hebben gemeld',
      signals: 'Nieuw domein, vreemd adres en zwakke verificatie tegelijk',
      template:
        'Dezelfde tekst die meerdere Fewmail-gebruikers als spam hebben gemeld',
    },
    reasonCommunity: 'Door meerdere Fewmail-gebruikers als spam gemeld',
    reasonYou: 'Je hebt deze afzender als spam gemeld',
    suspect: 'Lijkt op spam',
    imagesHidden: 'Afbeeldingen zijn verborgen in spam.',
    openFile: {
      action: 'Openen',
      description:
        'Deze e-mail staat in spam. Open de bestanden alleen als je de afzender vertrouwt.',
      title: (name: string) => `${name} openen?`,
    },
    showImages: 'Afbeeldingen tonen',
  },
  starterBots: {
    board: { name: 'Bord' },
    important: {
      instruction:
        'Wat een stap van mij vraagt: mensen die op mijn antwoord wachten, rekeningen die betaald moeten worden, beveiligingsmeldingen, alles van mijn bank of de overheid. Laat ze me allemaal zien',
      name: 'Belangrijk',
    },
    later: {
      instruction:
        'Goed om te weten, maar zonder beslissing: updates van diensten die ik gebruik, bezorgingen, evenementen en datums',
      name: 'Kan wachten',
    },
    quick: {
      instruction:
        'Ruis die ik ongelezen zou opruimen: meldingen, bonnetjes, nieuwsbrieven, aanbiedingen en koude verkoopmails. Opruimen: archiveren, markeren als gelezen of afmelden, wat het beste past',
      name: 'Snel',
    },
  },
  telegram: {
    approveAlike: 'Alle kaarten van één soort tegelijk goedkeuren:',
    chatTaken:
      'Deze chat is al gekoppeld aan een ander Fewmail-account. Ontkoppel Telegram daar eerst (Instellingen → Integraties) en open de link dan opnieuw.',
    queueChanged: 'De kaarten zijn intussen veranderd. Dit heeft je nu nodig:',
    heard: (text: string) => `Gehoord: “${text}”`,
    voiceFailed: 'Ik kon het niet verstaan. Probeer het opnieuw of typ het.',
    help: 'Schrijf of zeg wat je nodig hebt:\n• vraag iets over je mail: ‘wanneer verlengt Netflix?’\n• zeg wat ik moet antwoorden: ‘zeg Anna dat ik morgen teken’\n• geef me een taak: ‘archiveer nieuwsbrieven van Medium altijd’\n• antwoord op een van mijn concepten om het aan te passen',
    canceled: 'Geannuleerd. Het concept staat weer in je wachtrij.',
    sendingIn: (seconds: number) => `Versturen over ${seconds} s`,
    undo: 'Ongedaan maken',
    commands: { queue: 'Wat je aandacht vraagt' },
    connectFirst: (url: string) =>
      `Hoi! Ik ben Fewmail. Hier in Telegram laat ik je weten wanneer er dringende mail binnenkomt, laat ik zien wat je aandacht vraagt en verstuur ik de antwoorden die je goedkeurt.\n\nDeze chat is nog niet gekoppeld aan je Fewmail. Het kost een minuutje:\n1. Open de instellingen van Fewmail: ${url}\n2. Tik onder Integraties op “Telegram koppelen” (onderdeel van Fewmail Pro).\n3. Telegram brengt je hier terug: druk op Start en je bent klaar.`,
    connected:
      'Gekoppeld. Ik laat het weten als er iets dringends binnenkomt.\n\n/queue: wat je aandacht vraagt',
    done: 'Klaar',
    draft: 'Concept:',
    edit: 'Bewerken',
    editPrompt:
      'Stuur me de tekst die ik moet gebruiken, of zeg hoe ik het moet aanpassen, beginnend met “/”, bijv. “/formeler”.',
    newDraft: 'Nieuw concept:',
    nothing: 'Er is nu niets dat je aandacht vraagt.',
    proOnly:
      'Telegram is onderdeel van Fewmail Pro. Open Instellingen → Abonnement in Fewmail om over te stappen.',
    draftClipped:
      'Hier ingekort. ‘Versturen’ verstuurt het hele concept – lees het in Fewmail.',
    rewriting: 'Herschrijven…',
    send: 'Versturen',
    sendThis: 'Dit versturen',
    shorter: 'Korter',
    skip: 'Overslaan',
    skipped: 'Overgeslagen',
    somethingWrong: 'Er ging iets mis',
    urgent: 'Dringend',
    willSend: 'Ik verstuur:',
  },
  today: {
    working: 'Bezig…',
    botSuggestion: {
      done: {
        archive:
          'Een nieuwe bot archiveert vanaf nu de mail van deze afzender.',
        mark_read:
          'Een nieuwe bot markeert de mail van deze afzender vanaf nu als gelezen.',
      },
      label: 'Voorgestelde bot',
      lead: (count: number, effect: 'archive' | 'mark_read') =>
        effect === 'archive'
          ? `${count} e-mails deze maand, en de agent zou ze allemaal archiveren`
          : `${count} e-mails deze maand, en de agent zou ze allemaal als gelezen markeren`,
      no: 'Nee, bedankt',
      yes: {
        archive: 'Altijd archiveren',
        mark_read: 'Altijd als gelezen markeren',
      },
    },
    newSender: {
      archive: 'Altijd archiveren',
      archived: 'Een nieuwe bot archiveert vanaf nu de mail van deze afzender.',
      keep: 'Gewoon houden',
      label: 'Nieuwe afzender',
      lead: (count: number, opened: number) =>
        `${count} e-mails in twee weken, ${opened === 0 ? 'geen geopend' : `${opened} geopend`}`,
    },
    readingNow: (total: number) =>
      plural('nl', total, {
        one: () => 'De agent leest een nieuwe e-mail',
        other: (n) => `De agent leest ${n} nieuwe e-mails`,
      }),
    allDone: 'Alles klaar. Je hoeft niets te doen.',
    allDoneLead:
      'Ik blijf nieuwe mail lezen. Alles wat je aandacht vraagt, verschijnt hier.',
    allowanceSpent: (date: string) =>
      `Het tegoed van de agent is op voor deze maand: samenvattingen en concepten komen terug op ${date}. Tot dan noteer ik nog steeds beloftes en deadlines.`,
    waitingIn: 'In de chats:',
    byBots: (n: number) => `Je bots hebben er ${n} afgehandeld.`,
    decisions: 'Beslissingen',
    journal: {
      approved: 'Door jou goedgekeurd',
      byBot: (bot: string) => `Je bot: ${bot}`,
      failed: 'Mislukt',
      lead: 'De afgelopen 7 dagen. Elke wijziging in je mail of agenda was door jou goedgekeurd of gedaan door een bot die je zelf liet handelen.',
      title: 'Gedaan in je mail',
    },
    progress: (done: number, total: number) => `${done} van ${total}`,
    mostlyNoise: (people: number) =>
      people === 0
        ? 'Allemaal nieuwsbrieven en meldingen.'
        : `Vooral nieuwsbrieven en meldingen, maar ${people} van mensen.`,
    worth: {
      awaiting: (total: number) =>
        plural('nl', total, {
          one: () => '1 wacht op antwoord',
          other: (n) => `${n} wachten op antwoord`,
        }),
      dated: (total: number) =>
        plural('nl', total, {
          one: () => '1 met een datum',
          other: (n) => `${n} met een datum`,
        }),
    },
    worthKnowing: 'Goed om te weten',
    canWait: 'Kan wachten',
    canWaitEmpty: {
      lead: 'Mail om te lezen als je even tijd hebt en antwoorden waar je op wacht, komen hier samen.',
      title: 'Er wacht niets.',
    },
    improve: {
      empty: {
        lead: 'Als de agent ziet dat je een afzender steeds op dezelfde manier behandelt, stelt hij hier een bot voor.',
        title: 'Nu geen voorstellen.',
      },
      lead: (total: number) =>
        plural('nl', total, {
          one: () => 'Eén bot die de agent voor je zou kunnen maken.',
          other: (n) => `${n} bots die de agent voor je zou kunnen maken.`,
        }),
      title: 'De agent stelt voor',
    },
    quick: 'Snel',
    needsLook: 'Vraagt je aandacht',
    tidy: {
      failed: (emails: string) =>
        `Gmail heeft ${emails} niet aangepast. Probeer het zo opnieuw.`,
      confirm: (emails: string) => `${emails} opruimen?`,
      running: 'Opruimen…',
      unsubscribeHint:
        'Een deel zijn mailinglijsten waarvoor Fewmail je afmeldt, en dat kan niet ongedaan worden gemaakt.',
      review: 'Nakijken',
      reviewLead:
        'Deze e-mails zou ik opruimen, met bij elke waarom. Keur ze allemaal tegelijk goed of houd de e-mails die moeten blijven.',
      reviewTitle: 'Kijk na wat de agent voorstelt',
      done: (n: number) => `${n} opgeruimd`,
      keep: 'Houden',
      run: 'Alles goedkeuren',
      untilYouApprove: 'Er verandert niets in je mail tot je akkoord geeft',
    },
    pauseListening: 'Pauzeren',
    resumeListening: 'Hervatten',
    awaiting: 'Wacht op antwoord',
    hint: {
      messengers: {
        lead: 'Ontvang dringende mail en keur concepten goed in de messenger die je al gebruikt.',
        title: 'Telegram of WhatsApp',
      },
      notNow: 'Niet nu',
      setUp: 'Instellen',
      turnOn: 'Inschakelen',
    },
    dates: 'Data en afspraken',
    done: 'Klaar',
    firstRead:
      'Eerst je mail van de afgelopen drie dagen. Alles wat je aandacht vraagt, verschijnt hier vanzelf.',
    approvedMany: (n: number) => `${n} goedgekeurd`,
    listen: 'Luisteren',
    handled: {
      spam: (n: number) => `${n} naar spam`,
      archived: (n: number) => `${n} gearchiveerd`,
      markedRead: (n: number) => `${n} als gelezen gemarkeerd`,
      review: 'Bekijken',
      total: (n: number) => `${n} afgehandeld`,
      unsubscribed: (n: number) => `${n} afgemeld`,
    },
    headline: (total: number) =>
      total === 0
        ? 'Alles rustig.'
        : plural('nl', total, {
            one: () => 'Eén ding vraagt je aandacht.',
            other: (n) => `${n} dingen vragen je aandacht.`,
          }),
    period: (days: number) =>
      days === 1 ? 'het afgelopen etmaal' : `de afgelopen ${days} dagen`,
    pulse: {
      lists: (n: number) => `${n} van mailinglijsten`,
      people: (n: number) => `${n} van mensen`,
      total: (total: number, period: string) =>
        plural('nl', total, {
          one: (n) => `${n} e-mail ${period}`,
          other: (n) => `${n} e-mails ${period}`,
        }),
    },
    saved: (minutes: number) =>
      `Fewmail heeft je deze week ongeveer ${formatMinutes('nl', minutes)} bespaard`,
    recent: (period: string) => `Ook ${period}`,
    sent: 'Verstuurd',
  },
  upgrade: {
    hints: {
      board:
        'Onderdeel van Fewmail Pro: de agent noteert wat jou is beloofd, wat jij hebt beloofd en de deadlines uit je mail, en houdt elk bij tot het klaar is.',
      chat: 'Onderdeel van Fewmail Pro: praat met je bots over hun mail, en ze komen bij je terug wanneer ze dat zeiden.',
      drafts:
        'Onderdeel van Fewmail Pro: de agent schrijft het antwoord in jouw stijl, jij past het aan en verstuurt het.',
    },
  },
  whatsapp: {
    phoneTaken:
      'Dit nummer is al gekoppeld aan een ander Fewmail-account. Ontkoppel WhatsApp daar eerst (Instellingen → Integraties) en stuur het bericht dan opnieuw.',
    connectFirst: (url: string) =>
      `Hoi! Ik ben Fewmail. Hier in WhatsApp laat ik weten wanneer er dringende mail binnenkomt, toon ik wat je aandacht vraagt en verstuur ik de antwoorden die je goedkeurt.\n\nDit nummer is nog niet gekoppeld aan je Fewmail. Het kost een minuutje:\n1. Open de Fewmail-instellingen: ${url}\n2. Tik onder Integraties op “WhatsApp koppelen” (onderdeel van Fewmail Pro).\n3. WhatsApp opent met een klaargezet bericht, verstuur het en je bent klaar.`,
    connected:
      'Gekoppeld. Ik stuur je een bericht als er iets dringends binnenkomt. Stuur tekst of een spraakbericht om op een e-mail te antwoorden.',
    proOnly:
      'WhatsApp is onderdeel van Fewmail Pro. Open Instellingen → Abonnement in Fewmail om over te stappen.',
  },
  zombie: {
    badge: (share: number) => `Negeert afmeldingen bij ${share}% van de mensen`,
    reason: 'Bleef mailen nadat je je had afgemeld',
  },
}
