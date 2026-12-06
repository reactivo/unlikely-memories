// The music of "La huelga de la cúpula", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "in",
  instrument: "flute",
  tempo: 32,
  count: "lilt",
  phrases: [
    { words: "Es julio de mil novecientos", notes: "1:1 -:0.5 2:1 3:0.5 4:1.5 -:1.5" },
    { words: "Bajo la gran cúpula", notes: "2:1 4:0.5 6:1.5 5:1.5 -:1.5" },
    { words: "y la Tierra azul en lo alto", notes: "4:1 3:0.5 2:1 2:0.5 1:1.5 -:1.5" }
  ]
};

export const rooms = {
  dormitorio_medico: { background: "hum" },
  enfermeria_central: { background: "hum" },
  sala_de_partos: { background: "hum" },
  pasillo_norte: { shape: "large_hall", background: "hum" },
  comedor_comunitario: { shape: "large_hall", background: "crowd" },
  oficina_sindical: { background: "crowd" },
  distribuidor_cupula: { shape: "large_hall", background: "wind" },
  taller_mantenimiento: { shape: "large_hall", background: "hum" },
  sala_del_reactor: { shape: "large_hall", background: "hum" },
  esclusa_exterior: { background: "wind" },
  torre_control: { background: "wind" }
};
