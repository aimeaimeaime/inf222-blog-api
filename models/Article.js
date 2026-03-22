const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Article = sequelize.define('Article', {
  titre: { type: DataTypes.STRING, allowNull: false },
  contenu: { type: DataTypes.TEXT, allowNull: false },
  auteur: { type: DataTypes.STRING, allowNull: false },
  date: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
  categorie: { type: DataTypes.STRING },
  tags: { type: DataTypes.STRING } 
});

module.exports = Article;
