# Menambahkan Pixel Art Assets ke AstroKids

Repository ini berisi source game AstroKids Complete Edition serta folder aset pixel art.

## Struktur tambahan

```text
assets/
├── manifest.json
├── SPRITE_USAGE.js
├── previews/
│   ├── preview_contact_sheet.png
│   └── sprite_sheet_original.png
└── sprites/
    └── 64 file sprite PNG transparan
```

## Cara upload ke GitHub

Upload seluruh isi folder ini ke root repository (folder yang sama dengan `index.html`). Jangan membuat folder bersarang `AstroKids_GitHub_Ready/AstroKids_GitHub_Ready` di dalam repo. `index.html`, `game.js`, `style.css`, `vocab.js`, dan `assets/` harus sejajar.

## Memuat sprite (opsional)

Tambahkan baris berikut sebelum `game.js` di `index.html`:

```html
<script src="assets/SPRITE_USAGE.js" defer></script>
```

Setelah itu, di `game.js` sprite bisa diambil menggunakan `window.AstroSprites.get('astronaut_blue_idle')` atau digambar dengan `window.AstroSprites.draw(ctx, 'astronaut_blue_idle', x, y, 48, 60)`. Sprite yang dipanggil manual juga dapat dimuat langsung dengan `new Image()`.

Aset disertakan sebagai file siap upload. Source game tetap memakai renderer Canvas yang ada sampai fungsi gambar di `game.js` diubah untuk memakai sprite.
