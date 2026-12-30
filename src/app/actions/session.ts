// Deliberately not a "use server" file: exporting createSession from one would
// let any visitor call it and sign themselves in.
export { clearSession, getSession } from "@/lib/auth";
