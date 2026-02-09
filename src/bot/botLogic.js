import dotenv from 'dotenv';

dotenv.config();

const BUSINESS_NAME = process.env.BUSINESS_NAME || 'Bisnis Anda';

/**
 * Memproses pesan masuk dan menghasilkan respons bot
 * @param {string} from - Nomor pengirim
 * @param {string} message - Isi pesan
 * @returns {Promise<string|null>} Respons bot atau null jika tidak perlu merespons
 */
export async function processMessage(from, message) {
  if (!message) {
    return null;
  }

  const normalizedMessage = message.toLowerCase().trim();

  // Menangani berbagai jenis pesan
  if (isGreeting(normalizedMessage)) {
    return getGreetingResponse();
  }

  if (isAskingAboutProducts(normalizedMessage)) {
    return getProductsResponse();
  }

  if (isAskingAboutPrice(normalizedMessage)) {
    return getPriceResponse();
  }

  if (isAskingAboutHours(normalizedMessage)) {
    return getBusinessHoursResponse();
  }

  if (isAskingAboutLocation(normalizedMessage)) {
    return getLocationResponse();
  }

  if (isAskingAboutContact(normalizedMessage)) {
    return getContactResponse();
  }

  if (isOrdering(normalizedMessage)) {
    return getOrderResponse();
  }

  if (isAskingForHelp(normalizedMessage)) {
    return getHelpResponse();
  }

  // Default response untuk pesan yang tidak dikenali
  return getDefaultResponse();
}

/**
 * Cek apakah pesan adalah greeting
 */
function isGreeting(message) {
  const greetings = ['halo', 'hai', 'hi', 'hello', 'selamat', 'pagi', 'siang', 'sore', 'malam'];
  return greetings.some(greeting => message.includes(greeting));
}

/**
 * Cek apakah pesan menanyakan tentang produk
 */
function isAskingAboutProducts(message) {
  const keywords = ['produk', 'barang', 'jasa', 'layanan', 'apa saja', 'ada apa', 'catalog', 'katalog'];
  return keywords.some(keyword => message.includes(keyword));
}

/**
 * Cek apakah pesan menanyakan tentang harga
 */
function isAskingAboutPrice(message) {
  const keywords = ['harga', 'berapa', 'price', 'biaya', 'tarif', 'cost'];
  return keywords.some(keyword => message.includes(keyword));
}

/**
 * Cek apakah pesan menanyakan jam operasional
 */
function isAskingAboutHours(message) {
  const keywords = ['jam', 'buka', 'tutup', 'operasional', 'hours', 'open', 'close'];
  return keywords.some(keyword => message.includes(keyword));
}

/**
 * Cek apakah pesan menanyakan lokasi
 */
function isAskingAboutLocation(message) {
  const keywords = ['lokasi', 'alamat', 'dimana', 'dimana', 'location', 'address', 'tempat'];
  return keywords.some(keyword => message.includes(keyword));
}

/**
 * Cek apakah pesan menanyakan kontak
 */
function isAskingAboutContact(message) {
  const keywords = ['kontak', 'telepon', 'telp', 'hp', 'wa', 'whatsapp', 'contact', 'phone'];
  return keywords.some(keyword => message.includes(keyword));
}

/**
 * Cek apakah pesan adalah order/pemesanan
 */
function isOrdering(message) {
  const keywords = ['pesan', 'order', 'beli', 'mau', 'ingin', 'saya mau', 'saya ingin'];
  return keywords.some(keyword => message.includes(keyword));
}

/**
 * Cek apakah pesan meminta bantuan
 */
function isAskingForHelp(message) {
  const keywords = ['bantuan', 'help', 'tolong', 'bantu', 'caranya', 'cara'];
  return keywords.some(keyword => message.includes(keyword));
}

/**
 * Response untuk greeting
 */
function getGreetingResponse() {
  return `Halo! 👋

Selamat datang di ${BUSINESS_NAME}!

Saya adalah chatbot yang siap membantu Anda. Anda bisa menanyakan:
• 📦 Produk/Layanan kami
• 💰 Harga
• 🕐 Jam operasional
• 📍 Lokasi
• 📞 Kontak
• 🛒 Cara pemesanan

Ketik *bantuan* untuk melihat menu lengkap.`;
}

/**
 * Response untuk produk
 */
function getProductsResponse() {
  return `📦 *Produk & Layanan Kami:*

1. Produk A - Deskripsi produk A
2. Produk B - Deskripsi produk B
3. Layanan C - Deskripsi layanan C

Untuk informasi lebih detail tentang produk tertentu, silakan sebutkan nama produknya.

Atau ketik *harga* untuk melihat daftar harga.`;
}

/**
 * Response untuk harga
 */
function getPriceResponse() {
  return `💰 *Daftar Harga:*

• Produk A: Rp 100.000
• Produk B: Rp 200.000
• Layanan C: Rp 150.000

*Catatan:* Harga dapat berubah sewaktu-waktu. Untuk informasi harga terbaru, silakan hubungi kami langsung.

Ketik *pesan* untuk melakukan pemesanan.`;
}

/**
 * Response untuk jam operasional
 */
function getBusinessHoursResponse() {
  return `🕐 *Jam Operasional:*

Senin - Jumat: 09:00 - 18:00 WIB
Sabtu: 09:00 - 15:00 WIB
Minggu: Tutup

Kami siap melayani Anda selama jam operasional. Terima kasih! 🙏`;
}

/**
 * Response untuk lokasi
 */
function getLocationResponse() {
  return `📍 *Lokasi Kami:*

Alamat lengkap bisnis Anda
Kota, Provinsi
Kode Pos

*Google Maps:* [Link Google Maps Anda]

Atau ketik *kontak* untuk mendapatkan nomor WhatsApp admin kami.`;
}

/**
 * Response untuk kontak
 */
function getContactResponse() {
  const businessPhone = process.env.BUSINESS_PHONE || '6281234567890';
  return `📞 *Kontak Kami:*

WhatsApp: ${businessPhone}
Email: email@bisnisanda.com
Website: www.bisnisanda.com

Untuk pertanyaan lebih lanjut, silakan hubungi kami langsung melalui WhatsApp di atas.`;
}

/**
 * Response untuk order
 */
function getOrderResponse() {
  return `🛒 *Cara Pemesanan:*

1. Pilih produk/layanan yang diinginkan
2. Kirimkan detail pesanan Anda
3. Admin kami akan menghubungi Anda untuk konfirmasi

*Format Pemesanan:*
Nama: [Nama Anda]
Produk: [Nama Produk]
Jumlah: [Jumlah]
Alamat: [Alamat Pengiriman]

Silakan kirimkan detail pesanan Anda sekarang! 😊`;
}

/**
 * Response untuk bantuan
 */
function getHelpResponse() {
  return `🆘 *Menu Bantuan*

Ketik salah satu kata kunci berikut:

• *produk* - Lihat produk/layanan kami
• *harga* - Lihat daftar harga
• *jam* - Jam operasional
• *lokasi* - Alamat kami
• *kontak* - Nomor kontak
• *pesan* - Cara pemesanan

Atau ketik pertanyaan Anda secara langsung, saya akan membantu semampu saya! 😊`;
}

/**
 * Default response
 */
function getDefaultResponse() {
  return `Maaf, saya belum memahami pesan Anda. 😅

Silakan ketik *bantuan* untuk melihat menu yang tersedia, atau hubungi admin kami langsung untuk pertanyaan lebih lanjut.

Terima kasih! 🙏`;
}
