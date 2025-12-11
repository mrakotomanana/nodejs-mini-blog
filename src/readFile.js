// Module fs : lire un fichier
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'hello.txt');
const text = fs.readFileSync(file, 'utf8');
console.log('Contenu :', text);

// Écriture
fs.writeFileSync(path.join(__dirname, 'output.txt'), 'Généré par Node\n');
console.log('Fichier output.txt créé');