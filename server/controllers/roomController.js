const { Room } = require('../models');

async function getRooms(req, res) {
  const rooms = await Room.findAll({ order: [['id', 'ASC']] });
  res.json(rooms);
}

module.exports = { getRooms };
