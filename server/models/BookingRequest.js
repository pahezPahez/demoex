const { DataTypes } = require('sequelize');
const sequelize = require('../db/connection');

const BookingRequest = sequelize.define('BookingRequest', {
  banquet_date: DataTypes.DATE,
  payment_method: DataTypes.STRING,
  status: { type: DataTypes.STRING, defaultValue: 'Новая' }
});

module.exports = BookingRequest;
