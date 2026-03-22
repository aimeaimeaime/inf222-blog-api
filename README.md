# 📌 Blog API - INF222

## 📖 Description
Ce projet est une API backend développée dans le cadre de l’UE INF222 (Développement Backend).
Il permet de gérer les articles d’un blog à travers des opérations CRUD (Créer, Lire, Modifier, Supprimer).

L’API est développée avec Node.js, Express et SQLite, et documentée avec Swagger.

---

## 🚀 Technologies utilisées
- Node.js
- Express.js
- Sequelize (ORM)
- SQLite
- Swagger (Documentation API)

---

## ⚙️ Installation

1. Cloner le projet et accéder au dossier :

```bash
git clone https://github.com/aimeaimeaime/inf222-blog-api
cd blog-api-tp
```

2. Installer les dépendances :

```bash
npm install
```

3. Lancer le serveur :

```bash
node app.js
```

---

## 🌐 Accès à l’application

- API : http://localhost:3000/api/articles
- Documentation Swagger : http://localhost:3000/api-docs

---

## 📌 Fonctionnalités

- Créer un article → POST /api/articles
- Récupérer tous les articles → GET /api/articles
- Récupérer un article par ID → GET /api/articles/{id}
- Modifier un article → PUT /api/articles/{id}
- Supprimer un article → DELETE /api/articles/{id}
- Rechercher un article → GET /api/articles/search?query=texte

---

## 🧪 Tests

Les endpoints peuvent être testés avec Postman ou directement via Swagger UI.

---

## 📦 Structure du projet

```
blog-api-tp/
│
├── config/         # Configuration base de données
├── models/         # Modèles Sequelize
├── controllers/    # Logique métier
├── routes/         # Routes API + Swagger
├── app.js          # Fichier principal
└── README.md
```



## 👨‍💻 Auteur

Nom : BABINE BAMBE AIME
Matricule: 23V2213
Filière : INFORMATIQUE 
UE : INF222  

---

## 📎 Remarque

Ce projet a été réalisé dans un objectif pédagogique afin de comprendre le fonctionnement des API REST et du développement backend.