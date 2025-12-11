// EXERCICES STEP 01 – ES6+
// Complète le code pour que les tests passent

// 1. Utilise let ou const
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 0);   // doit afficher 0 1 2
  }
  // ↓ refactor avec let pour corriger le bug
  
  // 2. Arrow function
  const multiply = (a, b) => /* ton code */;
  console.log(multiply(3, 4)); // 12
  
  // 3. Template literal
  const name = 'Node';
  const msg = /* ton code */;
  console.log(msg); // "J'adore Node !"
  
  // 4. Destructuring
  const user = { first: 'Ada', last: 'Lovelace' };
  // extrait first et last en une ligne
  
  // 5. async/await
  async function fetchUser() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users/1');
    const user = await res.json();
    return user.name;
  }
  fetchUser().then(console.log); // "Leanne Graham"
  
  /* Tests automatiques (ne touche pas) */
  import assert from 'assert';
  assert.strictEqual(multiply(2, 5), 10);
  console.log('✓ All tests passed');