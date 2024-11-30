let isAuthenticated = false;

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
    document.getElementById('auth-container').style.display = 'none';
    document.getElementById('chat-container').style.display = 'block';
    fetchMessages();
  } else {
    document.getElementById('auth-error').style.display = 'block';
  }
});

// メッセージ取得
async function fetchMessages() {
  const response = await fetch('/api/messages');
  const messages = await response.json();

  const messagesDiv = document.getElementById('messages');
  messagesDiv.innerHTML = '';
  messages.forEach((msg) => {
    const messageDiv = document.createElement('div');
    messageDiv.innerHTML = `<strong>${msg.user}</strong>: ${msg.message} <small>${new Date(msg.timestamp).toLocaleTimeString()}</small>`;
    messagesDiv.appendChild(messageDiv);
  });
}

// メッセージ送信
document.getElementById('send-btn').addEventListener('click', async () => {
  if (!isAuthenticated) return;

  const user = document.getElementById('user').value;
  const message = document.getElementById('message').value;

  if (!user || !message) {
    alert('Both fields are required');
    return;
  }

  const response = await fetch('/api/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user, message }),
  });

  const newMessage = await response.json();
  fetchMessages();
  document.getElementById('message').value = '';
});
