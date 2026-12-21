function calculateOrderTotal(
  unitPrice: number,
  quantity: number,
  shippingCost: number,
): number {
  return unitPrice * quantity + shippingCost;
}
const rawOrder = JSON.parse(
  '{"unitPrice": 25, "quantity": 2, "shippingCost": "15"}',
);
console.log(
  calculateOrderTotal(
    rawOrder.unitPrice,
    rawOrder.quantity,
    Number(rawOrder.shippingCost),
  ),
);
