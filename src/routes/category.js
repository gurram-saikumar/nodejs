const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Get all categories
 *     responses:
 *       200:
 *         description: List of categories
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Category'
 *   post:
 *     summary: Add a new category
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Category'
 *     responses:
 *       201:
 *         description: Category created
 *
 * /subcategories:
 *   get:
 *     summary: Get all subcategories
 *     responses:
 *       200:
 *         description: List of subcategories
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/SubCategory'
 *   post:
 *     summary: Add a new subcategory
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SubCategory'
 *     responses:
 *       201:
 *         description: SubCategory created
 */

// Sample GET all categories
router.get('/categories', async (req, res) => {
  try {
    const result = await req.pool.query('SELECT * FROM category');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Sample POST category
router.post('/categories', async (req, res) => {
  const { name } = req.body;
  try {
    const result = await req.pool.query('INSERT INTO category (name) VALUES ($1) RETURNING *', [name]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Sample GET all subcategories
router.get('/subcategories', async (req, res) => {
  try {
    const result = await req.pool.query('SELECT * FROM subcategory');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Sample POST subcategory
router.post('/subcategories', async (req, res) => {
  const { name, category_id } = req.body;
  try {
    const result = await req.pool.query('INSERT INTO subcategory (name, category_id) VALUES ($1, $2) RETURNING *', [name, category_id]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
