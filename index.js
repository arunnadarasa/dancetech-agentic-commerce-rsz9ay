require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.post('/verify', (req, res) => {
  const paymentHeader = req.headers['x-402-payment'];
  
  if (!paymentHeader) {
    return res.status(402).json({
      error: "Payment Required",
      payment: {
        amount: "10000",
        token: "USDC",
        payee: process.env.WALLET_ADDRESS || "0xSimulated"
      }
    });
  }

  // Mock validation
  const result = {
    receipt_id: 'dv_' + Date.now(),
    result: {
      status: 'recorded',
      confidence: 0.85,
      style_valid: true,
      move_name: req.body.move_name,
      style: req.body.style
    }
  };

  res.json(result);
});

app.listen(port, () => {
  console.log(`DanceTech Agentic Commerce server running on port ${port}`);
});