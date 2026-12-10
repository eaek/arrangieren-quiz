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
    "prompt": "Welche Rolle hat F9 in „Funk in Five“, wenn Cm9–F9 nach B♭9 führt?",
    "options": [
      "Dominante zur IV. Stufe B♭",
      "Prädominante zu Cm9",
      "Dominante zur I. Stufe F",
      "Tonika von B♭-Dur"
    ],
    "answer": 0,
    "explanation": "Cm9–F9 bereitet als II–V die IV. Stufe vor. F9 kann im selben Blues auch das tonale Zentrum F tragen.",
    "source": "15.10. · Funk in Five – Harmonik"
  },
  {
    "id": "q04",
    "topic": "harmonik",
    "prompt": "Wie sind die 32 Takte von „Funk in Five“ aufgebaut?",
    "options": [
      "Zwei 12-taktige Bluesdurchläufe und ein achttaktiger Tag",
      "Vier achttaktige AABA-Abschnitte",
      "Drei achttaktige Bluesdurchläufe und eine achttaktige Bridge",
      "Ein 12-taktiger Blues, eine 12-taktige Bridge und ein achttaktiger Tag"
    ],
    "answer": 0,
    "explanation": "Zwei Bluesdurchläufe plus Schlussanhang ergeben 12 + 12 + 8 Takte.",
    "source": "15.10. · Funk in Five – Harmonik"
  },
  {
    "id": "q05",
    "topic": "harmonik",
    "prompt": "Welche Dominantkette steht in der Bridge des Rhythm-Changes-Lehrschemas in B♭?",
    "options": [
      "D7 – G7 – C7 – F7",
      "B♭7 – E♭7 – A♭7 – D♭7",
      "Gm7 – Cm7 – F7 – B♭maj7",
      "D7 – C7 – G7 – F7"
    ],
    "answer": 0,
    "explanation": "Die Bridge des 32-taktigen AABA-Schemas führt über die Grundtöne D–G–C–F zurück zum A-Teil.",
    "source": "15.10. · Rhythm Changes – Student*innenhandout"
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
    "prompt": "Wodurch unterscheidet sich der B-Teil von „Modal Five“ vom ersten A-Teil?",
    "options": [
      "Das Thema und das Zentrum werden um einen Halbton nach oben versetzt.",
      "Das Thema wechselt bei gleichbleibendem D-Zentrum zur dorischen Fünftonauswahl.",
      "Das Thema kehrt bei unveränderter Tonhöhe in halbem Tempo wieder.",
      "Das Zentrum wechselt von D nach G und das Thema bleibt auf denselben Tönen."
    ],
    "answer": 0,
    "explanation": "Im B-Teil geht das Dm7-Feld nach E♭m7. Die dorische Fünftonauswahl bei gleichbleibendem D-Zentrum gehört zu A2.",
    "source": "Zusatzmaterial · Modal Five – Sprechzettel, Form und Abschnitte"
  },
  {
    "id": "q08",
    "topic": "voicings",
    "prompt": "Welche drei Angaben trennt das Blatt „Drei Ebenen“ bei der Akkordbeschreibung?",
    "options": [
      "Akkordsymbol, tatsächlich klingendes Voicing und Funktion",
      "Tonart, Taktart und Tempo",
      "Grundton, Terz und Septime",
      "Basslage, Oberstimme und Instrumentierung"
    ],
    "answer": 0,
    "explanation": "Das Symbol benennt den Klangtyp, das Voicing die konkrete Tonverteilung und die Funktion die Rolle im Verlauf.",
    "source": "22.10. · Drei Ebenen der Akkordbeschreibung"
  },
  {
    "id": "q09",
    "topic": "voicings",
    "prompt": "Welche Töne ergeben im Unterrichtsbeispiel das grundtonlose C9-Voicing?",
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
    "prompt": "Wie verlaufen die beiden Guide-Tone-Linien in Dm7–G7–Cmaj7?",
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
    "prompt": "Was bleibt im Upper-Structure-Beispiel über C7 gleich, wenn der obere Dreiklang wechselt?",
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
    "prompt": "Welches Instrument übernimmt im „Nocturne nach Mitternacht“ ab Takt 25 die Melodie?",
    "options": [
      "Klavier",
      "Klarinette",
      "Kontrabass",
      "Schlagzeug"
    ],
    "answer": 0,
    "explanation": "Mit dem Wechsel zum Klavier verändert sich der melodische Vordergrund der Partitur.",
    "source": "22.10. · Nocturne nach Mitternacht – Analyse"
  },
  {
    "id": "q14",
    "topic": "voicings",
    "prompt": "Welche Töne markieren in „Wege und Wendungen“ den Wechsel von G9sus4 in Takt 12 zu G13 in Takt 13?",
    "options": [
      "C als Quarte und H als eintretende Terz",
      "D als Quarte und C als eintretende Terz",
      "H als Quarte und B♭ als eintretende Terz",
      "F als Quarte und E als eintretende Terz"
    ],
    "answer": 0,
    "explanation": "Über G ist C die Vorhaltsquarte. Die Durterz H erscheint im folgenden Takt im Klavier.",
    "source": "22.10. · Wege und Wendungen, T. 12–13"
  },
  {
    "id": "q15",
    "topic": "form",
    "prompt": "Woran erkennt man im Form-Handout das Vamp-Intro?",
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
    "prompt": "Welche Veränderung hebt den Chorus im Texturbeispiel vom Verse ab, obwohl die Akkorde gleich bleiben?",
    "options": [
      "Zwei Bläserstimmen kommen hinzu, der Bass spielt bewegtere Achtel.",
      "Die Bläser verstummen und der Bass wechselt zu ganzen Noten.",
      "Die Textur bleibt gleich und die Tonart wechselt.",
      "Die Hook wird durch einen freien Rubato-Abschnitt ersetzt."
    ],
    "answer": 0,
    "explanation": "Das Lehrbeispiel verdichtet Besetzung, Comping und rhythmische Bewegung bei derselben Harmonik.",
    "source": "29.10. · 02 Verse-Chorus-Textur"
  },
  {
    "id": "q17",
    "topic": "form",
    "prompt": "Welches Mittel baut im Pre-Chorus-Beispiel Spannung zum Chorus auf?",
    "options": [
      "Der Bass steigt, und die Auflösung des sus4-Klangs wird bis zum Chorus verzögert.",
      "Der Bass fällt zur Tonika, und die Musik blendet über einem Vamp aus.",
      "Der Bass bleibt liegen, während die Schlussphrase dreimal wiederholt wird.",
      "Der Bass pausiert durchgehend, während die Hook bereits vollständig erklingt."
    ],
    "answer": 0,
    "explanation": "Aufsteigende Basslinie, steigende Lage und verzögerte Auflösung richten den Abschnitt auf den Chorus aus.",
    "source": "29.10. · 03 Pre-Chorus-Spannung"
  },
  {
    "id": "q18",
    "topic": "form",
    "prompt": "Wo setzt die Snare im Half-Time-Beispiel der Bridge ein?",
    "options": [
      "Auf 3",
      "Auf 2 und 4",
      "Auf 1 und 3",
      "Auf 4-und"
    ],
    "answer": 0,
    "explanation": "Ein Snare-Akzent auf 3 unterstützt das Half-Time-Gefühl. Tonartwechsel und lange Werte vertiefen den Kontrast.",
    "source": "29.10. · 04 Bridge-Kontrast"
  },
  {
    "id": "q19",
    "topic": "form",
    "prompt": "Wie setzt man den Call-and-Response-Background im Soloteil des Form-Handouts um?",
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
    "prompt": "Welche Kombination macht den Shout Chorus im Modell zum Höhepunkt?",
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
    "prompt": "Was ändert sich in „Flussaufwärts“ vom ersten Chorus ab Takt 17 zum zweiten ab Takt 37?",
    "options": [
      "Der Bläsersatz wächst von zwei auf drei Stimmen.",
      "Der Bläsersatz schrumpft von drei auf zwei Stimmen.",
      "Die Bläser wechseln von einer Stimme ins Unisono mit dem Bass.",
      "Beide Chorusse bleiben für die Bläser tacet."
    ],
    "answer": 0,
    "explanation": "Die zusätzliche Bläserstimme erhöht die Satzdichte bei Wiederkehr der Hook.",
    "source": "29.10. · Flussaufwärts – klingende Partitur, T. 17 und 37"
  },
  {
    "id": "q23",
    "topic": "groove",
    "prompt": "Welche Kombination trägt im Swing-Modell den kontinuierlichen Viertelpuls?",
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
    "prompt": "Wie greifen im Bossa-Nova-Modell Gitarre und Bass ineinander?",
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
    "prompt": "Was bleibt in den ersten vier Takten des Funk-Beispiels bei Dm9, Dm11, G13/D und B♭maj7/D gleich?",
    "options": [
      "Das Basszentrum D",
      "Die Durterz F♯",
      "Die Oberstimme G",
      "Die Dominantfunktion nach G"
    ],
    "answer": 0,
    "explanation": "Das D bleibt als Pedal bzw. Basszentrum erhalten, während die Akkordfarben darüber wechseln.",
    "source": "05.11. · Wer trägt den Groove? – Funk"
  },
  {
    "id": "q26",
    "topic": "groove",
    "prompt": "Welcher Unterschied prägt die House- und Jungle-Lehrmodelle?",
    "options": [
      "House setzt auf die Kick auf allen Vierteln, Jungle auf wechselnde Breakbeat-Akzente.",
      "House setzt auf einen Walking Bass, Jungle auf eine durchgehende Viertelkick.",
      "House setzt auf Swing-Achtel, Jungle auf eine Bassdrum nur auf 1.",
      "Beide verwenden dasselbe Drum-Pattern und unterscheiden sich nur im Tempo."
    ],
    "answer": 0,
    "explanation": "Die Viertelkick stabilisiert House. Im Jungle-Modell prägt die fragmentierte Breakbeat-Figur den Groove.",
    "source": "05.11. · Stilwissen und Formpläne"
  },
  {
    "id": "q27",
    "topic": "groove",
    "prompt": "Wie werden in der Funk-Schreibaufgabe gemeinsame Hits und der Einstieg danach lesbar?",
    "options": [
      "Kicks rhythmisch notieren, Pausen setzen und den Wiedereinstieg auf der nächsten 1 markieren.",
      "Nur Akkordsymbole und Slashes durchlaufen lassen.",
      "Den letzten Kick als optionalen Cue notieren und sofort wiederholen lassen.",
      "Nur „Fill“ eintragen und die Einsätze mündlich erklären."
    ],
    "answer": 0,
    "explanation": "Ein verbindlicher Ensemble-Kick braucht eine eindeutige Platzierung. Pausen und die nächste 1 machen den Ablauf ablesbar.",
    "source": "05.11. · Wer trägt den Groove? – Rhythm-Section-Chart"
  },
  {
    "id": "q28",
    "topic": "groove",
    "prompt": "Wie ergänzt sich Piano und Gitarre im Soul-Beispiel?",
    "options": [
      "Das Piano hält die Harmonie, die Gitarre antwortet kurz.",
      "Die Gitarre hält die Harmonie, das Piano antwortet kurz.",
      "Beide spielen durchgehend identische Viertelakkorde.",
      "Beide setzen vollständig aus und überlassen die Harmonie dem Bass."
    ],
    "answer": 0,
    "explanation": "Die Aufgabenverteilung schafft Platz für gesangliche Phrasen. Sie gilt für dieses Arrangement.",
    "source": "05.11. · Wer trägt den Groove? – Funk und Soul"
  },
  {
    "id": "q29",
    "topic": "blaeser",
    "prompt": "Was bedeutet AATTBar im Bläsersatz-Unterricht?",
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
    "prompt": "Welche Beschreibung trifft auf ein „Soli“ im Vortrag zu?",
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
    "prompt": "Was schafft in Takt 1 von „Leise Antwort“ gleich zu Beginn Platz für das Solo?",
    "options": [
      "Die Saxophone warten bis Zählzeit 2.",
      "Die Saxophone spielen ab Zählzeit 1 eine durchgehende Fläche.",
      "Die Saxophone beginnen mit einer Achtel auf 1-und.",
      "Die Saxophone warten bis Zählzeit 3."
    ],
    "answer": 0,
    "explanation": "Eine Viertelpause geht dem ersten Einsatz voraus. Auf Zählzeit 4 folgt eine kurze Antwort.",
    "source": "12.11. · Leise Antwort, T. 1"
  },
  {
    "id": "q34",
    "topic": "blaeser",
    "prompt": "Welche beiden Töne machen in der F7-Satzübung dessen Dominantqualität besonders gut hörbar?",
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
    "prompt": "Welche Reihenfolge bezeichnet „Son 2–3“ im Lehrmaterial?",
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
    "prompt": "Wo endet im Guaguancó-inspirierten Modell die Dreierseite der Rumba-Clave?",
    "options": [
      "Auf 4-und",
      "Auf 4",
      "Auf 3-und",
      "Auf 2-und"
    ],
    "answer": 0,
    "explanation": "Der dritte Schlag der Dreierseite liegt bei der Rumba-Clave auf der Achtel nach der 4.",
    "source": "19.11. · Clave und Montuno – Rumba-Clave 3–2"
  },
  {
    "id": "q37",
    "topic": "compas",
    "prompt": "Welche Spur führt das rhythmische Muster im afro-kubanischen 6/8-Lehrmodell?",
    "options": [
      "Die Glocke mit sieben Schlägen über zwei Takte",
      "Die Clave mit fünf Schlägen über zwei Takte",
      "Das Klavier mit sieben Schlägen in jedem Takt",
      "Der Bass mit vier geraden Vierteln pro Takt"
    ],
    "answer": 0,
    "explanation": "Die Glocke gibt das Muster vor. Die separate Clave-Spur pausiert in diesem Arrangement.",
    "source": "19.11. · Clave und Montuno – Afro-kubanisches 6/8"
  },
  {
    "id": "q38",
    "topic": "compas",
    "prompt": "Auf welchen Zählzeiten liegen im Soleá-Grundmuster die Palmas?",
    "options": [
      "3, 6, 8, 10 und 12",
      "1, 3, 5, 7 und 9",
      "2, 4, 6, 8 und 10",
      "3, 6, 9, 11 und 12"
    ],
    "answer": 0,
    "explanation": "Die Soleá-Übung zählt ab 1 und markiert fünf Akzente im Zwölfer-Compás.",
    "source": "19.11. · Flamenco – Vier Palos, Soleá"
  },
  {
    "id": "q39",
    "topic": "compas",
    "prompt": "Was signalisiert die Llamada im Flamenco-Lehrmodell?",
    "options": [
      "Ein rhythmisches Tanzsignal kündigt den Wechsel zur Letra an.",
      "Eine melodische Gitarrenpassage übernimmt den Vordergrund.",
      "Die Fußarbeit bildet die gesamte Escobilla.",
      "Gitarre und Palmas beenden das Arrangement mit dem Cierre."
    ],
    "answer": 0,
    "explanation": "Die tanzende Person gibt das Signal, die Gitarre bestätigt den Zielschlag. In diesem Lehrmodell folgt die gesungene Strophe.",
    "source": "19.11. · Flamenco – Tanzsignale und Begleitung"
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
    "prompt": "Welche Funktion hat A7alt in der Schleife Dm9–G13–Cmaj9–A7alt von „Pocket Theory“?",
    "options": [
      "Zwischendominante zur II. Stufe Dm9",
      "Dominante zur Tonika Cmaj9",
      "Prädominante zu G13",
      "Tonika in A-Dur"
    ],
    "answer": 0,
    "explanation": "A7alt führt nach Dm9 zurück und schließt damit die Schleife im C-Dur-Kontext.",
    "source": "26.11. · Pocket Theory, Folie 5"
  },
  {
    "id": "q42",
    "topic": "produktion",
    "prompt": "Was bewegt sich im Rhodes-Voicing von Dm9 zu G13 in „Pocket Theory“?",
    "options": [
      "C4 sinkt einen Halbton nach H3.",
      "F3 sinkt einen Halbton nach E3.",
      "A3 steigt einen Ganzton nach H3.",
      "E4 steigt einen Halbton nach F4."
    ],
    "answer": 0,
    "explanation": "F3, A3, E4 und A4 bleiben liegen. Der einzelne Halbtonschritt C4–H3 führt zur Dominantterz von G13.",
    "source": "26.11. · Pocket Theory, Folien 6 und 8"
  },
  {
    "id": "q43",
    "topic": "produktion",
    "prompt": "Wie beginnt die Logic-Pro-Demonstration in „Pocket Theory“?",
    "options": [
      "Mit Drums und Bass, um Groove, Notenlängen und Timing zu hören.",
      "Mit den Strings, um zuerst das Panorama festzulegen.",
      "Mit Leadstimme und Bläsern, bevor der Groove zu hören ist.",
      "Mit Gitarre und Pad, um die Rhodes-Voicings zu ersetzen."
    ],
    "answer": 0,
    "explanation": "Drums und Bass werden zuerst isoliert. Danach kommen Rhodes, weitere Begleitschichten, melodische Rollen und der Gesamtmix dazu.",
    "source": "26.11. · Pocket Theory, Folie 11"
  },
  {
    "id": "q44",
    "topic": "produktion",
    "prompt": "Welchen Bassweg nimmt „Every Morning Fine“ im Hauptschema über D9–C♯m9–Cmaj9?",
    "options": [
      "D–C♯–C",
      "D–G–C",
      "D–E–C",
      "D–B♭–C"
    ],
    "answer": 0,
    "explanation": "Der Bass sinkt in zwei Halbtonschritten. D9 weckt eine Erwartung Richtung G, der Bass führt chromatisch nach C.",
    "source": "26.11. · Every Morning Fine – Akkordanalyse, S. 1–2"
  },
  {
    "id": "q45",
    "topic": "produktion",
    "prompt": "Welche Oberstruktur verwendet das Voicing-Beispiel für G13sus in „Every Morning Fine“?",
    "options": [
      "Fmaj7 über G im Bass",
      "F7 über G im Bass",
      "Gmaj7 über F im Bass",
      "Dm7 über C im Bass"
    ],
    "answer": 0,
    "explanation": "Über G liegen F–A–C–E. Die Durterz H fehlt im beschriebenen Sus-Klang.",
    "source": "26.11. · Every Morning Fine – Akkordanalyse, S. 2"
  },
  {
    "id": "q46",
    "topic": "produktion",
    "prompt": "Wie unterscheiden sich die Akkordschemata von Strophe und Refrain in der Vortragsanalyse von „Every Morning Fine“?",
    "options": [
      "Beide verwenden dasselbe achttaktige Schema.",
      "Der Refrain transponiert die Strophe um einen Halbton.",
      "Der Refrain verkürzt das Schema auf vier Takte.",
      "Der Refrain wechselt in ein zwölftaktiges Bluesschema."
    ],
    "answer": 0,
    "explanation": "Die Takte 9–16 und 17–24 verwenden dieselben Changes. Die Formteile können sich trotzdem durch Melodie und Textur unterscheiden.",
    "source": "26.11. · Every Morning Fine – Akkordanalyse, S. 3"
  },
  {
    "id": "q47",
    "topic": "werkstatt",
    "prompt": "Wie soll die Snare laut Spielanweisung in „Spätlicht“ phrasiert werden?",
    "options": [
      "Leicht hinter dem Beat",
      "Leicht vor dem Beat",
      "Nur auf vorgezogenen Sechzehnteln",
      "Immer gleichzeitig mit dem Bassanschlag"
    ],
    "answer": 0,
    "explanation": "Die Partitur markiert ein laid-back Feel mit einer leicht hinter dem Beat platzierten Snare.",
    "source": "03.12. · Spätlicht – Neo-Soul, Spielanweisung"
  },
  {
    "id": "q48",
    "topic": "werkstatt",
    "prompt": "Welche Formfolge ist in der „Spätlicht – Soul-Jazz Session“-Partitur markiert?",
    "options": [
      "Intro – A – B – A′",
      "Intro – A – A′ – Coda",
      "A – A – B – A",
      "Intro – B – A – B′"
    ],
    "answer": 0,
    "explanation": "Die Probenmarken zeigen Intro, A, B und anschließend eine variierte Wiederkehr von A.",
    "source": "03.12. · Spätlicht – Soul-Jazz Session, Probenmarken"
  },
  {
    "id": "q49",
    "topic": "werkstatt",
    "prompt": "Welche Funktion steht in „Hinterzimmer – Rimclick & Stufen“ beim ♯iv°7?",
    "options": [
      "Verminderter Durchgangsakkord",
      "Zwischendominante zur II. Stufe",
      "Subdominante IV13",
      "Tonika I9"
    ],
    "answer": 0,
    "explanation": "Die Partituranmerkung kennzeichnet ♯iv°7 als Durchgang. Die Zwischendominante zur II. Stufe ist dort als V7alt/ii bezeichnet.",
    "source": "03.12. · Hinterzimmer – Rimclick & Stufen, Stufenangaben"
  },
  {
    "id": "q50",
    "topic": "werkstatt",
    "prompt": "Für welche Besetzung ist das „Scaler 3“-Beispiel mit acht Akkorden in c-Moll gesetzt?",
    "options": [
      "Flöte und Klavier",
      "Vibraphon, Rhodes, Bass und Schlagzeug",
      "Tenorsaxophon, Orgel und Schlagzeug",
      "Trompete und Klavier"
    ],
    "answer": 0,
    "explanation": "Die Partitur führt eine Flöten- und eine Klavierstimme. Die Probenmarken gliedern sie in A, A′ und Coda.",
    "source": "03.12. · Scaler 3 – Acht Akkorde in c-Moll, Partitur"
  }
];
