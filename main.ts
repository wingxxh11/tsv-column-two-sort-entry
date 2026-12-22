import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
const file = readdirSync(process.env.MAKEFUN_INPUT_DIR)[0], lines = readFileSync(process.env.MAKEFUN_INPUT_DIR + '/' + file, 'utf8').slice(0, -1).split('\n'), key = line => line.split('\t')[1].replace(/\d+/g, x => x.padStart(100, 0));
lines.sort((a, b) => (key(a) > key(b)) - (key(a) < key(b)));
writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + '/' + file.slice(0, -2) + 'out', lines.join('\n') + '\n');
