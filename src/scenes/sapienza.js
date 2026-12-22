import { LARGHEZZA, ALTEZZA, FONT } from "../costanti.js";
const L_LIVELLO = 9608;
const A_LIVELLO = 2128;
const PERCORSO_CORNICE = "assets/images/cornice.png";
const TERRA = "0xB96E54";
const VIOLA = "0x800080";
const ROSSO = "0xE44A4A";
const MARRONE = "0x8B5A2B";
const GRIGIO = "0x808080";
const A_TERRENO = 161;
const Y_TERRENO = A_LIVELLO - A_TERRENO;
const X_ROSA = 300;
const A_TRAGUARDO = 400;
const L_TRAGUARDO = 100;
const X_TRAGUARDO = 9400;
const Y_TRAGUARDO = Y_TERRENO - A_TRAGUARDO / 2;
const COLORE_TRAGUARDO = "0x00C853";
const TRASPARENZA_TRAGUARDO = 0.4;
const TRASPARENZA_TERRENO = 0; 

const PERCORSO_BOTTONE_FINALE = "assets/images/bottone_finale.png";
const TRASPARENZA_BOTTONE_FINALE = 0;
const X_BOTTONE_FINALE = LARGHEZZA / 2;
const Y_BOTTONE_FINALE = ALTEZZA - 100;
const L_BOTTONE_FINALE = 440;
const A_BOTTONE_FINALE = 100;
const COLORE_BOTTONE_FINALE = "0x00C853";
const TOLLERANZA_TRAGUARDO = 100;
const DURATA_ANIMAZIONE_FINALE = 2000;
const PERCORSO_ANIMAZIONE_FINALE = "assets/images/animazione_sprite_finale.png";
const L_FRAME_ANIMAZIONE_FINALE = 118;
const A_FRAME_ANIMAZIONE_FINALE = 130;
const N_FRAME_ANIMAZIONE_FINALE = 2;
const FPS_ANIMAZIONE_FINALE = 4;

const PERCORSO_LUNGHE = "assets/images/piattaforme_lunghe.png";
const L_LUNGHE = 224;
const A_LUNGHE = 18;
const PERCORSO_CORTE = "assets/images/piattaforme_corte.png";
const L_CORTE = 112;
const A_CORTE = 18;
const PERCORSO_MURI = "assets/images/muri.png";
const L_MURI = 12;
const A_MURI = 120;

const LUNGA_MARRONE = 0;
const LUNGA_GRIGIA = 1;
const CORTA_MARRONE = 0;
const CORTA_GRIGIA = 1;
const CORTA_TAVOLO = 2;
const MURO_1 = 0;
const MURO_2 = 1;

const A_ASSE_TAVOLO = 10;

const SCALE = [
    { x: 2970, y_alto: Y_TERRENO - 1050, l: 80, a: 1050 },
    { x: 2702, y_alto: Y_TERRENO - 1350, l: 80, a: 325 },
];

const COLORE_SCALA = "0xFFD700";
const TRASPARENZA_SCALA = 0;
const VEL_SCALA = 300;
const TASTO_SU = PP.key_codes.UP;
const TASTO_GIU = PP.key_codes.DOWN;
const PERCORSO_SFONDO = "assets/images/mappa.png"; 
const TRASPARENZA_PAVIMENTI = 0;

const PIATTAFORME_LUNGHE = [
    { x: 1140, y: Y_TERRENO - 150, frame: 0 },
    { x: 1814, y: Y_TERRENO - 946,  frame: 0 },
    { x: 1854, y: Y_TERRENO - 150,  frame: 0 },
    { x: 2301, y: Y_TERRENO - 150,  frame: 0 },
    { x: 2786, y: Y_TERRENO - 1023, frame: 0 },
];

const PIATTAFORME_CORTE = [
    // marroni
    { x: 1568, y: Y_TERRENO - 922, frame: 0 },
    { x: 1520, y: Y_TERRENO - 240,  frame: 0 },
    { x: 1690, y: Y_TERRENO - 542, frame: 0 },
    { x: 1470, y: Y_TERRENO - 592, frame: 0 },
    { x: 2575, y: Y_TERRENO - 240, frame: 0 },
    { x: 2512, y: Y_TERRENO - 918,  frame: 0 },
    // grigie
    { x: 3713, y: Y_TERRENO - 150, frame: 1 },
    { x: 3987, y: Y_TERRENO - 251, frame: 1 },
    { x: 4294, y: Y_TERRENO - 181, frame: 1 },
    { x: 6673, y: Y_TERRENO - 137, frame: 1 },
    { x: 6842, y: Y_TERRENO - 220, frame: 1 },
    { x: 7474, y: Y_TERRENO - 150, frame: 1 },
    { x: 7659, y: Y_TERRENO - 220, frame: 1 },
    // tavolini
    { x: 4896, y: Y_TERRENO - 127, frame: 2 },
    { x: 5097, y: Y_TERRENO - 170, frame: 2 },
    { x: 5297, y: Y_TERRENO - 220, frame: 2 },
    { x: 5896, y: Y_TERRENO - 127, frame: 2 },
    { x: 8702, y: Y_TERRENO - 340, frame: 2 },
    { x: 8598, y: Y_TERRENO - 130, frame: 2 },
];

const MURI = [
    { x: 886,  y: Y_TERRENO - A_MURI / 2, frame: 0 },
    { x: 2569, y: Y_TERRENO - A_MURI / 2, frame: 0 },
    { x: 5997, y: Y_TERRENO - A_MURI / 2, frame: 0 },
];

const PAVIMENTI = [
    { x: 975,  y: Y_TERRENO - 385, l: 930, a: 16 },
    { x: 2092, y: Y_TERRENO - 385, l: 692, a: 16 },
    { x: 2749, y: Y_TERRENO - 385, l: 322, a: 16 },
    { x: 772,  y: Y_TERRENO - 776, l: 549, a: 16 },
    { x: 1337, y: Y_TERRENO - 776, l: 252, a: 16 },
    { x: 2048, y: Y_TERRENO - 776, l: 775, a: 16 },
    { x: 2748, y: Y_TERRENO - 776, l: 324, a: 16 },
    { x: 2424, y: Y_TERRENO - 1326, l: 423, a: 16 },
    { x: 2868, y: Y_TERRENO - 1326, l: 186, a: 16 },
    { x: 8798, y: Y_TERRENO - 385, l: 272, a: 16 },
    { x: 9165, y: Y_TERRENO - 385, l: 132, a: 16 },
];

const PERCORSO_OGGETTI = "assets/images/oggetti_spritesheet.png";
const L_FRAME_OGGETTO = 36;
const A_FRAME_OGGETTO = 30;
const FRAME_PER_OGGETTO = 2;
const VELOCITA_ANIMAZIONE_OGGETTO = 4;

export const SCELTE = [
    { testo: "E pensare che molte persone lo consumano, rovinandosi i polmoni!",
        corretta: "a",
    a: { nome: "Tabacco", x: 737, y: Y_TERRENO - 475, frame: 0 },
    b: { nome: "Incenso", x: 777, y: Y_TERRENO - 475, frame: 1 }
},
    { testo: "E’ un ingrediente che amo aggiungere nei dolci. ",
        corretta: "b",
    a: { nome: "Curcuma", x: 2046, y: Y_TERRENO - 78, frame: 2 },
    b: { nome: "Cannella", x: 2086, y: Y_TERRENO - 78, frame: 3 }},
    { testo: "Il laboratorio dovrà aver pagato tanto per avere scorte di questa...",
        corretta: "b",
    a: { nome: "Vaniglia", x: 2496, y: Y_TERRENO - 1383, frame: 4 },
    b: { nome: "Mandorla", x: 2536, y: Y_TERRENO - 1383, frame: 5 }},
    { testo: "Una volta raffinato diventa proprio dolce!",
        corretta: "a",
    a: { nome: "Caffè", x: 5264, y: Y_TERRENO - 20, frame: 6 },
    b: { nome: "Cacao", x: 5304, y: Y_TERRENO - 20, frame: 7 }},
    { testo: "Che sapore esotico!",
        corretta: "b",
    a: { nome: "Datteri", x: 6291, y: Y_TERRENO - 40, frame: 8 },
    b: { nome: "Miele", x: 6331, y: Y_TERRENO - 40, frame: 9 } },
    { testo: "Il calore di questo aroma è indescrivibile.",
        corretta: "a",
    a: { nome: "Patchouli", x: 8021, y: Y_TERRENO - 40, frame: 10 },
    b: { nome: "Fava tonka", x: 8061, y: Y_TERRENO - 40, frame: 11 } },
];

const PERCORSO_BARRA = "assets/images/inventario.png";
const X_BARRA = 20;
const Y_BARRA = 110;
const COLONNE_BARRA = 6;
const X_PRIMO_SLOT = 23;
const Y_PRIMO_SLOT = 19;
const PASSO_SLOT_X = 48;
const PASSO_SLOT_Y = 48;

const X_UOMO_MIN = 950;
const X_UOMO_MAX = 1400;
const VEL_UOMO = 150;
const PROBABILITA_FERMATA = 0.003;
const FERMATA_MIN = 1500;
const FERMATA_MAX = 4000;
const COLPI_MAX = 3;
const INVULNERABILITA = 1500;
const PERCORSO_UOMINI = "assets/images/Spritesheet_colleghi.png";
const L_FRAME_UOMO = 128;
const A_FRAME_UOMO = 144;
const COLONNE_UOMINI = 8;
const FRAME_PER_TIPO = COLONNE_UOMINI * 3;
const L_HITBOX_UOMO = 90;
const A_HITBOX_UOMO = 120;
const X_HITBOX_UOMO = (L_FRAME_UOMO - L_HITBOX_UOMO) / 2;
const Y_HITBOX_UOMO = A_FRAME_UOMO - A_HITBOX_UOMO;
const Y_UOMO = Y_TERRENO - A_FRAME_UOMO / 2;
const DURATA_COLPITA = 500;
const DURATA_KO = 1500;

const UOMINI = [
    { x: 1705, y: Y_UOMO, raggio: 700, tipo: 0 },
    { x: 4749, y: Y_UOMO, raggio: 850, tipo: 1 },
    { x: 6397, y: Y_UOMO, raggio: 300, tipo: 2 },
];

const VEL_SALTO = 900;
const TASTO_SALTO = PP.key_codes.SPACE;
const VEL_CORSA = 350;
const TASTO_SX = PP.key_codes.LEFT;
const TASTO_DX = PP.key_codes.RIGHT;
const ANTICIPO_CAMERA = 200;
const PERCORSO_ROSA = "assets/images/rosa_spritesheet1.png";
const L_FRAME_ROSA = 128;
const A_FRAME_ROSA = 144;
const L_HITBOX_ROSA = 90;
const A_HITBOX_ROSA = 125;
const X_HITBOX_ROSA = (L_FRAME_ROSA - L_HITBOX_ROSA) / 2;
const Y_HITBOX_ROSA = A_FRAME_ROSA - A_HITBOX_ROSA;

const PERCORSO_CUORI = "assets/images/morale_sprite.png";
const L_FRAME_CUORI = 294;
const A_FRAME_CUORI = 84;
const X_CUORI = 15;
const Y_CUORI = 15;

const PERCORSO_DIALOGHI = "assets/images/dialoghi.png";
const L_FRAME_DIALOGO = 479;
const A_FRAME_DIALOGO = 94;
const N_FRAME_DIALOGHI = 18;
const OPZIONI_PER_TIPO = 3;
const FRAME_PER_OPZIONE = 2;
const FRAME_DIALOGHI_PER_TIPO = OPZIONI_PER_TIPO * FRAME_PER_OPZIONE;
const DURATA_DIALOGO = 3000;
const Y_DIALOGO_SOPRA_UOMO = A_FRAME_UOMO / 2 + 10;

let terreno;
let rosa;
let uomo;
let immagine_sfondo;
let sulla_scala = false;
let in_scala = false;
export let scelta_corrente = 0;
export let scelte_fatte = [];
export let partita_vinta = false;
let ss_rosa;
let animazione;
let uomini;
let colpi_subiti;
let invulnerabile_fino;
let colpita_fino;
let rosa_ko;
let ss_uomini;
export let qualcosa_storto = false;
let ss_lunghe;
let ss_corte;
let ss_muri;
let ss_cuori;
let cuori;
let ss_oggetti;
let bottone_finale;
let immagine_bottone_finale;
let asset_bottone_finale;
let ss_animazione_finale;
let traguardo_toccato_fino;
let finale_in_corso;
let ss_dialoghi;
let immagine_cornice;
let oggetti_scelta;
let immagine_barra;
let slot_barra;
let oggetti_in_barra;
let scelta_in_barra;

//preload livello

function preload(s) {
    immagine_sfondo = PP.assets.image.load(s, PERCORSO_SFONDO);
    immagine_cornice = PP.assets.image.load(s, PERCORSO_CORNICE);
    ss_rosa = PP.assets.sprite.load_spritesheet(s,
        PERCORSO_ROSA, L_FRAME_ROSA, A_FRAME_ROSA);
    ss_uomini = PP.assets.sprite.load_spritesheet(s,
        PERCORSO_UOMINI, L_FRAME_UOMO, A_FRAME_UOMO);
    ss_lunghe = PP.assets.sprite.load_spritesheet(s, PERCORSO_LUNGHE, L_LUNGHE, A_LUNGHE);
    ss_corte = PP.assets.sprite.load_spritesheet(s, PERCORSO_CORTE, L_CORTE, A_CORTE);
    ss_muri = PP.assets.sprite.load_spritesheet(s, PERCORSO_MURI, L_MURI, A_MURI);
    ss_cuori = PP.assets.sprite.load_spritesheet(s,
    PERCORSO_CUORI, L_FRAME_CUORI, A_FRAME_CUORI);
    ss_animazione_finale = PP.assets.sprite.load_spritesheet(s,
    PERCORSO_ANIMAZIONE_FINALE, L_FRAME_ANIMAZIONE_FINALE, A_FRAME_ANIMAZIONE_FINALE);
    ss_dialoghi = PP.assets.sprite.load_spritesheet(s,
    PERCORSO_DIALOGHI, L_FRAME_DIALOGO, A_FRAME_DIALOGO);
    ss_oggetti = PP.assets.sprite.load_spritesheet(s,
    PERCORSO_OGGETTI, L_FRAME_OGGETTO, A_FRAME_OGGETTO);
    immagine_barra = PP.assets.image.load(s, PERCORSO_BARRA);
    immagine_bottone_finale = PP.assets.image.load(s, PERCORSO_BOTTONE_FINALE);
}


//creazione livello

function create(s) {
    oggetti_in_barra = 0;
    scelta_in_barra = [false, false, false, false, false, false];
    uomini = [];
    colpi_subiti = 0;
    invulnerabile_fino = 0;
    colpita_fino = 0;
    rosa_ko = false;
    traguardo_toccato_fino = 0;
    finale_in_corso = false;
    azzera_scelte();
    crea_sfondo(s);
    crea_oggetti(s);
    crea_terreno(s);
    crea_rosa(s);
    crea_uomini(s);
    collega_oggetti(s);
    crea_camera(s);
    crea_piattaforme(s);
    crea_pavimenti(s);
    crea_scale(s);
    crea_traguardo(s);
    crea_dialoghi(s);
    crea_cornice(s);
    crea_cuori(s);
    crea_barra_oggetti(s);
    crea_bottone_finale(s);
}

//miscellanea1

function collega_oggetti(s) {
    for (const lista of oggetti_scelta) {
        for (const oggetto of lista) {
            PP.physics.add_overlap_f(s, rosa, oggetto, tocca_oggetto);
        }
    }
}

function crea_barra_oggetti(s) {
    let barra = PP.assets.image.add(s, immagine_barra, X_BARRA, Y_BARRA, 0, 0);
    barra.tile_geometry.scroll_factor_x = 0;
    barra.tile_geometry.scroll_factor_y = 0;

    slot_barra = [];
    for (let numero = 0; numero < SCELTE.length; numero++) {
        let colonna = numero % COLONNE_BARRA;
        let riga = Math.floor(numero / COLONNE_BARRA);
        let x = X_BARRA + X_PRIMO_SLOT + colonna * PASSO_SLOT_X;
        let y = Y_BARRA + Y_PRIMO_SLOT + riga * PASSO_SLOT_Y;
        let slot = PP.assets.sprite.add(s, ss_oggetti, x, y, 0.5, 0.5);
        slot.tile_geometry.scroll_factor_x = 0;
        slot.tile_geometry.scroll_factor_y = 0;
        slot.visibility.hidden = true;
        slot_barra.push(slot);
    }
}

function aggiorna_barra_oggetti() {
    for (let numero = 0; numero < SCELTE.length; numero++) {
        let lettera = scelte_fatte[numero];
        if ((lettera == "a" || lettera == "b") && scelta_in_barra[numero] == false) {
            scelta_in_barra[numero] = true;
            let dati = SCELTE[numero].a;
            if (lettera == "b") {
                dati = SCELTE[numero].b;
            }
            metti_in_barra(dati);
        }
    }
}

function metti_in_barra(dati) {
    let slot = slot_barra[oggetti_in_barra];
    oggetti_in_barra = oggetti_in_barra + 1;
    let nome = "barra_" + dati.frame;
    PP.assets.sprite.animation_add_list(slot, nome, [dati.frame * FRAME_PER_OGGETTO], 1, 0);
    PP.assets.sprite.animation_play(slot, nome);
    slot.visibility.hidden = false;
}

function azzera_scelte() {
    scelte_fatte = [];
    for (const scelta of SCELTE) {
        scelte_fatte.push("");
    }
}

function crea_bottone_finale(s) {
    asset_bottone_finale = PP.assets.image.add(s, immagine_bottone_finale,
        X_BOTTONE_FINALE, Y_BOTTONE_FINALE, 0.5, 0.5);
    asset_bottone_finale.tile_geometry.scroll_factor_x = 0;
    asset_bottone_finale.tile_geometry.scroll_factor_y = 0;

    bottone_finale = PP.shapes.rectangle_add(s,
        X_BOTTONE_FINALE, Y_BOTTONE_FINALE,
        L_BOTTONE_FINALE, A_BOTTONE_FINALE,
        COLORE_BOTTONE_FINALE, TRASPARENZA_BOTTONE_FINALE);
    bottone_finale.tile_geometry.scroll_factor_x = 0;
    bottone_finale.tile_geometry.scroll_factor_y = 0;
    PP.interactive.mouse.add(bottone_finale, "pointerdown", premi_bottone_finale);

    asset_bottone_finale.visibility.hidden = true;
    bottone_finale.visibility.hidden = true;
}

function aggiorna_bottone_finale(s) {
    let sul_traguardo = PP.timers.get_time(s) < traguardo_toccato_fino;
    let visibile = sul_traguardo && finale_in_corso == false;
    asset_bottone_finale.visibility.hidden = (visibile == false);
    bottone_finale.visibility.hidden = (visibile == false);
}

function crea_cornice(s) {
    let cornice = PP.assets.image.add(s, immagine_cornice, 0, 0, 0, 0);
    cornice.tile_geometry.scroll_factor_x = 0;
    cornice.tile_geometry.scroll_factor_y = 0;
}


function premi_bottone_finale(s) {
    if (finale_in_corso) {
        return;
    }
    finale_in_corso = true;
    partita_vinta = scelte_tutte_corrette();
    qualcosa_storto = (partita_vinta == false) && tutte_le_scelte_fatte();
    ferma_rosa();
    PP.physics.set_velocity_y(rosa, 0);
    PP.physics.set_allow_gravity(rosa, false);
    avvia_animazione_finale(s);
    rosa.visibility.hidden = true;
    PP.timers.add_timer(s, DURATA_ANIMAZIONE_FINALE, vai_al_risultato, false);
}

function avvia_animazione_finale(s) {
    let x = rosa.geometry.x;
    let y_piedi = rosa.geometry.y + A_FRAME_ROSA / 2;
    let animazione_finale = PP.assets.sprite.add(s, ss_animazione_finale,
        x, y_piedi, 0.5, 1);
    animazione_finale.geometry.flip_x = rosa.geometry.flip_x;
    PP.assets.sprite.animation_add(animazione_finale, "animazione_finale",
        0, N_FRAME_ANIMAZIONE_FINALE - 1, FPS_ANIMAZIONE_FINALE, -1);
    PP.assets.sprite.animation_play(animazione_finale, "animazione_finale");
}

function vai_al_risultato(s) {
    PP.scenes.start_overlay("fine");
}

function crea_sfondo(s) {
    PP.assets.image.add(s, immagine_sfondo, 0, A_LIVELLO, 0, 1);
}

function crea_cuori(s) {
    cuori = PP.assets.sprite.add(s, ss_cuori, X_CUORI, Y_CUORI, 0, 0);
    for (let colpi = 0; colpi <= COLPI_MAX; colpi++) {
        PP.assets.sprite.animation_add_list(cuori, "cuori_" + colpi, [colpi], 1, 0);
    }
    cuori.tile_geometry.scroll_factor_x = 0;
    cuori.tile_geometry.scroll_factor_y = 0;
    aggiorna_cuori();
}

function aggiorna_cuori() {
    PP.assets.sprite.animation_play(cuori, "cuori_" + colpi_subiti);
}

function crea_terreno(s) {
    terreno = PP.shapes.rectangle_add(s,
       L_LIVELLO / 2, Y_TERRENO + A_TERRENO / 2,
    L_LIVELLO, A_TERRENO, TERRA, TRASPARENZA_TERRENO);
    PP.physics.add(s, terreno, PP.physics.type.STATIC);
}

//rosa

function crea_rosa(s) {
    rosa = PP.assets.sprite.add(s, ss_rosa,
        X_ROSA, Y_TERRENO - A_FRAME_ROSA / 2, 0.5, 0.5);
    PP.physics.add(s, rosa, PP.physics.type.DYNAMIC);
    PP.physics.set_collide_world_bounds(rosa, true);
    PP.physics.add_collider(s, rosa, terreno);
    PP.physics.set_collision_rectangle(rosa,
        L_HITBOX_ROSA, A_HITBOX_ROSA, X_HITBOX_ROSA, Y_HITBOX_ROSA);
    PP.assets.sprite.animation_add(rosa, "fermo", 0, 2, 4, -1);
    PP.assets.sprite.animation_add(rosa, "cammina", 3, 6, 8, -1);
    PP.assets.sprite.animation_add(rosa, "salto", 7, 8, 4, -1);
    PP.assets.sprite.animation_add(rosa, "scala", 10, 13, 8, -1);
    PP.assets.sprite.animation_add(rosa, "scala_ferma", 12, 12, 1, 0);
    PP.assets.sprite.animation_add(rosa, "ko", 15, 17, 1, 0);
    PP.assets.sprite.animation_add(rosa, "colpita", 15, 17, 6, 0);
    animazione = "";
}

function colpita(s, a, b) {
    let adesso = PP.timers.get_time(s);
    if (rosa_ko || finale_in_corso || adesso < invulnerabile_fino) {
    return;
}

    let uomo = b;
    if (uomo.x_min == undefined) {
        uomo = a;
    }

    colpi_subiti = colpi_subiti + 1;
    aggiorna_cuori();
    ferma_rosa();
    PP.physics.set_velocity_x(uomo, 0);
    mostra_dialogo(uomo, adesso);

    if (colpi_subiti >= COLPI_MAX) {
        inizia_ko(s, uomo, adesso);
    } else {
        invulnerabile_fino = adesso + INVULNERABILITA;
        colpita_fino = adesso + DURATA_COLPITA;
        uomo.colpisce_fino = adesso + DURATA_COLPITA;
    }
}

function ferma_rosa() {
    PP.physics.set_velocity_x(rosa, 0);
    if (in_scala) {
        PP.physics.set_velocity_y(rosa, 0);
    }
}

//uomini

function crea_uomini(s) {
    for (const dati of UOMINI) {
        crea_uomo(s, dati);
    }
}

function crea_uomo(s, dati) {
    let fermo_da = dati.tipo * FRAME_PER_TIPO;
    let colpisce_da = fermo_da + COLONNE_UOMINI;
    let cammina_da = colpisce_da + COLONNE_UOMINI;

    let uomo = PP.assets.sprite.add(s, ss_uomini,
        dati.x, dati.y, 0.5, 0.5);
    uomo.x_min = dati.x - dati.raggio;
    uomo.x_max = dati.x + dati.raggio;
    uomo.direzione = 1;
    uomo.fermo_fino = 0;
    uomo.colpisce_fino = 0;
    uomo.animazione = "";
    uomo.tipo = dati.tipo;
    PP.physics.add(s, uomo, PP.physics.type.DYNAMIC);
    PP.physics.set_allow_gravity(uomo, false);
    PP.physics.set_collision_rectangle(uomo,
        L_HITBOX_UOMO, A_HITBOX_UOMO, X_HITBOX_UOMO, Y_HITBOX_UOMO);
    PP.assets.sprite.animation_add(uomo, "fermo", fermo_da, fermo_da + 2, 4, -1);
    PP.assets.sprite.animation_add(uomo, "colpisce", colpisce_da, colpisce_da + 2, 6, 0);
    PP.assets.sprite.animation_add(uomo, "cammina", cammina_da, cammina_da + 3, 8, -1);
    PP.physics.set_velocity_x(uomo, VEL_UOMO);
    PP.physics.add_overlap_f(s, rosa, uomo, colpita);
    uomini.push(uomo);
}

function anima_uomo(uomo, adesso) {
    let nuova = "cammina";
    if (adesso < uomo.colpisce_fino) {
        nuova = "colpisce";
    } else if (uomo.fermo_fino > 0) {
        nuova = "fermo";
    }

    if (nuova != uomo.animazione) {
        uomo.animazione = nuova;
        PP.assets.sprite.animation_play(uomo, nuova);
    }
}

function ferma_uomo(uomo, adesso) {
    let durata = FERMATA_MIN + Math.random() * (FERMATA_MAX - FERMATA_MIN);
    uomo.fermo_fino = adesso + durata;
    PP.physics.set_velocity_x(uomo, 0);
}

//dialogo

function crea_dialoghi(s) {
    for (const uomo of uomini) {
        uomo.dialogo = PP.assets.sprite.add(s, ss_dialoghi,
            uomo.geometry.x, uomo.geometry.y, 0.5, 1);
        for (let frame = 0; frame < N_FRAME_DIALOGHI; frame++) {
            PP.assets.sprite.animation_add_list(uomo.dialogo,
                "dialogo_" + frame, [frame], 1, 0);
        }
        uomo.dialogo_fino = 0;
        uomo.opzione_dialogo = 0;
        uomo.dialogo_frame = -1;
        uomo.dialogo.visibility.hidden = true;
    }
}

function mostra_dialogo(uomo, adesso) {
    uomo.opzione_dialogo = Math.floor(Math.random() * OPZIONI_PER_TIPO);
    uomo.dialogo_fino = adesso + DURATA_DIALOGO;
    uomo.dialogo_frame = -1;
}

function aggiorna_dialoghi(s) {
    let adesso = PP.timers.get_time(s);
    for (const uomo of uomini) {
        let visibile = adesso < uomo.dialogo_fino;
        uomo.dialogo.visibility.hidden = (visibile == false);
        uomo.dialogo.geometry.x = uomo.geometry.x;
        uomo.dialogo.geometry.y = uomo.geometry.y - Y_DIALOGO_SOPRA_UOMO;
        if (visibile) {
            scegli_frame_dialogo(uomo);
        }
    }
}

function scegli_frame_dialogo(uomo) {
    let lato = 0;
    if (rosa.geometry.x > uomo.geometry.x) {
        lato = 1;
    }
    let frame = uomo.tipo * FRAME_DIALOGHI_PER_TIPO
        + uomo.opzione_dialogo * FRAME_PER_OPZIONE + lato;
    if (frame != uomo.dialogo_frame) {
        uomo.dialogo_frame = frame;
        PP.assets.sprite.animation_play(uomo.dialogo, "dialogo_" + frame);
    }
}

//camera, piattaforme, scale, oggetti, traguardo

function crea_camera(s) {
    PP.physics.set_world_bounds(s, 0, 0, L_LIVELLO, A_LIVELLO);
    PP.camera.set_bounds(s, 0, 0, L_LIVELLO, A_LIVELLO);
    PP.camera.start_follow(s, rosa, -ANTICIPO_CAMERA, 0);
}


function crea_pavimenti(s) {
    for (const p of PAVIMENTI) {
        crea_pavimento(s, p);
    }
}

function crea_pavimento(s, p) {
    let piattaforma = PP.shapes.rectangle_add(s,
        p.x, p.y, p.l, p.a, TERRA, TRASPARENZA_PAVIMENTI);
    PP.physics.add(s, piattaforma, PP.physics.type.STATIC);
    PP.physics.add_collider(s, rosa, piattaforma);
}

function crea_piattaforme(s) {
    for (const p of PIATTAFORME_LUNGHE) {
        crea_piattaforma(s, ss_lunghe, "lunga", p);
    }
    for (const p of PIATTAFORME_CORTE) {
        let piattaforma = crea_piattaforma(s, ss_corte, "corta", p);
        if (p.frame == CORTA_TAVOLO) {
            PP.physics.set_collision_rectangle(piattaforma, L_CORTE, A_ASSE_TAVOLO, 0, 0);
        }
    }
    for (const p of MURI) {
        crea_piattaforma(s, ss_muri, "muro", p);
    }
}



function crea_piattaforma(s, foglio, nome_foglio, p) {
    let piattaforma = PP.assets.sprite.add(s, foglio, p.x, p.y, 0.5, 0.5);

    let nome = nome_foglio + "_" + p.frame;
    PP.assets.sprite.animation_add_list(piattaforma, nome, [p.frame], 1, 0);
    PP.assets.sprite.animation_play(piattaforma, nome);

    PP.physics.add(s, piattaforma, PP.physics.type.STATIC);
    PP.physics.add_collider(s, rosa, piattaforma);
    return piattaforma;
}

function crea_scale(s) {
    for (const dati of SCALE) {
        crea_scala(s, dati);
    }
}

function crea_scala(s, dati) {
    let scala = PP.shapes.rectangle_add(s,
        dati.x, dati.y_alto + dati.a / 2,
        dati.l, dati.a, COLORE_SCALA, TRASPARENZA_SCALA);
    PP.physics.add(s, scala, PP.physics.type.STATIC);
    PP.physics.add_overlap_f(s, rosa, scala, tocca_scala);
}

function tocca_scala(s, a, b) {
    sulla_scala = true;
}

function crea_oggetti(s) {
    oggetti_scelta = [];
    for (let numero = 0; numero < SCELTE.length; numero++) {
        oggetti_scelta.push([]);
        crea_oggetto(s, SCELTE[numero].a, numero);
        crea_oggetto(s, SCELTE[numero].b, numero);
    }
}3

function crea_oggetto(s, dati, numero) {
    let oggetto = PP.assets.sprite.add(s, ss_oggetti, dati.x, dati.y, 0.5, 0.5);

    let primo_frame = dati.frame * FRAME_PER_OGGETTO;
    let ultimo_frame = primo_frame + FRAME_PER_OGGETTO - 1;
    let nome = "oggetto_" + dati.frame;
    PP.assets.sprite.animation_add(oggetto, nome,
        primo_frame, ultimo_frame, VELOCITA_ANIMAZIONE_OGGETTO, -1);
    PP.assets.sprite.animation_play(oggetto, nome);

    oggetto.numero_scelta = numero;
    PP.physics.add(s, oggetto, PP.physics.type.STATIC);
    oggetti_scelta[numero].push(oggetto);
}

function tocca_oggetto(s, a, b) {
    if (rosa_ko) {
        return;
    }
    let numero = b.numero_scelta;
    if (numero == undefined) {
        numero = a.numero_scelta;
    }
    if (scelte_fatte[numero] == "") {
        scelte_fatte[numero] = "in_corso";
        scelta_corrente = numero;
        raccogli_oggetti(numero);
        PP.scenes.start_overlay("scelta");
    }
}

function raccogli_oggetti(numero) {
    for (const oggetto of oggetti_scelta[numero]) {
        PP.assets.destroy(oggetto);
    }
}

function crea_traguardo(s) {
    let traguardo = PP.shapes.rectangle_add(s,
        X_TRAGUARDO, Y_TRAGUARDO,
        L_TRAGUARDO, A_TRAGUARDO, COLORE_TRAGUARDO, TRASPARENZA_TRAGUARDO);
    PP.physics.add(s, traguardo, PP.physics.type.STATIC);
    PP.physics.add_overlap_f(s, rosa, traguardo, tocca_traguardo);
}

function tocca_traguardo(s, a, b) {
    if (rosa_ko) {
        return;
    }
    traguardo_toccato_fino = PP.timers.get_time(s) + TOLLERANZA_TRAGUARDO;
}

//miscellanea2

function inizia_ko(s, uomo, adesso) {
    rosa_ko = true;
    rosa.visibility.hidden = false;
    PP.physics.set_allow_gravity(rosa, true);
    animazione = "ko";
    PP.assets.sprite.animation_play(rosa, animazione);
    uomo.colpisce_fino = adesso + DURATA_KO * 2;
    PP.timers.add_timer(s, DURATA_KO, fine_partita, false);
}

function tutte_le_scelte_fatte() {
    for (let numero = 0; numero < SCELTE.length; numero++) {
        if (scelte_fatte[numero] != "a" && scelte_fatte[numero] != "b") {
            return false;
        }
    }
    return true;
}

function scelte_tutte_corrette() {
    for (let numero = 0; numero < SCELTE.length; numero++) {
        if (scelte_fatte[numero] != SCELTE[numero].corretta) {
            return false;
        }
    }
    return true;
}

function fine_partita(s, a, b) {
    partita_vinta = false;
    qualcosa_storto = false;
    PP.scenes.start_overlay("fine");
}

//update livello

function update(s) {
    pattuglia_uomini(s);
    aggiorna_dialoghi(s);
    aggiorna_barra_oggetti();
    aggiorna_bottone_finale(s);
    if (rosa_ko || finale_in_corso) {
        return;
    }
    if (PP.timers.get_time(s) >= colpita_fino) {
        salta(s);
        cammina(s);
        arrampica(s);
    }
    anima_rosa(s);
    aggiorna_invulnerabilita(s);
}

function pattuglia_uomini(s) {
    for (const uomo of uomini) {
        pattuglia_uomo(s, uomo);
    }
}

function pattuglia_uomo(s, uomo) {
    let adesso = PP.timers.get_time(s);
    anima_uomo(uomo, adesso);

    if (adesso < uomo.colpisce_fino) {
        return;
    }

    if (uomo.fermo_fino > 0) {
        if (adesso >= uomo.fermo_fino) {
            uomo.fermo_fino = 0;
            PP.physics.set_velocity_x(uomo, uomo.direzione * VEL_UOMO);
        }
        return;
    }

    if (uomo.geometry.x <= uomo.x_min) {
        uomo.direzione = 1;
    } else if (uomo.geometry.x >= uomo.x_max) {
        uomo.direzione = -1;
    }
    uomo.geometry.flip_x = (uomo.direzione == -1);
    PP.physics.set_velocity_x(uomo, uomo.direzione * VEL_UOMO);

    if (Math.random() < PROBABILITA_FERMATA) {
        ferma_uomo(uomo, adesso);
    }
}

function salta(s) {
    if (PP.interactive.kb.is_key_just_down(s, TASTO_SALTO)
        && PP.physics.is_on_ground(rosa)) {
        PP.physics.set_velocity_y(rosa, -VEL_SALTO);
    }
}

function cammina(s) {
    if (PP.interactive.kb.is_key_down(s, TASTO_SX)) {
        PP.physics.set_velocity_x(rosa, -VEL_CORSA);
        rosa.geometry.flip_x = true;
    } else if (PP.interactive.kb.is_key_down(s, TASTO_DX)) {
        PP.physics.set_velocity_x(rosa, VEL_CORSA);
        rosa.geometry.flip_x = false;
    } else {
        PP.physics.set_velocity_x(rosa, 0);
    }
}

function arrampica(s) {
    if (sulla_scala == false) {
        in_scala = false;
    } else if (PP.interactive.kb.is_key_down(s, TASTO_SU)
        || PP.interactive.kb.is_key_down(s, TASTO_GIU)) {
        in_scala = true;
    }

    if (in_scala) {
        PP.physics.set_allow_gravity(rosa, false);
        muovi_su_scala(s);
    } else {
        PP.physics.set_allow_gravity(rosa, true);
    }

    sulla_scala = false;
}

function muovi_su_scala(s) {
    if (PP.interactive.kb.is_key_down(s, TASTO_SU)) {
        PP.physics.set_velocity_y(rosa, -VEL_SCALA);
    } else if (PP.interactive.kb.is_key_down(s, TASTO_GIU)) {
        PP.physics.set_velocity_y(rosa, VEL_SCALA);
    } else {
        PP.physics.set_velocity_y(rosa, 0);
    }
}

function anima_rosa(s) {
    let adesso = PP.timers.get_time(s);
    let nuova = "fermo";
    if (adesso < colpita_fino) {
        nuova = "colpita";
    } else if (in_scala) {
        nuova = "scala_ferma";
        if (PP.interactive.kb.is_key_down(s, TASTO_SU)
            || PP.interactive.kb.is_key_down(s, TASTO_GIU)) {
            nuova = "scala";
        }
    } else if (PP.physics.is_on_ground(rosa) == false) {
        nuova = "salto";
    } else if (PP.physics.get_velocity_x(rosa) != 0) {
        nuova = "cammina";
    }

    if (nuova != animazione) {
        animazione = nuova;
        PP.assets.sprite.animation_play(rosa, animazione);
    }
}

function aggiorna_invulnerabilita(s) {
    let adesso = PP.timers.get_time(s);
    if (adesso < invulnerabile_fino) {
        rosa.visibility.hidden = (Math.floor(adesso / 100) % 2 == 0);
    } else {
        rosa.visibility.hidden = false;
    }
}


//destroy livello

function destroy(s) {}

PP.scenes.add("sapienza", preload, create, update, destroy);

