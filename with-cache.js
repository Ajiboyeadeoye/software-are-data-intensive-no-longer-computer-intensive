const cache = {};

function expensiveOperation(n) {
  if (cache[n]) {
    console.log("Returning from cache");
    return cache[n];
  }

  console.log("Doing expensive work...");
  const start = Date.now();
  while (Date.now() - start < 3000) {}

  const result = n * n;
  cache[n] = result;
  return result;
}

console.time("Total time");
console.log(expensiveOperation(10));
console.log(expensiveOperation(10));
console.timeEnd("Total time");
