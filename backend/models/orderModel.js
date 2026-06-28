const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  korisnik: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  stavke: [{
    proizvod: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    naziv: String,
    kolicina: Number,
    cena: Number,
  }],
  ukupno: { type: Number, required: true },
  adresa: { type: String, default: '' },
  status: { type: String, default: 'u obradi' },
  datum: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);