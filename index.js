const { generateReport } = require('./reportGenerator');

const report = generateReport('John', [12, 15, 8, 10]);
console.log(report);
