const socket = io();

// DOM要素取得
const authContainer = document.getElementById('auth-container');
const chatContainer = document.getElementById('chat-container');
const passwordInput = document.getElementById('password');
const authBtn = document.getElementById('auth-btn');
const authError = document.getElementById('auth-error');

const messagesDiv = document.getElementById('messages');
const userInput = document.getElementById('user');
const messageInput = document.getElementById('message');
const sendBtn = document.getElementById('send-btn');

// メッセージを追加
function addMessage({ user, message, timestamp }) {
  const messageDiv = document.createElement('div');
  messageDiv.classList.add('message');
  messageDiv.innerHTML = `<span class="user">${user}:</span> ${message} <small>${new Date(timestamp).toLocaleTimeString()}</small>`;
  messagesDiv.appendChild(messageDiv);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// パスワード認証
authBtn.addEventListener('click', () => {
  const password = passwordInput.value.trim();
  socket.emit('authenticate', password);

  socket.on('authenticated', (isAuthenticated) => {
    if (isAuthenticated) {
      authContainer.style.display = 'none';
      chatContainer.style.display = 'block';
    } else {
      authError.style.display = 'block';
    }
  });
});

// 初期履歴を受信
socket.on('history', (history) => {
  messagesDiv.innerHTML = '';
  history.forEach(addMessage);
});

// 新しいメッセージを受信
socket.on('message', (message) => {
  addMessage(message);
});

// メッセージ送信処理
function sendMessage() {
  const user = userInput.value.trim();
  const message = messageInput.value.trim();

  if (!user || !message) {
    alert('Please enter both your name and a message.');
    return;
  }

  socket.emit('newMessage', { user, message });
  messageInput.value = '';
}

// イベントリスナー
sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});
