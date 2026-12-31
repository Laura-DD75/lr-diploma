/* INTERAKTIVNI PREIZKUS PISAVE */

/* HTML ELEMENTI */

const fontInput = document.getElementById("font-input");
const fontPreview = document.getElementById("font-preview-text");
const fontSize = document.getElementById("font-size");
const fontSizeValue = document.getElementById("font-size-value");


/* ZAČETNE NASTAVITVE */

const DEFAULT_TEXT = "racket";

const mobileView = window.matchMedia("(width <= 768px)");


/* POSODABLJANJE BESEDILA */

function posodobiBesedilo() {

    if (mobileView.matches) {
        fontPreview.textContent = DEFAULT_TEXT;
    } else {
        fontPreview.textContent =
            fontInput.value || DEFAULT_TEXT;
    }
}


/* POSODABLJANJE VELIKOSTI PISAVE */

function posodobiVelikost() {

    const velikost = fontSize.value;

    fontPreview.style.setProperty(
        "--preview-size",
        `${velikost}px`
    );

    fontSizeValue.textContent = `${velikost} px`;
}


/* UPORABNIŠKI DOGODKI */

fontInput.addEventListener("input", posodobiBesedilo);

fontSize.addEventListener("input", posodobiVelikost);

mobileView.addEventListener("change", posodobiBesedilo);


/* ZAČETNI PRIKAZ */

posodobiBesedilo();
posodobiVelikost();