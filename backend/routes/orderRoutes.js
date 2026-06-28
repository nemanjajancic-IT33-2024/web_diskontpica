const express = require('express');
const router = express.Router();
const Order = require('../models/orderModel');
const Product = require('../models/productModel');
const User = require('../models/userModel');
const { protect, admin } = require('../middleware/authMiddleware');
const { isPunoletan } = require('./userRoutes');

router.post('/', protect, async (req, res) => {
  try {
    const stavke = req.body.stavke || [];
    const productIds = stavke.map((x) => x.proizvod);
    const products = await Product.find({ _id: { $in: productIds } });
    const sadrziAlkohol = products.some((p) => p.alkohol > 0);

    if (sadrziAlkohol) {
      const user = await User.findById(req.user._id);
      if (!isPunoletan(user?.datumRodjenja)) {
        return res.status(403).json({ message: 'Morate imati najmanje 18 godina da biste poručili alkoholna pića' });
      }
    }

    const order = await Order.create({ ...req.body, korisnik: req.user._id });
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/mine', protect, async (req, res) => {
  try {
    const orders = await Order.find({ korisnik: req.user._id });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Nije pronađena' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/', protect, admin, async (req, res) => {
  try {
    const orders = await Order.find().populate('korisnik', 'ime email');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id/status', protect, admin, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;