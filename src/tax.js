function calculateTax(income) {
  if (income <= 10000) return income * 0.1;
  if (income <= 50000) return income * 0.2;
  return income * 0.3;
}

module.exports = { calculateTax };
