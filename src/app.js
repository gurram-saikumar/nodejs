const express = require("express");
const morgan = require("morgan");
const { Pool } = require('pg');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
require('dotenv').config();

const app = express();

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'CRUD Node.js PostgreSQL API',
      version: '1.0.0',
      description: 'API documentation for CRUD Node.js PostgreSQL',
    },
    servers: [
      {
        url: 'http://localhost:' + (process.env.PORT || 3000),
      },
    ],
    components: {
      schemas: {
        Category: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'Electronics' },
          },
        },
        SubCategory: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'Mobile Phones' },
            category_id: { type: 'integer', example: 1 },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const pool = new Pool({
  host: process.env.PGHOST,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
  port: process.env.PGPORT,
});

// Importing routes
const customerRoutes = require('./routes/customer');
const categoryRoutes = require('./routes/category');

// settings
app.set('port', process.env.PORT || 3000);

// middlewares
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Make pool available in req
app.use((req, res, next) => {
  req.pool = pool;
  next();
});

// Routes
app.use('/', customerRoutes);
app.use('/', categoryRoutes);

// Starting the server
app.listen(app.get('port'), () => {
  console.log('Server on port ' + app.get('port'));
});