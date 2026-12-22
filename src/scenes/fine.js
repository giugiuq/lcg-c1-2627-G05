import { LARGHEZZA, ALTEZZA, FONT } from "../costanti.js";
import { partita_vinta, qualcosa_storto } from "./sapienza.js";

const PERCORSO_FINALE_VITTORIA = "assets/images/finale_vittoria.png";
const PERCORSO_FINALE_STORTO = "assets/images/finale_storto.png";
const PERCORSO_FINALE_GAMEOVER = "assets/images/game_over.png";
const COLORE_TESTO = "0xFFFFFF";
const COLORE_SFONDO_TESTO = "0x000000";
const TASTO_RIGIOCA = PP.key_codes.SPACE;
const TESTO_RIGIOCA = " RIGIOCA (SPAZIO)     MENU (ESC) ";
const DIMENSIONE_RIGIOCA = 40;
const MARGINE_RIGIOCA = 40;
const TASTO_MENU = PP.key_codes.ESC;

let immagine_vittoria;
let immagine_storto;
let immagine_gameover;

function preload_fine(s) {
    immagine_vittoria = PP.assets.image.load(s, PERCORSO_FINALE_VITTORIA);
    immagine_storto = PP.assets.image.load(s, PERCORSO_FINALE_STORTO);
    immagine_gameover = PP.assets.image.load(s, PERCORSO_FINALE_GAMEOVER);
}

function create_fine(s) {
    let immagine = immagine_gameover;
    if (partita_vinta) {
        immagine = immagine_vittoria;
    } else if (qualcosa_storto) {
        immagine = immagine_storto;
    }
    PP.assets.image.add(s, immagine, LARGHEZZA / 2, ALTEZZA / 2, 0.5, 0.5);

    PP.shapes.text_styled_add(s,
        LARGHEZZA / 2, ALTEZZA - MARGINE_RIGIOCA, TESTO_RIGIOCA,
        DIMENSIONE_RIGIOCA, FONT, "normal",
        COLORE_TESTO, COLORE_SFONDO_TESTO, 0.5, 1);
}

function update_fine(s) {
    if (PP.interactive.kb.is_key_just_down(s, TASTO_RIGIOCA)) {
        PP.scenes.stop_overlay();
        PP.scenes.start("sapienza");
    } else if (PP.interactive.kb.is_key_just_down(s, TASTO_MENU)) {
        PP.scenes.stop_overlay();
        PP.scenes.start("menu");
    }
}

function destroy_fine(s) {}

PP.scenes.add("fine", preload_fine, create_fine, update_fine, destroy_fine);