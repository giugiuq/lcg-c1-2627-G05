import { LARGHEZZA, ALTEZZA, FONT } from "./costanti.js";

const config = {
canvas_width: LARGHEZZA,
canvas_height: ALTEZZA,
canvas_id: "area_gioco", background_color: null, gravity_value: 2000,
};

function avvia_gioco() {
    PP.game.create(config);
}

function font_pronto(font_caricati) {
    if (font_caricati.length == 0) {
        console.error("Nessun font chiamato " + FONT + " trovato: controlla il nome in index.html.");
    }
    PP.game.create(config);
}

function font_errore() {
    console.error("Il file del font non si carica: controlla il percorso in index.html.");
    PP.game.create(config);
}

document.fonts.load("20px " + FONT).then(font_pronto, font_errore);