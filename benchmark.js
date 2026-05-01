const iterations = 1000000;
const numbers = Array.from({ length: 58 }, (_, i) => ({ frequency: Math.floor(Math.random() * 100) }));

console.time('map_spread');
for (let i = 0; i < iterations; i++) {
  const maxFreq = Math.max(...numbers.map(n => n.frequency), 1);
}
console.timeEnd('map_spread');

console.time('reduce');
for (let i = 0; i < iterations; i++) {
  const maxFreq = numbers.reduce((max, n) => (n.frequency > max ? n.frequency : max), 1);
}
console.timeEnd('reduce');
