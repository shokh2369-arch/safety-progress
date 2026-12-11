// Usage:  npm run hash-password            (prompts for the password)
//         npm run hash-password -- "secret"
// Prints a PASSWORD_HASH line to put in .env (or your host's environment variables).
import readline from 'node:readline';
import { hashPassword } from '../server/password.js';

async function ask() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  rl._writeToOutput = s => { if (s.includes('Password')) rl.output.write(s); };
  const pw = await new Promise(res => rl.question('Password: ', res));
  rl.close(); process.stdout.write('\n');
  return pw;
}

const pw = process.argv[2] ?? await ask();
if (!pw || pw.length < 8) { console.error('Use a password of at least 8 characters.'); process.exit(1); }
console.log(`PASSWORD_HASH=${hashPassword(pw)}`);
