[README.md](https://github.com/user-attachments/files/36791706/README.md)
# AstroKids Sprite Loader — GitHub Patch

Patch ini menambahkan loader PNG agar JavaScript game dapat mengakses sprite melalui `window.AstroSprites`.

## File dalam paket

- `assets/SPRITE_USAGE.js` — memuat 66 sprite secara otomatis dari `assets/sprites/`.
- `index.html` — versi index yang sudah menambahkan loader sebelum `game.js`.

## Cara memasang ke repository

1. Pastikan folder `assets/sprites/` dari Asset Pack sudah ada di repository.
2. Upload `assets/SPRITE_USAGE.js` ke folder `assets/` (buat/replace file jika diminta).
3. Upload `index.html` dari paket ini ke root repository untuk memakai urutan script yang benar.
4. Commit changes.

## Memakai sprite di `game.js`

Loader ini otomatis memuat gambar. Untuk menggambar sprite pada Canvas, panggil fungsi berikut dari kode render game:

```js
AstroSprites.draw(ctx, 'astronaut_blue_idle', player.x, player.y, 48, 60);
```

Contoh menunggu seluruh gambar selesai dimuat:

```js
AstroSprites.ready.then((result) => {
  console.log('Sprite siap:', result);
});
```

Nama sprite harus sesuai manifest, misalnya `star`, `moon`, `captain_astro`, `robo_eye`, `helmet`, atau `launch_pad`. Nama sprite tidak memakai ekstensi `.png`.

Catatan: loader menyiapkan dan menyediakan gambar untuk JavaScript. Tampilan game belum otomatis berubah sampai pemanggilan `AstroSprites.draw(...)` dipasang pada fungsi render yang sesuai di `game.js`.
