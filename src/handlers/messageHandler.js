import { processMessage } from '../bot/botLogic.js';
import { sendMessage } from '../services/kirimChatService.js';

/**
 * Menangani pesan masuk dari webhook kirim.chat
 * @param {Object} webhookData - Data dari webhook kirim.chat
 */
export async function handleIncomingMessage(webhookData) {
  try {
    // Ekstrak informasi pesan dari webhook KirimChat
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
  // Format resmi KirimChat (webhooks overview):
  // {
  //   "event": "message.received",
  //   "timestamp": "...",
  //   "data": {
  //     "message_id": "msg_xyz789",
  //     "customer_id": "clxxx1234567890",
  //     "customer_phone": "628123456789",
  //     "channel": "whatsapp",
  //     "direction": "inbound",
  //     "message_type": "text",
  //     "content": "Hello, I need help!",
  //     "media_url": null
  //   }
  // }

  // Pastikan event message.received dan ada data
  if (
    webhookData &&
    webhookData.event === 'message.received' &&
    webhookData.data &&
    webhookData.data.channel === 'whatsapp' &&
    webhookData.data.direction === 'inbound'
  ) {
    const d = webhookData.data;
    return {
      from: d.customer_phone,
      message: d.content,
      messageId: d.message_id,
      timestamp: webhookData.timestamp || Date.now()
    };
  }

  // Fallback: kalau nanti KirimChat menambah format lain
  if (webhookData.data) {
    const d = webhookData.data;
    return {
      from: d.customer_phone || d.phone_number || d.from,
      message: d.content || d.message || d.text || d.body,
      messageId: d.message_id || d.id,
      timestamp: webhookData.timestamp || d.timestamp || Date.now()
    };
  }

  return null;
}
