import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

writeFileSync(
  path.join(root, 'index.js'),
  `// Generated from src/app.ts by \`npm run build\`. Do not edit.\nimport './dist/app.js';\n`,
);
