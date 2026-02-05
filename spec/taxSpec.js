const { calculateTax } = require('../src/tax');

describe("Tax Calculator", () => {
  it("calculates 10% tax for income <= 10000", () => {
    expect(calculateTax(10000)).toBe(1000);
  });

  it("calculates 20% tax for income <= 50000", () => {
    expect(calculateTax(50000)).toBe(10000);
  });

  it("calculates 30% tax for income > 50000", () => {
    expect(calculateTax(100000)).toBe(30000);
  });
});
