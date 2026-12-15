const PERCORSO_SFONDO_CREDITI = "assets/images/crediti_a_1.png";
const TASTO_MENU = PP.key_codes.ESC;

let immagine_sfondo_crediti;

function preload_crediti(s) {
    immagine_sfondo_crediti = PP.assets.image.load(s, PERCORSO_SFONDO_CREDITI);
}

function create_crediti(s) {
    PP.assets.image.add(s, immagine_sfondo_crediti, 0, 0, 0, 0);
}

function update_crediti(s) {
    
    if (PP.interactive.kb.is_key_just_down(s, TASTO_MENU)) {
        PP.scenes.start("menu");
    }
}

function destroy_crediti(s) {}

PP.scenes.add("crediti", preload_crediti, create_crediti, update_crediti, destroy_crediti);