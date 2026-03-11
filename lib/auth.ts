import bcrypt from 'bcryptjs';
import { authenticator } from 'otplib';
import QRCode from 'qrcode';

const SALT_ROUNDS = 10;

/**
 * Hashes a password using bcrypt.
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * Compares a password with a hash.
 */
export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * Generates a new TOTP secret for a user.
 */
export function generateTwoFactorSecret(): string {
  return authenticator.generateSecret();
}

/**
 * Generates a TOTP Backup/QR Code URI.
 */
export function getTwoFactorAuthUri(email: string, secret: string): string {
  return authenticator.keyuri(email, 'DigitalHandshake', secret);
}

/**
 * Generates a Data URL for the QR code image.
 */
export async function generateQrCodeDataUrl(otpAuthUri: string): Promise<string> {
  return QRCode.toDataURL(otpAuthUri);
}

/**
 * Verifies a TOTP token against a secret.
 */
export function verifyTwoFactorToken(token: string, secret: string): boolean {
  return authenticator.verify({ token, secret });
}
