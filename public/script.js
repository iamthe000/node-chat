let isAuthenticated = false;
let authToken = null;

// パスワード認証
document.getElementById('auth-btn').addEventListener('click', async () => {
  const password = document.getElementById('password').value;

  const response = await fetch('/api/authenticate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });

  const result = await response.json();

  if (result.authenticated) {
    isAuthenticated = true;
    authToken = result.token;
    document.getElementById('auth-container').style.display = 'none';
    document.getElementById('chat-container').style.display = 'block';
    fetchMessages();
  } else {
    document.getElementById('auth-error').style.display = 'block';
  }
});

// メッセージ取得
async function fetchMessages() {
  const response = await fetch('/api/messages', {
    headers: { 'Authorization': `Bearer ${authToken}` },
  });
  const messages = await response.json();

  const messagesDiv = document.getElementById('messages');
  messagesDiv.innerHTML = '';
  messages.forEach((msg) => {
    const messageDiv = document.createElement('div');
    const userEl = document.createElement('strong');
    userEl.textContent = msg.user;
    const timeEl = document.createElement('small');
    timeEl.textContent = new Date(msg.timestamp).toLocaleTimeString();
    messageDiv.append(userEl, `: ${msg.message} `, timeEl);
    messagesDiv.appendChild(messageDiv);
  });
}

// メッセージ送信
document.getElementById('send-btn').addEventListener('click', async () => {
  if (!isAuthenticated) return;

  const user = document.getElementById('user').value;
  const message = document.getElementById('message').value;

  if (!user || !message) {
    alert('両方のフィールドを入力してください');
    return;
  }

  const response = await fetch('/api/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authToken}` },
    body: JSON.stringify({ user, message }),
  });

  const newMessage = await response.json();
  fetchMessages();
  document.getElementById('message').value = '';
});
