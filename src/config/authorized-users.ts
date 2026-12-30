import "server-only";

/**
 * Team allowlist: the only people who can sign in.
 *
 * To add someone, run:   npm run user:create -- name@company.com "Full Name"
 * and paste the entry it prints into the list below.
 *
 * To revoke access, delete the entry. Existing sessions stop working on their
 * next request, because every request is checked against this list.
 *
 * Passwords are stored only as salted scrypt hashes.
 */
export interface AuthorizedUser {
  email: string;
  name: string;
  passwordHash: string;
}

export const AUTHORIZED_USERS: readonly AuthorizedUser[] = [
  {
    email: "demo@kanopy.example",
    name: "Demo User",
    passwordHash:
      "c72b8fbb30fc3eed197cd24ace2cd397:12446021f4b5f9d97d398908e0546eb9ddb9780b541592d831b22f295e0777a18d4205d49e24187399a60ebdce45cc575f772e536e6ac83d282f9f5e17915d73",
  },
];

export function findAuthorizedUser(email: string): AuthorizedUser | undefined {
  const normalized = email.trim().toLowerCase();
  return AUTHORIZED_USERS.find(
    (user) => user.email.toLowerCase() === normalized
  );
}
