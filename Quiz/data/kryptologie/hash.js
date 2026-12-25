(window.QUIZ_TOPICS = window.QUIZ_TOPICS || []).push({
  id: "hashfunktionen",
  title: "Kryptologische Hashfunktionen",
  items: [
    {
      id: "kryp-hash-1",
      type: "quiz",
      prompt: "Ein Server speichert statt der Passwörter nur deren Hashwerte. Welche Eigenschaft der Hashfunktion verhindert vor allem, dass man aus einem Hashwert das Passwort zurückrechnen kann?",
      options: ["Kollisionsresistenz", "Einwegeigenschaft", "Feste Ausgabelänge", "Lawineneffekt"],
      answer: 1,
      explanation: "Einweg (Urbildresistenz) bedeutet, dass man zu einem Hashwert praktisch keine passende Eingabe berechnen kann. Theoretisch kann man aber natürlich durch Ausprobieren zu jedem Hashwert irgendwann eine mögliche Eingabe finden, nur dauert dies bei komplizierten Eingaben sehr lange."
    },
    {
      id: "kryp-hash-2",
      type: "quiz",
      prompt: "Mallory erstellt zwei verschiedene Verträge mit demselben Hashwert, lässt Anna den harmlosen signieren und tauscht ihn dann aus. Welche Eigenschaft wurde hier gebrochen?",
      options: ["Einwegeigenschaft", "Schwache Kollisionsresistenz", "Starke Kollisionsresistenz", "Geheimhaltung des privaten Schlüssels"],
      answer: 2,
      explanation: "Mallory durfte beide Dokumente frei wählen, sodass ein gleicher Hashwert rauskommt, das ist eine Kollision. In einer Situation, in der man die schwache Kollisionsresistenz (2. Urbildresistenz) brechen müsste, wäre ein Dokument schon vorgegeben und man müsste dazu ein zweites mit gleichem Hashwert finden, was viel schwieriger ist (weil man weniger Freiheiten hat)."
    },
    {
      id: "kryp-hash-3",
      type: "quiz",
      prompt: "Warum kann es keine Hashfunktion mit fester Ausgabelänge geben, die völlig ohne Kollisionen ist?",
      options: ["Weil es dann mehr mögliche Eingaben als Hashwerte gibt", "Weil Computer beim Rechnen Rundungsfehler machen", "Weil der Algorithmus öffentlich bekannt ist", "Weil Hashfunktionen keinen Schlüssel benutzen"],
      answer: 0,
      explanation: "Es gibt beliebig viele Eingaben, aber bei z.B. 256 Bit nur 2<sup>256</sup> Hashwerte. Also müssen sich manche Eingaben einen teilen. Wichtig ist nur, dass man solche Paare praktisch nicht finden kann."
    },
    {
      id: "kryp-hash-4",
      type: "quiz",
      prompt: "Was macht Anna, um ein Dokument digital zu signieren?",
      options: ["Sie hasht es und verschlüsselt den Hashwert mit ihrem öffentlichen Schlüssel", "Sie hasht es und verschlüsselt den Hashwert mit Bens öffentlichem Schlüssel", "Sie hasht es und verschlüsselt den Hashwert mit ihrem privaten Schlüssel", "Sie verschlüsselt es mit ihrem privaten Schlüssel und hasht dann ihren Schlüssel"],
      answer: 2,
      explanation: "Nur Anna hat ihren privaten Schlüssel, also kann nur sie die Signatur erzeugen. Prüfen kann sie jeder mit Annas öffentlichem Schlüssel. Gehasht wird, weil ein kurzer Wert viel schneller zu verschlüsseln ist."
    },
    {
      id: "kryp-hash-5",
      type: "quiz",
      prompt: "Ben erhält ein Dokument mit gültiger digitaler Signatur von Anna. Was ist dadurch NICHT sichergestellt?",
      options: ["Dass das Dokument unverändert ist", "Dass Annas privater Schlüssel benutzt wurde", "Dass niemand sonst das Dokument gelesen hat", "Dass die Signatur zu genau diesem Dokument gehört"],
      answer: 2,
      explanation: "Eine Signatur sorgt nicht für Vertraulichkeit. Dafür muss man zusätzlich verschlüsseln."
    },
    {
      id: "kryp-hash-6",
      type: "quiz",
      prompt: "Zwei Nutzer haben dasselbe Passwort. Was bewirkt ein zufälliger Salt pro Nutzer?",
      options: ["Die gespeicherten Hashwerte sind verschieden", "Der Hashwert kann nur vom Server entschlüsselt werden", "Das Passwort wird für Angreifer länger und der Hash lässt sich so nicht mehr umkehren", "Die Nutzer werden bei unsicheren Passwörtern gezwungen, ihr Passwort zu ändern"],
      answer: 0,
      explanation: "Der Salt wird vor dem Hashen an das Passwort angehängt und darf offen gespeichert werden. Vorberechnete Tabellen (Rainbow Tables) helfen dann nicht mehr, und man muss jeden Nutzer einzeln angreifen."
    },
    {
      id: "kryp-hash-7",
      type: "quiz",
      prompt: "Warum benutzt man für Passwörter absichtlich langsame Verfahren wie Argon2 oder bcrypt?",
      options: ["Damit die Hashwerte keine Kollisionen haben", "Damit das Durchprobieren vieler Passwörter sehr rechen- und zeitaufwendig wird", "Damit man den Salt nicht mehr speichern muss", "Damit man das Passwort später wiederherstellen kann"],
      answer: 1,
      explanation: "Wenn beim Anmelden das eingegebene Passwort einmal gehasht werden muss, merkt man die Verzögerung nicht. Erst ein Angreifer, der Millionen von Passwörtern durchprobieren muss, erlangt dadurch einen Nachteil."
    },
    {
      id: "kryp-hash-8",
      type: "quiz",
      prompt: "Anna und Ben tauschen ihre öffentlichen Schlüssel aus und vergleichen anschließend am Telefon (wir gehen jetzt mal <b>nicht</b> von K.I.-Stimmen Fakes aus) den Fingerprint von Bens öffentlichem Schlüssel. Wozu?",
      options: ["Um den Schlüssel geheim auszutauschen", "Um zu prüfen, ob Anna wirklich Bens Schlüssel bekommen hat", "Um Bens privaten Schlüssel zu überprüfen", "Um aus dem Fingerprint den Schlüssel zu berechnen"],
      answer: 1,
      explanation: "Der Fingerprint ist der Hashwert des Schlüssels und viel kürzer, also geeignet, um ihn vorzulesen. Stimmt er überein, wurde der Schlüssel unterwegs nicht ausgetauscht."
    },
    {
      id: "kryp-hash-9",
      type: "quiz",
      prompt: "Ein Entwickler veröffentlicht auf seiner kleinen Website den Hashwert seines Programms. Die Datei selbst hostet er auf einem separaten Download-Server (ein sogenannter Mirror). Der Hashwert deiner Datei stimmt mit dem auf der Website überein. Was weißt du auch dann sicher, wenn die Website des Entwicklers gehackt worden sein könnte?",
      options: [
        "Die Datei ist frei von Schadsoftware",
        "Die Datei stammt vom ursprünglichen Entwickler",
        "Die Datei passt zu dem Hashwert, der jetzt auf der Website steht",
        "Die Datei wurde seit ihrer Erstellung nicht verändert"
      ],
      answer: 2,
      explanation: "Liegen Datei und Hashwert auf getrennten Servern, fällt eine Manipulation allein auf dem Mirror auf, weil der Hashwert dann nicht mehr passt. Kontrolliert ein Angreifer aber auch die Website, kann er dort den Hashwert seiner manipulierten Datei eintragen. Für die Herkunft braucht man z. B. eine digitale Signatur und den echten öffentlichen Schlüssel des Entwicklers."
    },
    {
      id: "kryp-hash-10",
      type: "list",
      prompt: "Nenne die drei Sicherheitsanforderungen an kryptologische Hashfunktionen.",
      answers: [
        ["Einwegeigenschaft", "Urbildresistenz", "Einwegfunktion", "erste Urbildresistenz", "1. Urbildresistenz", "Erst-Urbild-Resistenz"],
        ["schwache Kollisionsresistenz", "zweite Urbildresistenz", "2. Urbildresistenz", "Zweit-Urbild-Resistenz"],
        ["starke Kollisionsresistenz", "Kollisionsresistenz"]
      ],
      explanation: "Urbildresistenz/Einwegeigenschaft: zu einem Hashwert keine Eingabe finden. Schwache Kollisionsresistenz (2. Urbildresistenz): zu einer gegebenen Eingabe keine zweite mit gleichem Hash finden. Starke Kollisionsresistenz: überhaupt kein solches Paar finden."
    },
    {
      id: "kryp-hash-11",
      type: "list",
      prompt: "Nenne drei Anwendungen der Hashfunktion.",
      answers: [
        ["Fingerprint", "Fingerabdruck", "digitaler Fingerabdruck"],
        ["Signatur", "digitale Signatur", "Signaturen"],
        ["Passworthash", "Passworthashes", "Passwort-Hash", "Passwort-Hashes", "Passwortspeicherung"]
      ]
    },
    {
      id: "kryp-hash-12",
      type: "match",
      prompt: "Ordne den Begriffen die passende Erklärung zu.",
      pairs: [
        { term: "Fingerprint", definition: "Kurzer Wert zum Vergleichen, etwa um die Echtheit eines öffentlichen Schlüssels zu prüfen." },
        { term: "Signatur", definition: "Der mit dem privaten Schlüssel verschlüsselte Hashwert einer Nachricht, um ihre Integrität und Authentizität zu überprüfen." },
        { term: "Passwortspeicherung", definition: "Gespeichert wird der Hashwert des Passworts (ggf. noch mit Salt und Pepper) und nicht das Klartextpasswort." },
        { term: "Salt", definition: "Zufälliger Zusatz, damit gleiche Passwörter verschiedene Werte ergeben und Rainbow-Table-Angriffe nicht mehr praktikabel sind." },
        { term: "Kollision", definition: "Zwei verschiedene Eingaben haben denselben Hashwert." },
        { term: "Lawineneffekt", definition: "Eine kleine Änderung der Eingabe verändert den Hashwert stark." }
      ]
    },
    {
      id: "kryp-hash-13",
      type: "flashcard",
      front: "Warum gibt es bei jeder Hashfunktion Kollisionen?",
      back: "Es gibt mehr mögliche Eingaben als Ausgaben (welche eine feste Länge haben). Sicher ist eine Hashfunktion, wenn man Kollisionen praktisch nicht gezielt finden kann."
    },
    {
      id: "kryp-hash-14",
      type: "flashcard",
      front: "Warum reicht SHA-256 (ein schneller Hashing-Algorithmus) allein nicht gut zur Passwortspeicherung?",
      back: "Es ist sehr schnell, sodass Angreifer viele Passwörter pro Sekunde testen können, wenn sie einen Passwort-Hash haben. Besser sind absichtlich aufwendige Verfahren mit Salt, z. B. Argon2, scrypt oder bcrypt."
    },
    {
      id: "kryp-hash-15",
      type: "flashcard",
      front: "Warum gelten MD5 und SHA-1 als unsicher?",
      back: "Für beide wurden Kollisionen erzeugt. Für Signaturen und Zertifikate dürfen sie deshalb nicht mehr verwendet werden."
    },
    {
      id: "kryp-hash-16",
      type: "flashcard",
      front: "Ist eine Nachricht vor Manipulation geschützt, wenn man nur ihren Hashwert mitsendet?",
      back: "Nein. Ein Angreifer kann die Nachricht ändern, den Hashwert der neuen Nachricht berechnen und beides weiterschicken. Der Empfänger merkt nichts, weil Nachricht und Hash zusammenpassen. Den Hashwert kann jeder berechnen, da Hashfunktionen öffentlich sind."
    },
    {
      id: "kryp-hash-17",
      type: "cloze",
      prompt: "Ergänze die fehlenden Begriffe:",
      segments: [
        "Eine Hashfunktion macht aus einer beliebig langen Eingabe einen Wert mit ",
        { slot: "fester", placeholder: "Art der Länge", accepted: ["fester", "festgelegter", "gleicher", "konstanter"] },
        " Länge. Schon eine kleine Änderung der Eingabe ergibt einen völlig anderen Hashwert. Das nennt man ",
        { slot: "Lawineneffekt", placeholder: "Fachbegriff", accepted: ["Lawineneffekt", "Avalanche-Effekt"] },
        "."
      ],
      explanation: "SHA-256 liefert zum Beispiel immer 256 Bit, egal ob man ein Wort oder ein ganzes Video eingibt."
    },
    {
      id: "kryp-hash-18",
      type: "cloze",
      prompt: "Anforderungen: Ergänze die fehlenden Begriffe.",
      segments: [
        "Dass man zu einem Hashwert praktisch keine passende Eingabe findet, nennt man ",
        { slot: "Einwegeigenschaft", placeholder: "Fachbegriff", accepted: ["Einwegeigenschaft", "Urbildresistenz"] },
        ". Dass man praktisch keine zwei verschiedenen Eingaben mit demselben Hashwert findet, nennt man ",
        { slot: "Kollisionsresistenz", placeholder: "Fachbegriff", accepted: ["Kollisionsresistenz", "starke Kollisionsresistenz"] },
        "."
      ],
      explanation: "Kollisionen gibt es immer, weil es mehr mögliche Eingaben als Hashwerte gibt. Man darf sie nur praktisch nicht finden können. Außerdem soll man zu einer vorgegebenen Nachricht keine zweite mit gleichem Hashwert finden (schwache Kollisionsresistenz)."
    },
    {
      id: "kryp-hash-19",
      type: "cloze",
      prompt: "Fingerprint: Ergänze die fehlenden Begriffe.",
      segments: [
        "Ein Fingerprint ist der ",
        { slot: "Hashwert", placeholder: "Was?", accepted: ["Hashwert", "Hash", "Hash-Wert"] },
        " einer Datei oder eines Schlüssels. Vergleicht man ihn mit dem Original und beide sind gleich, wurde sehr wahrscheinlich nichts ",
        { slot: "verändert", placeholder: "was?", accepted: ["verändert", "veraendert", "manipuliert", "geändert"] },
        "."
      ],
      explanation: "So muss man nur eine kurze Zeichenfolge vergleichen statt der ganzen Datei. Den Original-Fingerprint muss man aber logischerweise aus einer vertrauenswürdigen Quelle haben, da der Angreifer ja sonst auch einfach den richtigen Hash durch den Hash seiner manipulierten Datei ausgetauscht haben könnte, und der Hash somit wieder zur Datei passt."
    },
    {
      id: "kryp-hash-20",
      type: "cloze",
      prompt: "Signatur: Ergänze die fehlenden Begriffe.",
      segments: [
        "Beim Signieren wird nur der Hashwert signiert, weil das viel ",
        { slot: "schneller", placeholder: "Vorteil", accepted: ["schneller"] },
        " geht. Könnte ein Angreifer eine passende ",
        { slot: "Kollision", placeholder: "was finden?", accepted: ["Kollision"] },
        " erzeugen/finden, dann würde die Signatur auch zu einer anderen Nachricht passen."
      ],
      explanation: "Deshalb braucht man hier eine kollisionsresistente Hashfunktion. Alte Funktionen wie MD5 oder SHA-1 sollte man dafür nicht mehr benutzen."
    },
    {
      id: "kryp-hash-21",
      type: "cloze",
      prompt: "Passworthashes: Ergänze die fehlenden Begriffe.",
      segments: [
        "Vor dem Hashen hängt man an jedes Passwort einen zufälligen Wert an, den man ",
        { slot: "Salt", placeholder: "Fachbegriff", accepted: ["Salt", "Salz"] },
        " nennt. Außerdem nimmt man absichtlich ",
        { slot: "langsame", placeholder: "von der Geschwindigkeit her", accepted: ["langsame", "rechenaufwendige"] },
        " Verfahren, damit das Durchprobieren von Passwörtern lange dauert."
      ],
      explanation: "Durch den Salt haben gleiche Passwörter verschiedene Hashwerte und vorberechnete Tabellen (Rainbow Tables) bringen nichts. Geeignete Verfahren sind zum Beispiel Argon2 oder bcrypt."
    }
  ]
});