# ORSELUNE Web (etalase statis)

Website etalase ORSELUNE yang di-hosting di GitHub Pages. Layanan utama
ORSELUNE berjalan lewat WhatsApp (bot Termux); repo ini hanya halaman
statis publik: beranda, ruangan, cara mulai, tarif, FAQ, dan privasi.

Kode utama ORSELUNE (website Next.js, bot, web admin, backend) berada di
repo private terpisah dan tidak ada di sini.

## Mengaktifkan tombol WhatsApp

Isi nomor bot di `config.js`:

```js
window.ORSELUNE_BOT_WHATSAPP_NUMBER = "6281234567890";
```

Format internasional tanpa tanda `+`. Selama kosong, tombol WhatsApp
belum aktif dan halaman menampilkan catatan pengumuman.
