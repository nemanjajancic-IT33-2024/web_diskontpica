const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  naziv: { type: String, required: true },
  opis: { type: String, default: '' },
  cena: { type: Number, required: true },
  kategorija: { type: String, default: 'Pivo' },
  tip: { type: String, default: '' },
  slika: { type: String, default: '' },
  zapremina: { type: String, default: '' },
  alkohol: { type: Number, default: 0 },
  na_stanju: { type: Number, default: 0 },
  akcija: { type: Boolean, default: false },
  popust: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);