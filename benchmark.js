const iterations = 10000;
const arraySize = 58; // Typical max numbers
const data = Array.from({ length: arraySize }, (_, i) => ({
  num: i + 1,
  frequency: Math.floor(Math.random() * 100),
}));

// Baseline
const startMap = process.hrtime.bigint();
for (let i = 0; i < iterations; i++) {
  Math.max(...data.map(n => n.frequency), 1);
}
const endMap = process.hrtime.bigint();

// Optimized
const startReduce = process.hrtime.bigint();
for (let i = 0; i < iterations; i++) {
  data.reduce((max, n) => n.frequency > max ? n.frequency : max, 1);
}
const endReduce = process.hrtime.bigint();

console.log(`Baseline (map + spread): ${Number(endMap - startMap) / 1e6} ms`);
console.log(`Optimized (reduce): ${Number(endReduce - startReduce) / 1e6} ms`);
