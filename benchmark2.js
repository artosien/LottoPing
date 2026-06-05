const numbers = Array.from({ length: 58 }, (_, i) => ({
  num: i + 1,
  frequency: Math.floor(Math.random() * 100),
  lastDrawn: "1/1/2023"
}));

const ITERATIONS = 1000000;

console.time("baseline");
for (let i = 0; i < ITERATIONS; i++) {
  const maxFreq = Math.max(...numbers.map(n => n.frequency), 1);
}
console.timeEnd("baseline");

console.time("optimized_ternary");
for (let i = 0; i < ITERATIONS; i++) {
  const maxFreq = numbers.reduce((max, n) => n.frequency > max ? n.frequency : max, 1);
}
console.timeEnd("optimized_ternary");

console.time("optimized_mathmax");
for (let i = 0; i < ITERATIONS; i++) {
  const maxFreq = numbers.reduce((max, n) => Math.max(max, n.frequency), 1);
}
console.timeEnd("optimized_mathmax");
