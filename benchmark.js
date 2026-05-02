const { performance } = require('perf_hooks');

const numbers = Array.from({ length: 100000 }, (_, i) => ({ frequency: Math.floor(Math.random() * 1000) }));

function testBaseline() {
    return Math.max(...numbers.map(n => n.frequency), 1);
}

function testOptimized() {
    return numbers.reduce((max, n) => n.frequency > max ? n.frequency : max, 1);
}

// Warmup
for (let i = 0; i < 100; i++) {
    testBaseline();
    testOptimized();
}

let baselineTime = 0;
let optimizedTime = 0;
const iterations = 1000;

let start = performance.now();
for (let i = 0; i < iterations; i++) {
    testBaseline();
}
baselineTime = performance.now() - start;

start = performance.now();
for (let i = 0; i < iterations; i++) {
    testOptimized();
}
optimizedTime = performance.now() - start;

console.log(`Baseline time: ${baselineTime.toFixed(2)} ms`);
console.log(`Optimized time: ${optimizedTime.toFixed(2)} ms`);
console.log(`Improvement: ${((baselineTime - optimizedTime) / baselineTime * 100).toFixed(2)}%`);
