import { LARGHEZZA, ALTEZZA } from "../costanti.js";

const PERCORSI_TAVOLE = [
    "assets/images/tavola_1_a1.png",
    "assets/images/tavola_2_b1.png",
    "assets/images/tavola_3.png",
];
const TASTO_AVANTI = PP.key_codes.RIGHT;
const TASTO_INDIETRO = PP.key_codes.LEFT;
const TASTO_MENU = PP.key_codes.ESC;
const COLORE_TESTO_COMANDI = "0xFFFFFF";
const COLORE_SFONDO_COMANDI = "0x000000";
const DIMENSIONE_TESTO_COMANDI = 24;

let immagini_tavole;
let tavole;
let tavola_corrente;
let testo_comandi;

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
    testo_comandi = PP.shapes.text_styled_add(s,
        LARGHEZZA / 2, ALTEZZA - 20, "",
        DIMENSIONE_TESTO_COMANDI, "Arial", "bold",
        COLORE_TESTO_COMANDI, COLORE_SFONDO_COMANDI, 0.5, 1);
    mostra_tavola();
}

function mostra_tavola() {
    for (let numero = 0; numero < tavole.length; numero++) {
        tavole[numero].visibility.hidden = (numero != tavola_corrente);
    }
    PP.shapes.text_change(testo_comandi,
        " " + (tavola_corrente + 1) + " / " + tavole.length
        + "      ← →  sfoglia      ESC  menu ");
}

function update_storia(s) {
    if (PP.interactive.kb.is_key_just_down(s, TASTO_AVANTI)
        && tavola_corrente < tavole.length - 1) {
        tavola_corrente = tavola_corrente + 1;
        mostra_tavola();
    }
    if (PP.interactive.kb.is_key_just_down(s, TASTO_INDIETRO)
        && tavola_corrente > 0) {
        tavola_corrente = tavola_corrente - 1;
        mostra_tavola();
    }
    if (PP.interactive.kb.is_key_just_down(s, TASTO_MENU)) {
        PP.scenes.start("menu");
    }
}

function destroy_storia(s) {}

PP.scenes.add("storia", preload_storia, create_storia, update_storia, destroy_storia);