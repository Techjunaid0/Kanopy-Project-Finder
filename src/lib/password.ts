import "server-only";
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify<string, string, number, Buffer>(scrypt);
const KEY_LENGTH = 64;

// Checked when the email is unknown, so both failures take similar time.
const DUMMY_HASH = `${randomBytes(16).toString("hex")}:${randomBytes(KEY_LENGTH).toString("hex")}`;

export async function verifyPassword(
  password: string,
  storedHash: string | undefined
): Promise<boolean> {
  const [salt, hash] = (storedHash ?? DUMMY_HASH).split(":");
  if (!salt || !hash) return false;

  const expected = Buffer.from(hash, "hex");
  const actual = await scryptAsync(password, salt, KEY_LENGTH);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
