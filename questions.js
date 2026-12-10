const topics = {
  "harmonik": {
    "title": "Jazzharmonik",
    "description": "Blues, Rhythm Changes und Pentatonik"
  },
  "voicings": {
    "title": "Voicings & Stimmführung",
    "description": "Guide Tones, Drop 2 und Partituranalyse"
  },
  "form": {
    "title": "Form & Dramaturgie",
    "description": "Von Intro und Pre-Chorus bis Shout und Coda"
  },
  "groove": {
    "title": "Groove & Rhythmusgruppe",
    "description": "Swing, Bossa, Funk und Rhythm-Section-Chart"
  },
  "blaeser": {
    "title": "Bläsersatz & Big Band",
    "description": "Klingende Tonhöhe, Sektionen und Backgrounds"
  },
  "compas": {
    "title": "Latin & Flamenco",
    "description": "Clave, Montuno, Palmas und Tanzsignale"
  },
  "produktion": {
    "title": "Arrangement & Produktion",
    "description": "Pocket Theory und Every Morning Fine"
  },
  "werkstatt": {
    "title": "Arrangement-Werkstatt",
    "description": "Spätlicht, Hinterzimmer und Scaler 3"
  }
};

const questions = [
  {
    "id": "q01",
    "topic": "harmonik",
    "prompt": "Welches Symbol bezeichnet einen C-Dur-Dreiklang mit hinzugefügtem D und ohne Septime?",
    "options": [
      "Cadd9",
      "C9",
      "Cmaj9",
      "C6"
    ],
    "answer": 0,
    "explanation": "Bei add9 wird die None zur Dreiklangsbasis hinzugefügt. C9 hat B♭, Cmaj9 hat H als Septime.",
    "source": "15.10. · Jazzakkorde – Grundbegriffe"
  },
  {
    "id": "q02",
    "topic": "harmonik",
    "prompt": "Was legt das Akkordsymbol A/C♯ fest?",
    "options": [
      "A-Dur mit C♯ im Bass",
      "C♯-Moll mit A im Bass",
      "A-Dur mit C♯ in der Oberstimme",
      "A-Dur im Wechsel mit C♯-Dur"
    ],
    "answer": 0,
    "explanation": "Bei einem Slash-Akkord steht rechts vom Schrägstrich der Basston.",
    "source": "15.10. · Jazzakkorde – Grundbegriffe / 05.11. · Pop-Beispiel"
  },
  {
    "id": "q03",
    "topic": "harmonik",
    "prompt": "Welche Funktion hat F9 in dieser Wendung?",
    "options": [
      "Dominante zur IV. Stufe B♭",
      "Prädominante zu Cm9",
      "Dominante zur I. Stufe F",
      "Tonika von B♭-Dur"
    ],
    "answer": 0,
    "explanation": "Cm9–F9 bereitet als II–V die IV. Stufe vor. F9 kann im selben Blues auch das tonale Zentrum F tragen.",
    "source": "15.10. · Funk in Five – Harmonik",
    "context": [
      "F-Blues, T. 4–5: Cm9 – F9 → B♭9. B♭ ist die IV. Stufe bezogen auf F."
    ]
  },
  {
    "id": "q04",
    "topic": "harmonik",
    "prompt": "Wie lang ist der Tag, und auf welchem Takt beginnt er?",
    "options": [
      "8 Takte, ab Takt 25",
      "8 Takte, ab Takt 24",
      "12 Takte, ab Takt 21",
      "4 Takte, ab Takt 29"
    ],
    "answer": 0,
    "explanation": "Nach 12 + 12 = 24 Takten bleiben 8 Takte übrig. Der Tag beginnt mit Takt 25.",
    "source": "15.10. · Funk in Five – Harmonik",
    "context": [
      "„Funk in Five“ hat 32 Takte. Am Anfang stehen zwei vollständige 12-taktige Bluesdurchläufe. Der Rest bildet den Tag (Schlussanhang)."
    ]
  },
  {
    "id": "q05",
    "topic": "harmonik",
    "prompt": "Welche Dominantkette ergänzt die Bridge der Rhythm Changes in B♭?",
    "options": [
      "D7 – G7 – C7 – F7",
      "B♭7 – E♭7 – A♭7 – D♭7",
      "Gm7 – Cm7 – F7 – B♭maj7",
      "D7 – C7 – G7 – F7"
    ],
    "answer": 0,
    "explanation": "Die Bridge des 32-taktigen AABA-Schemas führt über die Grundtöne D–G–C–F zurück zum A-Teil.",
    "source": "15.10. · Rhythm Changes – Student*innenhandout",
    "context": [
      "Die Bridge beginnt auf D7. Jede weitere Dominante liegt eine Quinte tiefer oder eine Quarte höher. Die letzte führt zurück nach B♭."
    ]
  },
  {
    "id": "q06",
    "topic": "harmonik",
    "prompt": "Welcher zusätzliche Ton macht aus der c-Moll-Pentatonik die übliche c-Moll-Blues-Skala?",
    "options": [
      "Ges (♭5)",
      "Des (♭2)",
      "A (große Sexte)",
      "H (große Septime)"
    ],
    "answer": 0,
    "explanation": "C–Es–F–Ges–G–B umfasst sechs Tonklassen. Ges ergänzt die fünf Töne der Moll-Pentatonik.",
    "source": "Zusatzmaterial · Pentatonik-Vortragsblatt, S. 2"
  },
  {
    "id": "q07",
    "topic": "harmonik",
    "prompt": "Was ändert sich von A1 zur Bridge B?",
    "options": [
      "Das Thema und das Zentrum werden um einen Halbton nach oben versetzt.",
      "Das Thema wechselt bei gleichbleibendem D-Zentrum zur dorischen Fünftonauswahl.",
      "Das Thema kehrt bei unveränderter Tonhöhe in halbem Tempo wieder.",
      "Das Zentrum wechselt von D nach G und das Thema bleibt auf denselben Tönen."
    ],
    "answer": 0,
    "explanation": "Im B-Teil geht das Dm7-Feld nach E♭m7. Die dorische Fünftonauswahl bei gleichbleibendem D-Zentrum gehört zu A2.",
    "source": "Zusatzmaterial · Modal Five – Sprechzettel, Form und Abschnitte",
    "context": [
      "„Modal Five“ · A1: Dm7, Motiv D–F–G–A–C.",
      "B: E♭m7, Motiv E♭–G♭–A♭–B♭–D♭."
    ]
  },
  {
    "id": "q08",
    "topic": "voicings",
    "prompt": "Welche Zuordnung unterscheidet Symbol, Voicing und Funktion korrekt?",
    "options": [
      "Symbol C9 · Klaviervoicing E–B♭–D–G · Dominante zu F",
      "Symbol Fmaj7 · Klaviervoicing E–B♭–D–G · Dominante zu F",
      "Symbol C9 · Klaviervoicing C–E–G–H · Dominante zu F",
      "Symbol C9 · Klaviervoicing E–B♭–D–G · Tonika in F"
    ],
    "answer": 0,
    "explanation": "C9 ist das notierte Symbol. Das Klavier spielt Terz, kleine Septime, None und Quinte. Die Wendung nach Fmaj7 zeigt die Dominantfunktion.",
    "source": "22.10. · Drei Ebenen der Akkordbeschreibung",
    "context": [
      "Ein Bass spielt C. Das Klavier spielt E–B♭–D–G. Über der Stelle steht C9 und im nächsten Takt folgt Fmaj7."
    ]
  },
  {
    "id": "q09",
    "topic": "voicings",
    "prompt": "Welche vier Töne kann das Klavier für C9 spielen, wenn der Bass bereits C übernimmt?",
    "options": [
      "E – B♭ – D – G",
      "E – H – D – G",
      "E♭ – B♭ – D – G",
      "E – B♭ – D♭ – G"
    ],
    "answer": 0,
    "explanation": "Die Töne sind Terz, kleine Septime, None und Quinte von C. Das C kann der Bass übernehmen.",
    "source": "22.10. · Drei Ebenen der Akkordbeschreibung"
  },
  {
    "id": "q10",
    "topic": "voicings",
    "prompt": "Welche beiden Linien führen Terz und Septime in Dm7–G7–Cmaj7 jeweils mit möglichst kleinen Schritten?",
    "options": [
      "F–F–E und C–H–H",
      "F–E–E und C–H–C",
      "F–F–G und C–H–H",
      "F–G–E und C–C–H"
    ],
    "answer": 0,
    "explanation": "F bleibt zunächst liegen und sinkt dann nach E. C sinkt zuerst nach H, das im Cmaj7 liegen bleibt.",
    "source": "22.10. · Jazzakkorde – Voicings / 29.10. · R2 Guide Tones"
  },
  {
    "id": "q11",
    "topic": "voicings",
    "prompt": "Welche Bewegung erzeugt Drop 2 aus einer vierstimmigen engen Lage?",
    "options": [
      "Die zweithöchste Stimme sinkt um eine Oktave.",
      "Die zweittiefste Stimme sinkt um eine Oktave.",
      "Die höchste Stimme sinkt um eine Oktave.",
      "Die zweithöchste Stimme steigt um eine Oktave."
    ],
    "answer": 0,
    "explanation": "Bei Drop 2 wird von oben gezählt. Die bisherige zweithöchste Stimme liegt danach eine Oktave tiefer.",
    "source": "22.10. · Jazzakkorde – Voicings / 29.10. · R3 Drop-Voicings"
  },
  {
    "id": "q12",
    "topic": "voicings",
    "prompt": "Welche zwei Töne sollten unten gleich bleiben, damit wechselnde obere Dreiklänge weiterhin als Farben über C7 hörbar sind?",
    "options": [
      "Die Leittöne E und B♭",
      "Die Leittöne E und H",
      "Die Basstöne C und G♭",
      "Die Erweiterungen D und A"
    ],
    "answer": 0,
    "explanation": "E und B♭ halten die Dominantqualität fest. Der wechselnde Dreiklang färbt die Erweiterungen.",
    "source": "29.10. · R4 Upper Structures"
  },
  {
    "id": "q13",
    "topic": "voicings",
    "prompt": "Wie wechselt der melodische Vordergrund in diesem Ausschnitt?",
    "options": [
      "Von der Klarinette zum Klavier",
      "Vom Klavier zur Klarinette",
      "Vom Kontrabass zur Klarinette",
      "Von der Klarinette zum Kontrabass"
    ],
    "answer": 0,
    "explanation": "Der Vordergrund folgt dem Thema. Ab Takt 25 führt das Klavier, während die Klarinette pausiert.",
    "source": "22.10. · Nocturne nach Mitternacht – Analyse",
    "context": [
      "„Nocturne nach Mitternacht“ · T. 21–24: Klarinette spielt das Thema, Klavier begleitet.",
      "T. 25–28: Das Thema erscheint im Klavier, die Klarinette pausiert."
    ]
  },
  {
    "id": "q14",
    "topic": "voicings",
    "prompt": "Welche beiden Töne zeigen den Wechsel von G9sus4 zu G13?",
    "options": [
      "C als Quarte und H als eintretende Terz",
      "D als Quarte und C als eintretende Terz",
      "H als Quarte und B♭ als eintretende Terz",
      "F als Quarte und E als eintretende Terz"
    ],
    "answer": 0,
    "explanation": "Über G ist C die Vorhaltsquarte. Die Durterz H erscheint im folgenden Takt im Klavier.",
    "source": "22.10. · Wege und Wendungen, T. 12–13",
    "context": [
      "„Wege und Wendungen“ · T. 12: G9sus4. T. 13: G13. Die gesuchte Stimme wechselt von der Quarte zur Durterz über G."
    ]
  },
  {
    "id": "q15",
    "topic": "form",
    "prompt": "Woran erkennt man ein Vamp-Intro?",
    "options": [
      "Eine wiederholte Begleitfigur etabliert den Groove, die Hauptmelodie setzt später ein.",
      "Die letzten vier Takte des Chorus nehmen die Hook vorweg.",
      "Ein frei gespieltes Intro steht über einem Dominantpedal.",
      "Eine abschließende Phrase wird dreimal wiederholt."
    ],
    "answer": 0,
    "explanation": "Das Vamp-Intro beginnt mit einer wiederkehrenden Textur. Hook-Vorwegnahme und Rubato sind zwei weitere Intro-Typen.",
    "source": "29.10. · 01 Intro-Typen"
  },
  {
    "id": "q16",
    "topic": "form",
    "prompt": "Welche Änderung hebt den Chorus durch Textur vom Verse ab?",
    "options": [
      "Zwei Bläserstimmen kommen hinzu, der Bass spielt bewegtere Achtel.",
      "Die Bläser verstummen und der Bass wechselt zu ganzen Noten.",
      "Die Textur bleibt gleich und die Tonart wechselt.",
      "Die Hook wird durch einen freien Rubato-Abschnitt ersetzt."
    ],
    "answer": 0,
    "explanation": "Das Lehrbeispiel verdichtet Besetzung, Comping und rhythmische Bewegung bei derselben Harmonik.",
    "source": "29.10. · 02 Verse-Chorus-Textur",
    "context": [
      "Im Verse spielen Bass und Klavier sparsam, die Bläser pausieren. Die Akkordfolge soll im Chorus gleich bleiben, der Satz aber dichter und bewegter werden."
    ]
  },
  {
    "id": "q17",
    "topic": "form",
    "prompt": "Welche Kombination bereitet den Chorus am besten vor?",
    "options": [
      "Der Bass steigt, und die Auflösung des sus4-Klangs wird bis zum Chorus verzögert.",
      "Der Bass fällt zur Tonika, und die Musik blendet über einem Vamp aus.",
      "Der Bass bleibt liegen, während die Schlussphrase dreimal wiederholt wird.",
      "Der Bass pausiert durchgehend, während die Hook bereits vollständig erklingt."
    ],
    "answer": 0,
    "explanation": "Aufsteigende Basslinie, steigende Lage und verzögerte Auflösung richten den Abschnitt auf den Chorus aus.",
    "source": "29.10. · 03 Pre-Chorus-Spannung",
    "context": [
      "Der Pre-Chorus soll auf den Refrain hinführen. Am Ende des Pre-Chorus liegt ein sus4-Klang, der sich erst beim Formwechsel lösen kann."
    ]
  },
  {
    "id": "q18",
    "topic": "form",
    "prompt": "Auf welcher Zählzeit liegt ein typischer einzelner Snare-Backbeat im Half-Time-Feel eines 4/4-Takts?",
    "options": [
      "Auf 3",
      "Auf 2 und 4",
      "Auf 1 und 3",
      "Auf 4-und"
    ],
    "answer": 0,
    "explanation": "Ein Snare-Akzent auf 3 unterstützt das Half-Time-Gefühl. Tonartwechsel und lange Werte vertiefen den Kontrast.",
    "source": "29.10. · 04 Bridge-Kontrast",
    "context": [
      "Das Vierteltempo bleibt gleich. Der bisherige Backbeat auf 2 und 4 wird zu einem Snare-Akzent pro Takt."
    ]
  },
  {
    "id": "q19",
    "topic": "form",
    "prompt": "Wie setzt du einen Call-and-Response-Background unter einem Solo ein?",
    "options": [
      "Kurze Figuren antworten in den Phrasenlücken des Solos.",
      "Liegende Guide Tones halten während des Solos eine Fläche.",
      "Ein Ostinato wiederholt sich unabhängig von den Solophrasen.",
      "Die Sektion übernimmt die gesamte Sololinie zeitgleich."
    ],
    "answer": 0,
    "explanation": "Der Response-Typ nutzt freie Stellen zum Antworten. Pad und Ostinato sind im Handout eigene Background-Typen.",
    "source": "29.10. · 05 Solo-Backgrounds"
  },
  {
    "id": "q20",
    "topic": "form",
    "prompt": "Welche Kombination setzt einen Shout Chorus als Ensemble-Höhepunkt um?",
    "options": [
      "Hohe Leadlage, vierstimmiger Satz mit gemeinsamem Rhythmus und Drum-Kicks",
      "Tiefe Leadlage, liegende Guide Tones und sehr leise Begleitung",
      "Freies Rubato, Basspedal und ein melodieloser Beginn",
      "Solostimme in tiefer Lage und vereinzelte Antwortfiguren"
    ],
    "answer": 0,
    "explanation": "Der 4-way-close-Satz bündelt die rhythmischen Akzente. Die Drums verstärken sie mit gemeinsamen Kicks.",
    "source": "29.10. · 06 Shout-Chorus"
  },
  {
    "id": "q21",
    "topic": "form",
    "prompt": "Welcher Coda-Typ bringt das Intro-Material wieder?",
    "options": [
      "Rahmenform",
      "Vamp & Fade",
      "Tag Ending",
      "Pre-Chorus"
    ],
    "answer": 0,
    "explanation": "Die Wiederkehr des Anfangsmaterials rahmt das Stück.",
    "source": "29.10. · 07 Coda-Typen"
  },
  {
    "id": "q22",
    "topic": "form",
    "prompt": "Um wie viel wächst der Bläsersatz beim zweiten Chorus?",
    "options": [
      "Er wächst um eine Stimme auf drei.",
      "Er wächst um zwei Stimmen auf vier.",
      "Er bleibt zweistimmig, nur das Register wechselt.",
      "Er wird einstimmig, weil die Bläser unisono spielen."
    ],
    "answer": 0,
    "explanation": "Zwei Stimmen plus eine eigenständige Stimme ergeben einen dreistimmigen Satz. Die zusätzliche Stimme erhöht die Satzdichte.",
    "source": "29.10. · Flussaufwärts – klingende Partitur, T. 17 und 37",
    "context": [
      "„Flussaufwärts“ · T. 17: Trompete und Altsaxophon bilden zwei selbstständige Stimmen.",
      "T. 37: Bei der Wiederkehr der Hook kommt eine selbstständige Tenorsaxophonstimme hinzu."
    ]
  },
  {
    "id": "q23",
    "topic": "groove",
    "prompt": "Welche Kombination kann im Swing einen durchgehenden Viertelpuls tragen, während das Klavier punktuell kommentiert?",
    "options": [
      "Walking Bass und Viertelgitarre",
      "Piano-Comping und Snare-Fills",
      "Synkopierte Gitarre und Haltenoten im Bass",
      "Bläser-Kicks und Klavier-Pads"
    ],
    "answer": 0,
    "explanation": "Walking Bass und Viertelgitarre bilden das Fundament für punktuelles Piano-Comping.",
    "source": "05.11. · Wer trägt den Groove? – Swing"
  },
  {
    "id": "q24",
    "topic": "groove",
    "prompt": "Welche Rollen passen zu einer Bossa-Nova-Begleitung mit gerader Unterteilung?",
    "options": [
      "Synkopierte Gitarrenfigur und Grundton-Quint-Orientierung im Bass",
      "Viertelgitarre und durchgehender Walking Bass",
      "Gitarrenfläche und Bass auf jeder Sechzehntel",
      "Triolische Gitarrenunterteilung und Bass nur auf 2 und 4"
    ],
    "answer": 0,
    "explanation": "Das Modell verwendet eine gerade Unterteilung. Die synkopische Gitarre ergänzt die Bassimpulse.",
    "source": "05.11. · Wer trägt den Groove? – Bossa Nova"
  },
  {
    "id": "q25",
    "topic": "groove",
    "prompt": "Welche harmonische Konstante verbindet diese Akkorde?",
    "options": [
      "Das Basszentrum D",
      "Die Durterz F♯",
      "Die Oberstimme G",
      "Die Dominantfunktion nach G"
    ],
    "answer": 0,
    "explanation": "Das D bleibt als Pedal bzw. Basszentrum erhalten, während die Akkordfarben darüber wechseln.",
    "source": "05.11. · Wer trägt den Groove? – Funk",
    "context": [
      "Funk-Vamp · Dm9 | Dm11 | G13/D | B♭maj7/D. In den ersten beiden Takten spielt der Bass den jeweiligen Akkordgrundton."
    ]
  },
  {
    "id": "q26",
    "topic": "groove",
    "prompt": "Welche Zuordnung passt zu diesen beiden beschriebenen Grooves?",
    "options": [
      "1 House · 2 Jungle",
      "1 Jungle · 2 House",
      "Beide House",
      "Beide Jungle"
    ],
    "answer": 0,
    "explanation": "Die Viertelkick ist hier der Ausgangspunkt für House. Das fragmentierte Breakbeat-Pattern ist das Merkmal des Jungle-Modells.",
    "source": "05.11. · Stilwissen und Formpläne",
    "context": [
      "Groove 1: durchgehende Kick auf 1, 2, 3 und 4.",
      "Groove 2: schnelles, gebrochenes Schlagzeugpattern mit wechselnden Akzenten."
    ]
  },
  {
    "id": "q27",
    "topic": "groove",
    "prompt": "Wie schreibst du diese Anweisung so, dass die Band sie gemeinsam spielen kann?",
    "options": [
      "Kicks rhythmisch notieren, Pausen setzen und den Wiedereinstieg auf der nächsten 1 markieren.",
      "Nur Akkordsymbole und Slashes durchlaufen lassen.",
      "Den letzten Kick als optionalen Cue notieren und sofort wiederholen lassen.",
      "Nur „Fill“ eintragen und die Einsätze mündlich erklären."
    ],
    "answer": 0,
    "explanation": "Ein verbindlicher Ensemble-Kick braucht eine eindeutige Platzierung. Pausen und die nächste 1 machen den Ablauf ablesbar.",
    "source": "05.11. · Wer trägt den Groove? – Rhythm-Section-Chart",
    "context": [
      "Funk-Chart im 4/4-Takt · Gemeinsame kurze Schläge auf 1, 2-und und 4-und. Dazwischen Pausen. Ab der nächsten 1 spielt wieder die reguläre Begleitung."
    ]
  },
  {
    "id": "q28",
    "topic": "groove",
    "prompt": "Welche Aufteilung erfüllt beide Vorgaben?",
    "options": [
      "Das Piano hält die Harmonie, die Gitarre antwortet kurz.",
      "Die Gitarre hält die Harmonie, das Piano antwortet kurz.",
      "Beide spielen durchgehend identische Viertelakkorde.",
      "Beide setzen vollständig aus und überlassen die Harmonie dem Bass."
    ],
    "answer": 0,
    "explanation": "Die Aufgabenverteilung schafft Platz für gesangliche Phrasen. Sie gilt für dieses Arrangement.",
    "source": "05.11. · Wer trägt den Groove? – Funk und Soul",
    "context": [
      "Soul-Begleitung · Der Klavierpart soll die Harmonie über den Takt tragen. Die Gitarre soll der Gesangslinie in ihren Lücken kurz antworten."
    ]
  },
  {
    "id": "q29",
    "topic": "blaeser",
    "prompt": "Welche Besetzung bezeichnet die Saxophon-Kurzform AATTBar?",
    "options": [
      "Zwei Alt-, zwei Tenor- und ein Baritonsaxophon",
      "Ein Alt-, zwei Tenor- und zwei Baritonsaxophone",
      "Zwei Alt-, ein Tenor- und zwei Baritonsaxophone",
      "Zwei Altsaxophone, zwei Trompeten und ein Baritonsaxophon"
    ],
    "answer": 0,
    "explanation": "AATTBar bezeichnet die fünf Saxophonstimmen der behandelten Big-Band-Besetzung.",
    "source": "12.11. · Bläsersatz – Die Bläsergruppen"
  },
  {
    "id": "q30",
    "topic": "blaeser",
    "prompt": "Welcher Ton wird für B♭-Trompete notiert, damit F4 erklingt?",
    "options": [
      "G4",
      "G5",
      "D5",
      "E♭4"
    ],
    "answer": 0,
    "explanation": "Die B♭-Trompete klingt eine große Sekunde tiefer als notiert. G4 klingt als F4.",
    "source": "12.11. · Bläsersatz – Transposition"
  },
  {
    "id": "q31",
    "topic": "blaeser",
    "prompt": "Welcher Ton wird für Tenorsaxophon in B♭ notiert, damit F4 erklingt?",
    "options": [
      "G5",
      "G4",
      "D5",
      "D6"
    ],
    "answer": 0,
    "explanation": "Das Tenorsaxophon klingt eine große None tiefer als notiert.",
    "source": "12.11. · Bläsersatz – Transposition"
  },
  {
    "id": "q32",
    "topic": "blaeser",
    "prompt": "Welche Beschreibung trifft im Big-Band-Satz auf ein Soli zu?",
    "options": [
      "Eine Sektion tritt gemeinsam hervor und harmonisiert oft eine rhythmisch gemeinsame Leadlinie.",
      "Eine einzelne improvisierende Stimme tritt hervor.",
      "Eine Sektion begleitet ein Solo mit leisen Halteklängen.",
      "Die gesamte Band setzt auf einen gemeinsamen Schlussakzent ein."
    ],
    "answer": 0,
    "explanation": "Beim Soli steht eine Gruppe als Einheit im Vordergrund. Ein Background begleitet die Vordergrundstimme.",
    "source": "12.11. · Bläsersatz – Solo, Soli und Background"
  },
  {
    "id": "q33",
    "topic": "blaeser",
    "prompt": "Auf welcher Zählzeit antworten die Saxophone zum ersten Mal?",
    "options": [
      "Auf Zählzeit 2.",
      "Auf 1-und.",
      "Auf Zählzeit 3.",
      "Auf 2-und."
    ],
    "answer": 0,
    "explanation": "Die Viertelpause füllt den ersten Schlag. Der erste Einsatz auf 2 lässt der Solostimme auf der 1 Raum.",
    "source": "12.11. · Leise Antwort, T. 1",
    "context": [
      "„Leise Antwort“ · 4/4-Takt. Die Saxophone beginnen mit einer Viertelpause. Direkt danach folgt ihr erster gemeinsamer Einsatz."
    ]
  },
  {
    "id": "q34",
    "topic": "blaeser",
    "prompt": "Welche beiden Töne sind Terz und kleine Septime von F7?",
    "options": [
      "A und E♭",
      "F und C",
      "A♭ und E♭",
      "A und E"
    ],
    "answer": 0,
    "explanation": "A ist die große Terz und E♭ die kleine Septime von F7.",
    "source": "12.11. · Bläsersatz – Voicing und Stimmführung"
  },
  {
    "id": "q35",
    "topic": "compas",
    "prompt": "Welche Reihenfolge bezeichnet Son-Clave 2–3 über zwei Takte?",
    "options": [
      "Zwei Clave-Schläge im ersten Takt, drei im zweiten",
      "Drei Clave-Schläge im ersten Takt, zwei im zweiten",
      "Je zwei Clave-Schläge in drei Takten",
      "Je drei Clave-Schläge in zwei Takten"
    ],
    "answer": 0,
    "explanation": "Die beiden Zahlen bezeichnen die Reihenfolge der Zweier- und Dreierseite über zwei Takte.",
    "source": "19.11. · Clave und Montuno – Son 2–3"
  },
  {
    "id": "q36",
    "topic": "compas",
    "prompt": "Auf welcher Position liegt der letzte Schlag der Dreierseite?",
    "options": [
      "Auf 4-und",
      "Auf 4",
      "Auf 3-und",
      "Auf 2-und"
    ],
    "answer": 0,
    "explanation": "Eine Achtel nach der 4 ist 4-und. Dort liegt der letzte Schlag der Dreierseite dieser Rumba-Clave.",
    "source": "19.11. · Clave und Montuno – Rumba-Clave 3–2",
    "context": [
      "Rumba-Clave im 4/4-Takt · Die Dreierseite beginnt auf 1, der zweite Schlag liegt auf 2-und. Der dritte liegt genau eine Achtel nach Zählzeit 4."
    ]
  },
  {
    "id": "q37",
    "topic": "compas",
    "prompt": "Wie verteilen sich die sieben Glockenschläge auf die beiden 6/8-Takte?",
    "options": [
      "Takt 1: vier Schläge · Takt 2: drei Schläge",
      "Takt 1: drei Schläge · Takt 2: vier Schläge",
      "Takt 1: fünf Schläge · Takt 2: zwei Schläge",
      "Takt 1: zwei Schläge · Takt 2: fünf Schläge"
    ],
    "answer": 0,
    "explanation": "In Takt 1 erklingt die Glocke auf den Achtelpositionen 1, 3, 5 und 6. In Takt 2 erklingt sie auf 2, 4 und 6.",
    "source": "19.11. · Clave und Montuno – Afro-kubanisches 6/8",
    "context": [
      "Jeder Takt hat sechs Achtelpositionen. Die gefüllten Punkte zeigen, wann die Glocke gespielt wird."
    ],
    "rhythm": [
      [
        true,
        false,
        true,
        false,
        true,
        true
      ],
      [
        false,
        true,
        false,
        true,
        false,
        true
      ]
    ]
  },
  {
    "id": "q38",
    "topic": "compas",
    "prompt": "Auf welchen Zählzeiten klatscht du in dieser Soleá-Übung mit?",
    "options": [
      "3, 6, 8, 10 und 12",
      "1, 3, 5, 7 und 9",
      "2, 4, 6, 8 und 10",
      "3, 6, 9, 11 und 12"
    ],
    "answer": 0,
    "explanation": "Die markierten Zählzeiten sind 3, 6, 8, 10 und 12. Übe erst das Zählen und ergänze dann die Palmas.",
    "source": "19.11. · Flamenco – Vier Palos, Soleá",
    "context": [
      "Zähle von 1 bis 12. Die Punkte stehen für Palmas-Schläge, die Striche für freie Zählzeiten."
    ],
    "rhythm": [
      [
        false,
        false,
        true,
        false,
        false,
        true,
        false,
        true,
        false,
        true,
        false,
        true
      ]
    ]
  },
  {
    "id": "q39",
    "topic": "compas",
    "prompt": "Was ist eine Llamada in diesem Ausschnitt?",
    "options": [
      "Ein rhythmisches Tanzsignal kündigt den Wechsel zur Letra an.",
      "Eine melodische Gitarrenpassage übernimmt den Vordergrund.",
      "Die Fußarbeit bildet die gesamte Escobilla.",
      "Gitarre und Palmas beenden das Arrangement mit dem Cierre."
    ],
    "answer": 0,
    "explanation": "Die tanzende Person gibt das Signal, die Gitarre bestätigt den Zielschlag. In diesem Lehrmodell folgt die gesungene Strophe.",
    "source": "19.11. · Flamenco – Tanzsignale und Begleitung",
    "context": [
      "Die tanzende Person gibt mit einer kurzen rhythmischen Fußfigur ein Zeichen. Das Ensemble reagiert gemeinsam. Danach setzt der gesungene Vers (Letra) ein."
    ]
  },
  {
    "id": "q40",
    "topic": "compas",
    "prompt": "Was verändert sich, wenn Palmas von sordas zu claras wechseln und das Pattern gleich bleibt?",
    "options": [
      "Die Klangfarbe wird heller.",
      "Die rhythmische Platzierung springt ins Contratiempo.",
      "Der Zwölfer-Compás wird zum Viererpuls.",
      "Die Zählung beginnt auf 12."
    ],
    "answer": 0,
    "explanation": "Sordas und claras bezeichnen Klatschklänge. Contratiempo bezeichnet die rhythmische Platzierung.",
    "source": "19.11. · Flamenco – Palmas spielen"
  },
  {
    "id": "q41",
    "topic": "produktion",
    "prompt": "Welche Funktion hat A7alt in der Schleife?",
    "options": [
      "Zwischendominante zur II. Stufe Dm9",
      "Dominante zur Tonika Cmaj9",
      "Prädominante zu G13",
      "Tonika in A-Dur"
    ],
    "answer": 0,
    "explanation": "A7alt führt nach Dm9 zurück und schließt damit die Schleife im C-Dur-Kontext.",
    "source": "26.11. · Pocket Theory, Folie 5",
    "context": [
      "„Pocket Theory“ · Zentrum C-Dur. Dm9 – G13 – Cmaj9 – A7alt, danach zurück zu Dm9."
    ]
  },
  {
    "id": "q42",
    "topic": "produktion",
    "prompt": "Welche Rhodes-Stimme bewegt sich beim Wechsel von Dm9 zu G13?",
    "options": [
      "C4 sinkt einen Halbton nach H3.",
      "F3 sinkt einen Halbton nach E3.",
      "A3 steigt einen Ganzton nach H3.",
      "E4 steigt einen Halbton nach F4."
    ],
    "answer": 0,
    "explanation": "F3, A3, E4 und A4 bleiben liegen. Der einzelne Halbtonschritt C4–H3 führt zur Dominantterz von G13.",
    "source": "26.11. · Pocket Theory, Folien 6 und 8",
    "context": [
      "Dm9: F3 – A3 – C4 – E4 – A4.",
      "G13: F3 – A3 – H3 – E4 – A4. C4 ist das mittlere C."
    ]
  },
  {
    "id": "q43",
    "topic": "produktion",
    "prompt": "Welche Spuren hörst du zuerst zusammen, wenn du den gemeinsamen Groove und die Tonlängen prüfen willst?",
    "options": [
      "Drums und Bass",
      "Rhodes und Pad",
      "Leadstimme und Bläser",
      "Streicher und Leadstimme"
    ],
    "answer": 0,
    "explanation": "Bass und Drums machen gemeinsam hörbar, wie Puls, Einsätze und Tonlängen im rhythmischen Fundament ineinandergreifen.",
    "source": "26.11. · Pocket Theory, Folie 11",
    "context": [
      "Das Projekt enthält Drums, Bass, Rhodes, Gitarre, Pad, Stimmen, Bläser und Streicher."
    ]
  },
  {
    "id": "q44",
    "topic": "produktion",
    "prompt": "Wie bewegt sich der Bass, wenn er auf den Grundtönen dieser drei Akkorde spielt?",
    "options": [
      "D–C♯–C",
      "D–G–C",
      "D–E–C",
      "D–B♭–C"
    ],
    "answer": 0,
    "explanation": "Der Bass sinkt in zwei Halbtonschritten. D9 weckt eine Erwartung Richtung G, der Bass führt chromatisch nach C.",
    "source": "26.11. · Every Morning Fine – Akkordanalyse, S. 1–2",
    "context": [
      "„Every Morning Fine“ · D9 – C♯m9 – Cmaj9."
    ]
  },
  {
    "id": "q45",
    "topic": "produktion",
    "prompt": "Welchen Klang ergeben diese Oberstimmen über dem angegebenen Basston?",
    "options": [
      "Fmaj7 über G im Bass (G13sus)",
      "F7 über G im Bass (G7sus♭13)",
      "Gmaj7 über F im Bass",
      "Dm7 über C im Bass"
    ],
    "answer": 0,
    "explanation": "F–A–C–E bilden Fmaj7. Über G entsprechen sie der kleinen Septime, der None, der Quarte und der Tredezime. Die Terz H fehlt.",
    "source": "26.11. · Every Morning Fine – Akkordanalyse, S. 2",
    "context": [
      "„Every Morning Fine“ · Bass G. Rechte Hand: F–A–C–E. Die vier Töne der rechten Hand bilden einen eigenen Septakkord."
    ]
  },
  {
    "id": "q46",
    "topic": "produktion",
    "prompt": "Welche Aussage über Strophe und Refrain folgt aus dieser Skizze?",
    "options": [
      "Beide verwenden dasselbe achttaktige Schema.",
      "Der Refrain transponiert die Strophe um einen Halbton.",
      "Der Refrain verkürzt das Schema auf vier Takte.",
      "Der Refrain wechselt in ein zwölftaktiges Bluesschema."
    ],
    "answer": 0,
    "explanation": "Die Takte 9–16 und 17–24 verwenden dieselben Changes. Die Formteile können sich trotzdem durch Melodie und Textur unterscheiden.",
    "source": "26.11. · Every Morning Fine – Akkordanalyse, S. 3",
    "context": [
      "Strophe, T. 9–16: Cmaj9 | Cmaj9 | B♭13sus | B♭13sus | D9 | C♯m9 | Cmaj9 | B♭maj9 → G13sus.",
      "Refrain, T. 17–24: Cmaj9 | Cmaj9 | B♭13sus | B♭13sus | D9 | C♯m9 | Cmaj9 | B♭maj9 → G13sus."
    ]
  },
  {
    "id": "q47",
    "topic": "werkstatt",
    "prompt": "Wie spielst du die Snare bei dieser Anweisung?",
    "options": [
      "Leicht hinter dem Beat",
      "Leicht vor dem Beat",
      "Nur auf vorgezogenen Sechzehnteln",
      "Immer gleichzeitig mit dem Bassanschlag"
    ],
    "answer": 0,
    "explanation": "Die Partitur markiert ein laid-back Feel mit einer leicht hinter dem Beat platzierten Snare.",
    "source": "03.12. · Spätlicht – Neo-Soul, Spielanweisung",
    "context": [
      "„Spätlicht“ · Spielanweisung: laid-back. Der Viertelpuls bleibt stabil, der Snare-Backbeat soll entspannt wirken."
    ]
  },
  {
    "id": "q48",
    "topic": "werkstatt",
    "prompt": "Welche Formskizze passt zur Beschreibung?",
    "options": [
      "Intro – A – B – A′",
      "Intro – A – A′ – Coda",
      "A – A – B – A",
      "Intro – B – A – B′"
    ],
    "answer": 0,
    "explanation": "Die Probenmarken zeigen Intro, A, B und anschließend eine variierte Wiederkehr von A.",
    "source": "03.12. · Spätlicht – Soul-Jazz Session, Probenmarken",
    "context": [
      "„Spätlicht“ · Auf die Einleitung folgt ein Thema. Ein neuer Mittelteil kontrastiert damit. Zum Schluss kehrt das erste Thema in veränderter Gestalt zurück."
    ]
  },
  {
    "id": "q49",
    "topic": "werkstatt",
    "prompt": "Welche Rolle spielt F♯°7 in dieser Wendung?",
    "options": [
      "Verminderter Durchgangsakkord",
      "Zwischendominante zur II. Stufe",
      "Subdominante IV13",
      "Tonika I9"
    ],
    "answer": 0,
    "explanation": "Die Partituranmerkung kennzeichnet ♯iv°7 als Durchgang. Die Zwischendominante zur II. Stufe ist dort als V7alt/ii bezeichnet.",
    "source": "03.12. · Hinterzimmer – Rimclick & Stufen, Stufenangaben",
    "context": [
      "„Hinterzimmer“ · In C führt die Basslinie F–F♯–G. Auf F steht F13, auf F♯ der verminderte Akkord F♯°7 (♯iv°7)."
    ]
  },
  {
    "id": "q50",
    "topic": "werkstatt",
    "prompt": "Welche Besetzung kann beide Aufgaben direkt ausführen?",
    "options": [
      "Flöte und Klavier",
      "Vibraphon, Rhodes, Bass und Schlagzeug",
      "Tenorsaxophon, Orgel und Schlagzeug",
      "Trompete und Klavier"
    ],
    "answer": 0,
    "explanation": "Die Flöte übernimmt die Melodie. Das Klavier kann Bass und mehrstimmige Harmonie gleichzeitig spielen.",
    "source": "03.12. · Scaler 3 – Acht Akkorde in c-Moll, Partitur",
    "context": [
      "„Scaler 3“-Beispiel · Die Melodie soll von einer Querflöte gespielt werden. Im zweiten Part sollen eine Person gleichzeitig Basstöne und mehrstimmige Akkorde spielen."
    ]
  }
];
