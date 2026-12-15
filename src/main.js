import { LARGHEZZA, ALTEZZA } from "./costanti.js";

const config = {
canvas_width: LARGHEZZA,
canvas_height: ALTEZZA,
canvas_id: "area_gioco", background_color: null, gravity_value: 2000,
};

PP.game.create(config);