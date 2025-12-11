console.log('1. Sync 1');

setTimeout(() => console.log('2. setTimeout 0 ms'), 0);

Promise.resolve().then(() => console.log('3. Promise microtask'));

process.nextTick(() => console.log('4. nextTick'));

console.log('5. Sync 2');

// Ordre attendu : 1 5 4 3 2