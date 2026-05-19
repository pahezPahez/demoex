const { DataTypes } = require('sequelize');
const sequelize = require('../db/connection');

const Room = sequelize.define('Room', {
  title: DataTypes.STRING,
  type: DataTypes.STRING,
  description: DataTypes.STRING
});

module.exports = Room;
