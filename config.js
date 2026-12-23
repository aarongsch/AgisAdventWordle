/* ==========================================================================
   EINSTELLUNGEN FÜR DEN ADVENTSKALENDER
   In dieser Datei stehen alle Inhalte, die du selbst anpassen kannst.
   Die Spiellogik steht in script.js und muss dafür nicht geändert werden.
   ========================================================================== */


/* --------------------------------------------------------------------------
   TAGE: Wort, Startnachricht und (optional) Begrüßungs-Dialog pro Tag
   - Die Zahl links ist der Tag. Sie dient nur der Übersicht und als Name des
     Speicherplatzes für den Spielstand (nach dem ersten Spielen nicht mehr ändern,
     sonst ist der gespeicherte Spielstand dieses Tages weg).
   - code:  Der Code im Link bzw. QR-Code (z. B. ".../?t=vv5wqhmw"). Nur Buchstaben
            und Ziffern, jeder Code darf nur einmal vorkommen. NACH DEM DRUCKEN
            DER QR-CODES NIE MEHR ÄNDERN, sonst führt der QR-Code ins Leere.
            Neuen Code erzeugen (Browser-Console): Math.random().toString(36).slice(2, 10)
   - word:  Das Lösungswort. Genau 5 Buchstaben, in GROSSBUCHSTABEN.
   - start: Die Nachricht, die beim Öffnen des Wordles im Popup steht.
            Maximal 2 Zeilen auf dem Handy, also ca. 60 Zeichen.
   - intro: OPTIONAL. Text für ein Dialogfenster, das beim Öffnen des Wordles
            erscheint (nur solange an dem Tag noch kein Versuch gemacht wurde).
            Darf länger sein. Fehlen "intro" UND "introImage", gibt es an dem Tag
            keinen Dialog.
            Eigene Zeilenumbrüche mit \n, eine Leerzeile mit \n\n
            (z. B. "Hallo!\nSchön, dass du da bist."). Das funktioniert in
            den Dialogen und auch in allen Popup-Nachrichten oben. Im Popup ist
            aber nur Platz für 2 Zeilen: Mit \n muss jede Hälfte in EINE Zeile
            passen (ca. 30 Zeichen), sonst entsteht eine 3. Zeile.
   - introImage: OPTIONAL. Bild/Sticker/GIF im Begrüßungs-Dialog, über dem Text.
            Pfad zur Datei im Ordner img, z. B. "img/santa.gif".
            Der Dialog öffnet sich auch, wenn es nur ein Bild und keinen
            "intro"-Text gibt (dann nur Bild und Button).
            Dateinamen nur klein, ohne Leerzeichen und Umlaute: GitHub Pages
            unterscheidet Groß-/Kleinschreibung, der Mac nicht. Falsch
            geschrieben funktioniert es nur lokal, nicht auf dem Handy.
            Dateien möglichst unter 1-2 MB, da sie übers Handynetz geladen werden.
   - Nur Tage, die hier stehen, haben ein Wordle. Ein neuer Tag braucht
     nur eine neue Zeile (Komma am Zeilenende nicht vergessen).
   - PLATZHALTER: Tage mit "(Platzhalter, keine Karte)" haben schon einen Code,
     ihre QR-Karte kommt aber (noch) nicht ins Türchen. So kann man später
     ein Wordle daraus machen, ohne neu drucken zu müssen: einfach Wort und
     Texte anpassen, den Kommentar entfernen und die Karte ins Türchen legen.
     Auch Platzhalter brauchen ein echtes Wort, denn alle Lösungswörter
     gelten automatisch als gültige Eingabe.
   - Wird das Wort eines Tages geändert, startet der gespeicherte Spielstand
     dieses Tages neu.
   -------------------------------------------------------------------------- */
const DAYS = {
    1:  { code: "e3zclnwg", word: "DECOR", start: "Door number 1, let's gooo!", intro:"Oh? Ho-Ho-Ho 🎅🏼 What's this? 🎁\nIt seems to be your very own\n✨ Christmas Wordle ✨\n\nBehind every door awaits a new Wordle, and maybe some doors even hint at something else, you should check the box 👀\n\nMerry Christmas Ági and enjoyyy! 🎄❤️" }, // Christmas Deko
    2:  { code: "vv5wqhmw", word: "SLEDS", start: "First Wordle in Morocco.\nI bet today's word would be fun there!", introImage: "img/guten-morgen-sonnenschein.gif" },
    3:  { code: "nph27ccs", word: "SNOWY", start: "Maybe this word doesn't really fit today..." },
    4:  { code: "xk9zr8yv", word: "ANGEL", start: "I wonder how many people solved a Wordle in the Sahra before? Maybe you're the first!" },
    5:  { code: "80qexlj4", word: "PAINT", start: "Türchen Nummer 5...\nOops, my german slipped out again.", intro: "Today I have a little something for you!\nMaybe today's word is a clue? 🔍\nCheck the box when you get home 🎁" }, // Fenster Stift
    6:  { code: "7g8j2b3d", word: "FRAME", start: "🕵🏻‍♀️" }, // Pictures
    7:  { code: "7h5qbhqx", word: "ELVES", start: "Blutti Frutti", introImage: "img/blutti-frutti.gif" },
    8:  { code: "qj4m2p1l", word: "FEAST", start: "Number 8, my favorite 🙌🏼" },
    9:  { code: "kz3f8v5n", word: "MOVIE", start: "Guten Morgen Sonnenschein! ☀️", intro: "Today's thingy is not in the box.\nI bet you can still guess what it is, after you have the word...", introImage: "img/aaron-thumbs-up.webp" }, // Movie Tickets
    10: { code: "w66sqmcl", word: "BELLS", start: "Sorry in advance 😶‍🌫️", intro: "I like your... 🌚" },
    11: { code: "wf7t3n4s", word: "SANTA", start: "🫪", introImage: "img/aaron-insane.webp" },
    12: { code: "bq5v8k2m", word: "DEERS", start: "Gooood morning Ági 🌞", intro: "Oh deer, day 12 already? Half way to Christmas 🎄🎁" }, // Little Reindeer
    13: { code: "vdkkxsfs", word: "GIFTS", start: "Jó reggelt :)" },
    14: { code: "dr8u5v2c", word: "STICK", start: "...", intro: "Is there anything in the box?\nGo check after solving!" }, // Stickers
    15: { code: "xj2k9b7m", word: "JOLLY", start: "Have a holly jolly Christmas!\nxoxo, Gossip Girl" },
    16: { code: "2jldpus6", word: "NAILS", start: "You go girl! 💅🏼", intro: "Another clue!\nWhat could be in the box today?! 👀" }, // Nailpolish
    17: { code: "yq3v8n5k", word: "CANDY", start: "Isn't Christmas just the sweetest time of the year?!" },
    18: { code: "p8v3n6s4", word: "MYRRH", start: "🤔" }, // Hard Word
    19: { code: "5hkfkmq7", word: "SOLVE", start: "And for the lady?\nSomething for the long road, perhaps?", intro: "Riddle me this..." }, // Sudoku
    20: { code: "pm6y9k4x", word: "HEART", start: "🫶🏼" },
    21: { code: "h7k2v5n8", word: "SCENT", start: "Don't you love the smell of Christmas?" },
    22: { code: "zyv6i1da", word: "MISTY", start: "..." },
    23: { code: "r5n8k2v3", word: "FLUFF", start: "Door 23 🥹" },
    24: { code: "6e6yanjd", word: "MERRY", start: "Merry Christmas Ági 🎄❤️", intro: "🫶🏼 I hope you enjoyed your Christmas Wordle, Ági 🫶🏼" },
};


/* --------------------------------------------------------------------------
   BEGRÜSSUNGS-DIALOG: Beschriftung des Buttons, der den Dialog schließt.
   Gilt für alle Tage, die oben in DAYS ein "intro" haben.
   -------------------------------------------------------------------------- */
const INTRO_BUTTON = "Let's go!";


/* --------------------------------------------------------------------------
   BEGRÜSSUNGS-DIALOG MIT BILD: Hat ein Tag ein "introImage", ist der Button
   zuerst gesperrt (halb durchsichtig), damit der Dialog nicht weggetippt wird,
   bevor das Bild/GIF erscheint. Er wird freigegeben, sobald das Bild geladen
   ist, spätestens aber nach dieser Wartezeit (falls das Handynetz langsam ist).
   - In Millisekunden: 1000 = 1 Sekunde.
   - Tage ohne Bild: Button sofort klickbar.
   -------------------------------------------------------------------------- */
const INTRO_BUTTON_MAX_WAIT = 2000;


/* --------------------------------------------------------------------------
   AUFMUNTERUNGEN: Nach jedem Versuch (außer bei Sieg/Niederlage) wird
   zufällig eine dieser Nachrichten im Popup angezeigt.
   - Maximal 2 Zeilen auf dem Handy, also ca. 60 Zeichen pro Nachricht.
   - Mindestens 2 Nachrichten eintragen, damit sich nichts direkt wiederholt.
   - Jede Nachricht in Anführungszeichen, mit Komma dahinter.
   -------------------------------------------------------------------------- */
const ENCOURAGEMENTS = [
    "Doing amazing sweetie!",
    "You can do it!",
    "Keep going!",
];


/* --------------------------------------------------------------------------
   SIEGESNACHRICHTEN: Werden angezeigt, wenn das Wort erraten wurde.
   Welche Nachricht kommt, hängt davon ab, im wievielten Versuch es geklappt hat.
   - Reihenfolge nicht ändern: 1. Eintrag = im 1. Versuch gelöst,
     2. Eintrag = im 2. Versuch gelöst, ... 7. Eintrag = im Bonusversuch gelöst.
   - Es müssen genau 7 Nachrichten sein (6 normale Versuche + Bonusversuch).
   - Maximal 2 Zeilen auf dem Handy, also ca. 60 Zeichen pro Nachricht.
   -------------------------------------------------------------------------- */
const WIN_MESSAGES = [
    "So you got it in 1, huh?\nHOWWWWW?!", // im 1. Versuch gelöst
    "Only 2 guesses?\nI KNEW YOU'RE A WITCH AND NOW I HAVE PROOF!", // im 2. Versuch gelöst
    "Okay smartypants, only 3 guesses...\nAre you some kind of genius?!", // im 3. Versuch gelöst
    "Solid work Ági, only 4 guesses!", // im 4. Versuch gelöst
    "I feel like you could have gotten that quicker.\nBut still pretty good!", // im 5. Versuch gelöst
    "Pheww, close call!\nBut you got there in the end 🙌🏼", // im 6. Versuch gelöst
    "So you got the word after all...\nBut who really wn today? (Me, I won... 🌚)", // im Bonusversuch (7.) gelöst
];


/* --------------------------------------------------------------------------
   LETZTER VERSUCH: Wird nach dem 5. Fehlversuch angezeigt, also bevor der
   6. Versuch beginnt (der scheinbar letzte, vom Bonusversuch weiß sie nichts).
   - Maximal 2 Zeilen auf dem Handy, also ca. 60 Zeichen.
   -------------------------------------------------------------------------- */
const LAST_TRY_MESSAGE = "OH-OH, last chance Ági!";


/* --------------------------------------------------------------------------
   BONUSVERSUCH: Nach dem 6. Fehlversuch öffnet sich ein Dialogfenster.
   Beide Buttons tun absichtlich dasselbe: Dialog schließen und die
   versteckte 7. Zeile für den Bonusversuch einblenden.
   - popup:   Nachricht im normalen Popup oben (wo auch die Aufmunterungen
              stehen). Erscheint nach dem 6. Fehlversuch und bleibt während
              und nach dem Dialog stehen. Max. ca. 60 Zeichen.
   - dialog:  Text im Dialogfenster. Darf etwas länger sein.
   - button1: Beschriftung des linken Buttons.
   - button2: Beschriftung des rechten Buttons.
   - image:   OPTIONAL. Bild/Sticker/GIF im Dialog, über dem Text (Pfad wie
              bei introImage, z. B. "img/sad-santa.gif"). Leer lassen ("")
              oder die Zeile löschen = kein Bild.
   - delay:  Wartezeit nach dem Aufdecken des 6. Fehlversuchs, bis sich der Dialog öffnet.
              In Millisekunden: 1000 = 1 Sekunde. Solange ist keine Eingabe möglich.
   -------------------------------------------------------------------------- */
const BONUS = {
    popup:   "Oouuar nouaar, it's over! OR IS IT?!",
    dialog:  "Well, well, well. What do we have here? 🤔\nSomeone didn't get today's word...\n\nWould you like a Bonus Guess?\nIt comes at a price though...\nOnly 100 hugs (and some kisses 🌚).\n\n Sooo, will you take the deal? :)",
    button1: "Yes",
    button2: "YESSS!",
    image:   "img/aaron-insane.webp", // optional, leer lassen = kein Bild
    delay:   2000,
};


/* --------------------------------------------------------------------------
   NIEDERLAGE: Wird angezeigt, wenn auch der Bonusversuch (7.) fehlschlägt.
   - {WORD} wird automatisch durch das Lösungswort ersetzt. Du kannst es an
     jede Stelle im Satz schreiben (oder weglassen, dann fehlt das Wort).
   - Maximal 2 Zeilen auf dem Handy, also ca. 60 Zeichen (inkl. Wort).
   -------------------------------------------------------------------------- */
const LOSS_MESSAGE = "Oopsie, the word was {WORD}.";


/* --------------------------------------------------------------------------
   UNGÜLTIGER LINK: Wird im Popup angezeigt, wenn der Link keinen oder einen
   unbekannten Code enthält (z. B. abgetippt, verändert oder ohne "?t=...").
   Spielfeld und Tastatur werden dann ausgeblendet.
   - Maximal 2 Zeilen auf dem Handy, also ca. 60 Zeichen.
   -------------------------------------------------------------------------- */
const INVALID_LINK_MESSAGE = "Hmm, something is wrong…\nI'll have my best Elves working on it asap!";


/* --------------------------------------------------------------------------
   UNBEKANNTES WORT: Wird im Popup angezeigt, wenn das eingegebene Wort nicht
   in der Wortliste (words.js) steht. Der Versuch zählt dann nicht.
   - Maximal 2 Zeilen auf dem Handy, also ca. 60 Zeichen.
   -------------------------------------------------------------------------- */
const NOT_IN_LIST_MESSAGE = "Come on Ági, that's not a real word.";


/* --------------------------------------------------------------------------
   KONFETTI: Fliegt über den Bildschirm, wenn das Wort erraten wurde
   (direkt nach dem Aufdecken, gleichzeitig mit den hüpfenden Kacheln).
   Kommt nur beim Gewinnen selbst, nicht beim erneuten Öffnen eines schon
   gelösten Tages.
   - colors: Farben der Konfetti-Stücke als Hex-Farbcodes in Anführungszeichen,
             beliebig viele, mit Komma getrennt.
   - amount: Anzahl der Konfetti-Stücke. Mehr = dichter, aber auf älteren
             Handys evtl. ruckelig. Sinnvoll: ca. 100 bis 300.
   -------------------------------------------------------------------------- */
const CONFETTI = {
    colors: ["#e5c158", "#538d4e", "#c0392b", "#ffffff"], // Gold, Grün, Rot, Weiß
    amount: 150,                                           // Anzahl der Konfetti-Stücke
};


/* --------------------------------------------------------------------------
   PUSH-BENACHRICHTIGUNGEN: Schickt mir über ntfy.sh eine Nachricht aufs
   Handy (App "ntfy", dort das Topic abonnieren), wenn sie
   - den ersten Versuch eines Tages abschickt,
   - gewinnt (mit Anzahl der Versuche) oder verliert.
   Beim Neuladen eines schon gespielten Tages kommt keine Nachricht.
   - enabled: true = an, false = aus. BEIM EIGENEN TESTEN AUF false STELLEN,
              sonst löst jeder Test eine Nachricht aus. Vor dem 1.12. wieder
              auf true stellen (steht auch in TODO.md).
   - topic:   Name des Kanals in der ntfy-App. Nur Buchstaben, Ziffern, - und _.
              Wer den Namen kennt, kann mitlesen, also schwer erratbar wählen
              und nichts Privates in die Nachrichten schreiben.
   -------------------------------------------------------------------------- */
const NOTIFY = {
    enabled: true,                    // false = keine Benachrichtigungen (z. B. beim eigenen Testen)
    topic:   "agis-advent-wordle-g5zm2i3i7j",  // dein Topic aus der ntfy-App
};


/* --------------------------------------------------------------------------
   KALENDER-SEITE (calendar.html): Adventskalender mit allen 24 Türen.
   Gespielte Türen sind offen und führen zum Wordle des Tages, die anderen
   bleiben zu.
   - start:         Nachricht oben im Popup beim Öffnen des Kalenders.
                    Max. ca. 60 Zeichen.
   - closedMessage: Nachricht beim Antippen einer noch nicht gespielten Tür.
                    Max. ca. 60 Zeichen.
   - order:         Reihenfolge der Türen, zeilenweise von links oben nach
                    rechts unten, 4 Türen pro Zeile. Jeder Tag genau einmal.
                    Z. B. so anordnen wie im echten Kalender.
   -------------------------------------------------------------------------- */
const CALENDAR = {
    start: "✨ Your Christmas Wordles so far ✨",                     // Nachricht oben im Popup
    closedMessage: "Patience, Ági! This door isn't open yet 🎁",   // Beim Antippen einer geschlossenen Tür
    order: [7, 15, 2, 21, 11, 4, 18, 9, 23, 1, 13, 6, 20, 16, 3, 10, 24, 8, 12, 19, 5, 22, 14, 17], // Reihenfolge der Türen
};
