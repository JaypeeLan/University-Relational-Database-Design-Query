function generateReport(name, scores) {
    const total = scores.reduce((acc, val) => acc + val, 0);
    const average = total / scores.length;
    const status = average >= 10 ? 'Pass' : 'Fail';

    return `
Report for ${name}:
Scores: ${scores.join(', ')}
Average: ${average.toFixed(2)}
Status: ${status}
`;
}

module.exports = { generateReport };
