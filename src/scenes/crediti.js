const PERCORSO_SFONDO_CREDITI = "assets/images/crediti_a_1.png";
const TASTO_MENU = PP.key_codes.ESC;
const TASTO_INDIETRO = PP.key_codes.LEFT;
const X_BOTTONE_INDIETRO = 48;
const Y_BOTTONE = 362;
const LATO_BOTTONE = 80;
const COLORE_BOTTONE = "0x000000";
const TRASPARENZA_BOTTONE = 0;

let immagine_sfondo_crediti;

function preload_crediti(s) {
    immagine_sfondo_crediti = PP.assets.image.load(s, PERCORSO_SFONDO_CREDITI);
}

function create_crediti(s) {
    PP.assets.image.add(s, immagine_sfondo_crediti, 0, 0, 0, 0);
    let bottone = PP.shapes.rectangle_add(s,
        X_BOTTONE_INDIETRO, Y_BOTTONE, LATO_BOTTONE, LATO_BOTTONE,
        COLORE_BOTTONE, TRASPARENZA_BOTTONE);
    PP.interactive.mouse.add(bottone, "pointerdown", torna_al_menu);
}

function torna_al_menu(s) {
    PP.scenes.start("menu");
}

function update_crediti(s) {
    if (PP.interactive.kb.is_key_just_down(s, TASTO_MENU)
        || PP.interactive.kb.is_key_just_down(s, TASTO_INDIETRO)) {
        torna_al_menu(s);
    }
}

function destroy_crediti(s) {}

PP.scenes.add("crediti", preload_crediti, create_crediti, update_crediti, destroy_crediti);