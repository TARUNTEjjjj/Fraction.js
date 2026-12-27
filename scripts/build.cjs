'use strict';
// Generate each package entry from one source. Never rewrite source attribution,
// documentation or license files during an ordinary build.
const fs = require('node:fs');
const path = require('node:path');
const { transformSync } = require('esbuild');
const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'src/fraction.js'), 'utf8').replace(/\r\n/g, '\n');
const license = source.match(/^\/\*\*[\s\S]*?@license[\s\S]*?\*\//)?.[0];
if (!license) throw Error('Missing library license header');
const body = source.slice(license.length).trim();
const common = `Object.defineProperty(Fraction, "__esModule", { 'value': true });
Fraction['default'] = Fraction;
Fraction['Fraction'] = Fraction;
module['exports'] = Fraction;`;
const standalone = `'use strict';
(function(root) {
  ${body}
  if (typeof define === 'function' && define.amd) {
    define([], function() { return Fraction; });
  } else if (typeof module === 'object' && module.exports) {
    ${common}
  } else {
    root.Fraction = Fraction;
  }
})(typeof globalThis === 'object' ? globalThis : this);`;
const compact = transformSync(standalone, { minify: true, target: 'es2020', legalComments: 'none' }).code;
const outputs = {
  'fraction.js': `'use strict';\n\n${body}\n\n${common}\n`,
  'fraction.mjs': `'use strict';\n\n${body}\nexport {\n  Fraction as default, Fraction\n};\n`,
  'fraction.min.js': compact,
};
const directory = path.join(root, 'dist');
fs.mkdirSync(directory, { recursive: true });
for (const [file, code] of Object.entries(outputs)) {
  fs.writeFileSync(path.join(directory, file), license + '\n' + code);
}
