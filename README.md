# AstroKids: Space Word Explorer — Tahap 1 & 2

Game edukasi 2D top-down untuk siswa SD kelas 1. Tahap 1 menyediakan core engine dan empat area yang saling terhubung. Tahap 2 menambahkan empat NPC interaktif, dialog pembelajaran, Web Speech API untuk suara bahasa Inggris, sistem quest, penanda status misi, dan penyimpanan quest ke LocalStorage.

## Struktur file

```text
astrokids-space-word-explorer/
├── index.html   # Struktur UI dan canvas game
├── style.css    # Tampilan responsif, overlay, HUD, joystick
├── vocab.js     # Data empat area + bank kosakata/kalimat/puzzle untuk tahap berikutnya
├── game.js      # Core engine, world map, gerakan, collision, camera, local save
└── README.md    # Petunjuk menjalankan game
```

## Cara menjalankan

1. Ekstrak ZIP ke satu folder.
2. Buka `index.html` di browser modern (Chrome, Edge, Firefox, atau Safari).
3. Masukkan nama dan kelas, pilih avatar, lalu tekan **Mulai Petualangan**.

Tidak membutuhkan instalasi, server, akun, atau koneksi multiplayer. Font web akan memakai font fallback apabila internet tidak tersedia.

## Kontrol

- **PC/Laptop:** `W A S D` atau tombol panah untuk bergerak; `E` atau `Spasi` untuk interaksi; `Esc` untuk jeda.
- **Tablet/Smartphone:** joystick virtual di kiri bawah dan tombol **AKSI** di kanan bawah.

## Fitur yang sudah aktif pada Tahap 1

- Empat area: Markas Utama, Dek Teleskop, Ruang Perlengkapan, dan Arena Gravitasi & Peluncuran.
- Koridor penghubung membentuk jalur eksplorasi ant area.
- Avatar perempuan/laki-laki dengan empat pilihan warna baju.
- Collision untuk dinding, panel, konsol, kotak, batu, teleskop, rak, pod baju, dan alas roket.
- Kamera smooth follow, minimap, indikator area yang sudah dikunjungi, dan sambutan area baru.
- Nama, kelas, posisi pemain, area yang dikunjungi, quest, dan XP disimpan di `localStorage` pada perangkat/browser yang sama.

## Fitur Tahap 2 yang sudah aktif

- **Kapten Astro** di Markas Utama: memperkenalkan petualangan dan memberi tutorial awal.
- **Robo-Eye** di Dek Teleskop: mengajarkan pola kalimat `I see...`.
- **Bot-Gear** di Ruang Perlengkapan: mengajarkan pola kalimat `I have...`.
- **Jump-Bot** di Arena Gravitasi: mengajarkan pola kalimat `I can...`.
- NPC melayang ringan, memiliki nama, collision, dan penanda quest: `!` untuk misi baru, `✦` untuk misi aktif, `✓` untuk selesai.
- Dekati NPC sampai muncul petunjuk, lalu tekan **E**, **Spasi**, atau tombol **AKSI** di layar sentuh.
- Dialog memuat konsep, kalimat contoh berbahasa Inggris, penjelasan Indonesia, dan tujuan misi.
- Tombol **DENGARKAN** membacakan teks bahasa Inggris menggunakan Web Speech API (`en-US`). Suara yang tersedia mengikuti browser dan sistem operasi perangkat.
- Quest Kapten Astro selesai setelah tutorial diterima; tiga misi pembelajaran lain ditandai aktif dan menunggu mekanik belajar Tahap 3 untuk diselesaikan.
- Status quest dan XP disimpan otomatis di LocalStorage.

## Tahap selanjutnya

Tahap 3 menambahkan item vocabulary yang dapat dikumpulkan dan puzzle drag-and-drop untuk menyusun kalimat. Tahap 4 menambahkan final boss roket, hasil belajar, dan ekspor CSV.
