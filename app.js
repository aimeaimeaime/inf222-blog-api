const express = require('express');
const bodyParser = require('body-parser');
const sequelize = require('./config/database');
const articleRoutes = require('./routes/articleRoutes');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();
app.use(bodyParser.json());

// Config Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'Blog API INF222', version: '1.0.0' },
  },
  apis: ['./routes/*.js'], 
};
const specs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Routes
app.use('/api/articles', articleRoutes);

// Sync BDD et Lancement
sequelize.sync().then(() => {
  app.listen(3000, () => console.log('Serveur sur http://localhost:3000/api-docs'));
});
