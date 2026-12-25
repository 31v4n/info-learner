(window.QUIZ_TOPICS = window.QUIZ_TOPICS || []).push({
  id: "vertrauensmodelle",
  title: "Ver­trau­ens­mo­del­le bei di­gi­ta­len Zer­ti­fi­ka­ten",
  items: [
    {
      id: "trust-1",
      type: "quiz",
      prompt: "Ein digitales Zertifikat ist von einer Stelle signiert. Wann hilft dir diese Signatur, dem enthaltenen öffentlichen Schlüssel zu vertrauen?",
      options: ["Immer, weil Signaturen mathematisch nicht zu fälschen sind", "Wenn du dem Aussteller vertraust und seinen echten Schlüssel kennst", "Wenn das Zertifikat verschlüsselt an dich geschickt wurde", "Wenn der Inhaber des Zertifikats es selbst bestätigt"],
      answer: 1,
      explanation: "Das Zertifikat zeigt nur, mit welchem Schlüssel signiert wurde. Ob der Aussteller sorgfältig geprüft hat, ist eine Frage des Vertrauens. Genau das regelt das Vertrauensmodell."
    },
    {
      id: "trust-2",
      type: "quiz",
      prompt: "Im hierarchischen Modell gilt: Wurzel-CA signiert Zwischen-CA, Zwischen-CA signiert das Serverzertifikat. Wie prüft dein Browser das?",
      options: ["Er folgt der Kette bis zu einer Wurzel, die bei ihm schon gespeichert ist", "Er fragt den Server, ob er der Wurzel-CA vertrauen soll", "Er prüft nur die Signatur der Zwischen-CA und hört dort auf", "Er berechnet aus dem Serverzertifikat den privaten Schlüssel der Wurzel"],
      answer: 0,
      explanation: "Das nennt man Zertifikatskette. Das Vertrauen startet beim Wurzelzertifikat, das mit Betriebssystem oder Browser mitgeliefert wird."
    },
    {
      id: "trust-3",
      type: "quiz",
      prompt: "Wurzelzertifikate sind selbstsigniert. Warum vertraut man ihnen trotzdem?",
      options: ["Weil eine Selbstsignatur besonders schwer zu fälschen ist", "Weil sie von der nächsten Zwischen-CA bestätigt werden", "Weil sie vorab im Zertifikatsspeicher als vertrauenswürdig eingetragen sind", "Weil sie nie ablaufen und nicht gesperrt werden können"],
      answer: 2,
      explanation: "Eine Selbstsignatur kann jeder erstellen. Das Vertrauen kommt daher, dass Hersteller von Browser oder Betriebssystem die CA ausgewählt haben (Vertrauensanker)."
    },
    {
      id: "trust-4",
      type: "quiz",
      prompt: "Warum signiert die Wurzel-CA Serverzertifikate meist nicht selbst, sondern nutzt Zwischen-CAs?",
      options: ["Damit der private Wurzelschlüssel offline und gut geschützt bleiben kann", "Damit der Browser keine Wurzelzertifikate mehr braucht", "Damit die Serverzertifikate ohne Signatur gültig sind", "Damit jeder Serverbetreiber selbst zur Wurzel werden kann"],
      answer: 0,
      explanation: "Wird eine Zwischen-CA gehackt, kann man sie sperren. Wäre der Wurzelschlüssel gestohlen, müsste das Vertrauen auf allen Geräten entzogen werden."
    },
    {
      id: "trust-5",
      type: "quiz",
      prompt: "Wer entscheidet im Web of Trust, ob ein öffentlicher Schlüssel als echt gilt?",
      options: ["Eine zentrale Stelle, die alle Ausweise prüft", "Jeder Nutzer selbst, anhand der Bestätigungen von Personen, denen er vertraut", "Der Inhaber des Schlüssels durch seine eigene Signatur", "Automatisch die Mehrheit aller Nutzer im Netz"],
      answer: 1,
      explanation: "Nutzer signieren gegenseitig ihre Schlüssel. Wie viele und welche Bestätigungen einem reichen, entscheidet jeder selbst."
    },
    {
      id: "trust-6",
      type: "quiz",
      prompt: "Anna hat Bens Schlüssel persönlich geprüft und vertraut Ben als Prüfer. Ben hat Claras Schlüssel signiert. Was bedeutet das für Anna?",
      options: ["Sie hat einen Grund, Claras Schlüssel für echt zu halten", "Sie kann nun Claras Nachrichten an Ben entschlüsseln", "Sie weiß sicher, dass Clara eine vertrauenswürdige Person ist", "Sie muss allen Schlüsseln vertrauen, die Clara signiert hat"],
      answer: 0,
      explanation: "Die Signatur bestätigt nur, dass der Schlüssel zu Clara gehört, nicht dass Clara ehrlich ist oder sorgfältig prüft. Vertrauen wird nicht automatisch beliebig weitergegeben."
    },
    {
      id: "trust-7",
      type: "quiz",
      prompt: "Welcher Nachteil trifft besonders auf das Web of Trust zu?",
      options: ["Fällt eine zentrale Stelle aus, ist das ganze System wertlos", "Neue Nutzer ohne Kontakte bekommen schwer Bestätigungen", "Die Nutzer können keine eigenen Schlüsselpaare erzeugen", "Schlüssel können nur gegen Gebühr bestätigt werden"],
      answer: 1,
      explanation: "Wer niemanden kennt, ist schlecht ins Netz eingebunden. Außerdem sieht man an öffentlichen Signaturen, wer wen kennt."
    },
    {
      id: "trust-8",
      type: "quiz",
      prompt: "Welcher Nachteil trifft besonders auf das hierarchische Modell zu?",
      options: ["Jeder Nutzer muss jeden Schlüssel persönlich prüfen", "Eine einzige unzuverlässige CA kann viele Nutzer gefährden", "Es eignet sich nur für sehr kleine Gruppen", "Zertifikate können dabei nicht gesperrt werden"],
      answer: 1,
      explanation: "Jede CA im Zertifikatsspeicher darf in der Regel für beliebige Domains Zertifikate ausstellen. Dafür ist das Modell für Nutzer bequem und funktioniert auch mit Millionen Teilnehmern."
    },
    {
      id: "trust-9",
      type: "quiz",
      prompt: "Ein Server benutzt ein selbstsigniertes Zertifikat und der Browser warnt. Was ist richtig?",
      options: ["Die Verbindung kann nicht verschlüsselt werden", "Niemand Vertrautes bestätigt, dass der Schlüssel zu diesem Server gehört", "Der Server hat keinen privaten Schlüssel", "Das Zertifikat wurde sicher von einem Angreifer erstellt"],
      answer: 1,
      explanation: "Verschlüsseln kann man trotzdem, aber vielleicht mit dem falschen Gegenüber. Im eigenen Testnetz kann so ein Zertifikat okay sein, wenn man den Fingerprint selbst prüft."
    }
  ]
});
