const dns = require('dns');
dns.setServers(['1.1.1.1', '1.0.0.1']);

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());

// Rute
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/paypal', require('./routes/paypalRoutes'));


// Konekcija na MongoDB
mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000, family: 4 })
  .then(() => {
    console.log('MongoDB povezan');
    app.listen(process.env.PORT, () =>
      console.log('Server radi na portu ' + process.env.PORT)
    );
  })
  .catch(err => console.error('MongoDB greska:', err));