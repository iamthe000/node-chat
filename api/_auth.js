// トークン発行・検証の共通ヘルパー（Vercelのサーバーレスでも動くようステートレス）。
// 秘密鍵は環境変数 CHAT_PASSWORD を使う。未設定なら認証は常に失敗する。
import crypto from 'crypto';

const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

function secret() {
  return process.env.CHAT_PASSWORD || null;
}

export function checkPassword(password) {
  const expected = secret();
  if (!expected || typeof password !== 'string') return false;
  const a = Buffer.from(password);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function issueToken() {
  const key = secret();
  if (!key) return null;
  const expiry = String(Date.now() + TOKEN_TTL_MS);
  const sig = crypto.createHmac('sha256', key).update(expiry).digest('hex');
  return `${expiry}.${sig}`;
}

export function verifyToken(req) {
  const key = secret();
  if (!key) return false;
  const match = (req.headers.authorization || '').match(/^Bearer (.+)$/);
  if (!match) return false;
  const [expiry, sig] = match[1].split('.');
  if (!expiry || !sig || Number(expiry) < Date.now()) return false;
  const expected = crypto.createHmac('sha256', key).update(expiry).digest('hex');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
