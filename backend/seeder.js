const dns = require('dns');
dns.setServers(['1.1.1.1', '1.0.0.1']);

const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Product = require('./models/productModel');

const products = [
  // Stari mock proizvodi
  { naziv: 'Johnnie Walker Black Label', opis: 'Blended Scotch viski starosti 12 godina', cena: 4200, kategorija: 'Viski', tip: 'alkohol', alkohol: 5.0,zapremina: '0.7L', na_stanju: 48, akcija: false, popust: 0,slika: '/images/johnnie-walker.png' },
  { naziv: 'Heineken Premium', opis: 'Holandsko premium pivo', cena: 180, kategorija: 'Pivo', tip: 'alkohol', alkohol: 5.0,zapremina: '0.5L', na_stanju: 120, akcija: false, popust: 0, slika: '/images/heineken.png' },
  { naziv: 'Coca-Cola Zero', opis: 'Gazirana pića bez šećera', cena: 120, kategorija: 'Gazirani sokovi', tip: 'bezalkohol', zapremina: '1.5L', na_stanju: 200, akcija: true, popust: 15, slika: '/images/coca-cola-zero.png' },
  { naziv: 'Aperol', opis: 'Italijanski aperitiv narandžaste boje', cena: 1650, kategorija: 'Liker', tip: 'alkohol', alkohol: 5.0,zapremina: '0.7L', na_stanju: 36, akcija: false, popust: 0, slika: '/images/aperol.png' },
  { naziv: 'Doncafe Moment', opis: 'Instant kafa vrhunskog kvaliteta', cena: 650, kategorija: 'Kafa', tip: 'bezalkohol', zapremina: '200g', na_stanju: 80, akcija: false, popust: 0, slika: '/images/doncafe.png' },
  { naziv: 'Red Bull Energy Drink', opis: 'Energetski napitak sa taurinom i kofeinom', cena: 220, kategorija: 'Energetska pića', tip: 'bezalkohol', zapremina: '0.25L', na_stanju: 150, akcija: true, popust: 10, slika: '/images/redbull.png' },
  { naziv: 'Jameson Irish Whiskey', opis: 'Trojno destiliran irski viski', cena: 3100, kategorija: 'Viski', tip: 'alkohol', alkohol: 5.0,zapremina: '0.7L', na_stanju: 42, akcija: false, popust: 0, slika: '/images/jameson.png' },
  { naziv: 'San Pellegrino Aranciata', opis: 'Italijansko gazirano piće od narandže', cena: 280, kategorija: 'Sokovi', tip: 'bezalkohol', zapremina: '0.33L', na_stanju: 90, akcija: false, popust: 0, slika: '/images/sanpellegrino.png' },
  { naziv: 'Absolut Vodka', opis: 'Čista švedska votka od pšenice', cena: 2400, kategorija: 'Votka', tip: 'alkohol', zapremina: '0.7L', na_stanju: 55, akcija: false, popust: 0, slika: '/images/absolut-vodka.png' },
  { naziv: 'Cedevita Narandža', opis: 'Vitaminski napitak u prahu bogat vitaminom C', cena: 320, kategorija: 'Sokovi u prahu', tip: 'bezalkohol', zapremina: '500g', na_stanju: 180, akcija: true, popust: 20, slika: '/images/cedevita.png' },
  { naziv: 'Moët & Chandon Brut', opis: 'Kultni francuski šampanjac', cena: 8500, kategorija: 'Šampanjac', tip: 'alkohol', alkohol: 5.0,zapremina: '0.75L', na_stanju: 24, akcija: false, popust: 0, slika: '/images/moet.png' },
  { naziv: 'Evian Natural Water', opis: 'Prirodna mineralna voda sa Alpima', cena: 150, kategorija: 'Voda', tip: 'bezalkohol', zapremina: '1.5L', na_stanju: 300, akcija: false, popust: 0, slika: '/images/evian.png' },
  { naziv: 'Jelen pivo', opis: 'Domaće svetlo pivo', cena: 120, kategorija: 'Pivo', tip: 'domace', alkohol: 5.0, zapremina: '0.5L', na_stanju: 100, akcija: true, popust: 20, slika: '/images/jelen pivo.png' },
  { naziv: 'Lav pivo', opis: 'Domaće pivo punog ukusa', cena: 110, kategorija: 'Pivo', tip: 'domace', alkohol: 5.0, zapremina: '0.5L', na_stanju: 80, akcija: true, popust: 10, slika: '/images/lav pivo.png' },
  { naziv: 'Corona', opis: 'Meksičko pivo', cena: 200, kategorija: 'Pivo', tip: 'strano', alkohol: 4.5, zapremina: '0.33L', na_stanju: 50, akcija: false, popust: 0, slika: '/images/corona pivo.png' },
  { naziv: 'Stella Artois', opis: 'Belgijsko pivo', cena: 190, kategorija: 'Pivo', tip: 'strano', alkohol: 5.2, zapremina: '0.33L', na_stanju: 70, akcija: false, popust: 0, slika: '/images/stella pivo.png' },
  { naziv: 'Nektar pivo', opis: 'Banjalučko pivo', cena: 115, kategorija: 'Pivo', tip: 'domace', alkohol: 4.9, zapremina: '0.5L', na_stanju: 90, akcija: true, popust: 15, slika: '/images/nektar pivo.png' },
  { naziv: 'Zaječarsko pivo', opis: 'Srpsko pivo iz Zaječara', cena: 100, kategorija: 'Pivo', tip: 'domace', alkohol: 5.0, zapremina: '0.5L', na_stanju: 120, akcija: true, popust: 20, slika: '/images/zajecarsko pivo.png' },
  { naziv: 'NesTea', opis: 'Osvezavajuci ledeni caj sa ukusom breskve', cena: 100, kategorija: 'Sokovi', tip: 'bezalkohol', zapremina: '0.5L', na_stanju: 250, akcija: false, popust: 0, slika: '/images/nestea.jpg' },
  { naziv: 'Tube sok', opis: 'Voćni sok u tubici', cena: 80, kategorija: 'Sokovi', tip: 'bezalkohol', zapremina: '0.5L', na_stanju: 150, akcija: false, popust: 0, slika: '/images/tube-sok.png' },
  { naziv: 'Guarana', opis: 'Energetski napitak sa guaranom', cena: 180, kategorija: 'Energetska pića', tip: 'bezalkohol', zapremina: '0.5L', na_stanju: 120, akcija: false, popust: 0, slika: '/images/guarana.png' },
  { naziv: 'Hennessy VS', opis: 'Francuski konjak svetske klase', cena: 5500, kategorija: 'Konjak', tip: 'alkohol', alkohol: 5.0,zapremina: '0.7L', na_stanju: 30, akcija: false, popust: 0, slika: '/images/hennessy.png' },
  { naziv: 'Rosa', opis: 'Prirodna mineralna voda iz Srbije', cena: 80, kategorija: 'Voda', tip: 'bezalkohol', zapremina: '1.5L', na_stanju: 300, akcija: false, popust: 0, slika: '/images/rosa.png' },
  { naziv: 'Aqua Viva', opis: 'Izvorska voda iz Srbije', cena: 75, kategorija: 'Voda', tip: 'bezalkohol', zapremina: '1.5L', na_stanju: 280, akcija: false, popust: 0, slika: '/images/aqua-viva.png' },
  { naziv: 'Knjaz Miloš', opis: 'Srpska prirodna mineralna voda', cena: 90, kategorija: 'Voda', tip: 'bezalkohol', zapremina: '1.25L', na_stanju: 250, akcija: false, popust: 0, slika: '/images/knjaz-milos.png' },
  { naziv: 'Nectar sok', opis: 'Voćni sok domaće proizvodnje', cena: 130, kategorija: 'Sokovi', tip: 'bezalkohol', zapremina: '1.0L', na_stanju: 160, akcija: false, popust: 0, slika: '/images/nectar-sok.png' },
  { naziv: 'Sola sok', opis: 'Voćni sok od prirodnih sastojaka', cena: 120, kategorija: 'Sokovi', tip: 'bezalkohol', zapremina: '1.0L', na_stanju: 140, akcija: false, popust: 0, slika: '/images/sola-sok.png' },
  { naziv: 'Joy sok zova', opis: 'Osvežavajući sok od zove', cena: 140, kategorija: 'Sokovi', tip: 'bezalkohol', zapremina: '1.0L', na_stanju: 100, akcija: false, popust: 0, slika: '/images/joy-sok-zova.png' },
  { naziv: 'Pepsi Limun', opis: 'Gazirana pića sa ukusom limuna', cena: 120, kategorija: 'Gazirani sokovi', tip: 'bezalkohol', zapremina: '1.5L', na_stanju: 180, akcija: true, popust: 10, slika: '/images/pepsi-limun.png' },
  { naziv: 'Pepsi', opis: 'Klasična gazirana pića', cena: 110, kategorija: 'Gazirani sokovi', tip: 'bezalkohol', zapremina: '1.5L', na_stanju: 200, akcija: false, popust: 0, slika: '/images/pepsi.png' },
  { naziv: 'Coca-Cola', opis: 'Originalna gazirana Coca-Cola', cena: 120, kategorija: 'Gazirani sokovi', tip: 'bezalkohol', zapremina: '1.5L', na_stanju: 200, akcija: false, popust: 0, slika: '/images/coca-cola.png' },
  { naziv: 'Fanta', opis: 'Gazirana pića od narandže', cena: 110, kategorija: 'Gazirani sokovi', tip: 'bezalkohol', zapremina: '1.5L', na_stanju: 180, akcija: false, popust: 0, slika: '/images/fanta.png' },
  { naziv: 'Sprite', opis: 'Gazirana pića sa ukusom limete i limuna', cena: 110, kategorija: 'Gazirani sokovi', tip: 'bezalkohol', zapremina: '1.5L', na_stanju: 180, akcija: false, popust: 0, slika: '/images/sprite.png' },
  { naziv: 'Jack Daniel\'s', opis: 'Tennessee viski od crnog uglja', cena: 3800, kategorija: 'Viski', tip: 'alkohol', alkohol: 5.0,zapremina: '0.7L', na_stanju: 45, akcija: false, popust: 0, slika: '/images/jack-daniels.png' },
  { naziv: 'Gorki list', opis: 'Domaći biljni liker sa gorkim ukusom', cena: 950, kategorija: 'Liker', tip: 'alkohol', alkohol: 5.0, zapremina: '0.7L', na_stanju: 60, akcija: false, popust: 0, slika: '/images/gorki-list.png' },
  { naziv: 'Chivas Regal', opis: 'Blended Scotch viski starosti 12 godina', cena: 4800, kategorija: 'Viski', tip: 'alkohol', alkohol: 5.0 ,zapremina: '0.7L', na_stanju: 35, akcija: false, popust: 0, slika: '/images/chivas.png' },
  { naziv: 'Vinjak', opis: 'Domaći srpski vinjak od grožđa', cena: 850, kategorija: 'Konjak', tip: 'alkohol', alkohol: 5.0 ,zapremina: '0.7L', na_stanju: 70, akcija: true, popust: 20, slika: '/images/vinjak.png' },
  { naziv: 'Madri pivo', opis: 'Pivo sa autenticnim ukusom Madrida', cena: 90, kategorija: 'Pivo', tip: 'strano', alkohol: 5.0, zapremina: '0.4L', na_stanju: 200, akcija: true, popust: 20, slika: '/images/madri.png' },
];

mongoose.connect(process.env.MONGO_URI, { family: 4 })
  .then(async () => {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Proizvodi dodati!');
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });