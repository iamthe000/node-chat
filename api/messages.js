let messages = [];

export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(messages);
  } else if (req.method === 'POST') {
    const { user, message } = req.body;
    const newMessage = { user, message, timestamp: new Date().toISOString() };
    messages.push(newMessage);
    res.status(200).json(newMessage);
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}
