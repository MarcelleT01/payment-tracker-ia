require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Route test
app.get('/', (req, res) => {
  res.json({ message: 'Payment Tracker IA — Backend opérationnel' });
});

// Route transactions 
const transactionsRouter = require('./routes/transactions');
app.use('/api/transactions', transactionsRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});