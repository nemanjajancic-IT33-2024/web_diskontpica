const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const { protect, admin } = require('../middleware/authMiddleware');

const genToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

const isPunoletan = (datumRodjenja) => {
    if (!datumRodjenja) return false;
    const danas = new Date();
    const rodjen = new Date(datumRodjenja);
    let godine = danas.getFullYear() - rodjen.getFullYear();
    const mesecRazlika = danas.getMonth() - rodjen.getMonth();
    if (mesecRazlika < 0 || (mesecRazlika === 0 && danas.getDate() < rodjen.getDate())) {
        godine--;
    }
    return godine >= 18;
};

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && await user.matchPassword(password)) {
      res.json({ _id: user._id, ime: user.ime, email: user.email, role: user.role, datumRodjenja: user.datumRodjenja, isPunoletan: isPunoletan(user.datumRodjenja), token: genToken(user._id) });
    } else {
      res.status(401).json({ message: 'Pogrešan email ili lozinka' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { ime, email, password, datumRodjenja } = req.body;
    if (!datumRodjenja) return res.status(400).json({ message: 'Datum rođenja je obavezan' });
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email već postoji' });
    const user = await User.create({ ime, email, password, datumRodjenja });
    res.status(201).json({ _id: user._id, ime: user.ime, email: user.email, role: user.role, datumRodjenja: user.datumRodjenja, isPunoletan: isPunoletan(user.datumRodjenja), token: genToken(user._id) });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/profile', protect, async (req, res) => {
  res.json(req.user);
});

router.put('/profile', protect, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.user._id, req.body, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', protect, admin, async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

router.delete('/:id', protect, admin, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Obrisan' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
module.exports.isPunoletan = isPunoletan;