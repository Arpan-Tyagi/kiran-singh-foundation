// Cryptographic Admin Session Utility (Edge + Node compatible via Web Crypto API)

const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
export const ADMIN_SESSION_COOKIE = "ksf-admin-session";

export interface AdminSessionPayload {
  role: string;
  iat: number;
  exp: number;
}

function getSigningSecret(overrideSecret?: string): string | null {
  const secret = (
    overrideSecret ||
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PORTAL_SECRET ||
    ""
  ).trim();
  return secret.length > 0 ? secret : null;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const derivedKeyMaterial = await crypto.subtle.digest(
    "SHA-256",
    enc.encode(`ksf-session-v1:${secret}`)
  );
  return crypto.subtle.importKey(
    "raw",
    derivedKeyMaterial,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function createSignedAdminToken(
  role: string = "super_admin",
  overrideSecret?: string,
  nowMs: number = Date.now()
): Promise<string> {
  const secret = getSigningSecret(overrideSecret);
  if (!secret) {
    throw new Error("Admin session signing secret is not configured.");
  }
  const payload: AdminSessionPayload = {
    role,
    iat: nowMs,
    exp: nowMs + SESSION_TTL_MS,
  };
  const payloadB64 = toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const key = await importHmacKey(secret);
  const sigBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payloadB64));
  const sigB64 = toBase64Url(new Uint8Array(sigBuf));
  return `${payloadB64}.${sigB64}`;
}

export async function verifySignedAdminToken(
  token: string | undefined | null,
  overrideSecret?: string,
  nowMs: number = Date.now()
): Promise<AdminSessionPayload | null> {
  const secret = getSigningSecret(overrideSecret);
  if (!secret) return null;
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  try {
    const key = await importHmacKey(secret);
    const expectedSigBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payloadB64));
    const expectedSigB64 = toBase64Url(new Uint8Array(expectedSigBuf));
    if (!constantTimeEqual(sigB64, expectedSigB64)) {
      return null;
    }

    const decodedJson = new TextDecoder().decode(fromBase64Url(payloadB64));
    const payload = JSON.parse(decodedJson) as AdminSessionPayload;
    if (!payload || !payload.role || typeof payload.exp !== "number") {
      return null;
    }
    if (nowMs > payload.exp) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function requireAdminServerSession(): Promise<AdminSessionPayload> {
  const { cookies } = await import("next/headers");
  const { redirect } = await import("next/navigation");
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifySignedAdminToken(token);
  if (!session) {
    return redirect("/admin/login");
  }
  return session;
}
