// This file only contains edge-runtime compatible functions
// For Node.js functions, use lib/auth.ts in API routes only

export interface DecodedToken {
  userId: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
}

// Simple token verification without external dependencies
export function verifyTokenEdge(token: string): DecodedToken | null {
  try {
    // Basic JWT structure validation (format: header.payload.signature)
    const parts = token.split('.');
    if (parts.length !== 3) {
      return null;
    }

    // Decode payload (middle part)
    const payload = JSON.parse(
      Buffer.from(parts[1], 'base64').toString('utf-8')
    );

    // Check expiration
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      return null;
    }

    return payload as DecodedToken;
  } catch (error) {
    return null;
  }
}
