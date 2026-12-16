import { verifyToken } from './_auth.js';

let messages = [];

export default function handler(req, res) {
  // 読み書きともトークン認証必須
  if (!verifyToken(req)) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  if (req.method === 'GET') {
    // メッセージの取得
    res.status(200).json(messages);
  } else if (req.method === 'POST') {
    const { user, message } = req.body || {};
    if (!user || !message) {
      return res.status(400).json({ message: 'user and message are required' });
    }
    // 新しいメッセージを追加
    const newMessage = { user, message, timestamp: new Date().toISOString() };
    messages.push(newMessage);
    res.status(200).json(newMessage);
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}
