<div align="center">

<img src="https://img.shields.io/badge/PIDI%20DIGDAYA%20X-Bank%20Indonesia%20%2B%20OJK-006B3F?style=for-the-badge" alt="PIDI DIGDAYA X" />

# Wafir — Penasihat Syariah, Semudah Chat

**65,5 juta UMKM Muslim Indonesia kini punya penasihat keuangan syariah sendiri.**
Tanpa download. Tanpa biaya. Cukup chat.

[**→ Coba Demo Langsung**](https://wafir.vercel.app/demo)

</div>

---

## Apa Itu Wafir?

Wafir adalah asisten keuangan syariah berbasis AI yang dirancang khusus untuk pelaku UMKM Muslim Indonesia. Seperti punya konsultan keuangan syariah pribadi — tapi bisa diakses kapan saja, di mana saja, lewat chat.

Nama **Wafir** (وَافِر) berasal dari bahasa Arab yang berarti *berlimpah* — mencerminkan harapan agar rezeki pelaku UMKM bertambah berkah melalui pengelolaan keuangan yang sesuai syariah.

---

## Masalah yang Kami Pecahkan

| Fakta | Sumber |
|-------|--------|
| 65,5 juta pelaku UMKM di Indonesia | BPS 2024 |
| 87% penduduk Indonesia beragama Islam | Sensus Penduduk |
| <10% UMKM yang mengakses pembiayaan syariah | OJK 2024 |

**Mengapa gap ini terjadi?**

Bukan karena UMKM tidak mau — tapi karena:
- Informasi tentang produk syariah tersebar dan sulit dipahami
- Konsultasi ke lembaga keuangan memakan waktu dan terasa intimidating
- Tidak tahu harus mulai dari mana: murabahah, mudharabah, atau musyarakah?
- Kewajiban zakat usaha sering terabaikan karena cara hitungnya tidak jelas

Wafir hadir untuk menutup gap ini.

---

## 3 Fitur Utama

### 💰 Advisory Pembiayaan Syariah

Tanyakan apa saja soal pembiayaan syariah — Wafir akan menjelaskan dengan bahasa yang mudah dipahami dan memberikan rekomendasi konkret berdasarkan situasi usahamu.

**Contoh pertanyaan:**
> *"Usaha konveksi saya butuh modal Rp 150 juta, produk apa yang cocok?"*
> *"Apa bedanya murabahah dengan mudharabah?"*
> *"Saya mau expand tapi takut riba, gimana solusinya?"*

Jawaban didasarkan pada regulasi **OJK**, **Bank Indonesia**, dan fatwa **DSN-MUI**.

---

### 🧮 Kalkulator ZISWAF

Hitung kewajiban zakat usahamu secara otomatis — berdasarkan nisab 85 gram emas dan panduan BAZNAS. Harga emas masih ditulis tetap di `lib/ziswaf.ts` (Rp1.650.000/gram) dan perlu diperbarui manual tiap bulan.

**Yang bisa dihitung:**
- **Zakat Mal** — berdasarkan total aset dikurangi hutang
- **Zakat Penghasilan** — berdasarkan penghasilan bersih bulanan
- **Infaq & Shadaqah** — panduan lembaga penerima terpercaya

Tidak perlu rumus rumit. Masukkan angka, langsung dapat hasil.

---

### 📊 Syariah Readiness Scorer

Jawab 7 pertanyaan singkat dan dapatkan **skor kesiapan syariah (0–100)** untuk usahamu, lengkap dengan rekomendasi langkah konkret.

**Tiga tingkat kesiapan:**
- 🟢 **Siap** (≥75) — sudah layak ajukan pembiayaan syariah
- 🟡 **Hampir Siap** (50–74) — perlu beberapa persiapan
- 🔴 **Perlu Persiapan** (<50) — ada fondasi yang harus dibangun dulu

---

## Cara Menggunakan Wafir

Wafir bekerja seperti WhatsApp — tidak perlu belajar antarmuka baru.

1. **Buka** halaman demo
2. **Pilih** salah satu dari tiga fitur, atau langsung ketik pertanyaanmu
3. **Ikuti** alur percakapan — Wafir akan membimbing langkah demi langkah
4. **Dapatkan** jawaban, perhitungan, atau skor dalam hitungan detik

Tidak perlu daftar akun. Tidak perlu install aplikasi.

---

## Landasan Pengetahuan

Wafir dibangun di atas basis pengetahuan yang mencakup:

**Regulasi & Otoritas**
- Peraturan OJK tentang perbankan syariah dan IKNB syariah
- Ketentuan Bank Indonesia terkait keuangan syariah
- Fatwa Dewan Syariah Nasional – Majelis Ulama Indonesia (DSN-MUI)
- Panduan BAZNAS tentang zakat usaha

**Produk Keuangan Syariah**
- **Murabahah** — jual beli dengan margin keuntungan yang disepakati
- **Mudharabah** — bagi hasil antara pemilik modal dan pengelola
- **Musyarakah** — kemitraan dengan pembagian keuntungan dan risiko
- **Ijarah** — sewa-menyewa aset produktif
- **Qardh** — pinjaman kebajikan tanpa bunga

**Lembaga Keuangan Syariah yang Direferensikan**
- Bank Syariah (Bank Syariah Indonesia, Bank Muamalat, dll.)
- BPRS (Bank Pembiayaan Rakyat Syariah)
- Koperasi Syariah
- Lembaga keuangan mikro syariah

---

## Untuk Siapa Wafir?

| Profil | Manfaat |
|--------|---------|
| **Pemilik warung / toko** | Tahu produk pembiayaan yang cocok untuk stok barang |
| **Pengusaha kuliner** | Hitung zakat usaha dan cari modal halal untuk ekspansi |
| **Pelaku craft / fashion** | Pahami akad yang tepat sebelum ajukan KUR Syariah |
| **Petani / nelayan** | Akses informasi pembiayaan syariah yang selama ini jauh |
| **Siapa saja yang ingin belajar** | Pahami keuangan syariah tanpa harus ke bank |

---

## Kenapa Chat, Bukan Aplikasi Biasa?

Riset menunjukkan bahwa UMKM Indonesia lebih nyaman berkomunikasi lewat chat dibanding mengisi formulir atau membaca brosur. Dengan format chat:

- **Tidak intimidating** — terasa seperti tanya teman, bukan konsultasi formal
- **Langsung ke inti** — tidak perlu baca halaman panjang
- **Kontekstual** — pertanyaan lanjutan bisa ditanyakan langsung
- **Familiar** — semua orang sudah tahu cara chat

---

## Menjalankan Secara Lokal

Dibangun dengan Next.js 14 (App Router), React 18, Tailwind CSS, dan komponen shadcn/ui. Chat memanggil API Chat Completions yang kompatibel dengan OpenAI dari server (`app/api/chat/route.ts`). Kalkulator ZISWAF dan Readiness Scorer dihitung tanpa AI (`lib/ziswaf.ts`, `lib/readiness.ts`).

```bash
pnpm install
pnpm dev     # http://localhost:3000, demo di /demo
pnpm build
pnpm lint
```

Buat `.env.local` di root project:

| Variabel | Fungsi |
|-------|--------|
| `OPENAI_API_KEY` | Wajib. Kunci API untuk fitur chat. |
| `OPENAI_BASE_URL` | Opsional. Endpoint lain yang kompatibel dengan OpenAI. Default `https://api.openai.com`. |
| `OPENAI_MODEL` | Opsional. Default `gpt-4o-mini`. |

Deploy ke Vercel: `vercel.json` memakai `pnpm install` dan `pnpm build`.

Folder `src/` berisi versi lama (chat lewat Anthropic) dan tidak dipakai. Next.js mengabaikan `src/app` selama folder `app/` ada di root.

---

## Tentang Proyek Ini

Wafir dikembangkan sebagai submission untuk **PIDI DIGDAYA X Hackathon 2026**, sebuah kompetisi inovasi keuangan yang diselenggarakan oleh **Bank Indonesia** dan **OJK** (Otoritas Jasa Keuangan).

**Visi:** Menjadi jembatan antara 65,5 juta UMKM Muslim Indonesia dengan ekosistem keuangan syariah yang selama ini terasa jauh.

---

<div align="center">

*"Berlimpah rezeki, halal pasti."*

**© 2026 Wafir · Demo Prototype · PIDI DIGDAYA X Hackathon**

</div>
