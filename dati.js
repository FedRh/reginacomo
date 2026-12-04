/*
  DATI DEL SITO – Bar Regina
  Modifica qui orari, menu, contatti e recensioni.
  Il resto del sito (index.html) legge da questo file: non serve toccare altro.

  Regole:
  - Lascia le virgolette "" intorno ai testi.
  - Una virgola alla fine di ogni riga dentro le liste.
  - Prezzo: scrivi "" se non è ancora deciso, sul sito apparirà "—".
  - Foto: metti il file nella cartella foto/ e scrivi qui solo il nome, es. "pancake.jpg".
    Se lasci "", il sito mostra l’illustrazione segnaposto.
*/
const DATI = {
  info: {
    nome: "Bar Regina",
    indirizzo: "Via Borgo Vico, 19, 22100 Como",
    telefono: "031 410 3360",
    telefonoLink: "+390314103360",
    instagram: "https://www.instagram.com/bareginacomo_/",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Bar+Regina+Via+Borgo+Vico+19+Como",
    piva: "P.IVA 03867260139",
  },

  valutazione: {
    voto: "4,8",
    numeroRecensioni: "372",
  },

  // Orari (scheda Google + cartello sul vetro, novembre 2026). "" = chiuso.
  // Puoi scrivere anche "7:00 – 12:00 / 15:00 – 19:00".
  orari: [
    { giorno: "Lunedì",    ore: "7:00 – 12:00" },
    { giorno: "Martedì",   ore: "7:00 – 19:00" },
    { giorno: "Mercoledì", ore: "7:00 – 19:00" },
    { giorno: "Giovedì",   ore: "7:00 – 19:00" },
    { giorno: "Venerdì",   ore: "7:00 – 19:00" },
    { giorno: "Sabato",    ore: "7:00 – 18:00" },  // dal cartello sul vetro (Google diceva 19:00)
    { giorno: "Domenica",  ore: "8:00 – 13:00" },
  ],
  // Messaggio facoltativo sotto gli orari (ferie, chiusure straordinarie). "" = nessun messaggio.
  avvisoOrari: "",

  // CHI SIAMO
  // annoApertura: es. "2019" → sul sito appare «Dal 2019». "" = non mostrato.
  // fotoPersonale: nome del file in foto/ (es. "personale.jpg"). "" = la foto non appare.
  //   Usare solo una foto in cui tutte le persone sono d’accordo a comparire sul sito.
  chiSiamo: {
    titolo: "Il caffè di quartiere, appena fuori dal centro",
    annoApertura: "",
    paragrafi: [
      "In Borgo Vico, Bar Regina è il punto fisso di chi abita in zona e la prima tappa di chi arriva in treno a Como.",
      "Brioche di nostra produzione farcite quando le ordini, pancake, pasticcini e caffetteria al banco o al tavolo. E nel tardo pomeriggio, l’aperitivo. Il tutto con un personale che ti accoglie col sorriso.",
    ],
    fotoPersonale: "staff.jpg",
    descrizioneFotoPersonale: "Due ragazze dello staff del Bar Regina in posa dietro al bancone, con le bottiglie sugli scaffali alle spalle",
    didascaliaFotoPersonale: "Lo staff di Regina",  // scritta sotto la foto. "" = nessuna scritta
  },

  // MENU (dai menù al tavolo del locale, novembre 2026)
  // Ogni prodotto: nome, dettaglio (facoltativo), prezzo in euro SENZA il simbolo €.
  //   top: true  → il prodotto compare anche nella versione corta del menu.
  //   Senza top  → si vede solo cliccando "Vedi il menu completo".
  // prezzo: "" → non viene mostrato nessun prezzo.
  // nota: testo piccolo sotto la categoria (allergeni, aggiunte), visibile nel menu completo.
  // legenda: testo piccolo sotto il titolo della categoria, sempre visibile.
  menu: [
    {
      categoria: "Pancake",
      prodotti: [
        { nome: "Royale", dettaglio: "2 gusti di gelato, frutta, biscotti e crema a scelta: cioccolato, pistacchio o acero", prezzo: "18", top: true },
        { nome: "Gelato", dettaglio: "2 gusti di gelato e frutta fresca", prezzo: "12", top: true },
        { nome: "Pistacchio e frutta", dettaglio: "crema al pistacchio e frutta fresca", prezzo: "9", top: true },
        { nome: "Cioccolato e frutta", dettaglio: "nocciolata e frutta fresca", prezzo: "9", top: true },
        { nome: "Crema e frutta", dettaglio: "crema pasticcera e frutta fresca", prezzo: "9" },
        { nome: "Acero e frutta", dettaglio: "sciroppo d’acero e frutta fresca", prezzo: "9" },
        { nome: "Pistacchio", dettaglio: "crema al pistacchio", prezzo: "8" },
        { nome: "Cioccolato", dettaglio: "nocciolata", prezzo: "8" },
        { nome: "Crema", dettaglio: "crema pasticcera", prezzo: "8" },
        { nome: "Acero", dettaglio: "sciroppo d’acero", prezzo: "8" },
      ],
      nota: "Allergeni 1-3-7 (con pistacchio o cioccolato anche 8). Disponibili anche senza latte e uova.",
    },
    {
      categoria: "Pancake senza latte e uova",
      prodotti: [
        { nome: "Gelato", dettaglio: "2 gusti di gelato e frutta fresca", prezzo: "12" },
        { nome: "Acero e frutta", dettaglio: "sciroppo d’acero e frutta fresca", prezzo: "9" },
        { nome: "Marmellata", prezzo: "8" },
        { nome: "Acero", dettaglio: "sciroppo d’acero", prezzo: "8" },
      ],
      nota: "Allergeni 1-6.",
    },
    {
      categoria: "Dal bancone",
      prodotti: [
        { nome: "Brioche di nostra produzione", prezzo: "", top: true },
        { nome: "Brioche farcita al momento", prezzo: "", top: true },
        { nome: "Maritozzi con la panna", prezzo: "" },
        { nome: "Pasticcini", prezzo: "" },
      ],
      nota: "Prezzi al banco.",
    },
    {
      categoria: "Gelato",
      prodotti: [
        { nome: "Coppa classica", dettaglio: "3 gusti", prezzo: "6,50" },
        { nome: "Coppa Regina", dettaglio: "2 gusti e frutta mista", prezzo: "9,90", top: true },
        { nome: "Affogato al caffè", dettaglio: "2 gusti e caffè", prezzo: "6,50", top: true },
        { nome: "Affogato all’amarena", dettaglio: "3 gusti e amarena", prezzo: "6,50" },
        { nome: "Brioche con gelato", prezzo: "6,50", top: true },
        { nome: "Macedonia", dettaglio: "con la frutta disponibile", prezzo: "6,50" },
        { nome: "Frappè", prezzo: "6,50" },
        { nome: "Aggiunta di panna", prezzo: "1,00" },
      ],
    },
    {
      categoria: "Caffetteria",
      prodotti: [
        { nome: "Caffè espresso", prezzo: "2,00", top: true },
        { nome: "Caffè decaffeinato", prezzo: "2,00" },
        { nome: "Caffè doppio", prezzo: "3,00" },
        { nome: "Caffè americano", prezzo: "3,00" },
        { nome: "Caffè marocchino", prezzo: "2,50" },
        { nome: "Caffè corretto", prezzo: "2,00" },
        { nome: "Caffè shakerato", prezzo: "3,50" },
        { nome: "Macchiatone", prezzo: "2,50" },
        { nome: "Cappuccino", prezzo: "3,00", top: true },
        { nome: "Cappuccino vegetale", dettaglio: "con latte vegetale", prezzo: "3,00", top: true },
        { nome: "Cappuccino al ginseng, d’orzo o deca", prezzo: "3,00" },
        { nome: "Ginseng o orzo", prezzo: "2,50" },
        { nome: "Cicoria", prezzo: "2,00" },
        { nome: "Latte macchiato", prezzo: "3,50" },
        { nome: "Latte vegetale macchiato", prezzo: "3,50" },
        { nome: "Latte bianco", prezzo: "2,50" },
        { nome: "Latte vegetale bianco", prezzo: "2,50" },
        { nome: "Tè", prezzo: "4,00" },
        { nome: "Cioccolata calda", prezzo: "4,50", top: true },
        { nome: "Nutellino", prezzo: "3,00" },
      ],
    },
    {
      categoria: "Focacce, panini e piadine",
      legenda: "Prezzo: focaccia / panino / piadina",
      prodotti: [
        { nome: "Como", dettaglio: "crudo, mozzarella, pomodoro, insalata", prezzo: "8 / 7 / 7", top: true },
        { nome: "Bellagio", dettaglio: "bresaola, fontina, insalata", prezzo: "8 / 7 / 7", top: true },
        { nome: "Cernobbio", dettaglio: "cotto, mozzarella, pomodoro, insalata", prezzo: "7 / 6 / 6" },
        { nome: "Laglio", dettaglio: "speck, brie, insalata", prezzo: "8 / 7 / 7" },
        { nome: "Lenno", dettaglio: "mozzarella, pomodoro, insalata, olio e origano", prezzo: "7 / 6 / 6", top: true },
        { nome: "Lago", dettaglio: "salame, fontina, insalata", prezzo: "7 / 6 / 6" },
        { nome: "Varenna", dettaglio: "tonno, pomodoro, insalata", prezzo: "8 / 7 / 7" },
      ],
      nota: "Su richiesta maionese o salsa rosa. Allergeni: focaccia 1-6-7-10-11, panino 1-3-6-7-10-11-12, piadina 1-6-7-10.",
    },
    {
      categoria: "Bevande e aperitivo",
      prodotti: [
        { nome: "Acqua 0,5 l", prezzo: "2,00" },  // prezzo poco leggibile nella foto del menu: da verificare
        { nome: "Acqua aromatizzata", dettaglio: "menta o sambuco", prezzo: "2,00" },
        { nome: "Bibita", prezzo: "4,00" },
        { nome: "Succo di frutta", prezzo: "3,50" },
        { nome: "Spremuta di arance fresca", prezzo: "5,00", top: true },
        { nome: "Frullato di frutta fresca", prezzo: "5,00" },
        { nome: "Crodino o Sanbitter", prezzo: "4,00" },
        { nome: "Campari Soda", prezzo: "4,50" },
        { nome: "Calice di vino", prezzo: "6,00", top: true },
        { nome: "Birra in bottiglia", prezzo: "4,50" },
        { nome: "Amaro", prezzo: "4,00" },
        { nome: "Vespetrò Speciale", dettaglio: "il liquore originale del Lago di Como, dal 1850", prezzo: "5,00", top: true },
      ],
    },
  ],
  notaMenu: "Prezzi in euro, servizio al tavolo",

  // SERVIZI ED EVENTI (sezione "Su ordinazione")
  // Per togliere un servizio cancella la sua riga; per togliere la sezione: voci: [],
  servizi: {
    titolo: "Su ordinazione",
    intro: "Per una festa, una riunione in ufficio o un’occasione speciale, prepariamo noi.",
    voci: [
      { titolo: "Vassoi di focacce e salatini", testo: "Focacce farcite, pizzette e salatini per buffet, pranzi di lavoro e aperitivi." },
      { titolo: "Pasticcini e dolci", testo: "Vassoi di pasticcini, brioche e mignon per compleanni, battesimi e ricorrenze." },
      { titolo: "Feste ed eventi da noi", testo: "Vuoi organizzare un rinfresco, un compleanno o un aperitivo privato al Bar Regina? Parliamone." },
    ],
    preavviso: "Ordina o prenota con qualche giorno di anticipo: chiamaci o passa al bancone.",
  },

  // Recensioni da mostrare (testo breve, scelto dalla scheda Google).
  recensioni: [
    { testo: "Basta un loro sorriso per sentirsi subito a casa.", autore: "Giorgia P." },
    { testo: "Le ragazze che ci lavorano sono simpaticissime, disponibili, educate e cordiali.", autore: "" },
    { testo: "Il caffè è ottimo e sono molto buone anche le brioches di produzione propria.", autore: "Michele S." },
  ],

  // Foto in alto (accanto al titolo): file nella cartella foto/ + descrizione.
  // file "" = illustrazione segnaposto. Foto prese dall’Instagram del locale.
  foto: {
    grande:   { file: "pancake-pistacchio-frutta.jpg", descrizione: "Pancake al pistacchio con frutta fresca", posizione: "75% 50%" },
    piccola1: { file: "focaccia.jpg",                  descrizione: "Focacce farcite sul bancone, con il logo Regina" },
    piccola2: { file: "cappuccino.jpg",                descrizione: "Cappuccino con cuore di latte" },
  },

  // Galleria in fondo al menu: file nella cartella foto/ + descrizione (serve anche a chi non vede).
  // posizione (facoltativa, anche per le foto in alto): quale parte della foto mostrare nel riquadro,
  //   "orizzontale verticale" in %. "50% 50%" = centro; "50% 10%" = parte alta; "50% 80%" = parte bassa;
  //   "75% 50%" = più verso destra. Se manca, la foto è centrata.
  // Per togliere la galleria, lascia la lista vuota: galleria: [],
  galleria: [
    { file: "pancake-gelato.jpg",     descrizione: "Pancake con gelato, fragole e mirtilli" },
    { file: "brioche-esperienza.jpg", descrizione: "Brioche farcita con crema, panna e fragole", posizione: "50% 80%" },
    { file: "spritz-tramonto.jpg",    descrizione: "Quattro spritz pronti per l’aperitivo" },
    { file: "pancake-goduria.jpg",    descrizione: "Pancake al cioccolato con pere e frutta", posizione: "50% 0%" },
    { file: "colazione-dolce.jpg",    descrizione: "Cornetto con crema e lamponi" },
    { file: "mix-salato.jpg",         descrizione: "Vassoio di brioche, focaccia e salatini" },
  ],
};
