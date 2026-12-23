const productName = "Nike";
const basePrice = 90;
const isAvailable = true;

let discountPercent: number;

if (basePrice > 100) {
  discountPercent = 15;
} else {
  discountPercent = 0;
}

function buildProductSummary(
  name: string,
  price: number,
  discount: number,
  available: boolean,
): string {
  return `Nazwa produktu: ${name} \nCena: ${price}\nZnizka: ${discount}\nDostępność: ${available}`;
}

console.log(
  buildProductSummary(productName, basePrice, discountPercent, isAvailable),
);
