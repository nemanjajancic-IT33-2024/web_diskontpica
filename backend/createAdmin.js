const dns = require('dns');
dns.setServers(['1.1.1.1', '1.0.0.1']);
 
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
 
const User = require('./models/userModel');
 
// IZMENI OVE PODATKE PO ŽELJI
const ADMIN_IME = 'Admin Korisnik';
const ADMIN_EMAIL = 'admin@diskontpica.rs';
const ADMIN_LOZINKA = 'admin123';
const ADMIN_DATUM_RODJENJA = '2006-02-18';
 
mongoose.connect(process.env.MONGO_URI, { family: 4 })
  .then(async () => {
    const postoji = await User.findOne({ email: ADMIN_EMAIL });
    if (postoji) {
      postoji.role = 'admin';
      await postoji.save();
      console.log(`Korisnik ${ADMIN_EMAIL} je sad admin!`);
    } else {
      await User.create({ ime: ADMIN_IME, email: ADMIN_EMAIL, password: ADMIN_LOZINKA, role: 'admin', datumRodjenja: ADMIN_DATUM_RODJENJA });
      console.log(`Admin nalog kreiran: ${ADMIN_EMAIL} / ${ADMIN_LOZINKA}`);
    }
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
 