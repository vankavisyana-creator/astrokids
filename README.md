[README.md](https://github.com/user-attachments/files/36791984/README.md)
# AstroKids: Space Word Explorer — Tahap 1, 2, 3 & 4

Game edukasi petualangan 2D top-down untuk siswa SD kelas 1. Game berjalan langsung di browser modern dan tidak membutuhkan server berbayar, akun, database, atau instalasi paket.

## Struktur file

```text
astrokids-space-word-explorer/
├── index.html   # Struktur halaman, HUD, dialog, puzzle, dan layar hasil
├── style.css    # Tampilan responsif, joystick, kartu belajar, puzzle, dashboard hasil
├── vocab.js     # Peta area, data NPC, 21 kosakata, kalimat, dan 9 puzzle
├── game.js      # Canvas engine, item, quest, puzzle, penilaian, CSV, dan save
└── README.md    # Panduan menjalankan game
```

## Cara menjalankan

1. Ekstrak ZIP ke satu folder.
2. Buka `index.html` di Chrome, Edge, Firefox, atau Safari versi modern.
3. Isi nama dan kelas, pilih avatar, lalu tekan **MULAI PETUALANGAN**.
4. Gunakan WASD/panah atau joystick layar untuk berjalan. Tekan `E`, `Spasi`, atau tombol **AKSI** saat dekat NPC, item, atau stasiun.

Semua file harus tetap berada di folder yang sama agar `index.html` dapat memuat `style.css`, `vocab.js`, dan `game.js`.

## Kontrol

- **PC/Laptop:** `W A S D` atau tombol panah untuk bergerak; `E` atau `Spasi` untuk interaksi; `Esc` untuk menutup dialog atau jeda.
- **Tablet/Smartphone:** joystick virtual di kiri bawah dan tombol **AKSI** di kanan bawah.
- **Puzzle:** tarik kata ke kotak dengan mouse/sentuhan. Kata juga bisa diketuk untuk masuk ke kotak; ketuk kotak terisi untuk mengeluarkan kata.

## Tahap 1 — Core Engine

- Empat area yang terhubung: Markas Utama, Dek Teleskop, Ruang Perlengkapan, dan Arena Gravitasi & Peluncuran.
- Karakter astronaut dengan pilihan gender dan empat warna baju.
- Gerakan keyboard dan joystick virtual, collision terhadap dinding/dekorasi, serta kamera smooth follow.
- Minimap dan penanda area yang sudah dikunjungi.

## Tahap 2 — NPC & Quest

- Kapten Astro, Robo-Eye, Bot-Gear, dan Jump-Bot memiliki animasi idle, dialog, materi singkat, dan penanda quest.
- Tombol **DENGARKAN** menggunakan Web Speech API bahasa Inggris (`en-US`). Suara yang tersedia mengikuti browser dan sistem operasi.
- Status quest, XP, profil, dan lokasi pemain tersimpan secara lokal.

## Tahap 3 — Vocabulary, Sentence Building & Rocket Challenge

### Misi 1 — Dek Teleskop / “I see...”

- Tujuh benda langit ditempatkan di Dek Teleskop: Star, Moon, Sun, Planet, Rocket, Alien, dan Sky.
- Dekati benda berkilau lalu tekan **E/AKSI** untuk membuka kartu visual.
- Kartu menampilkan kata, arti Indonesia, contoh kalimat, tombol audio kata, tombol audio kalimat, dan tombol **MASUKKAN KE TAS**.
- Minimal empat benda langit harus dikumpulkan agar misi Robo-Eye selesai. Tiga benda tambahan tetap dapat dikumpulkan untuk mempelajari semua vocabulary.

### Misi 2 — Ruang Gear / “I have...”

- Tujuh perlengkapan dapat dikumpulkan: Helmet, Suit, Boots, Gloves, Bag, Flag, dan Map.
- Setelah semua perlengkapan terkumpul, stasiun **LAB KALIMAT** di Ruang Gear terbuka.
- Enam puzzle latihan harus disusun: tiga level mudah dan tiga level sedang. Polanya mencakup `I can...`, `I have...`, dan `I see...` sesuai data puzzle.
- Setiap kata menjadi chip yang bisa di-drag-and-drop ke kotak. Pada layar sentuh, kata juga bisa diketuk untuk mengisi kotak.
- Jika susunan belum tepat, game menampilkan hint edukatif dan memutar audio kalimat bahasa Inggris.
- Jawaban benar memberi +5 XP.

### Misi 3 — Arena Gravitasi & Launch Pad / “I can...”

- Tujuh kata aksi ditempatkan di arena: Jump, Fly, Run, Walk, Float, Look, dan Wave.
- Setelah enam latihan selesai dan tujuh kata aksi terkumpul, stasiun **MESIN ROKET** terbuka.
- Final challenge terdiri dari tiga mesin berurutan:
  1. `I see a rocket.`
  2. `I have a flag.`
  3. `I can float.`
- Menyelesaikan tiga mesin memicu animasi roket meluncur tanpa mekanik kekerasan.

### Data dan penyimpanan

- Total vocabulary: 21 kata (7 benda langit, 7 perlengkapan, 7 kata aksi).
- Total puzzle: 9 (3 mudah, 3 sedang, 3 final boss).
- Progress koleksi, puzzle yang selesai, quest, XP, profil, area, dan posisi tersimpan di `localStorage` browser/perangkat yang sama.
- Menghapus data situs/browser dapat menghapus progres lokal.

## Catatan kompatibilitas

- Web Speech API bergantung pada dukungan browser dan suara bahasa Inggris di perangkat. Jika suara tidak tersedia, fitur visual dan game tetap dapat dimainkan.
- Game belum menggunakan multiplayer online atau server eksternal.

## Tahap 4 — Hasil Belajar & Rekap Guru

- Tombol **HASIL BELAJAR** tersedia saat petualangan berlangsung; layar hasil juga muncul otomatis setelah tiga mesin roket berhasil dinyalakan.
- Laporan menampilkan nama siswa, kelas, skor belajar 0–100, akurasi latihan, XP, level, jumlah kata, jumlah puzzle, dan durasi belajar.
- Tiga bar pemahaman dihitung dari data aktivitas: **Kosakata** = jumlah kata terkumpul dari 21 kata; **Pola Kalimat** = rata-rata akurasi latihan untuk pola `I see`, `I have`, dan `I can`; **Menyusun Kalimat** = jumlah puzzle benar dari 9 puzzle.
- **Skor Belajar** menggunakan bobot 40% kosakata, 30% pola kalimat, dan 30% penyusunan kalimat. **Akurasi** dihitung sebagai jawaban benar dibagi semua percobaan pemeriksaan puzzle.
- Tombol **DOWNLOAD CSV GURU** mengekspor rekap siswa yang tersimpan di browser/perangkat tersebut. CSV menggunakan UTF-8 BOM agar lebih mudah dibuka di Excel.
- Tombol **SISWA BERIKUTNYA** membuka formulir profil untuk siswa lain. Rekap sebelumnya tetap tersimpan di perangkat yang sama. Riwayat dibatasi hingga 500 sesi terakhir.
- Data progres aktif tersimpan dengan `localStorage` key `astrokids-space-word-explorer-v1`; rekap nilai menggunakan key `astrokids-student-results-v1`.

## Catatan penilaian dan penyimpanan

- Skor adalah indikator penguasaan pada aktivitas game, bukan nilai rapor otomatis. Guru tetap dapat meninjau hasil dan memberi penilaian akhir.
- Rekap CSV bersifat lokal di browser/perangkat tempat game dimainkan. Untuk menggabungkan nilai dari beberapa perangkat, unduh CSV dari tiap perangkat lalu gabungkan file di komputer guru.

## Pixel-art sprites (GitHub Pages)

The game now uses the PNG assets in `assets/sprites/` for the player astronaut,
all four NPCs, collectible vocabulary, props, and the rocket launch animation.

### Required folder layout

```text
index.html
style.css
vocab.js
game.js
assets/
  SPRITE_USAGE.js
  manifest.json
  sprites/
    astronaut_blue_idle.png
    captain_astro.png
    star.png
    ...
```

`index.html` loads `assets/SPRITE_USAGE.js` before `game.js`. Do not rename the
`assets` folder or the files inside `assets/sprites/` unless you also update the
sprite manifest/loader.

### How to update GitHub

1. Upload/replace `game.js` and `index.html` from this package.
2. Upload the complete `assets/` folder (including every PNG in `assets/sprites/`).
3. Keep `style.css` and `vocab.js` from the same Complete Edition project.
4. Commit the changes. After GitHub Pages rebuilds, hard-refresh the site
   (Ctrl+Shift+R on Windows/Linux, Cmd+Shift+R on macOS).

The Canvas renderer uses the pixel sprites first and falls back to its original
Canvas drawings if a sprite file is missing, so an incorrectly uploaded asset
will be visible in the browser console without blanking the game.

### Quick browser check

Open DevTools Console and run:

```js
AstroSprites.status()
```

`failed` should be `0`. To test a particular sprite:

```js
AstroSprites.get('astronaut_blue_idle')
```

It should return an `HTMLImageElement`, not `null`.
