const PERCORSO_SFONDO_CREDITI = "assets/images/sfondo_crediti.png";

let immagine_sfondo_crediti;

function preload_crediti(s) {
    immagine_sfondo_crediti = PP.assets.image.load(s, PERCORSO_SFONDO_CREDITI);
}

function create_crediti(s) {
    PP.assets.image.add(s, immagine_sfondo_crediti, 0, 0, 0, 0);
}

function update_crediti(s) {}

function destroy_crediti(s) {}

PP.scenes.add("crediti", preload_crediti, create_crediti, update_crediti, destroy_crediti);