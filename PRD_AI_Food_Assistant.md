# Product Requirements Document (PRD)

## AI Food Assistant --- Rekomendasi Kuliner Saat Bepergian

**Versi:** 1.0\
**Status:** Draft untuk validasi dan pengembangan MVP\
**Tanggal:** 25 Desember 2026\
**Platform:** Web responsif (mobile-first)

------------------------------------------------------------------------

## 1. Ringkasan Produk

AI Food Assistant adalah aplikasi web yang membantu pengguna menemukan
dan menentukan pilihan makanan ketika sedang bepergian ke luar kota atau
berada di area yang belum dikenal. Produk ini menggabungkan pencarian
restoran berbasis lokasi, preferensi pengguna, informasi restoran, dan
AI percakapan untuk menghasilkan rekomendasi yang relevan serta mudah
ditindaklanjuti.

Produk tidak hanya menampilkan daftar restoran terdekat. AI harus
membantu menjawab pertanyaan seperti *"Aku lapar, mau makan apa?"*,
menyaring pilihan berdasarkan konteks, menjelaskan alasan rekomendasi,
dan membantu pengguna membuka navigasi menuju restoran.

### 1.1 Masalah yang ingin diselesaikan

-   Pengguna tidak mengenal pilihan kuliner di kota yang sedang
    dikunjungi.
-   Daftar restoran yang terlalu banyak membuat pengguna kesulitan
    mengambil keputusan.
-   Informasi restoran tersebar di beberapa layanan.
-   Pengguna perlu mempertimbangkan budget, jenis makanan, jarak,
    rating, waktu, dan situasi makan secara bersamaan.
-   Rekomendasi umum sering tidak mempertimbangkan preferensi dan
    konteks perjalanan.

### 1.2 Solusi

Menyediakan satu pengalaman terpadu yang memungkinkan pengguna: 1.
Menjelaskan kebutuhan makan melalui percakapan. 2. Menemukan restoran
berdasarkan lokasi saat ini atau lokasi tujuan. 3. Mengatur preferensi
seperti budget dan jenis makanan. 4. Melihat ringkasan informasi
restoran yang mudah dibandingkan. 5. Memahami alasan AI merekomendasikan
suatu tempat. 6. Melanjutkan perjalanan melalui navigasi peta.

### 1.3 Unique Value Proposition

**"Temukan makanan yang tepat di kota mana pun, tanpa bingung
memilih."**

Pembeda utama adalah AI sebagai pendamping pengambilan keputusan, bukan
sekadar mesin pencari restoran.

------------------------------------------------------------------------

## 2. Tujuan dan Indikator Keberhasilan

### 2.1 Tujuan produk

-   Mempercepat pengguna menemukan pilihan tempat makan yang sesuai.
-   Mengurangi beban memilih dari banyak restoran.
-   Memberikan rekomendasi yang transparan dan dapat dipahami.
-   Membantu pengguna berpindah dari pencarian ke kunjungan restoran.

### 2.2 KPI awal

  ------------------------------------------------------------------------
  KPI                   Definisi                           Target awal MVP
  --------------------- --------------------- ----------------------------
  Recommendation        Sesi yang membuka                            ≥ 40%
  engagement            atau berinteraksi     
                        dengan rekomendasi AI 

  Restaurant detail     Hasil pencarian yang                         ≥ 30%
  rate                  dibuka ke detail      
                        restoran              

  Navigation            Detail restoran yang                         ≥ 15%
  click-through         dilanjutkan ke        
                        navigasi              

  Search completion     Pencarian yang                               ≥ 85%
                        menghasilkan minimal  
                        satu rekomendasi      
                        relevan               

  Response time         Waktu respons                        P95 ≤ 8 detik
                        rekomendasi, tidak    
                        termasuk              
                        keterlambatan         
                        provider eksternal    

  Feedback rate         Pengguna yang memberi                         ≥ 5%
                        penilaian pada        
                        rekomendasi           
  ------------------------------------------------------------------------

Target di atas merupakan hipotesis awal untuk diuji, bukan jaminan
performa.

### 2.3 Bukan tujuan MVP

-   Melakukan pemesanan makanan atau reservasi langsung.
-   Memproses pembayaran restoran.
-   Menjamin ketersediaan meja atau menu secara real-time.
-   Menyediakan sistem ulasan buatan pengguna berskala penuh.
-   Menggantikan Google Maps atau layanan peta sebagai penyedia
    navigasi.

------------------------------------------------------------------------

## 3. Target Pengguna

### 3.1 Segmen utama

1.  **Wisatawan domestik** --- sedang berkunjung ke kota yang belum
    dikenal.
2.  **Pelancong bisnis** --- membutuhkan tempat makan praktis di sela
    aktivitas.
3.  **Mahasiswa atau pekerja perantau** --- mencari kuliner di area
    baru.
4.  **Rombongan atau keluarga** --- perlu pilihan yang cocok untuk
    beberapa orang.

### 3.2 Persona contoh

**Dina --- Wisatawan akhir pekan** - Berada di kota yang belum
dikenal. - Memiliki budget makan terbatas. - Ingin mencoba makanan khas
daerah. - Tidak ingin membuka banyak aplikasi untuk membandingkan
restoran.

**Kebutuhan:** rekomendasi yang dekat, sesuai budget, memiliki informasi
jelas, dan mudah dinavigasi.

### 3.3 Jobs to Be Done

"Ketika saya lapar di kota yang belum saya kenal, bantu saya menemukan
beberapa tempat makan yang sesuai budget dan preferensi, lalu jelaskan
pilihan terbaik agar saya bisa segera memutuskan."

------------------------------------------------------------------------

## 4. Ruang Lingkup dan Prioritas

  -----------------------------------------------------------------------
  Prioritas               Fitur                   Ruang lingkup
  ----------------------- ----------------------- -----------------------
  P0                      AI Food Assistant       Input percakapan,
                                                  pemahaman kebutuhan,
                                                  rekomendasi restoran

  P0                      Lokasi dan restoran     Lokasi perangkat,
                          terdekat                pencarian berdasarkan
                                                  koordinat atau lokasi
                                                  manual

  P0                      Informasi restoran      Nama, alamat, rating,
                                                  jarak, harga, jam
                                                  operasional jika
                                                  tersedia

  P0                      Preferensi dan filter   Budget, kategori
                                                  makanan, preferensi
                                                  rasa, kebutuhan makanan

  P0                      Navigasi                Membuka lokasi/rute
                                                  melalui Google Maps

  P1                      Perbandingan restoran   Membandingkan 2--3
                                                  restoran

  P1                      Kuliner lokal           Menemukan makanan khas
                                                  daerah

  P1                      Random Food Picker      Memilih secara acak
                                                  dari hasil yang
                                                  memenuhi filter

  P2                      Riwayat pencarian       Menyimpan dan membuka
                                                  pencarian sebelumnya

  P2                      Rekomendasi situasional Keluarga, rombongan,
                                                  malam hari, dekat
                                                  wisata
  -----------------------------------------------------------------------

**Aturan scope:** MVP berfokus pada alur pencarian hingga navigasi.
Fitur P1 dan P2 tidak boleh menghambat rilis P0.

------------------------------------------------------------------------

## 5. Alur Pengguna Utama

### 5.1 Alur pertama kali

1.  Pengguna membuka halaman utama.
2.  Aplikasi menjelaskan manfaat dan meminta izin lokasi dengan konteks
    yang jelas.
3.  Jika izin diberikan, aplikasi mengambil koordinat dan mencari
    restoran di sekitar.
4.  Jika izin ditolak, pengguna dapat memasukkan nama kota, alamat, atau
    area secara manual.
5.  Pengguna mengetik kebutuhan makan atau memilih filter.
6.  Sistem mengambil kandidat restoran dari penyedia data tempat.
7.  AI menyusun rekomendasi dari kandidat yang tersedia.
8.  Pengguna membuka detail, membandingkan, atau memilih navigasi.

### 5.2 Alur percakapan

Contoh:

**Pengguna:** "Aku lapar, mau makan apa?"

**AI:** "Boleh. Aku bisa bantu pilih. Kamu ingin makanan berat atau
camilan?"

Jika informasi cukup, AI dapat langsung memberikan rekomendasi awal dan
menawarkan penyempurnaan dengan budget atau kategori.

**Pengguna:** "Makanan berat, budget sekitar Rp30.000."

**AI:** Menampilkan beberapa restoran yang memiliki data relevan,
ringkasan harga, jarak, dan alasan kecocokan.

### 5.3 Prinsip pengalaman

-   Pengguna tidak wajib mengisi formulir panjang sebelum mencari.
-   AI boleh menanyakan satu pertanyaan klarifikasi yang paling penting.
-   Filter dapat diubah kapan saja tanpa mengulang seluruh percakapan.
-   Hasil pencarian tetap dapat digunakan tanpa AI jika layanan AI
    sedang gagal.
-   Lokasi harus dapat diganti secara manual.

------------------------------------------------------------------------

## 6. Persyaratan Fungsional

### 6.1 P0 --- AI Food Assistant

**Deskripsi:** antarmuka percakapan untuk memahami kebutuhan makan dan
mengubahnya menjadi parameter pencarian restoran.

**Input yang didukung:** - Bahasa alami, terutama Bahasa Indonesia. -
Budget: "di bawah 25 ribu", "sekitar 50 ribu". - Kategori: "soto",
"bakso", "seafood", "makanan Jepang". - Preferensi: pedas, tidak pedas,
manis, gurih, vegetarian. - Konteks: "dekat hotel", "untuk makan malam",
"bersama keluarga". - Lokasi: lokasi saat ini atau area yang disebutkan.

**Output AI:** - Ringkasan kebutuhan yang dipahami. - 3--5 rekomendasi,
jika data mencukupi. - Alasan kecocokan setiap rekomendasi. - Informasi
penting yang tersedia. - Pertanyaan klarifikasi jika informasi inti
belum cukup. - Tombol tindakan: lihat detail, bandingkan, dan navigasi.

**Acceptance criteria:** - Sistem dapat mengekstrak budget, kategori
makanan, dan lokasi dari kalimat sederhana. - Sistem tidak mengarang
nama, rating, harga, jam buka, atau jarak restoran. - Jika data tidak
tersedia, AI menyatakan "informasi belum tersedia". - Rekomendasi harus
berasal dari kandidat tempat yang dikembalikan penyedia data, bukan nama
hasil karangan AI. - Jika tidak ada hasil, sistem menyarankan memperluas
radius atau mengubah filter.

### 6.2 P0 --- Lokasi dan restoran terdekat

**Deskripsi:** menemukan restoran di sekitar lokasi pengguna atau lokasi
pilihan.

**Persyaratan:** - Meminta izin geolokasi melalui browser. - Menampilkan
status izin lokasi. - Menyediakan pencarian lokasi manual sebagai
alternatif. - Mendukung pengaturan radius pencarian. - Menampilkan jarak
berdasarkan koordinat jika tersedia. - Memungkinkan pengguna mengganti
lokasi pencarian.

**Kondisi khusus:** - Izin ditolak: tampilkan input lokasi manual. -
Lokasi tidak tersedia: tampilkan pesan dan opsi mencoba kembali. - Hasil
kosong: tawarkan radius lebih luas. - Lokasi manual: tandai bahwa
pencarian menggunakan lokasi pilihan, bukan posisi perangkat.

**Acceptance criteria:** - Pengguna tetap dapat mencari tanpa memberikan
izin lokasi. - Aplikasi tidak meminta izin lokasi berulang kali tanpa
alasan. - Lokasi hanya digunakan untuk fungsi pencarian yang dijelaskan
kepada pengguna.

### 6.3 P0 --- Informasi restoran

Setiap hasil restoran menampilkan data yang tersedia:

  Data              Keterangan
  ----------------- ----------------------------------------------
  Nama              Nama resmi tempat
  Foto              Foto dari penyedia data, jika tersedia
  Kategori          Jenis restoran atau kuliner
  Rating            Rating beserta sumbernya
  Jumlah ulasan     Jika tersedia
  Alamat            Alamat atau area
  Jarak             Perkiraan jarak dari titik pencarian
  Estimasi harga    Rentang atau tingkat harga dari sumber
  Jam operasional   Status dan jam buka jika tersedia
  Status buka       Hanya jika provider menyediakan data terkini
  Navigasi          Tautan ke layanan peta

**Aturan data:** bedakan harga resmi, rentang harga provider, dan
estimasi aplikasi. Jangan menampilkan estimasi sebagai harga menu yang
pasti.

### 6.4 P0 --- Preferensi dan filter

Filter MVP: - Budget minimum dan maksimum. - Kategori atau jenis
makanan. - Preferensi rasa. - Kebutuhan makanan, misalnya vegetarian
atau pilihan tanpa bahan tertentu. - Radius/jarak pencarian.

Sortir: - Terdekat. - Rating tertinggi. - Harga terendah, hanya jika
data harga dapat dibandingkan.

**Acceptance criteria:** - Filter dapat digabungkan. - Pengguna dapat
menghapus semua filter. - Hasil memperbarui daftar berdasarkan filter
aktif. - Jika suatu atribut tidak diketahui, restoran tidak boleh
dianggap memenuhi atribut tersebut secara otomatis.

**Catatan kebutuhan makanan:** aplikasi menampilkan informasi
berdasarkan data yang tersedia dan tidak menjamin keamanan alergi atau
bebas kontaminasi silang. Pengguna harus memverifikasi langsung kepada
restoran.

### 6.5 P0 --- Navigasi Google Maps

-   Tombol "Petunjuk arah" tersedia pada detail restoran.
-   Tautan membuka Google Maps dengan tujuan restoran.
-   Jika koordinat tersedia, gunakan koordinat; jika tidak, gunakan
    alamat yang tervalidasi.
-   Navigasi dilakukan di aplikasi Google Maps atau browser, bukan
    dibangun ulang di MVP.

### 6.6 P1 --- Perbandingan restoran

-   Pengguna memilih 2--3 restoran.
-   Sistem menampilkan perbandingan jarak, rating, harga, kategori, jam
    operasional, dan kecocokan preferensi.
-   AI merangkum kelebihan dan kekurangan berdasarkan data yang
    tersedia.
-   AI memberikan rekomendasi pilihan dengan alasan yang transparan.

**Acceptance criteria:** AI tidak menyimpulkan restoran "lebih baik"
berdasarkan atribut yang tidak tersedia. Perbedaan data atau data kosong
ditampilkan secara eksplisit.

### 6.7 P1 --- Rekomendasi kuliner lokal

-   Mengidentifikasi kota atau area pencarian.
-   Menampilkan makanan khas yang relevan dengan area tersebut.
-   Menghubungkan makanan khas dengan restoran yang benar-benar
    ditemukan.
-   Memberikan konteks singkat tentang makanan.
-   Menandai rekomendasi sebagai kuliner lokal jika dasar informasinya
    tersedia.

### 6.8 P1 --- Random Food Picker

-   Memilih satu restoran secara acak dari hasil yang sudah memenuhi
    filter.
-   Menyediakan aksi "Acak lagi".
-   Tidak memasukkan restoran yang tidak memenuhi filter aktif.
-   Menjelaskan bahwa pemilihan acak bukan jaminan restoran terbaik atau
    sedang buka.

### 6.9 P2 --- Riwayat pencarian

-   Menyimpan kata kunci, lokasi pencarian, filter, dan waktu pencarian.
-   Pengguna dapat membuka kembali pencarian.
-   Pengguna dapat menghapus item riwayat.
-   Jika akun belum tersedia, riwayat dapat disimpan secara lokal dengan
    penjelasan bahwa data terikat pada perangkat/browser.

### 6.10 P2 --- Rekomendasi berdasarkan situasi

Konteks yang didukung: - Makan bersama keluarga. - Rombongan. - Makan
malam atau larut malam. - Dekat tempat wisata. - Makan cepat di sela
perjalanan.

Sistem menggunakan konteks sebagai filter atau faktor ranking hanya jika
data pendukung tersedia. Contoh: jangan mengklaim tempat cocok untuk
rombongan tanpa informasi kapasitas atau indikasi yang dapat dipercaya.

------------------------------------------------------------------------

## 7. Aturan Rekomendasi AI

### 7.1 Prinsip dasar

AI berfungsi sebagai lapisan pemahaman dan penjelasan. Penyedia data
tempat menjadi sumber utama fakta restoran.

### 7.2 Alur pemrosesan

1.  Terima pesan pengguna.
2.  Ekstrak intent dan preferensi.
3.  Identifikasi lokasi pencarian.
4.  Minta klarifikasi jika parameter penting belum jelas.
5.  Ambil kandidat restoran dari Places/Search API.
6.  Normalisasi data restoran.
7.  Terapkan filter yang bersifat wajib.
8.  Hitung atau susun ranking kandidat.
9.  Kirim kandidat terpilih beserta atributnya ke model AI.
10. AI membuat ringkasan dan alasan rekomendasi.
11. Validasi output agar hanya merujuk kandidat yang tersedia.
12. Tampilkan hasil dan tindakan lanjutan.

### 7.3 Faktor ranking awal

  Faktor                             Bobot awal
  -------------------------------- ------------
  Kesesuaian budget                         30%
  Kesesuaian kategori/preferensi            25%
  Jarak                                     20%
  Rating dan jumlah ulasan                  15%
  Kesesuaian konteks                        10%

Bobot merupakan konfigurasi awal dan perlu diuji. Filter wajib seperti
batas budget maksimum dapat digunakan sebagai penyaringan sebelum
ranking, bukan sekadar faktor skor.

### 7.4 Batasan AI

-   Dilarang membuat data restoran fiktif.
-   Tidak boleh mengklaim restoran sedang buka tanpa data status
    terkini.
-   Tidak boleh menganggap rating sebagai jaminan kualitas.
-   Tidak boleh memberikan kepastian terkait alergi, halal, atau
    keamanan makanan tanpa sumber yang valid.
-   Harus membedakan fakta provider dan kesimpulan AI.
-   Jika API gagal, tampilkan hasil pencarian biasa atau pesan kegagalan
    yang dapat ditindaklanjuti.

### 7.5 Contoh format respons terstruktur

``` json
{
  "understood_request": {
    "location": "lokasi pengguna",
    "budget_max": 30000,
    "food_category": "makanan berat",
    "preferences": ["gurih"]
  },
  "clarification_needed": false,
  "recommendations": [
    {
      "place_id": "provider_place_id",
      "reason": "Sesuai kategori dan rentang harga yang tersedia.",
      "pros": ["Jarak relatif dekat"],
      "cons": ["Informasi harga menu belum lengkap"]
    }
  ],
  "disclaimer": "Harga dan jam operasional dapat berubah."
}
```

ID restoran harus merujuk ke ID dari provider. Contoh di atas adalah
kontrak ilustratif, bukan data restoran nyata.

------------------------------------------------------------------------

## 8. Persyaratan UI/UX

### 8.1 Prinsip desain

-   Mobile-first karena aplikasi digunakan saat bepergian.
-   Modern, bersih, ringan, dan mudah dipindai.
-   Hierarki visual jelas; hindari tampilan penuh kartu.
-   Gunakan ikon yang konsisten, bukan emoji sebagai ikon antarmuka.
-   CTA utama terlihat jelas.
-   Loading, empty state, error state, dan permission state harus
    dirancang.
-   Informasi penting seperti harga, jarak, dan status buka mudah
    ditemukan.

### 8.2 Struktur halaman

**A. Beranda** - Logo dan identitas produk. - Sapaan singkat. - Lokasi
aktif dan tombol ubah lokasi. - Input percakapan AI. - Quick prompt:
"Cari makanan murah", "Kuliner khas daerah", "Makan dekat sini". -
Preferensi atau filter ringkas. - Rekomendasi awal di sekitar pengguna.

**B. Hasil pencarian** - Ringkasan kebutuhan pencarian. - Filter dan
sortir. - Daftar restoran. - Tampilan peta opsional jika provider
mendukung. - Indikator jumlah hasil.

**C. Detail restoran** - Foto dan nama. - Rating dan sumber rating. -
Kategori, alamat, jarak. - Harga dan jam operasional jika tersedia. -
Ringkasan kecocokan dengan kebutuhan pengguna. - Tombol navigasi. -
Tombol bandingkan (P1).

**D. AI Assistant** - Riwayat percakapan selama sesi. - Input pesan. -
Rekomendasi dalam bentuk ringkas. - Pertanyaan klarifikasi. - Aksi untuk
membuka detail restoran.

**E. Perbandingan (P1)** - Tabel atau layout perbandingan 2--3
restoran. - Atribut yang sama disejajarkan. - Data kosong ditandai,
bukan disembunyikan.

**F. Riwayat (P2)** - Daftar pencarian sebelumnya. - Waktu dan lokasi
pencarian. - Aksi buka ulang dan hapus.

### 8.3 Responsivitas

-   Mobile: navigasi utama mudah dijangkau, hasil restoran berbentuk
    daftar ringkas.
-   Tablet: daftar dapat berdampingan dengan peta jika sesuai.
-   Desktop: area percakapan dan hasil dapat menggunakan dua kolom.
-   Hindari horizontal scrolling untuk konten utama.

### 8.4 Aksesibilitas

-   Kontras teks memadai.
-   Semua input memiliki label.
-   Navigasi dapat digunakan dengan keyboard.
-   Tombol memiliki nama aksi yang jelas.
-   Jangan mengandalkan warna saja untuk menyampaikan status.
-   Gambar memiliki teks alternatif yang relevan.

------------------------------------------------------------------------

## 9. Arsitektur dan Teknologi yang Disarankan

Stack final dapat disesuaikan dengan kemampuan tim. Rekomendasi awal:

  Layer             Teknologi
  ----------------- ----------------------------------------------
  Frontend          Next.js App Router + TypeScript
  Styling           Tailwind CSS
  UI primitives     Komponen aksesibel dan reusable
  Backend/API       Next.js Route Handlers atau backend terpisah
  Database          PostgreSQL
  ORM               Prisma atau Drizzle
  AI                LLM API melalui server-side integration
  Place data        Google Places API atau provider setara
  Maps/navigation   Google Maps URLs / Maps Platform
  Geolocation       Browser Geolocation API
  Validation        Zod
  Deployment        Platform yang mendukung Next.js
  Monitoring        Error tracking dan application logs

### 9.1 Prinsip integrasi

-   API key rahasia hanya berada di server.
-   Frontend tidak memanggil LLM menggunakan secret key.
-   Place provider dibungkus dalam adapter agar dapat diganti.
-   AI tidak menjadi sumber fakta tempat.
-   Terapkan timeout, retry terbatas, dan fallback untuk provider
    eksternal.
-   Cache hasil pencarian sesuai kebijakan penyedia data.
-   Periksa ketentuan lisensi, atribusi, penyimpanan, dan penggunaan
    data dari setiap provider.

### 9.2 Modul backend

1.  `LocationService` --- validasi dan normalisasi lokasi.
2.  `PlacesService` --- pencarian dan detail restoran.
3.  `PreferenceService` --- parsing dan validasi preferensi.
4.  `RecommendationService` --- filter dan ranking.
5.  `AIService` --- pemahaman bahasa dan penjelasan.
6.  `ComparisonService` --- normalisasi perbandingan.
7.  `HistoryService` --- penyimpanan riwayat (P2).
8.  `MapsService` --- pembentukan tautan navigasi.

------------------------------------------------------------------------

## 10. Rancangan Data

Skema awal berikut dapat berkembang setelah provider dan kebutuhan
autentikasi diputuskan.

### 10.1 Entitas

**User** (opsional untuk MVP) - `id` - `email` - `created_at`

**SearchSession** - `id` - `user_id` nullable - `query` - `latitude`
nullable - `longitude` nullable - `location_label` nullable - `filters`
JSON - `created_at`

**ConversationMessage** - `id` - `session_id` - `role` - `content` -
`created_at`

**PlaceCache** - `id` - `provider` - `provider_place_id` - `name` -
`address` - `latitude` - `longitude` - `category` - `rating` nullable -
`review_count` nullable - `price_level` nullable - `opening_hours` JSON
nullable - `source_updated_at` - `cached_at`

**Recommendation** - `id` - `session_id` - `provider_place_id` -
`rank` - `score` nullable - `reason` - `created_at`

**UserPreference** (P2 atau bila akun diterapkan) - `id` - `user_id` -
`budget_min` nullable - `budget_max` nullable - `food_categories` JSON -
`taste_preferences` JSON - `dietary_preferences` JSON

### 10.2 Catatan penyimpanan

-   Simpan data tempat hanya sesuai kebijakan provider.
-   Jangan menyimpan koordinat presisi lebih lama dari kebutuhan produk.
-   Hindari menyimpan pesan sensitif yang tidak diperlukan.
-   Sediakan kebijakan retensi dan penghapusan data.
-   Jika riwayat lokal digunakan, jelaskan bahwa data tersimpan di
    browser pengguna.

------------------------------------------------------------------------

## 11. API Contract Awal

Endpoint berikut merupakan rancangan awal dan dapat disesuaikan.

  --------------------------------------------------------------------------------
  Method                  Endpoint                         Fungsi
  ----------------------- -------------------------------- -----------------------
  `POST`                  `/api/assistant/chat`            Memproses pesan dan
                                                           menghasilkan
                                                           rekomendasi

  `GET`                   `/api/places/nearby`             Mencari tempat
                                                           berdasarkan
                                                           koordinat/lokasi

  `GET`                   `/api/places/:placeId`           Mengambil detail tempat

  `POST`                  `/api/recommendations/compare`   Membandingkan tempat

  `POST`                  `/api/recommendations/random`    Memilih tempat secara
                                                           acak

  `GET`                   `/api/history`                   Mengambil riwayat (P2)

  `DELETE`                `/api/history/:id`               Menghapus riwayat (P2)
  --------------------------------------------------------------------------------

### 11.1 Contoh request assistant

``` json
{
  "message": "Cari makanan berat di bawah 30000",
  "location": {
    "latitude": -6.2,
    "longitude": 106.8,
    "label": "Lokasi saat ini"
  },
  "preferences": {
    "budget_max": 30000,
    "categories": ["makanan berat"]
  }
}
```

### 11.2 Contoh response ringkas

``` json
{
  "message": "Berikut beberapa pilihan yang sesuai.",
  "search_id": "search_session_id",
  "places": [
    {
      "provider_place_id": "place_id",
      "name": "Nama dari provider",
      "address": "Alamat dari provider",
      "rating": 4.5,
      "distance_meters": 800,
      "price_level": 1,
      "reason": "Alasan berdasarkan data yang tersedia"
    }
  ],
  "meta": {
    "source": "places_provider",
    "data_timestamp": "2026-12-25T10:00:00Z"
  }
}
```

Nilai pada contoh JSON bersifat ilustratif.

------------------------------------------------------------------------

## 12. Keamanan, Privasi, dan Keandalan

### 12.1 Privasi lokasi

-   Jelaskan tujuan penggunaan lokasi sebelum meminta izin.
-   Sediakan pencarian manual tanpa geolocation.
-   Jangan menampilkan atau membagikan lokasi presisi kepada pihak lain
    tanpa kebutuhan dan dasar yang jelas.
-   Gunakan HTTPS.
-   Terapkan retensi data lokasi seminimal mungkin.

### 12.2 Keamanan aplikasi

-   Validasi semua input di server.
-   Rate limit endpoint AI dan pencarian.
-   Lindungi endpoint dari penyalahgunaan dan biaya API tidak
    terkendali.
-   Simpan secret di environment variables/secret manager.
-   Sanitasi output yang ditampilkan.
-   Jika autentikasi ditambahkan, gunakan session/token dengan
    konfigurasi aman.
-   Jangan mempercayai `place_id`, koordinat, atau harga dari client
    tanpa validasi.

### 12.3 Keandalan

-   Tangani kegagalan provider AI dan Places secara terpisah.
-   Gunakan timeout dan retry terbatas.
-   Sediakan fallback pencarian biasa saat AI gagal.
-   Tampilkan waktu pembaruan data jika tersedia.
-   Jangan mengubah kegagalan provider menjadi data palsu.

------------------------------------------------------------------------

## 13. Kondisi Error dan Empty State

  Kondisi                  Respons UI
  ------------------------ ----------------------------------------------
  Lokasi ditolak           Minta pengguna memasukkan kota atau area
  Lokasi gagal dideteksi   Tombol coba lagi dan input manual
  Tidak ada restoran       Perluas radius atau hapus filter
  AI gagal                 Tampilkan pencarian biasa dan opsi coba lagi
  Places API gagal         Beri pesan layanan sementara tidak tersedia
  Data jam buka kosong     "Jam operasional belum tersedia"
  Harga tidak tersedia     "Informasi harga belum tersedia"
  Koneksi terputus         Pertahankan input dan sediakan retry
  Hasil terlalu banyak     Minta filter tambahan atau gunakan sortir

------------------------------------------------------------------------

## 14. Analitik Produk

Event analitik yang disarankan: - `location_permission_requested` -
`location_permission_granted` - `manual_location_submitted` -
`assistant_message_sent` - `recommendation_results_shown` -
`filter_applied` - `restaurant_detail_opened` - `comparison_started` -
`random_picker_used` - `navigation_clicked` -
`recommendation_feedback_submitted`

Hindari mengirim isi percakapan lengkap, koordinat presisi, atau data
pribadi ke analytics jika tidak diperlukan. Gunakan event agregat dan
minimisasi data.

------------------------------------------------------------------------

## 15. Feedback dan Evaluasi Rekomendasi

Setelah rekomendasi ditampilkan, pengguna dapat memberi feedback
sederhana: - Cocok. - Kurang sesuai. - Data tidak akurat.

Jika "Kurang sesuai", pengguna dapat memilih alasan seperti terlalu
jauh, terlalu mahal, atau bukan jenis makanan yang dicari.

Feedback digunakan untuk mengevaluasi kualitas ranking dan pemahaman
intent, bukan untuk mengubah fakta restoran dari provider.

------------------------------------------------------------------------

## 16. Acceptance Criteria MVP

MVP dapat dinyatakan siap diuji ketika:

-   [ ] Pengguna dapat membuka aplikasi melalui desktop dan mobile.
-   [ ] Pengguna dapat menggunakan lokasi perangkat atau lokasi manual.
-   [ ] Pengguna dapat mengirim permintaan melalui AI Food Assistant.
-   [ ] Sistem memahami setidaknya lokasi, budget, dan kategori makanan
    dari input sederhana.
-   [ ] Sistem mengambil restoran dari provider data yang terintegrasi.
-   [ ] Hasil menampilkan informasi restoran yang tersedia beserta
    sumbernya.
-   [ ] Pengguna dapat memfilter dan mengurutkan hasil.
-   [ ] Pengguna dapat membuka detail restoran.
-   [ ] Pengguna dapat membuka Google Maps untuk navigasi.
-   [ ] AI tidak membuat restoran atau atribut fiktif.
-   [ ] Semua state loading, kosong, error, dan permission tersedia.
-   [ ] Secret API tidak terekspos di browser.
-   [ ] Fallback pencarian tersedia ketika layanan AI gagal.
-   [ ] Pengujian dasar dilakukan pada browser desktop dan mobile.

------------------------------------------------------------------------

## 17. Rencana Pengembangan

### Sprint 0 --- Fondasi

-   Finalisasi desain UI dan user flow.
-   Setup repository, environment, linting, dan deployment.
-   Pilih provider Places dan AI.
-   Validasi batasan lisensi dan biaya API.

### Sprint 1 --- Pencarian lokasi dan restoran

-   Implementasi geolocation dan lokasi manual.
-   Integrasi Places API.
-   Daftar hasil dan detail restoran.
-   Tautan Google Maps.

### Sprint 2 --- Preferensi dan AI Assistant

-   Input chat.
-   Ekstraksi intent dan preferensi.
-   Filter budget dan kategori.
-   Ranking kandidat dan penjelasan AI.
-   Fallback jika AI gagal.

### Sprint 3 --- Penyempurnaan MVP

-   Filter dan sortir lengkap.
-   Empty/error/loading states.
-   Responsivitas dan aksesibilitas.
-   Logging, rate limit, dan evaluasi KPI.
-   QA dan rilis beta.

### Setelah MVP

-   Sprint berikutnya: perbandingan restoran, kuliner lokal, dan Random
    Food Picker.
-   Tahap lanjutan: riwayat pencarian dan rekomendasi situasional.

------------------------------------------------------------------------

## 18. Risiko dan Mitigasi

  -----------------------------------------------------------------------
  Risiko                  Dampak                  Mitigasi
  ----------------------- ----------------------- -----------------------
  Data restoran tidak     Rekomendasi kurang      Tampilkan status data
  lengkap                 akurat                  dan sediakan provider
                                                  fallback bila layak

  Harga tidak konsisten   Ekspektasi budget       Labeli sebagai
                          keliru                  estimasi/rentang dan
                                                  jangan menjanjikan
                                                  harga

  Jam operasional berubah Pengguna datang saat    Tampilkan sumber/waktu
                          tutup                   data dan anjurkan
                                                  verifikasi

  AI berhalusinasi        Informasi palsu         AI hanya memilih dari
                                                  kandidat provider;
                                                  validasi place ID

  Biaya API tinggi        Biaya operasional       Cache sesuai ketentuan,
                          meningkat               rate limit, dan
                                                  monitoring

  Lokasi tidak akurat     Hasil tidak relevan     Lokasi manual dan
                                                  pengaturan radius

  Ketergantungan provider Layanan terganggu       Adapter layer dan
                                                  fallback

  Klaim diet/alergi       Risiko bagi pengguna    Jangan memberi jaminan;
  keliru                                          minta verifikasi
                                                  langsung ke restoran
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 19. Keputusan Produk yang Perlu Divalidasi

Sebelum implementasi penuh, tim perlu menetapkan:

1.  **Provider data tempat:** Google Places API atau alternatif yang
    sesuai cakupan kota di Indonesia.
2.  **Provider peta:** Google Maps atau alternatif; periksa biaya dan
    ketentuan penggunaan.
3.  **Provider AI:** model dan penyedia API yang memenuhi kebutuhan
    Bahasa Indonesia, latensi, privasi, dan biaya.
4.  **Autentikasi:** apakah MVP dapat digunakan tanpa akun.
5.  **Riwayat:** apakah pencarian disimpan lokal terlebih dahulu atau
    membutuhkan akun.
6.  **Cakupan awal:** kota uji coba dan radius pencarian.
7.  **Definisi harga:** apakah memakai tingkat harga provider atau
    sumber menu yang lebih spesifik.

------------------------------------------------------------------------

## 20. Definisi Selesai (Definition of Done)

Sebuah fitur dianggap selesai jika: - Memenuhi acceptance criteria. -
Memiliki validasi input dan penanganan error. - Responsif dan dapat
diakses. - Tidak membocorkan secret. - Tidak menampilkan data yang tidak
didukung sumber. - Memiliki pengujian yang relevan. - Memiliki logging
yang tidak mengumpulkan data pribadi secara berlebihan. - Telah melewati
review kode dan QA.

------------------------------------------------------------------------

## 21. Ringkasan Produk

AI Food Assistant membantu pengguna menemukan makanan saat bepergian
dengan menggabungkan percakapan AI, pencarian restoran berbasis lokasi,
preferensi personal, informasi tempat, dan navigasi.

Fokus MVP adalah menyelesaikan satu perjalanan pengguna secara utuh:

**Ceritakan keinginan makan → temukan restoran yang relevan → pahami
alasan rekomendasi → pilih tempat → navigasi.**

Keberhasilan produk tidak diukur dari banyaknya fitur, melainkan dari
seberapa cepat dan tepat aplikasi membantu pengguna mengambil keputusan.
