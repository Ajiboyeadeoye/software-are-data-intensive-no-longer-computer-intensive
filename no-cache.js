function expensiveOperation(n) {
  console.log("Doing expensive work...");
  
  // simulate slow work
  const start = Date.now();
  while (Date.now() - start < 3000) {} // 3 seconds delay

  return n * n;
}

console.time("Total time");
console.log(expensiveOperation(10));
console.log(expensiveOperation(10));
console.timeEnd("Total time");
