const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
 
const PAYPAL_BASE = 'https://api-m.sandbox.paypal.com';
 
// Uzima access token od PayPal-a koristeci Client ID i Secret iz .env
async function getAccessToken() {
  const auth = Buffer.from(
    `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
  ).toString('base64');
 
  const response = await fetch(`${PAYPAL_BASE}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });
 
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error_description || 'Greška pri autentifikaciji sa PayPal-om');
  }
  return data.access_token;
}
 
// Kreira PayPal narudzbinu (poziva se kad korisnik klikne PayPal dugme)
router.post('/create-order', protect, async (req, res) => {
  try {
    const { ukupno } = req.body;
    if (!ukupno || ukupno <= 0) {
      return res.status(400).json({ message: 'Neispravan iznos' });
    }
 
    const accessToken = await getAccessToken();
 
    // PayPal sandbox po pravilu radi u USD; ukupno je u RSD pa konvertujemo
    // radi testiranja koristimo fiksni okvirni kurs - po potrebi promeni
    const iznosUSD = (ukupno / 108).toFixed(2);
 
    const response = await fetch(`${PAYPAL_BASE}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [
          {
            amount: {
              currency_code: 'USD',
              value: iznosUSD,
            },
          },
        ],
      }),
    });
 
    const data = await response.json();
    if (!response.ok) {
      return res.status(400).json(data);
    }
    res.json(data); // sadrzi data.id koji frontend koristi
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
// Potvrdjuje (capture) uplatu nakon sto korisnik odobri placanje na PayPal-u
router.post('/capture-order/:orderID', protect, async (req, res) => {
  try {
    const accessToken = await getAccessToken();
    const response = await fetch(
      `${PAYPAL_BASE}/v2/checkout/orders/${req.params.orderID}/capture`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
 
    const data = await response.json();
    if (!response.ok) {
      return res.status(400).json(data);
    }
    res.json(data); // data.status === 'COMPLETED' ako je uspesno
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
module.exports = router;