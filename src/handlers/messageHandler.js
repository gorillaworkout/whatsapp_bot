import { processMessage } from '../bot/botLogic.js';
import { sendMessage } from '../services/kirimChatService.js';

/**
 * Menangani pesan masuk dari webhook kirim.chat
 * @param {Object} webhookData - Data dari webhook kirim.chat
 */
export async function handleIncomingMessage(webhookData) {
  try {
    // Ekstrak informasi pesan dari webhook
    // Format webhook bisa berbeda tergantung kirim.chat API
    const messageData = extractMessageData(webhookData);
    
    if (!messageData) {
      console.log('Tidak ada data pesan yang valid');
      return;
    }

    const { from, message, messageId, timestamp } = messageData;

    console.log(`📨 Pesan masuk dari ${from}: ${message}`);

    // Proses pesan dengan bot logic
    const response = await processMessage(from, message);

    // Kirim balasan jika ada
    if (response) {
      await sendMessage(from, response);
      console.log(`✅ Balasan terkirim ke ${from}`);
    }
  } catch (error) {
    console.error('Error handling incoming message:', error);
  }
}

/**
 * Mengekstrak data pesan dari webhook kirim.chat
 * Format ini mungkin perlu disesuaikan dengan format webhook kirim.chat yang sebenarnya
 */
function extractMessageData(webhookData) {
  // Format umum webhook WhatsApp Business API
  // Sesuaikan dengan format kirim.chat yang sebenarnya
  
  // Format 1: Jika menggunakan format standar
  if (webhookData.from && webhookData.message) {
    return {
      from: webhookData.from,
      message: webhookData.message,
      messageId: webhookData.messageId || webhookData.id,
      timestamp: webhookData.timestamp || Date.now()
    };
  }

  // Format 2: Jika nested dalam object
  if (webhookData.data) {
    const data = webhookData.data;
    return {
      from: data.from || data.sender,
      message: data.message || data.text || data.body,
      messageId: data.messageId || data.id,
      timestamp: data.timestamp || Date.now()
    };
  }

  // Format 3: Jika menggunakan format WhatsApp Cloud API
  if (webhookData.entry && webhookData.entry[0]?.changes) {
    const change = webhookData.entry[0].changes[0];
    const value = change?.value;
    
    if (value?.messages && value.messages[0]) {
      const msg = value.messages[0];
      return {
        from: msg.from,
        message: msg.text?.body || msg.body,
        messageId: msg.id,
        timestamp: msg.timestamp
      };
    }
  }

  return null;
}
