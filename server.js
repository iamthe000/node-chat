const express = require('express');
const fs = require('fs');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const PORT = 3000;
const HISTORY_FILE = 'chatHistory.json';
const CHAT_PASSWORD = 'TONAMZOKEI'; // パスワードをここで設定

// 履歴ファイルを初期化
if (!fs.existsSync(HISTORY_FILE)) {
  fs.writeFileSync(HISTORY_FILE, JSON.stringify([]));
}

// サーバーとSocket.IOの設定
const server = http.createServer(app);
const io = new Server(server);

// ミドルウェア
app.use(express.static('public'));

// Socket.IOイベント処理
io.on('connection', (socket) => {
  console.log('A user connected');

  // パスワード認証
  socket.on('authenticate', (password) => {
    if (password === CHAT_PASSWORD) {
      socket.emit('authenticated', true);
      console.log('User authenticated successfully');

      // 履歴送信
      const history = JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8'));
      socket.emit('history', history);
    } else {
      socket.emit('authenticated', false);
      console.log('User authentication failed');
    }
  });

  // メッセージ受信
  socket.on('newMessage', (data) => {
    const { user, message } = data;
    if (!user || !message) return;

    const newMessage = { user, message, timestamp: new Date().toISOString() };
    const history = JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8'));
    history.push(newMessage);
    fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2));

    // クライアント全員に送信
    io.emit('message', newMessage);
  });

  // 切断時のログ
  socket.on('disconnect', () => {
    console.log('A user disconnected');
  });
});

// サーバー起動
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
