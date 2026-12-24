/* IGRA VISLICE */

/* HTML ELEMENTI */

const gameLives = document.getElementById("game-lives");
const gameTimer = document.getElementById("game-timer");
const hangmanImage = document.getElementById("hangman-image");
const gameWord = document.getElementById("game-word");
const gameGuesses = document.getElementById("game-guesses");
const gameLetter = document.getElementById("game-letter");
const gameMessage = document.getElementById("game-message");
const gameStart = document.getElementById("game-start");
const gameRestart = document.getElementById("game-restart");


/* SEZNAM BESED */

const seznamBesed = [
    "kaligrafija",
    "tipografija",
    "mediji",
    "barve",
    "grafika",
    "photoshop",
    "tisk",
    "raster",
    "material",
    "informatika"
];


/* ZAČETNO STANJE IGRE */

const MAX_ZIVLJENJ = 6;
const CASOVNI_OKVIR = 90;

let izbranaBeseda = "";
let prikazBesede = [];
let ugibaneCrke = [];

let zivljenja = MAX_ZIVLJENJ;
let preostaliCas = CASOVNI_OKVIR;

let konecIgre = true;

let zacetniCas;
let casovnik;

/* POSODABLJANJE PRIKAZA */

function posodobiPrikaz() {

    gameLives.textContent = zivljenja;

    gameTimer.textContent = preostaliCas;

    gameWord.textContent = prikazBesede.join(" ");

    gameGuesses.textContent =
        ugibaneCrke.join(", ") || "—";

    const faza = MAX_ZIVLJENJ - zivljenja;

    hangmanImage.src =
        `slike/vislice/vislice${faza}.webp`;

    hangmanImage.alt =
        `Vislice: ${faza} od 6 napačnih ugibanj`;

}

/* ZAČETEK IGRE */

function zacniIgro() {

    clearInterval(casovnik);

    izbranaBeseda = seznamBesed[
        Math.floor(Math.random() * seznamBesed.length)
    ];

    prikazBesede = Array(izbranaBeseda.length).fill("_");

    ugibaneCrke = [];

    zivljenja = MAX_ZIVLJENJ;
    preostaliCas = CASOVNI_OKVIR;

    konecIgre = false;

    gameMessage.textContent = "";

    gameLetter.value = "";
    gameLetter.disabled = false;

    gameStart.disabled = true;

    gameRestart.disabled = false;

    zacetniCas = Date.now();

    posodobiPrikaz();

    gameLetter.focus();

    casovnik = setInterval(posodobiCas, 250);

}

izbranaBeseda = seznamBesed[
    Math.floor(Math.random() * seznamBesed.length)
];

/* ČASOVNIK */

function posodobiCas() {

    if (konecIgre) return;

    const pretekliCas = Math.floor(
        (Date.now() - zacetniCas) / 1000
    );

    preostaliCas = Math.max(
        0,
        CASOVNI_OKVIR - pretekliCas
    );

    gameTimer.textContent = preostaliCas;

    if (preostaliCas === 0) {

        zakljuciIgro(
            `Čas je potekel! Beseda je bila: ${izbranaBeseda}`
        );

    }

}

/* UGIBANJE ČRK */

function ugibajCrko(crka) {

    if (konecIgre) return;

    posodobiCas();

    if (konecIgre) return;

    crka = crka.toLowerCase();

    if (!/^\p{L}$/u.test(crka)) return;

    if (ugibaneCrke.includes(crka)) return;

    ugibaneCrke.push(crka);


    /* PRAVILNA ČRKA */

    if (izbranaBeseda.includes(crka)) {

        for (let i = 0; i < izbranaBeseda.length; i++) {

            if (izbranaBeseda[i] === crka) {

                prikazBesede[i] = crka;

            }

        }

    } else {

        /* NAPAČNA ČRKA */

        zivljenja--;

    }

    posodobiPrikaz();


    /* PREVERJANJE ZMAGE */

    if (!prikazBesede.includes("_")) {

        zakljuciIgro("ZMAGAL SI! =)");


    /* PREVERJANJE PORAZA */

    } else if (zivljenja === 0) {

        zakljuciIgro(
            `IZGUBA! =( Beseda je bila: ${izbranaBeseda}`
        );

    }

}

/* KONEC IGRE */

function zakljuciIgro(sporocilo) {

    konecIgre = true;

    clearInterval(casovnik);

    gameMessage.textContent = sporocilo;

    gameLetter.disabled = true;

}

/* UPORABNIŠKI DOGODKI */

gameStart.addEventListener("click", zacniIgro);
gameRestart.addEventListener("click", zacniIgro);


gameLetter.addEventListener("input", () => {

    const crka = gameLetter.value;

    gameLetter.value = "";

    ugibajCrko(crka);

});