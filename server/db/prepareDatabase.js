const sequelize = require('./connection');
const rooms = require('../data/rooms');
const { Room } = require('../models');

async function prepareDatabase() {
  await sequelize.sync({ force: true });

  const roomsCount = await Room.count();
  if (roomsCount === 0) {
    await Room.bulkCreate(rooms);
  }
}

module.exports = prepareDatabase;
