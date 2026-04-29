const NUM_ITERATIONS = 10000;
const ARR_LENGTH = 1000;

// Setup test data
const numbers = Array.from({ length: ARR_LENGTH }, (_, i) => ({
  num: i + 1,
  frequency: Math.floor(Math.random() * 100),
  lastDrawn: "some date"
}));

function testMapSpread() {
  const start = performance.now();
  for (let i = 0; i < NUM_ITERATIONS; i++) {
    const maxFreq = Math.max(...numbers.map(n => n.frequency), 1);
  }
  const end = performance.now();
  return end - start;
}

function testReduce() {
  const start = performance.now();
  for (let i = 0; i < NUM_ITERATIONS; i++) {
    const maxFreq = numbers.reduce((max, n) => n.frequency > max ? n.frequency : max, 1);
  }
  const end = performance.now();
  return end - start;
}

const mapTime = testMapSpread();
const reduceTime = testReduce();

console.log(`map+spread: ${mapTime.toFixed(2)}ms`);
console.log(`reduce: ${reduceTime.toFixed(2)}ms`);
console.log(`Improvement: ${((mapTime - reduceTime) / mapTime * 100).toFixed(2)}%`);
