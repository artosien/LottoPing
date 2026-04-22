const numbers = Array.from({ length: 58 }, (_, i) => ({ num: i + 1, frequency: Math.random() * 100 }));
const generatedSet = [10, 23, 44, 5, 38, 51];

console.time('baseline');
for (let i = 0; i < 100000; i++) {
  generatedSet.map((num) => {
    const numData = numbers.find(n => n.num === num)
    const freq = numData?.frequency || 0
    return freq;
  });
}
console.timeEnd('baseline');

console.time('optimized-memo');
const numbersMap = new Map(numbers.map(n => [n.num, n]));
for (let i = 0; i < 100000; i++) {
  generatedSet.map((num) => {
    const numData = numbersMap.get(num)
    const freq = numData?.frequency || 0
    return freq;
  });
}
console.timeEnd('optimized-memo');
