const fs = require('fs');

// Read file content synchronously
const content = fs.readFileSync('message.txt', 'utf-8');

console.log(content);
