const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Medicine = sequelize.define('Medicine', {
  

  name: {
    type: DataTypes.STRING,
    allowNull: false 
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  expiryDate: {
    type: DataTypes.DATEONLY, 
    allowNull: false
  }
}, {
  tableName: 'medicines' 
});

module.exports = Medicine;