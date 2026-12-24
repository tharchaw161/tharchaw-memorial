// Choose the name and password for the site. Run: npm run set-password
// Only a one-way hash is saved, in .env.local. The password itself is not stored.
import { randomBytes, scryptSync } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';

const ask = createInterface({ input: process.stdin, output: process.stdout });
const name = (await ask.question('Name people will type: ')).trim();
const password = (await ask.question('New password (12 characters or more, not the old one): ')).trim();
ask.close();
if (!name || password.length < 12) {
  console.error('\nNothing saved. The name cannot be empty and the password needs at least 12 characters.');
  process.exit(1);
}

const salt = randomBytes(16);
const key = scryptSync(`${name.toLowerCase()}\n${password}`, salt, 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
const values = { SITE_LOGIN_HASH: `${salt.toString('hex')}:${key.toString('hex')}`, SESSION_SECRET: randomBytes(32).toString('hex') };

const file = '.env.local';
let text = existsSync(file) ? readFileSync(file, 'utf8') : '';
for (const [k, v] of Object.entries(values)) {
  const line = new RegExp(`^${k}=.*$`, 'm');
  text = line.test(text) ? text.replace(line, `${k}=${v}`) : `${text.trimEnd()}\n${k}=${v}\n`;
}
writeFileSync(file, text.trimStart());
console.log('\nSaved in .env.local. Restart the site to use it. Copy the same values to your host when you publish.');
