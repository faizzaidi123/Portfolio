import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || '*';

app.use(
  cors({
    origin: CLIENT_ORIGIN,
    methods: ['GET', 'POST', 'OPTIONS'],
  })
);
app.use(express.json({ limit: '1mb' }));

const contactMessages = [];

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    service: 'Mohd Faiz Portfolio API',
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body || {};

  if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
    return res.status(400).json({
      success: false,
      message: 'All fields (name, email, subject, message) are required.',
    });
  }

  const entry = {
    id: `msg_${Date.now()}`,
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    receivedAt: new Date().toISOString(),
  };

  contactMessages.unshift(entry);
  if (contactMessages.length > 100) {
    contactMessages.length = 100;
  }

  return res.status(201).json({
    success: true,
    message: 'Message received successfully.',
    data: entry,
  });
});

app.get('/api/messages', (_req, res) => {
  res.json({
    success: true,
    count: contactMessages.length,
    messages: contactMessages,
  });
});

app.listen(PORT, () => {
  console.log(`Portfolio API server running on http://localhost:${PORT}`);
});
