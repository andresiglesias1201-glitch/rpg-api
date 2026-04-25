const Character = require('../models/Character');

const simulateBattle = (c1, c2) => {
  const log = [];

  const calcPower = (c) => ({
    ataque: c.fuerza * 1.5 + c.magia * 1.2 + c.conocimiento * 0.8,
    evasion: c.agilidad * 1.3 + c.conocimiento * 0.5,
    especial: c.magia * 1.5 + c.conocimiento * 1.0,
  });

  const p1 = calcPower(c1);
  const p2 = calcPower(c2);

  let hp1 = 100, hp2 = 100;
  let round = 1;

  while (hp1 > 0 && hp2 > 0 && round <= 10) {
    const evasion2 = Math.random() * 100 < (p2.evasion / 2);
    const damage1 = evasion2 ? 0 : Math.floor(p1.ataque / 10 + Math.random() * 10);
    hp2 -= damage1;

    const evasion1 = Math.random() * 100 < (p1.evasion / 2);
    const damage2 = evasion1 ? 0 : Math.floor(p2.ataque / 10 + Math.random() * 10);
    hp1 -= damage2;

    log.push({
      ronda: round,
      [`${c1.nombre}_daño`]: damage1,
      [`${c2.nombre}_daño`]: damage2,
      [`${c1.nombre}_hp`]: Math.max(0, hp1),
      [`${c2.nombre}_hp`]: Math.max(0, hp2),
    });

    round++;
  }

  const winner = hp1 > hp2 ? c1 : hp2 > hp1 ? c2 : null;

  return {
    ganador: winner ? winner.nombre : 'Empate',
    puntaje_final: {
      [c1.nombre]: Math.max(0, hp1),
      [c2.nombre]: Math.max(0, hp2),
    },
    poder: {
      [c1.nombre]: Math.round(p1.ataque),
      [c2.nombre]: Math.round(p2.ataque),
    },
    resumen_combate: log,
  };
};

const battle = async (req, res) => {
  try {
    const { id1, id2 } = req.body;
    if (!id1 || !id2)
      return res.status(400).json({ success: false, message: 'Se requieren id1 e id2' });
    if (id1 === id2)
      return res.status(400).json({ success: false, message: 'Los personajes deben ser diferentes' });

    const c1 = await Character.findById(id1);
    const c2 = await Character.findById(id2);

    if (!c1 || !c2)
      return res.status(404).json({ success: false, message: 'Uno o ambos personajes no existen' });

    const result = simulateBattle(c1, c2);
    res.json({ success: true, batalla: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { battle };