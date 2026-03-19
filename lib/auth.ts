import crypto from 'crypto';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export interface DecodedToken {
  userId: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
}

// Base64 URL encoding for JWT
function base64UrlEncode(str: string): string {
  return Buffer.from(str)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}

function base64UrlDecode(str: string): string {
  let output = str.replace(/-/g, '+').replace(/_/g, '/');
  switch (output.length % 4) {
    case 2:
      output += '==';
      break;
    case 3:
      output += '=';
      break;
  }
  return Buffer.from(output, 'base64').toString();
}

// Generate JWT token using crypto
export function generateToken(userId: string, email: string, role: string): string {
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const now = Math.floor(Date.now() / 1000);
  const payload = base64UrlEncode(
    JSON.stringify({
      userId,
      email,
      role,
      iat: now,
      exp: now + 7 * 24 * 60 * 60, // 7 days
    })
  );

  const signature = base64UrlEncode(
    crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${payload}`).digest('hex')
  );
  return `${header}.${payload}.${signature}`;
}

// Verify JWT token
export function verifyToken(token: string): DecodedToken {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid token format');
    }

    const [header, payload, signature] = parts;
    
    // Verify signature
    const expectedSignature = base64UrlEncode(
      crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${payload}`).digest('hex')
    );
    if (signature !== expectedSignature) {
      throw new Error('Invalid signature');
    }

    // Decode and parse payload
    const decodedPayload = JSON.parse(base64UrlDecode(payload));

    // Check expiration
    if (decodedPayload.exp < Math.floor(Date.now() / 1000)) {
      throw new Error('Token expired');
    }

    return decodedPayload as DecodedToken;
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
}

// Hash password using PBKDF2
export async function hashPassword(password: string): Promise<string> {
  try {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto
      .pbkdf2Sync(password, salt, 1000, 64, 'sha512')
      .toString('hex');
    return `${salt}:${hash}`;
  } catch (error) {
    throw new Error('Error hashing password');
  }
}

// Compare password
export async function comparePassword(
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> {
  try {
    const [salt, hash] = hashedPassword.split(':');
    const testHash = crypto
      .pbkdf2Sync(plainPassword, salt, 1000, 64, 'sha512')
      .toString('hex');
    return hash === testHash;
  } catch (error) {
    throw new Error('Error comparing passwords');
  }
}

// Set auth cookie
export async function setAuthCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set('auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60, // 7 days
    path: '/',
  });
}

// Get auth token from cookies
export async function getAuthToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth_token')?.value;
  return token;
}

// Clear auth cookie
export async function clearAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete('auth_token');
}

// Get user from token in cookies
export async function getAuthUser(): Promise<DecodedToken | null> {
  try {
    const token = await getAuthToken();
    if (!token) return null;
    return verifyToken(token);
  } catch (error) {
    return null;
  }
}
