
/* ZASLON ZA NALAGANJE IN UVODNI PREHOD */

function initIntro() {

    const root = document.documentElement;
    const preloader = document.querySelector(".preloader");
    const panels = document.querySelector(".transition-panels");
    const lastPanel = panels?.querySelector(".panel:last-child");

    if (!panels || !lastPanel) {

        preloader?.remove();
        root.classList.remove("show-intro", "show-reload");

        return;

    }


    /* PREVERJANJE VRSTE OBISKA */

    const navigationType =
        performance.getEntriesByType("navigation")[0]?.type;

    const isReload = navigationType === "reload";

    let introPlayed = false;

    try {

        introPlayed =
            sessionStorage.getItem("introPlayed") === "true";

    } catch {

        // Shramba brskalnika ni dostopna.

    }

    const showIntro =
        Boolean(preloader) &&
        !introPlayed &&
        !isReload &&
        navigationType !== "back_forward";


    /* ČASOVNE NASTAVITVE */

    const minimumDuration = 1600;
    const startTime = performance.now();


    /* ODSTRANITEV UVODNIH ELEMENTOV */

    function finishIntro() {

        root.classList.remove("show-intro", "show-reload");

        preloader?.remove();

        panels.classList.remove("enter", "exit", "fast");

    }

    /* SHRANJEVANJE PRVEGA OBISKA */

    function rememberIntro() {

        try {

            sessionStorage.setItem("introPlayed", "true");

        } catch {

            // Shramba brskalnika ni dostopna.

        }

    }


    /* UPRAVLJANJE PREHODA */

    function playPanelTransition() {

        lastPanel.addEventListener("animationend", (event) => {

            if (event.animationName === "panel-enter") {

                preloader?.remove();

                panels.classList.remove("enter");
                panels.classList.add("exit");

            } else if (event.animationName === "panel-exit") {

                if (showIntro) {

                    rememberIntro();

                }

                finishIntro();

            }

        });

        panels.classList.add("enter");

    }


    /* PREVERJANJE NALOŽENOSTI STRANI */

    function onPageLoaded(callback) {

        if (document.readyState === "complete") {

            callback();

        } else {

            window.addEventListener("load", callback, {
                once: true
            });

        }

    }


    /* OSVEŽITEV STRANI */

    if (isReload) {

        root.classList.remove("show-intro");

        preloader?.remove();

        panels.classList.add("fast");

        onPageLoaded(playPanelTransition);


        /* PRVI OBISK */

    } else if (showIntro) {

        root.classList.add("show-intro");

        onPageLoaded(() => {

            const elapsedTime =
                performance.now() - startTime;

            const remainingTime = Math.max(
                0,
                minimumDuration - elapsedTime
            );

            setTimeout(
                playPanelTransition,
                remainingTime
            );

        });


        /* PONOVNI OBISK */

    } else {

        finishIntro();

    }

}


/* GLAVNA NAVIGACIJA */

function initNavigation() {

    const header = document.querySelector(".site-header");
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");

    const dropdown = document.querySelector(".nav-dropdown");
    const projectsLink = dropdown?.querySelector(".nav-link");

    const mobileScreen =
        window.matchMedia("(max-width: 768px)");


    /* PREVERJANJE ELEMENTOV */

    if (!header || !menuToggle || !mainNav) {

        console.warn("Manjkajo elementi glavne navigacije.");

        return;

    }


    /* NAMIZNI SPUSTNI MENI */

    if (dropdown && projectsLink) {

        projectsLink.addEventListener("click", (event) => {

            if (!mobileScreen.matches) {

                dropdown.classList.add("is-closed");

                if (event.detail > 0) {

                    projectsLink.blur();

                }

            }

        });


        dropdown.addEventListener("mouseleave", () => {

            dropdown.classList.remove("is-closed");

        });


        dropdown.addEventListener("focusout", (event) => {

            if (!dropdown.contains(event.relatedTarget) &&
                !dropdown.matches(":hover")) {

                dropdown.classList.remove("is-closed");

            }

        });


        dropdown.addEventListener("keydown", (event) => {

            if (mobileScreen.matches) {

                return;

            }

            if (event.key === "Escape") {

                dropdown.classList.add("is-closed");
                projectsLink.focus();

            } else if (
                event.key === "Tab" &&
                event.target === projectsLink
            ) {

                dropdown.classList.remove("is-closed");

            }

        });

    }


    /* MOBILNI GLAVNI MENI */

    function setMobileMenu(isOpen) {

        header.classList.toggle("menu-open", isOpen);

        document.body.classList.toggle("menu-open", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Zapri meni" : "Odpri meni"
        );

    }


    /* KLIK NA HAMBURGER */

    menuToggle.addEventListener("click", () => {

        const isOpen =
            header.classList.contains("menu-open");

        setMobileMenu(!isOpen);

    });


    /* ZAPIRANJE MENIJA OB IZBIRI POVEZAVE */


    mainNav.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            if (mobileScreen.matches) {

                setMobileMenu(false);

            } else {

                dropdown?.classList.add("is-closed");

                link.blur();

            }

        });

    });



    /* ZAPIRANJE S TIPKO ESCAPE */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" &&
            header.classList.contains("menu-open")) {

            setMobileMenu(false);
            menuToggle.focus();

        }

    });


    /* PONASTAVITEV OB SPREMEMBI ŠIRINE ZASLONA */

    mobileScreen.addEventListener("change", () => {

        setMobileMenu(false);

        dropdown?.classList.add("is-closed");

        if (mainNav.contains(document.activeElement)) {

            document.activeElement.blur();

        }

    });

}


initNavigation();
initIntro();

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