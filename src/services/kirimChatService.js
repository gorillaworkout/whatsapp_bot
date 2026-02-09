import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const API_KEY = process.env.KIRIM_CHAT_API_KEY;
const API_URL = process.env.KIRIM_CHAT_API_URL || 'https://api-prod.kirim.chat/api/v1/public';

/**
 * Mengirim pesan teks melalui KirimChat Public API
 * @param {string} to - Nomor WhatsApp tujuan (format E.164, misal: 6281234567890)
 * @param {string} message - Pesan yang akan dikirim
 * @returns {Promise<Object>} Response dari API
 */
export async function sendMessage(to, message) {
  try {
    if (!API_KEY) {
      throw new Error('KIRIM_CHAT_API_KEY tidak ditemukan di environment variables');
    }

    const response = await axios.post(
      `${API_URL}/messages/send`,
      {
        phone_number: to,
        channel: 'whatsapp',
        message_type: 'text',
        content: message
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data;
  } catch (error) {
    console.error('Error sending message via kirim.chat:', error.response?.data || error.message);
    throw error;
  }
}

/**
 * Mengirim pesan dengan media (gambar, dokumen, dll) via KirimChat Public API
 * @param {string} to - Nomor WhatsApp tujuan (format E.164)
 * @param {string} mediaUrl - URL media yang akan dikirim
 * @param {string} caption - Caption untuk media
 * @param {string} mediaType - Tipe media: image, document, video, audio
 * @returns {Promise<Object>} Response dari API
 */
export async function sendMediaMessage(to, mediaUrl, caption = '', mediaType = 'image') {
  try {
    if (!API_KEY) {
      throw new Error('KIRIM_CHAT_API_KEY tidak ditemukan di environment variables');
    }

    const response = await axios.post(
      `${API_URL}/messages/send`,
      {
        phone_number: to,
        channel: 'whatsapp',
        message_type: mediaType,
        media_url: mediaUrl,
        caption: caption
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data;
  } catch (error) {
    console.error('Error sending media message:', error.response?.data || error.message);
    throw error;
  }
}

/**
 * Mengirim pesan template WhatsApp (pre-approved) via KirimChat Public API
 * @param {string} to - Nomor WhatsApp tujuan (format E.164)
 * @param {string} templateName - Nama template sesuai yang terdaftar di Meta
 * @param {Array} components - Komponen template (body/header/buttons)
 * @returns {Promise<Object>} Response dari API
 */
export async function sendTemplateMessage(to, templateName, components = []) {
  try {
    if (!API_KEY) {
      throw new Error('KIRIM_CHAT_API_KEY tidak ditemukan di environment variables');
    }

    const response = await axios.post(
      `${API_URL}/messages/send`,
      {
        phone_number: to,
        channel: 'whatsapp',
        message_type: 'template',
        template: {
          name: templateName,
          // default bahasa Indonesia; sesuaikan jika perlu
          language: { code: 'id' },
          components: components
        }
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data;
  } catch (error) {
    console.error('Error sending template message:', error.response?.data || error.message);
    throw error;
  }
}
