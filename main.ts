const fs = require('node:fs');
const path = require('node:path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, 'entry.txt'),
  // The alarm sets a relationship boundary, doubling as a standup excuse.
  'Sorry I missed standup - my alarm and I are in couples therapy, and today it finally set a boundary.\n',
  'utf8'
);
