const { DataTypes } = require('sequelize');
const sequelize = require('../db/connection');

const Review = sequelize.define('Review', {
  text: DataTypes.TEXT
});

module.exports = Review;
