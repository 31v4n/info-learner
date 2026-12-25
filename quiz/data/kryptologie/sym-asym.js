(window.QUIZ_TOPICS = window.QUIZ_TOPICS || []).push({
  id: "verschluesselung",
  title: "Symmetrische und Asymmetrische Verschlüsselung",
  items: [
    {
      id: "kryp-asym-1",
      type: "quiz",
      prompt: "10 Menschen wollen jeweils vertraulich mit symmetrischer Verschlüsselung kommunizieren. Wie viele Schlüssel werden benötigt?",
      options: ["10", "45", "55", "100"],
      answer: 1,
      explanation: "Betrachtet man eine Person, braucht diese 9 Schlüssel, einen für jede andere Person. Betrachtet man eine weitere Person, kommen 8 hinzu (da man den einen ja schon bei der vorherigen Person gezählt hat), dann 7, dann 6 ... Insgesamt 45."
    },
    {
      id: "kryp-asym-2",
      type: "quiz",
      prompt: "10 Menschen wollen jeweils vertraulich mit asymmetrischer Verschlüsselung kommunizieren. Wie viele Schlüsselpaare werden benötigt?",
      options: ["10", "45", "55", "100"],
      answer: 0,
      explanation: "Jede Person besitzt ein Schlüsselpaar, bestehend aus einem öffentlichen Schlüssel, den sie anderen zuschicken kann, damit diese ihr schreiben können, und einem privaten, mit dem sie die Nachrichten entschlüsseln kann."
    },
    {
      id: "kryp-asym-3",
      type: "quiz",
      prompt: "Zu einer Gruppe von 20 Personen, in der alle vertraulich miteinander kommunizieren sollen, kommt eine neue Person hinzu. Wie viele neue Schlüssel müssen bei symmetrischer bzw. asymmetrischer Verschlüsselung erzeugt werden?",
      options: [
        "Symmetrisch 1, asymmetrisch 2",
        "Symmetrisch 20, asymmetrisch 2",
        "Symmetrisch 20, asymmetrisch 40",
        "Symmetrisch 21, asymmetrisch 2"
      ],
      answer: 1,
      explanation: "Symmetrisch braucht die neue Person mit jeder der 20 anderen einen eigenen Schlüssel. Asymmetrisch reicht ihr ein eigenes Schlüsselpaar, also 2 Schlüssel."
    },
    {
      id: "kryp-asym-4",
      type: "quiz",
      prompt: "Anna will Ben eine vertrauliche Nachricht mit asymmetrischer Verschlüsselung schicken. Welchen Schlüssel benutzt sie zum Verschlüsseln?",
      options: ["Ihren eigenen privaten", "Ihren eigenen öffentlichen", "Bens öffentlichen", "Bens privaten"],
      answer: 2,
      explanation: "Nur Ben soll die Nachricht lesen können. Verschlüsselt man also mit seinem öffentlichen Schlüssel, kann man nur mit seinem privaten entschlüsseln (und den hat ja nur Ben)."
    },
    {
      id: "kryp-asym-5",
      type: "quiz",
      prompt: "Anna bekommt Bens öffentlichen Schlüssel per E-Mail. Welches Problem gibt es dabei?",
      options: [
        "Wer die Mail mitliest, kann damit Annas Nachrichten an Ben entschlüsseln",
        "Jemand könnte den Schlüssel unterwegs durch seinen eigenen ersetzt haben",
        "Der Schlüssel kann nur für eine einzige Nachricht benutzt werden",
        "Anna muss Ben vorher ihren privaten Schlüssel schicken"
      ],
      answer: 1,
      explanation: "Das jemand anderes den öffentlichen Schlüssel auch hat ist egal, dass jemand ihn durch seinen eigenen austauscht aber nicht. Dann verschlüsselt Anna nämlich mit diesem Schlüsel so, dass es der Angreifer (Man-in-the-Middle) mit seinem privaten Schlüssel wieder entschlüsseln kann. Deshalb muss sie prüfen, ob der Schlüssel wirklich von Ben ist (z. B. über ein Zertifikat oder durch Vergleichen des Fingerabdrucks)."
    },
    {
      id: "kryp-hybr-6",
      type: "quiz",
      prompt: "Bei der hybriden Verschlüsselung werden beide Verfahren kombiniert. Was wird dabei asymmetrisch verschlüsselt?",
      options: [
        "Die gesamte Nachricht",
        "Der private Schlüssel des Empfängers",
        "Der symmetrische Sitzungsschlüssel",
        "Nur der Anfang der Nachricht"
      ],
      answer: 2,
      explanation: "Die Nachrichten selbst werden symmetrisch verschlüsselt, weil das deutlich schneller geht. Nur der Sitzungsschlüssel wird asymmetrisch verschlüsselt mitgeschickt, damit ihn nur diejenigen kriegen, die ihn auch haben sollen."
    },
    {
      id: "kryp-hybr-7",
      type: "quiz",
      prompt: "Anna will dieselbe große Videodatei vertraulich an 5 Personen schicken und benutzt hybride Verschlüsselung. Was ist am sinnvollsten?",
      options: [
        "Video 1-mal symmetrisch, Sitzungsschlüssel 5-mal asymmetrisch verschlüsseln",
        "Video 5-mal asymmetrisch mit den öffentlichen Schlüsseln verschlüsseln",
        "Video 1-mal asymmetrisch, Sitzungsschlüssel 5-mal symmetrisch verschlüsseln",
        "Video 1-mal symmetrisch, Sitzungsschlüssel 1-mal mit Annas öffentlichem Schlüssel verschlüsseln"
      ],
      answer: 0,
      explanation: "Das große Video sollte nur einmal mit dem schnellen (also symmetrischen) Verfahren verschlüsselt werden. Den kleinen Sitzungsschlüssel verschlüsselt man für jede Person jeweils mit deren öffentlichen Schlüssel asymetrisch, damit nur diese fünf Personen den Schlüssel kriegen und niemand anderes."
    },
    {
      id: "kryp-asym-8",
      type: "quiz",
      prompt: "Bens privater Schlüssel wird gestohlen. Was kann der Angreifer damit, wenn nur mit asymmetrischer (also keine Hybride) Verschlüsselung kommuniziert wird?",
      options: [
        "Alle Nachrichten in der ganzen Gruppe lesen",
        "Nachrichten lesen, die Ben an andere verschlüsselt hat",
        "Nachrichten lesen, die an Ben verschlüsselt wurden",
        "Nichts, solange der öffentliche Schlüssel geheim bleibt"
      ],
      answer: 2,
      explanation: "Mit Bens privatem Schlüssel kann man nur entschlüsseln, was mit seinem öffentlichen verschlüsselt wurde. Was Ben an andere geschrieben hat, ist mit deren öffentlichen Schlüsseln verschlüsselt. Bei einem symmetrischen Schlüssel könnte man dagegen beide Richtungen mitlesen."
    },
    {
      id: "kryp-asym-9",
      type: "quiz",
      prompt: "Ab wie vielen Personen braucht man symmetrisch mehr Schlüssel als asymmetrisch? (Öffentliche und private Schlüssel werden einzeln gezählt.)",
      options: ["3", "4", "5", "6"],
      answer: 3,
      explanation: "Symmetrisch braucht man n · (n − 1) / 2 Schlüssel, asymmetrisch 2 · n. Bei 5 Personen sind es jeweils 10, bei 6 Personen 15 gegenüber 12."
    },
	{
      id: "kryp-cloze-1",
      type: "cloze",
      prompt: "Ergänze die fehlenden Begriffe:",
      segments: [
        "Bei der symmetrischen Verschlüsselung benutzt man zum Ver- und Entschlüsseln ",
        { slot: "denselben", placeholder: "welchen?", accepted: ["denselben", "den gleichen", "den selben","symmetrischen"] },
        " Schlüssel. Bei der asymmetrischen Verschlüsselung verschlüsselt man mit dem ",
        { slot: "öffentlichen", placeholder: "Art", accepted: ["öffentlichen", "oeffentlichen", "public"] },
        " und entschlüsselt mit dem ",
        { slot: "privaten", placeholder: "Art", accepted: ["privaten", "geheimen", "private"] },
        " Schlüssel des Empfängers."
      ],
      explanation: "Symmetrisch gibt es nur einen Schlüssel, den beide kennen müssen. Asymmetrisch gibt es ein Schlüsselpaar: Den öffentlichen darf jeder haben, den privaten hat nur der Empfänger."
    },
    {
      id: "kryp-cloze-2",
      type: "cloze",
      prompt: "Schlüsselverwaltung: Ergänze die Zahlen.",
      segments: [
        "Wenn 50 Personen alle vertraulich miteinander kommunizieren wollen, braucht man symmetrisch ",
        { slot: "1225", placeholder: "Anzahl", accepted: ["1225", "1.225", "1 225"] },
        " Schlüssel, asymmetrisch dagegen nur ",
        { slot: "50", placeholder: "Anzahl", accepted: ["50", "fünfzig"] },
        " Schlüsselpaare."
      ],
      explanation: "Symmetrisch braucht jedes Paar einen eigenen Schlüssel, also 50 · 49 / 2 = 1225. Asymmetrisch braucht jede Person nur ein eigenes Schlüsselpaar."
    },
    {
      id: "kryp-cloze-3",
      type: "cloze",
      prompt: "Schlüsselverwaltung: Ergänze die fehlenden Begriffe.",
      segments: [
        "Bei n Personen wächst die Anzahl der symmetrischen Schlüssel ungefähr ",
        { slot: "quadratisch", placeholder: "Wachstum", accepted: ["quadratisch"] },
        ", die Anzahl der asymmetrischen Schlüsselpaare aber nur ",
        { slot: "linear", placeholder: "Wachstum", accepted: ["linear"] },
        "."
      ],
      explanation: "Symmetrisch sind es n · (n − 1) / 2 Schlüssel, da steckt n² drin. Asymmetrisch sind es n Paare. Deshalb wird symmetrisch bei großen Gruppen schnell unpraktisch."
    },
    {
      id: "kryp-cloze-4",
      type: "cloze",
      prompt: "Schlüsseltausch: Ergänze die fehlenden Begriffe.",
      segments: [
        "Ein symmetrischer Schlüssel muss vorher über einen ",
        { slot: "sicheren", placeholder: "Eigenschaft", accepted: ["sicheren", "geheimen", "abhörsicheren"] },
        " Kanal ausgetauscht werden. Einen öffentlichen Schlüssel darf man auch offen verschicken, man muss aber seine ",
        { slot: "Echtheit", placeholder: "Was prüfen?", accepted: ["Echtheit", "Authentizität", "Herkunft","Integrität"] },
        " prüfen."
      ],
      explanation: "Wer einen symmetrischen Schlüssel mitliest, kann alles entschlüsseln. Beim öffentlichen Schlüssel ist Mitlesen egal, aber jemand könnte ihn durch seinen eigenen ersetzen."
    },
    {
      id: "kryp-cloze-5",
      type: "cloze",
      prompt: "Schlüsseltausch: Ergänze die fehlenden Begriffe.",
      segments: [
        "Tauscht ein Angreifer unterwegs den öffentlichen Schlüssel gegen seinen eigenen aus, nennt man das einen ",
        { slot: "Man-in-the-Middle", placeholder: "Name", accepted: ["Man-in-the-Middle", "Man in the Middle", "MITM", "Machine-in-the-Middle"] },
        "-Angriff. Dagegen hilft ein ",
        { slot: "Zertifikat", placeholder: "Nachweis", accepted: ["Zertifikat", "digitales Zertifikat"] },
        ", das bestätigt, wem der Schlüssel gehört."
      ],
      explanation: "Ein Zertifikat wird von einer vertrauenswürdigen Stelle unterschrieben. So kann man prüfen, ob der Schlüssel wirklich von der richtigen Person kommt."
    },
    {
      id: "kryp-cloze-6",
      type: "cloze",
      prompt: "Geschwindigkeit: Ergänze die fehlenden Begriffe.",
      segments: [
        "Die ",
        { slot: "symmetrische", placeholder: "Verfahren", accepted: ["symmetrische"] },
        " Verschlüsselung ist deutlich schneller und eignet sich deshalb für ",
        { slot: "große", placeholder: "Größe", accepted: ["große", "grosse", "größere"] },
        " Datenmengen. Ein bekanntes symmetrisches Verschlüsselungsverfahren ist ",
        { slot: "AES", placeholder: "Abkürzung", accepted: ["AES", "Advanced Encryption Standard"] },
        "."
      ],
      explanation: "Asymmetrische Verfahren wie RSA rechnen mit sehr großen Zahlen und sind deshalb viel langsamer. AES ist dagegen sehr schnell."
    },
    {
      id: "kryp-cloze-7",
      type: "cloze",
      prompt: "Das Beste aus beidem: Ergänze die fehlenden Begriffe.",
      segments: [
        "Bei der ",
        { slot: "hybriden", placeholder: "Verfahren", accepted: ["hybriden", "Hybrid"] },
        " Verschlüsselung wird die Nachricht ",
        { slot: "symmetrisch", placeholder: "wie?", accepted: ["symmetrisch"] },
        " verschlüsselt und der Sitzungsschlüssel ",
        { slot: "asymmetrisch", placeholder: "wie?", accepted: ["asymmetrisch"] },
        "."
      ],
      explanation: "So ist die große Nachricht schnell verschlüsselt und man hat trotzdem kein Problem mit dem Schlüsseltausch."
    },
	{
      type: "match",
      prompt: "Vergleiche die Verfahren: Ordne jedem Stichwort die passende Aussage zu.",
      pairs: [
        { term: "Symmetrisch: Schlüssel", definition: "Ver- und Entschlüsselung nutzen denselben geheimen Schlüssel." },
        { term: "Asymmetrisch: Schlüssel", definition: "Jede Person besitzt ein Paar aus öffentlichem und privatem Schlüssel." },
        { term: "Symmetrisch: Schlüsseltausch", definition: "Der Schlüssel muss vorab auf einem sicheren Weg vereinbart werden." },
        { term: "Asymmetrisch: Schlüsseltausch", definition: "Ein Schlüssel darf offen verteilt werden, seine Echtheit muss aber geprüft werden." },
        { term: "Symmetrisch: Geschwindigkeit", definition: "Schnell und daher gut für große Datenmengen geeignet." },
        { term: "Asymmetrisch: Geschwindigkeit", definition: "Rechenaufwendig und daher meist nur für kleine Datenmengen eingesetzt." }
      ],
      explanation: "In der Praxis kombiniert man beides zur hybriden Verschlüsselung."
    },
    {
      type: "match",
      prompt: "Ordne die Beispiele und Begriffe zu.",
      pairs: [
        { term: "AES", definition: "Verbreitetes symmetrisches Verfahren" },
        { term: "RSA", definition: "Verbreitetes asymmetrisches Verfahren" },
        { term: "Diffie-Hellman", definition: "Vereinbart ein gemeinsames Geheimnis über einen unsicheren Kanal" },
        { term: "Hybride Verschlüsselung", definition: "Asymmetrisch geschützter Sitzungsschlüssel, symmetrisch verschlüsselte Daten" }
      ]
    },
    {
      type: "exact",
      prompt: "10 Personen wollen paarweise vertraulich kommunizieren. Wie viele symmetrische Schlüssel werden benötigt? (Zahl)",
      accepted: ["45"],
      explanation: "n · (n − 1) / 2 = 10 · 9 / 2 = 45."
    },
    {
      type: "exact",
      prompt: "Wie viele einzelne Schlüssel (öffentliche und private zusammen) braucht man für 10 Personen bei asymmetrischer Verschlüsselung? (Zahl)",
      accepted: ["20"],
      explanation: "Jede Person braucht ein Schlüsselpaar: 2 · 10 = 20."
    },
    {
      type: "exact",
      prompt: "Alice verschlüsselt eine vertrauliche Nachricht an Bob asymmetrisch. Wessen Schlüssel von wem verwendet sie?",
      accepted: ["Bobs öffentlichen", "Bobs öffentlichen Schlüssel", "Bobs öffentlicher Schlüssel", "den öffentlichen Schlüssel von Bob", "öffentlichen Schlüssel von Bob"],
      explanation: "Nur Bob kann die Nachricht dann mit seinem privaten Schlüssel entschlüsseln."
    },
    {
      type: "flashcard",
      front: "Warum ist die Schlüsselverwaltung bei symmetrischen Verfahren in großen Netzen aufwendig?",
      back: "Jedes Paar braucht einen eigenen geheimen Schlüssel. Die Anzahl n(n−1)/2 wächst quadratisch, und jeder Schlüssel muss sicher verteilt und gespeichert werden."
    },
    {
      type: "flashcard",
      front: "Wie funktioniert hybride Verschlüsselung und warum nutzt man sie?",
      back: "Ein zufälliger Sitzungsschlüssel verschlüsselt die Daten symmetrisch. Er selbst wird mit dem öffentlichen Schlüssel des Empfängers verschlüsselt. So verbindet man Geschwindigkeit mit einfacherem Schlüsseltausch."
    },
    {
      type: "flashcard",
      front: "Löst asymmetrische Verschlüsselung das Problem des Schlüsseltauschs vollständig?",
      back: "Nein. Der öffentliche Schlüssel muss nicht geheim sein, aber darf nicht ausgetauscht werden. Sonst ist ein Man-in-the-Middle-Angriff möglich, bei dem der Sender so verschlüsselt, dass es der Angreifer wieder entschlüsseln kann."
    }
  ]
});
