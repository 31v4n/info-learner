(window.QUIZ_TOPICS = window.QUIZ_TOPICS || []).push({
  id: "pki",
  title: "An­wen­dun­gen von Pu­blic-Key-In­fra­struk­tu­ren",
  items: [
    {
      id: "pki-1",
      type: "quiz",
      prompt: "Was ist die Hauptaufgabe einer Zertifizierungsstelle (CA) in einer Public-Key-Infrastruktur?",
      options: ["Sie bewahrt die privaten Schlüssel aller Nutzer sicher auf", "Sie bestätigt mit ihrer Signatur, wem ein öffentlicher Schlüssel gehört", "Sie verschlüsselt alle Nachrichten zwischen den Nutzern", "Sie berechnet aus öffentlichen Schlüsseln die passenden privaten"],
      answer: 1,
      explanation: "Die CA prüft die Identität (oft über eine RA) und signiert ein Zertifikat. Wer der CA vertraut, kann damit auch der Zuordnung des Schlüssels vertrauen. Den privaten Schlüssel muss die CA dafür nicht kennen."
    },
    {
      id: "pki-2",
      type: "quiz",
      prompt: "Eine Zertifizierungsstelle, der dein Browser vertraut, wird gehackt. Was ist die größte Gefahr?",
      options: ["Alle früher übertragenen Daten werden automatisch lesbar", "Angreifer können gültig wirkende Zertifikate für fremde Domains ausstellen", "Die privaten Schlüssel aller Webserver sind damit bekannt", "Nur die Webseite der Zertifizierungsstelle selbst ist betroffen"],
      answer: 1,
      explanation: "Der Browser vertraut allem, was diese CA signiert. So konnte 2011 nach dem Hack der CA DigiNotar ein gefälschtes Zertifikat für Google benutzt werden."
    },
    {
      id: "pki-3",
      type: "quiz",
      prompt: "Der private Schlüssel eines Webservers wird gestohlen, das Zertifikat ist aber noch ein halbes Jahr gültig. Was sollte passieren?",
      options: ["Warten, bis das Zertifikat von selbst abläuft", "Das Zertifikat sperren lassen und ein neues Schlüsselpaar erzeugen", "Ein neues Zertifikat für den alten öffentlichen Schlüssel beantragen", "Den öffentlichen Schlüssel ab jetzt geheim halten"],
      answer: 1,
      explanation: "Gesperrte Zertifikate werden z. B. über Sperrlisten (CRL) oder OCSP bekannt gemacht. Ein Schwachpunkt ist, dass nicht jedes Programm die Sperrung zuverlässig prüft."
    },
    {
      id: "pki-4",
      type: "quiz",
      prompt: "Eine Webseite zeigt im Browser eine gültige HTTPS-Verbindung an. Was folgt daraus?",
      options: ["Der Betreiber der Seite ist seriös und wurde geprüft", "Die Verbindung zu dieser Domain ist verschlüsselt und der Server dafür ausgewiesen", "Die Daten bleiben auch auf dem Server verschlüsselt gespeichert", "Niemand kann erkennen, mit welchem Server man sich verbindet"],
      answer: 1,
      explanation: "Auch Phishing-Seiten können ein gültiges Zertifikat für ihre eigene Domain haben. Man muss also trotzdem auf die Adresse achten."
    },
    {
      id: "pki-5",
      type: "quiz",
      prompt: "Beim Online-Ausweis des deutschen Personalausweises braucht man Karte und PIN. Welchen Vorteil hat das gegenüber einem Passwort?",
      options: ["Ein Angreifer braucht Besitz und Wissen zugleich", "Die PIN ist länger und deshalb schwerer zu erraten", "Die Karte funktioniert auch ohne jedes Lesegerät", "Der private Schlüssel wird zur Prüfung an den Dienst geschickt"],
      answer: 0,
      explanation: "Das ist Zwei-Faktor-Authentifizierung. Die PIN allein nützt ohne Ausweis nichts und umgekehrt. Die geheimen Schlüssel bleiben dabei auf dem Chip."
    },
    {
      id: "pki-6",
      type: "quiz",
      prompt: "Beim Online-Ausweis muss auch der Dienstanbieter ein Berechtigungszertifikat vorweisen. Wozu?",
      options: ["Damit nur berechtigte Anbieter festgelegte Daten auslesen können", "Damit der Anbieter die PIN des Nutzers speichern kann", "Damit der Ausweis nicht mehr gesperrt werden muss", "Damit der Nutzer keine PIN mehr eingeben muss"],
      answer: 0,
      explanation: "Die Authentifizierung läuft in beide Richtungen. Man sieht vor der PIN-Eingabe, wer welche Daten anfragt. Ein Restrisiko bleibt, wenn das Smartphone oder der PC mit Schadsoftware infiziert ist."
    },
    {
      id: "pki-7",
      type: "quiz",
      prompt: "Eine E-Mail wird nur auf dem Transportweg mit TLS verschlüsselt. Wer kann den Inhalt trotzdem lesen?",
      options: ["Jeder, der die Leitung zwischen den Servern abhört", "Die beteiligten Mailanbieter auf ihren Servern", "Nur Absender und Empfänger der Nachricht", "Nur die Zertifizierungsstelle der Mailserver"],
      answer: 1,
      explanation: "TLS schützt nur die einzelnen Strecken. Auf den Servern liegt die Mail entschlüsselt vor. Dagegen hilft Ende-zu-Ende-Verschlüsselung mit S/MIME oder PGP."
    },
    {
      id: "pki-8",
      type: "quiz",
      prompt: "Was bleibt bei einer klassisch mit S/MIME oder PGP verschlüsselten E-Mail für den Mailanbieter sichtbar?",
      options: ["Der Text, aber nicht die Anhänge", "Absender, Empfänger und Zeitpunkt", "Die Anhänge, aber nicht der Text", "Der private Schlüssel des Empfängers"],
      answer: 1,
      explanation: "Diese Metadaten braucht man für die Zustellung. Auch der Betreff ist klassisch nicht verschlüsselt. Sie verraten oft schon viel darüber, wer mit wem Kontakt hat."
    },
    {
      id: "pki-9",
      type: "quiz",
      prompt: "Worin unterscheiden sich S/MIME und PGP typischerweise beim Vertrauen in öffentliche Schlüssel?",
      options: ["S/MIME nutzt Zertifizierungsstellen, PGP traditionell das Web of Trust", "S/MIME nutzt das Web of Trust, PGP ausschließlich staatliche Stellen", "S/MIME braucht keine öffentlichen Schlüssel, PGP dagegen schon", "S/MIME prüft Schlüssel gar nicht, PGP nur mit Passwörtern"],
      answer: 0,
      explanation: "Die zentrale CA ist bequem, aber ein zentraler Angriffspunkt. Beim Web of Trust gibt es den nicht, dafür müssen die Nutzer selbst einschätzen, wem sie vertrauen."
    },
    {
      id: "pki-10",
      type: "quiz",
      prompt: "In einer Firma ist auf allen Rechnern ein eigenes Wurzelzertifikat installiert, und ein Proxy stellt damit Zertifikate für besuchte Webseiten aus. Was bedeutet das?",
      options: ["Der Proxy kann den HTTPS-Verkehr entschlüsseln und mitlesen", "Die Verbindung ist dadurch Ende-zu-Ende bis zum Webserver gesichert", "Die Webserver erhalten dadurch neue private Schlüssel", "Der Proxy kann nur sehen, wie viele Daten übertragen werden"],
      answer: 0,
      explanation: "Der Rechner vertraut dem Proxy wie einer echten CA. Das kann beim Virenscannen helfen, zeigt aber: Die Sicherheit hängt davon ab, welchen Wurzelzertifikaten man vertraut."
    },
	{
      type: "list",
      prompt: "Nenne die drei Anwendungsbereiche aus dem Lehrplanbeispiel.",
      answers: [
        ["digitaler Personalausweis", "Personalausweis", "eID", "Online-Ausweis", "elektronischer Personalausweis"],
        ["Transportverschlüsselung", "TLS", "HTTPS"],
        ["Mailverschlüsselung", "E-Mail-Verschlüsselung", "Mail-Verschlüsselung", "E-Mailverschlüsselung", "S/MIME"]
      ]
    },
    {
      type: "list",
      prompt: "Ein Browser prüft ein Serverzertifikat. Nenne vier Punkte, die er kontrolliert.",
      answers: [
        ["Signaturkette", "vertrauenswürdige Signaturkette", "Zertifikatskette"],
        ["Name", "Domain", "Domainname", "Servername"],
        ["Gültigkeit", "Gültigkeitszeitraum", "gültig"],
        ["Sperrung", "Sperrstatus", "Widerruf", "gesperrt"]
      ]
    },
    {
      type: "label",
      prompt: "Ergänze den vereinfachten Aufbau einer TLS-Verbindung.",
      image: "tls.svg",
      alt: "Fünf Schritte zwischen Client und Server. In den Schritten 2 bis 5 fehlt je ein Begriff.",
      labels: [
        { x: 82.5, y: 37.8, accepted: ["Zertifikat", "Serverzertifikat"] },
        { x: 82.5, y: 55.6, accepted: ["Root-CA", "Wurzel-CA", "Wurzelzertifizierungsstelle", "Wurzelzertifikat", "Root-Zertifikat"] },
        { x: 82.5, y: 73.3, accepted: ["öffentlichen Schlüssel", "öffentlicher Schlüssel", "public key"] },
        { x: 82.5, y: 91.1, accepted: ["Sitzungsschlüssel", "Session Key", "Schlüssel"] }
      ],
      explanation: "Das Zertifikat bindet den öffentlichen Schlüssel an den Servernamen. Die Daten werden danach symmetrisch verschlüsselt."
    },
    {
      type: "flashcard",
      front: "Wozu nutzt der Online-Ausweis eine PKI, und wie sicher ist das?",
      back: "Chip und Dienst weisen sich gegenseitig nach; der Dienst braucht ein Berechtigungszertifikat. Stärken: Besitz (Ausweis) und Wissen (PIN). Risiken: ausgespähte PIN, Schadsoftware oder Phishing auf dem Endgerät."
    },
    {
      type: "flashcard",
      front: "Bewerte die Transportverschlüsselung mit TLS.",
      back: "Sie schützt Daten unterwegs vor Mitlesen und Verändern und authentifiziert den Server. Sie schützt nicht auf den Endpunkten und sagt nichts darüber, ob der Betreiber seriös ist."
    },
    {
      type: "flashcard",
      front: "Worin unterscheiden sich Transport- und Ende-zu-Ende-Verschlüsselung bei E-Mails?",
      back: "Beim Transport wird nur jeweils die Verbindung geschützt, Mailserver können mitlesen. Bei Ende-zu-Ende (S/MIME mit PKI, OpenPGP oft mit Web of Trust) kann nur der Empfänger entschlüsseln. Metadaten bleiben meist sichtbar."
    },
    {
      type: "flashcard",
      front: "Welches Risiko entsteht, wenn eine Zertifizierungsstelle kompromittiert wird?",
      back: "Angreifer können gefälschte, scheinbar gültige Zertifikate ausstellen und Man-in-the-Middle-Angriffe durchführen. Gegenmaßnahmen: Sperrung, Entfernen aus dem Vertrauensspeicher, Certificate Transparency."
    },
	{
      id: "kryp-pki-1",
      type: "cloze",
      prompt: "Grundprinzip: Ergänze die fehlenden Begriffe.",
      segments: [
        "In einer Public-Key-Infrastruktur bestätigt eine ",
        { slot: "Zertifizierungsstelle", placeholder: "wer?", accepted: ["Zertifizierungsstelle", "CA", "Certificate Authority"] },
        " mit ihrer Signatur, wem ein öffentlicher Schlüssel gehört. Dieses Dokument nennt man ",
        { slot: "Zertifikat", placeholder: "Fachbegriff", accepted: ["Zertifikat", "digitales Zertifikat"] },
        "."
      ],
      explanation: "So muss man nicht jeden Schlüssel selbst prüfen, sondern vertraut der Stelle. Wird diese aber gehackt, kann der Angreifer falsche Zertifikate ausstellen."
    },
    {
      id: "kryp-pki-2",
      type: "cloze",
      prompt: "Transportverschlüsselung: Ergänze die fehlenden Begriffe.",
      segments: [
        "Webseiten mit HTTPS benutzen das Protokoll ",
        { slot: "TLS", placeholder: "Abkürzung", accepted: ["TLS", "Transport Layer Security"] },
        ". Es schützt die Daten auf dem Weg zwischen Browser und ",
        { slot: "Server", placeholder: "Gegenstelle", accepted: ["Server", "Webserver"] },
        "."
      ],
      explanation: "Bewertung: Mitlesen und Verändern unterwegs werden verhindert. Das Schloss im Browser heißt aber nicht, dass die Seite seriös ist, denn auch Phishing-Seiten können ein gültiges Zertifikat haben."
    },
    {
      id: "kryp-pki-3",
      type: "cloze",
      prompt: "Digitaler Personalausweis: Ergänze die fehlenden Begriffe.",
      segments: [
        "Für die Online-Ausweisfunktion braucht man den Ausweis mit seinem ",
        { slot: "Chip", placeholder: "Bauteil", accepted: ["Chip", "RFID-Chip", "NFC-Chip"] },
        " und eine sechsstellige ",
        { slot: "PIN", placeholder: "Geheimnis", accepted: ["PIN", "Geheimnummer"] },
        "."
      ],
      explanation: "Bewertung: Sicher, weil man Besitz (Ausweis) und Wissen (PIN) braucht und auch der Anbieter sich mit einem Berechtigungszertifikat ausweisen muss. Schwachstellen sind eher unsichere Geräte oder Betrug, bei dem man jemandem die PIN entlockt."
    },
    {
      id: "kryp-pki-4",
      type: "cloze",
      prompt: "Mailverschlüsselung: Ergänze die fehlenden Begriffe.",
      segments: [
        "Bei ",
        { slot: "S/MIME", placeholder: "Verfahren", accepted: ["S/MIME", "SMIME"] },
        " werden die Schlüssel durch Zertifikate von Zertifizierungsstellen bestätigt. Bei OpenPGP bestätigen sich die Nutzer oft gegenseitig, das nennt man ",
        { slot: "Web of Trust", placeholder: "Fachbegriff", accepted: ["Web of Trust", "Netz des Vertrauens"] },
        "."
      ],
      explanation: "Bewertung: Mit Ende-zu-Ende-Verschlüsselung können auch die Mailanbieter den Inhalt nicht lesen. Absender, Empfänger und meist auch der Betreff bleiben aber sichtbar, und die Einrichtung ist vielen zu umständlich."
    },
    {
      id: "kryp-pki-5",
      type: "cloze",
      prompt: "Sicherheit: Ergänze die fehlenden Begriffe.",
      segments: [
        "Wird ein privater Schlüssel gestohlen, muss das zugehörige Zertifikat ",
        { slot: "gesperrt", placeholder: "was tun?", accepted: ["gesperrt", "widerrufen", "zurückgezogen"] },
        " werden. Außerdem hat jedes Zertifikat eine begrenzte ",
        { slot: "Gültigkeitsdauer", placeholder: "was?", accepted: ["Gültigkeitsdauer", "Gültigkeit", "Laufzeit"] },
        "."
      ],
      explanation: "Das System ist nur sicher, wenn Programme auch prüfen, ob ein Zertifikat abgelaufen oder gesperrt ist, und die privaten Schlüssel gut geschützt werden."
    }

  ]
});
