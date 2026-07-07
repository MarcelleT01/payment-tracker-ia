const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// GET toutes les transactions
router.get('/', async (req, res) => {
  try {
    const charges = await stripe.charges.list({ limit: 20 });
    
    const transactions = charges.data.map(charge => ({
      id: charge.id,
      amount: charge.amount / 100,
      currency: charge.currency.toUpperCase(),
      status: charge.status,
      description: charge.description || 'Sans description',
      date: new Date(charge.created * 1000).toLocaleDateString('fr-FR'),
      heure: new Date(charge.created * 1000).toLocaleTimeString('fr-FR'),
      isAnomalie: charge.amount / 100 > 5000
    }));

    res.json({
      success: true,
      count: transactions.length,
      volume_total: transactions.reduce((sum, t) => sum + t.amount, 0).toFixed(2),
      anomalies: transactions.filter(t => t.isAnomalie).length,
      data: transactions
    });

  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET une transaction par ID
router.get('/:id', async (req, res) => {
  try {
    const charge = await stripe.charges.retrieve(req.params.id);
    
    res.json({
      success: true,
      data: {
        id: charge.id,
        amount: charge.amount / 100,
        currency: charge.currency.toUpperCase(),
        status: charge.status,
        description: charge.description || 'Sans description',
        date: new Date(charge.created * 1000).toLocaleDateString('fr-FR'),
        heure: new Date(charge.created * 1000).toLocaleTimeString('fr-FR'),
        isAnomalie: charge.amount / 100 > 5000
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;