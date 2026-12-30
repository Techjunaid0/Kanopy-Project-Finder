// Prints an allowlist entry for src/config/authorized-users.ts.
// Usage: npm run user:create -- name@company.com "Full Name" [password]
import { randomBytes, scryptSync } from "node:crypto";

const [email, name, suppliedPassword] = process.argv.slice(2);

if (!email?.includes("@") || !name) {
  console.error(
    'Usage: npm run user:create -- name@company.com "Full Name" [password]'
  );
  process.exit(1);
}

const password = suppliedPassword ?? randomBytes(12).toString("base64url");
if (password.length < 10) {
  console.error("Use a password of at least 10 characters.");
  process.exit(1);
}

const salt = randomBytes(16).toString("hex");
const hash = scryptSync(password, salt, 64).toString("hex");

console.log("Add this entry to AUTHORIZED_USERS:\n");
console.log(`  {
    email: ${JSON.stringify(email.trim().toLowerCase())},
    name: ${JSON.stringify(name)},
    passwordHash:
      "${salt}:${hash}",
  },`);
console.log(`\nPassword (shown once, share it privately): ${password}`);
