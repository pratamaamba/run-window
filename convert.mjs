import fs from 'node:fs';
const record = JSON.parse(fs.readFileSync(process.argv[2] || 'fixtures/receipt.json', 'utf8'));
const zone = process.argv[3] || 'Asia/Jakarta';
const date = new Date(record.completedAt);
if (Number.isNaN(date.valueOf())) throw Error('invalid completion timestamp');
const local = new Intl.DateTimeFormat('en-CA', { timeZone: zone, dateStyle: 'full', timeStyle: 'short' }).format(date);
console.log(`${record.receipt} | ${record.completedAt} | ${local}`);