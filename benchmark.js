const ITERATIONS = 10_000_000;

function bench(name, fn) {
  const start = performance.now();
  let dummy = 0;
  for (let i = 0; i < ITERATIONS; i++) {
    dummy += fn()[0]; // Use the array to prevent dead-code elimination
  }
  const end = performance.now();
  console.log(`${name}: ${end - start}ms`);
  return dummy;
}

// Inside inline allocation
function runInline() {
  return [0, 0, 0, 0, 0, 0];
}

// Outside allocation
const EMPTY_SET = [0, 0, 0, 0, 0, 0];
function runConstant() {
  return EMPTY_SET;
}

console.log(`Running benchmark with ${ITERATIONS.toLocaleString()} iterations...`);

// We need to run them without interfering JIT behavior.
bench("Constant Array Reference", runConstant);
bench("Inline Array Allocation", runInline);
