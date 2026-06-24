const express = require('express');
const router = express.Router();
const Product = require('../models/productModel');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.kategorija && req.query.kategorija !== 'Sve')
      filter.kategorija = req.query.kategorija;
    if (req.query.tip && req.query.tip !== 'svi')
      filter.tip = req.query.tip;
    if (req.query.keyword)
      filter.naziv = { $regex: req.query.keyword, $options: 'i' };
    const products = await Product.find(filter);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Nije pronađen' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', protect, admin, async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', protect, admin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Obrisan' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;