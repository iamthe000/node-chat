export default function handler(req, res) {
  const CHAT_PASSWORD = process.env.CHAT_PASSWORD || 'securepassword'; // パスワードを環境変数から取得

  if (req.method === 'POST') {
    const { password } = req.body;

    if (password === CHAT_PASSWORD) {
      res.status(200).json({ authenticated: true });
    } else {
      res.status(401).json({ authenticated: false, message: 'Invalid password' });
    }
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}
