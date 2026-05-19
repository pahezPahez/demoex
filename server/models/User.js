const { DataTypes } = require('sequelize');
const sequelize = require('../db/connection');

const User = sequelize.define('User', {
  login: { type: DataTypes.STRING, unique: true },
  password: {
    type: DataTypes.STRING,
    validate: { len: [8, 255] }
  },
  full_name: DataTypes.STRING,
  phone: DataTypes.STRING,
  email: DataTypes.STRING
});

module.exports = User;
