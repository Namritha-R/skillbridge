const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const CHATS_FILE = path.join(__dirname, 'chats.json');

// Helper to read chats
const readChats = () => {
  if (!fs.existsSync(CHATS_FILE)) {
    return {};
  }
  const data = fs.readFileSync(CHATS_FILE);
  return JSON.parse(data);
};

// Helper to write chats
const writeChats = (chats) => {
  fs.writeFileSync(CHATS_FILE, JSON.stringify(chats, null, 2));
};

// Moderation regex
const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
const PHONE_REGEX = /(\+91[\-\s]?)?[0]?(91)?[6789]\d{9}/; // Indian phone numbers

app.get('/', (req, res) => {
  res.send('SkillBridge Backend is running!');
});

// Get messages for a specific chat
app.get('/api/chats/:chatId', (req, res) => {
  const { chatId } = req.params;
  const chats = readChats();
  res.json(chats[chatId] || []);
});

// Send a message with moderation
app.post('/api/chats/:chatId', (req, res) => {
  const { chatId } = req.params;
  const { senderId, senderName, text } = req.body;
  
  if (!text) {
    return res.status(400).json({ error: 'Message text is required' });
  }

  // Moderation check
  if (EMAIL_REGEX.test(text) || PHONE_REGEX.test(text)) {
    return res.status(400).json({ error: 'Sharing contact information (email or phone) is not allowed.' });
  }

  const chats = readChats();
  if (!chats[chatId]) {
    chats[chatId] = [];
  }

  const newMessage = {
    id: Date.now().toString(),
    senderId,
    senderName,
    text,
    timestamp: new Date().toISOString()
  };

  chats[chatId].push(newMessage);
  writeChats(chats);

  res.status(201).json(newMessage);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
