import { checkPassword, issueToken } from './_auth.js';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }
  if (!process.env.CHAT_PASSWORD) {
    // フォールバックパスワードは置かない。環境変数が未設定なら認証不可。
    return res.status(500).json({ authenticated: false, message: 'Server is not configured' });
  }

  const { password } = req.body || {};
  if (checkPassword(password)) {
    res.status(200).json({ authenticated: true, token: issueToken() });
  } else {
    res.status(401).json({ authenticated: false, message: 'Invalid password' });
  }
}
