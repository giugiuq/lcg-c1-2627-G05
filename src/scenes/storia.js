const PERCORSI_TAVOLE = [
    "assets/images/tavola1.1.png",
    "assets/images/tavola_1_a1.png",
    "assets/images/tavola1.2.png",
    "assets/images/tavola_2_b1.png",
    "assets/images/tavola1.3.png",
    "assets/images/tavola_3_a1.png",
];
const TASTO_AVANTI = PP.key_codes.RIGHT;
const TASTO_INDIETRO = PP.key_codes.LEFT;
const TASTO_MENU = PP.key_codes.ESC;
const X_BOTTONE_INDIETRO = 48;
const X_BOTTONE_AVANTI = 1236;
const Y_BOTTONI = 362;
const LATO_BOTTONI = 80;
const COLORE_BOTTONI = "0x000000";
const TRASPARENZA_BOTTONI = 0;

let immagini_tavole;
let tavole;
let tavola_corrente;

function preload_storia(s) {
    immagini_tavole = [];
    for (const percorso of PERCORSI_TAVOLE) {
        immagini_tavole.push(PP.assets.image.load(s, percorso));
    }
}

function create_storia(s) {
    tavole = [];
    tavola_corrente = 0;
    for (const immagine of immagini_tavole) {
        tavole.push(PP.assets.image.add(s, immagine, 0, 0, 0, 0));
    }
    crea_bottone_storia(s, X_BOTTONE_INDIETRO, vai_indietro);
    crea_bottone_storia(s, X_BOTTONE_AVANTI, vai_avanti);
    mostra_tavola();
}

function crea_bottone_storia(s, x, azione) {
    let bottone = PP.shapes.rectangle_add(s,
        x, Y_BOTTONI, LATO_BOTTONI, LATO_BOTTONI,
        COLORE_BOTTONI, TRASPARENZA_BOTTONI);
    PP.interactive.mouse.add(bottone, "pointerdown", azione);
}

function mostra_tavola() {
    for (let numero = 0; numero < tavole.length; numero++) {
        tavole[numero].visibility.hidden = (numero != tavola_corrente);
    }
}

function vai_avanti() {
    if (tavola_corrente < tavole.length - 1) {
        tavola_corrente = tavola_corrente + 1;
        mostra_tavola();
    } else {
        PP.scenes.start("sapienza");
    }
}

function vai_indietro() {
    if (tavola_corrente > 0) {
        tavola_corrente = tavola_corrente - 1;
        mostra_tavola();
    } else {
        PP.scenes.start("menu");
    }
}


function update_storia(s) {
    if (PP.interactive.kb.is_key_just_down(s, TASTO_AVANTI)) {
        vai_avanti();
    }
    if (PP.interactive.kb.is_key_just_down(s, TASTO_INDIETRO)) {
        vai_indietro();
    }
    if (PP.interactive.kb.is_key_just_down(s, TASTO_MENU)) {
        PP.scenes.start("menu");
    }
}

function destroy_storia(s) {}

PP.scenes.add("storia", preload_storia, create_storia, update_storia, destroy_storia);