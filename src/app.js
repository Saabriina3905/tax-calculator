const express = require('express');
const { calculateTax } = require('./tax');

const app = express();

app.get('/tax', (req, res) => {
  const income = Number(req.query.income);
  const tax = calculateTax(income);
  res.json({ income, tax });
});

app.listen(8080, () => {
  console.log('Tax Calculator running on port 8080');
});
