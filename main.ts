import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const text = readdirSync('/input')[0];
writeFileSync('/output/' + text.slice(0, -2) + 'out', readFileSync('/input/' + text).map((value) => value^32*((value|32)>96&&(value|32)<123)));