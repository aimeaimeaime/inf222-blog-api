const Article = require('../models/Article');
const { Op } = require('sequelize');

exports.createArticle = async (req, res) => {
  try {
    const article = await Article.create(req.body);
    res.status(201).json(article);
  } catch (error) {
    res.status(400).json({ error: "Données invalides" });
  }
};

exports.getAllArticles = async (req, res) => {
  try {
    const { categorie, date } = req.query;
    let filter = {};
    if (categorie) filter.categorie = categorie;
    if (date) filter.date = date;
    
    const articles = await Article.findAll({ where: filter });
    res.status(200).json(articles);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

exports.getArticleById = async (req, res) => {
  const article = await Article.findByPk(req.params.id);
  if (article) res.status(200).json(article);
  else res.status(404).json({ message: "Article non trouvé" });
};

exports.updateArticle = async (req, res) => {
  const article = await Article.findByPk(req.params.id);
  if (article) {
    await article.update(req.body);
    res.status(200).json({ message: "Article mis à jour", article });
  } else {
    res.status(404).json({ message: "Article non trouvé" });
  }
};

exports.deleteArticle = async (req, res) => {
  const article = await Article.findByPk(req.params.id);
  if (article) {
    await article.destroy();
    res.status(200).json({ message: "Article supprimé" });
  } else {
    res.status(404).json({ message: "Article non trouvé" });
  }
};

exports.searchArticles = async (req, res) => {
  const { query } = req.query;
  const articles = await Article.findAll({
    where: {
      [Op.or]: [
        { titre: { [Op.like]: `%${query}%` } },
        { contenu: { [Op.like]: `%${query}%` } }
      ]
    }
  });
  res.status(200).json(articles);
};
//Fin