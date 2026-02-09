import express from 'express';
import dotenv from 'dotenv';
import { handleIncomingMessage } from './src/handlers/messageHandler.js';
import { sendMessage } from './src/services/kirimChatService.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'WhatsApp Business Bot is running',
    service: 'kirim.chat'
  });
});

// Webhook untuk menerima pesan dari kirim.chat
app.post('/webhook', async (req, res) => {
  try {
    const webhookData = req.body;
    
    // Verifikasi webhook secret (opsional, untuk keamanan)
    if (process.env.WEBHOOK_SECRET && webhookData.secret !== process.env.WEBHOOK_SECRET) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    // Handle incoming message
    await handleIncomingMessage(webhookData);
    
    res.status(200).json({ status: 'ok' });
  } catch (error) {
    console.error('Error processing webhook:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Endpoint untuk mengirim pesan manual (testing)
app.post('/send', async (req, res) => {
  try {
    const { to, message } = req.body;
    
    if (!to || !message) {
      return res.status(400).json({ error: 'Missing required fields: to, message' });
    }

    const result = await sendMessage(to, message);
    res.json({ success: true, result });
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 WhatsApp Business Bot running on port ${PORT}`);
  console.log(`📱 Webhook endpoint: http://localhost:${PORT}/webhook`);
});
