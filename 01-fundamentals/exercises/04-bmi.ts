function calculateBmi(weightKg: number, heightMeters: number): number {
  return weightKg / (heightMeters * heightMeters);
}
const rawData = JSON.parse('{"weight": "80", "height": "1.8"}');
console.log(calculateBmi(Number(rawData.weight), Number(rawData.height)));
