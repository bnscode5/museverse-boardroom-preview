# MUSEVERSE Movement System v2

Proyek baru untuk menguji satu master model karakter pada lima peran. Tidak mengambil sprite jalan dari HTML lama.

## Isi
- `index.html`: panggung responsif, animasi berjalan diagonal, role config, tombol jeda dan debug jalur.
- `assets/environment/office-layout.webp`: layout bersih yang diberikan pengguna.
- `assets/characters/walk/`: empat strip sprite arah baru, masing-masing 4 frame, WebP transparan.

## Aturan gerak
- Gerak mengikuti dua sumbu lantai dengan rasio dy = ±0.5 dx.
- Direktur: 90 px/detik.
- Staf: 34 px/detik.
- Frame berganti setiap 16 px.
- Sprite sheet saat ini berisi 4 frame per arah; tidak dibuat-buat menjadi 8 frame.
- Semua peran memakai model karakter yang sama.

## Jalankan
Buka `index.html` langsung atau deploy folder ini sebagai static site (Vercel preset Other).

## Catatan
Koordinat patroli adalah kalibrasi awal pada gambar layout 1536x865. Gunakan tombol **Tampilkan jalur** untuk menilai lintasan. Prototipe ini belum memiliki collision/navigation otomatis; rute disusun manual agar tidak melewati furnitur.
