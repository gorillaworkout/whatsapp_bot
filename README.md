# WhatsApp Business Bot dengan kirim.chat

Chatbot WhatsApp Business yang dibangun menggunakan kirim.chat API untuk membantu bisnis Anda melayani pelanggan secara otomatis.

## Fitur

- ✅ Auto-reply untuk pesan masuk
- ✅ Menangani berbagai jenis pertanyaan (produk, harga, lokasi, dll)
- ✅ Webhook untuk menerima pesan dari kirim.chat
- ✅ Mengirim pesan teks, media, dan template
- ✅ Mudah dikustomisasi sesuai kebutuhan bisnis

## Persyaratan

- Node.js 18+ 
- Akun kirim.chat dengan API key
- Server dengan akses internet (untuk webhook)

## Instalasi

1. Clone atau download repository ini

2. Install dependencies:
```bash
npm install
```

3. Copy file `.env.example` menjadi `.env`:
```bash
cp .env.example .env
```

4. Edit file `.env` dan isi dengan konfigurasi Anda:
```env
KIRIM_CHAT_API_KEY=your_api_key_here
KIRIM_CHAT_API_URL=https://api.kirim.chat/v1
PORT=3000
WEBHOOK_SECRET=your_webhook_secret_here
BUSINESS_NAME=Nama Bisnis Anda
BUSINESS_PHONE=6281234567890
```

## Cara Menggunakan

1. Jalankan server:
```bash
npm start
```

Untuk development dengan auto-reload:
```bash
npm run dev
```

2. Server akan berjalan di `http://localhost:3000`

3. Setup webhook di dashboard kirim.chat:
   - URL webhook: `https://your-domain.com/webhook`
   - Method: POST
   - Secret: (isi dengan WEBHOOK_SECRET dari .env)

## Endpoint API

### GET `/`
Health check endpoint

### POST `/webhook`
Endpoint untuk menerima pesan dari kirim.chat. Format webhook akan disesuaikan dengan kirim.chat API.

### POST `/send`
Endpoint untuk mengirim pesan manual (testing)

**Request:**
```json
{
  "to": "6281234567890",
  "message": "Halo, ini pesan test"
}
```

## Kustomisasi Bot

Anda dapat mengkustomisasi logika bot di file `src/bot/botLogic.js`:

- Tambahkan keyword baru untuk mendeteksi jenis pesan
- Ubah response sesuai kebutuhan bisnis Anda
- Tambahkan integrasi dengan database atau API eksternal

## Struktur Proyek

```
whatsapp_bot/
├── index.js                 # Entry point aplikasi
├── src/
│   ├── handlers/
│   │   └── messageHandler.js    # Handler untuk pesan masuk
│   ├── services/
│   │   └── kirimChatService.js   # Service untuk kirim.chat API
│   └── bot/
│       └── botLogic.js           # Logika chatbot
├── .env.example            # Template konfigurasi
├── .gitignore
├── package.json
└── README.md
```

## Catatan Penting

1. **API Key**: Pastikan API key kirim.chat Anda valid dan memiliki akses yang diperlukan
2. **Webhook URL**: Gunakan HTTPS untuk webhook URL (kirim.chat biasanya memerlukan HTTPS)
3. **Format Nomor**: Gunakan format internasional tanpa tanda + (contoh: 6281234567890)
4. **Rate Limiting**: Perhatikan rate limiting dari kirim.chat API

## Troubleshooting

### Bot tidak merespons
- Pastikan webhook URL sudah benar di dashboard kirim.chat
- Cek log server untuk melihat error
- Pastikan API key valid

### Pesan tidak terkirim
- Verifikasi API key di `.env`
- Cek format nomor tujuan (harus format internasional)
- Pastikan akun kirim.chat Anda aktif

## Pengembangan Lebih Lanjut

Beberapa ide untuk pengembangan:
- Integrasi dengan database untuk menyimpan pesan dan data pelanggan
- Menambahkan fitur order tracking
- Integrasi dengan payment gateway
- Menambahkan multi-language support
- Menambahkan analytics dan reporting

## Lisensi

MIT

## Kontribusi

Silakan buat issue atau pull request jika ingin berkontribusi!
