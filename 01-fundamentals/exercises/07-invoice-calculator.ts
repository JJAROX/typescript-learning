const rawInvoice = JSON.parse(
  '{"client": "Acme Corp", "netAmount": "250.5", "vatRate": "0.23", "isPaid": "false"}',
);

const client: string = String(rawInvoice.client);
const netAmount: number = Number(rawInvoice.netAmount);
const vatRate: number = Number(rawInvoice.vatRate);
const isPaid: boolean = rawInvoice.isPaid === "true";

let paymentStatus: string;

if (isPaid) {
  paymentStatus = "OPŁACONA";
} else {
  paymentStatus = "OCZEKUJE NA PŁATNOŚĆ";
}

function calculateGrossAmount(net: number, vatRate: number): number {
  return net * (1 + vatRate);
}

console.log(
  `Nazwa klienta: ${client}\nKwota brutto: ${calculateGrossAmount(netAmount, vatRate).toFixed(2)}\nStatus płatności: ${paymentStatus}`,
);
