function applyDiscount(price: number, discountPercent: number): number {
  return price - (price * discountPercent) / 100;
}

function formatPrice(amount: number, currency: string): string {
  return amount.toFixed(2) + " " + currency.toUpperCase();
}

const finalPrice = applyDiscount(200, 15);
console.log(formatPrice(finalPrice, "PLN"));
