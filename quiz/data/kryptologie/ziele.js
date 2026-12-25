(window.QUIZ_TOPICS = window.QUIZ_TOPICS || []).push({
  id: "kryptoziele",
  title: "Kryp­to­gra­phi­sche Zie­le",
  items: [
    {
      id: "ziel-1",
      type: "quiz",
      prompt: "Ein Angreifer ändert bei einer Überweisung unterwegs den Betrag von 50 € auf 5000 €. Welches Ziel wird hier direkt verletzt?",
      options: ["Geheimhaltung", "Authentifizierung des Empfängers", "Integrität", "Verfügbarkeit"],
      answer: 2,
      explanation: "Integrität bedeutet, dass Daten nicht unbemerkt verändert werden können. Ob der Angreifer die Nachricht auch lesen durfte, ist eine andere Frage (Geheimhaltung)."
    },
    {
      id: "ziel-2",
      type: "quiz",
      prompt: "Anna verschlüsselt eine Nachricht mit Bens öffentlichem Schlüssel und schickt sie ihm ohne weitere Maßnahmen. Was ist damit erreicht?",
      options: ["Geheimhaltung, aber Ben weiß nicht sicher, von wem sie kommt", "Authentifizierung, aber jeder kann die Nachricht mitlesen", "Geheimhaltung und Authentifizierung, weil nur Ben sie lesen kann", "Integrität und Authentifizierung, weil der Schlüssel zu Ben gehört"],
      answer: 0,
      explanation: "Bens öffentlichen Schlüssel kennt jeder. Also könnte auch Mallory eine Nachricht verschlüsseln und behaupten, Anna zu sein."
    },
    {
      id: "ziel-3",
      type: "quiz",
      prompt: "Anna will ein Zeugnis verschicken. Jeder darf es lesen, aber man soll prüfen können, dass es von ihr stammt und unverändert ist. Was reicht dafür aus?",
      options: ["Symmetrische Verschlüsselung mit neuem Schlüssel", "Ein angehängter Hashwert des Dokuments", "Eine digitale Signatur mit ihrem privaten Schlüssel", "Verschlüsselung mit dem öffentlichen Schlüssel des Empfängers"],
      answer: 2,
      explanation: "Die Signatur sichert Herkunft und Integrität. Geheimhaltung wird nicht verlangt, also muss nichts verschlüsselt werden."
    },
    {
      id: "ziel-4",
      type: "quiz",
      prompt: "Warum reicht es nicht, an eine Nachricht einfach ihren Hashwert anzuhängen, um Manipulationen durch einen Angreifer zu erkennen?",
      options: ["Der Angreifer kann aus dem Hashwert die Nachricht berechnen", "Der Angreifer kann die Nachricht ändern und den Hashwert neu berechnen", "Der Hashwert ändert sich bei kleinen Änderungen kaum", "Der Empfänger braucht zum Nachrechnen einen privaten Schlüssel"],
      answer: 1,
      explanation: "Die Hashfunktion ist öffentlich und braucht keinen Schlüssel. Der Hashwert muss zusätzlich geschützt werden, z. B. durch eine Signatur."
    },
    {
      id: "ziel-5",
      type: "quiz",
      prompt: "Anna und Ben teilen sich einen geheimen Schlüssel und sichern damit Nachrichten durch einen MAC (Hashwert mit Schlüssel, z. B. HMAC). Was kann Ben damit NICHT?",
      options: ["Erkennen, ob die Nachricht verändert wurde", "Sicher sein, dass kein Außenstehender sie erzeugt hat", "Einem Dritten beweisen, dass sie von Anna stammt", "Den MAC selbst nachrechnen und vergleichen"],
      answer: 2,
      explanation: "Ben hat denselben Schlüssel und könnte die Nachricht auch selbst erzeugt haben. Für so einen Nachweis (Verbindlichkeit) braucht man eine Signatur, weil nur Anna ihren privaten Schlüssel hat."
    },
    {
      id: "ziel-6",
      type: "quiz",
      prompt: "Ein Server will prüfen, ob sich gerade wirklich Anna anmeldet. Er schickt ihr eine Zufallszahl, die sie signieren soll. Warum jedes Mal eine neue Zahl?",
      options: ["Damit die Zahl geheim bleibt und niemand sie mitlesen kann", "Damit eine mitgeschnittene Antwort nicht wiederverwendet werden kann", "Damit Anna bei jeder Anmeldung ein neues Schlüsselpaar bekommt", "Damit der Server Annas privaten Schlüssel überprüfen kann"],
      answer: 1,
      explanation: "Wäre die Zahl immer gleich, könnte ein Angreifer die alte Signatur einfach nochmal schicken (Replay-Angriff). Das Verfahren heißt Challenge-Response."
    },
    {
      id: "ziel-7",
      type: "quiz",
      prompt: "Anna will Ben eine Nachricht schicken, die geheim, unverändert und nachweisbar von ihr ist. Welche Schlüssel braucht sie selbst dafür?",
      options: ["Ihren privaten und Bens öffentlichen", "Ihren öffentlichen und Bens privaten", "Ihren privaten und Bens privaten", "Ihren öffentlichen und Bens öffentlichen"],
      answer: 0,
      explanation: "Mit ihrem privaten Schlüssel signiert sie, mit Bens öffentlichem verschlüsselt sie (in der Praxis hybrid)."
    },
    {
      id: "ziel-8",
      type: "quiz",
      prompt: "Eine Datei wird nur mit einer Chiffre verschlüsselt. Ein Angreifer kippt unterwegs einige Bits des Geheimtexts. Was gilt?",
      options: ["Das Entschlüsseln schlägt bei jeder Chiffre automatisch fehl", "Die Änderung bleibt eventuell unbemerkt, da Verschlüsseln allein keine Integrität sichert", "Die Änderung ist unmöglich, solange der Angreifer den Schlüssel nicht kennt", "Der Angreifer kann dadurch den Schlüssel berechnen"],
      answer: 1,
      explanation: "Verändern kann man den Geheimtext auch ohne Schlüssel. Je nach Verfahren kommt dann einfach ein veränderter Klartext heraus. Deshalb kombiniert man Verschlüsselung mit einem MAC oder einer Signatur."
    },
    {
      id: "ziel-9",
      type: "quiz",
      prompt: "Beim Aufruf einer HTTPS-Seite schickt der Server ein Zertifikat. Wozu dient es vor allem?",
      options: ["Es bestätigt, dass der öffentliche Schlüssel zu dieser Domain gehört", "Es enthält den privaten Schlüssel, mit dem der Browser entschlüsselt", "Es garantiert, dass die Seite frei von Betrug und Schadsoftware ist", "Es ersetzt die Verschlüsselung der übertragenen Daten"],
      answer: 0,
      explanation: "Eine Zertifizierungsstelle signiert die Zuordnung von Domain und öffentlichem Schlüssel. Ob der Betreiber ehrlich ist, sagt das nicht."
    },
	{
      id: "kryp-ziel-1",
      type: "cloze",
      prompt: "Geheimhaltung: Ergänze die fehlenden Begriffe.",
      segments: [
        "Geheimhaltung bedeutet, dass nur ",
        { slot: "Berechtigte", placeholder: "wer?", accepted: ["Berechtigte", "befugte", "Befugte"] },
        " die Nachricht lesen können. Man erreicht das mit einer ",
        { slot: "Chiffre", placeholder: "Methode", accepted: ["Chiffre", "Verschlüsselung"] },
        "."
      ],
      explanation: "Eine Chiffre ist ein Verschlüsselungsverfahren, zum Beispiel AES (symmetrisch) oder RSA (asymmetrisch). Ohne den passenden Schlüssel sieht man nur unverständlichen Text."
    },
    {
      id: "kryp-ziel-2",
      type: "cloze",
      prompt: "Authentifizierung: Ergänze die fehlenden Begriffe.",
      segments: [
        "Bei der Authentifizierung prüft man, ob eine Person oder Nachricht wirklich ",
        { slot: "echt", placeholder: "Eigenschaft", accepted: ["echt", "authentisch"] },
        " ist. Das geht zum Beispiel mit einer digitalen ",
        { slot: "Signatur", placeholder: "Methode", accepted: ["Signatur", "Unterschrift"] },
        "."
      ],
      explanation: "Nur der Absender hat seinen privaten Schlüssel. Passt die Signatur zu seinem öffentlichen Schlüssel, kommt die Nachricht von ihm. Man muss aber sicher sein, dass der öffentliche Schlüssel wirklich ihm gehört."
    },
    {
      id: "kryp-ziel-3",
      type: "cloze",
      prompt: "Integrität: Ergänze die fehlenden Begriffe.",
      segments: [
        "Integrität bedeutet, dass eine Nachricht nicht unbemerkt ",
        { slot: "verändert", placeholder: "was?", accepted: ["verändert", "veraendert", "manipuliert", "geändert"] },
        " wurde. Zum Prüfen vergleicht man ",
        { slot: "Hashwerte", placeholder: "was?", accepted: ["Hashwerte", "Hashes", "Hash-Werte", "Fingerprints"] },
        "."
      ],
      explanation: "Ein Hashwert allein schützt nur, wenn der Angreifer nicht auch den Vergleichswert austauschen kann. Sonst braucht man zusätzlich eine Signatur."
    },
    {
      id: "kryp-ziel-4",
      type: "cloze",
      prompt: "Alles zusammen: Ergänze die fehlenden Begriffe.",
      segments: [
        "Anna signiert eine Nachricht und verschlüsselt sie für Ben. Die Verschlüsselung sorgt für ",
        { slot: "Geheimhaltung", placeholder: "Ziel", accepted: ["Geheimhaltung", "Vertraulichkeit"] },
        ". Die Signatur sorgt für Authentizität und ",
        { slot: "Integrität", placeholder: "Ziel", accepted: ["Integrität", "Integritaet", "Integritätssicherung", "Unversehrtheit"] },
        "."
      ],
      explanation: "Verschlüsseln allein sagt nicht, von wem die Nachricht kommt, denn Bens öffentlichen Schlüssel kann jeder benutzen. Deshalb braucht man beides."
    },
	{
      type: "match",
      prompt: "Ordne den Zielen und Methoden die passende Erläuterung zu.",
      pairs: [
        { term: "Geheimhaltung", definition: "Nur Berechtigte können den Inhalt einer Nachricht lesen." },
        { term: "Authentifizierung", definition: "Die Identität des Absenders oder Kommunikationspartners wird nachgewiesen." },
        { term: "Integritätssicherung", definition: "Unbemerkte Veränderungen an Daten sollen ausgeschlossen werden." },
        { term: "Chiffre", definition: "Verfahren, das Klartext mithilfe eines Schlüssels in Geheimtext umwandelt und zurück." },
        { term: "Digitale Signatur", definition: "Wird mit dem privaten Schlüssel erzeugt und mit dem öffentlichen geprüft." },
        { term: "Kryptographische Hashfunktion", definition: "Bildet beliebig lange Daten ohne Schlüssel auf einen Prüfwert fester Länge ab." }
      ],
      explanation: "Chiffren dienen der Geheimhaltung, Signaturen der Authentifizierung und Integrität, Hashfunktionen helfen, Änderungen zu erkennen."
    },
    {
      type: "label",
      prompt: "Beschrifte das Schema der digitalen Signatur.",
      image: "signatur.svg",
      alt: "Oben: Nachricht, Feld 1, Hashwert, Signieren mit Schlüssel aus Feld 2, Ergebnis in Feld 3. Unten: Prüfung mit Nachricht, Feld 3 und Schlüssel aus Feld 4.",
      labels: [
        { x: 37.5, y: 26.7, accepted: ["Hashfunktion", "Hash-Funktion", "kryptographische Hashfunktion"] },
        { x: 73.5, y: 8.9, accepted: ["privater Schlüssel", "private key", "geheimer Schlüssel"] },
        { x: 87.5, y: 26.7, accepted: ["Signatur", "digitale Signatur"] },
        { x: 62.5, y: 93.3, accepted: ["öffentlicher Schlüssel", "public key"] }
      ],
      explanation: "Der Absender signiert den Hashwert mit seinem privaten Schlüssel. Der Empfänger prüft mit dem öffentlichen Schlüssel, ob Signatur und Nachricht zusammenpassen."
    },
    {
      type: "list",
      prompt: "Nenne die drei kryptographischen Ziele: Was soll geschützt bzw. nachgewiesen werden?",
      answers: [
        ["Geheimhaltung", "Vertraulichkeit"],
        ["Authentifizierung", "Authentizität", "Authentifikation"],
        ["Integritätssicherung", "Integrität"]
      ],
      explanation: "Geheimhaltung erreicht man durch Chiffren. Authentizität und Integrität sichern Signaturen. Ein Hashwert allein schützt die Integrität nur, wenn er selbst nicht unbemerkt ausgetauscht werden kann."
    },
	{
      type: "match",
      prompt: "Ordne den Zielen und Methoden die passende Erläuterung zu.",
      pairs: [
        { term: "Geheimhaltung", definition: "Nur Berechtigte können den Inhalt einer Nachricht lesen." },
        { term: "Authentifizierung", definition: "Die Identität des Absenders oder Kommunikationspartners wird nachgewiesen." },
        { term: "Integritätssicherung", definition: "Unbemerkte Veränderungen an Daten sollen ausgeschlossen werden." },
        { term: "Chiffre", definition: "Verfahren, das Klartext mithilfe eines Schlüssels in Geheimtext umwandelt und zurück." },
        { term: "Digitale Signatur", definition: "Wird mit dem privaten Schlüssel erzeugt und mit dem öffentlichen geprüft." },
        { term: "Kryptographische Hashfunktion", definition: "Bildet beliebig lange Daten ohne Schlüssel auf einen Prüfwert fester Länge ab." }
      ],
      explanation: "Chiffren dienen der Geheimhaltung, Signaturen der Authentifizierung und Integrität, Hashfunktionen helfen, Änderungen zu erkennen."
    },
    {
      type: "label",
      prompt: "Beschrifte das Schema der digitalen Signatur.",
      image: "signatur.svg",
      alt: "Oben: Nachricht, Feld 1, Hashwert, Signieren mit Schlüssel aus Feld 2, Ergebnis in Feld 3. Unten: Prüfung mit Nachricht, Feld 3 und Schlüssel aus Feld 4.",
      labels: [
        { x: 37.5, y: 26.7, accepted: ["Hashfunktion", "Hash-Funktion", "kryptographische Hashfunktion"] },
        { x: 73.5, y: 8.9, accepted: ["privater Schlüssel", "private key", "geheimer Schlüssel"] },
        { x: 87.5, y: 26.7, accepted: ["Signatur", "digitale Signatur"] },
        { x: 62.5, y: 93.3, accepted: ["öffentlicher Schlüssel", "public key"] }
      ],
      explanation: "Der Absender signiert den Hashwert mit seinem privaten Schlüssel. Der Empfänger prüft mit dem öffentlichen Schlüssel, ob Signatur und Nachricht zusammenpassen."
    },
    {
      type: "list",
      prompt: "Nenne die drei kryptographischen Ziele: Was soll geschützt bzw. nachgewiesen werden?",
      answers: [
        ["Geheimhaltung", "Vertraulichkeit"],
        ["Authentifizierung", "Authentizität", "Authentifikation"],
        ["Integritätssicherung", "Integrität"]
      ],
      explanation: "Geheimhaltung erreicht man durch Chiffren. Authentizität und Integrität sichern Signaturen. Ein Hashwert allein schützt die Integrität nur, wenn er selbst nicht unbemerkt ausgetauscht werden kann."
    }
  ]
});
