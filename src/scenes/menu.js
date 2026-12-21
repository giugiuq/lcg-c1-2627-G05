import { LARGHEZZA, ALTEZZA, FONT } from "../costanti.js";
const PERCORSO_SFONDO_MENU = "assets/images/COPERTINA2.png";

const DIMENSIONE_TITOLO_MENU = 72;
const COLORE_TITOLO_MENU = "0x000000";
const L_BOTTONE_MENU = 360;
const A_BOTTONE_MENU = 90;
const X_GIOCA_MENU = 980;
const Y_GIOCA_MENU = 460;
const X_STORIA_MENU = 980;
const Y_STORIA_MENU = 370;
const X_CREDITI_MENU = 980;
const Y_CREDITI_MENU = 550;
const COLORE_BOTTONE_MENU = "0x000000";
const TRASPARENZA_BOTTONE_MENU = 0;
const COLORE_TESTO_BOTTONE_MENU = "0x000000";
const DIMENSIONE_TESTO_BOTTONE_MENU = 40;


let immagine_sfondo_menu;

function preload_menu(s) {
    immagine_sfondo_menu = PP.assets.image.load(s, PERCORSO_SFONDO_MENU);
}

function create_menu(s) {
    crea_sfondo_menu(s);
    crea_bottone_menu(s, "Gioca", X_GIOCA_MENU, Y_GIOCA_MENU, vai_a_gioco);
    crea_bottone_menu(s, "Storia", X_STORIA_MENU, Y_STORIA_MENU, vai_a_storia);
    crea_bottone_menu(s, "Crediti", X_CREDITI_MENU, Y_CREDITI_MENU, vai_a_crediti);
}


function crea_bottone_menu(s, testo, x, y, azione) {
    let bottone = PP.shapes.rectangle_add(s,
        x, y,
        L_BOTTONE_MENU, A_BOTTONE_MENU,
        COLORE_BOTTONE_MENU, TRASPARENZA_BOTTONE_MENU);
    PP.interactive.mouse.add(bottone, "pointerdown", azione);

    PP.shapes.text_styled_add(s,
        x, y, testo,
        DIMENSIONE_TESTO_BOTTONE_MENU, FONT, "normal", COLORE_TESTO_BOTTONE_MENU, null, 0.5, 0.5);
}
function crea_sfondo_menu(s) {
    PP.assets.image.add(s, immagine_sfondo_menu, 0, 0, 0, 0);
}


function vai_a_gioco(s) {
    PP.scenes.start("sapienza");
}

function vai_a_storia(s) {
    PP.scenes.start("storia");
}

function vai_a_crediti(s) {
    PP.scenes.start("crediti");
}

function update_menu(s) {}

function destroy_menu(s) {}

PP.scenes.add("menu", preload_menu, create_menu, update_menu, destroy_menu);