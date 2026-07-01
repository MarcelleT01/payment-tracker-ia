require('dotenv').config(); //
const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Route test
app.get('/', (req, res) => {
  res.json({ message: 'Payment Tracker IA — Backend opérationnel ' });
});

// Route transactions
app.get('/api/transactions', async (req, res) => {
  try {
    const transactions = await stripe.charges.list({ limit: 20 });
    res.json({
      success: true,
      count: transactions.data.length,
      data: transactions.data.map(charge => ({
        id: charge.id,
        amount: charge.amount / 100,
        currency: charge.currency.toUpperCase(),
        status: charge.status,
        description: charge.description || 'Sans description',
        date: new Date(charge.created * 1000).toLocaleDateString('fr-FR'),
        heure: new Date(charge.created * 1000).toLocaleTimeString('fr-FR')
      }))
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Serveur lancé sur http://localhost:${PORT}`);
});