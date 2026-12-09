# CekWatt

**CekWatt** adalah aplikasi web kalkulator pemantauan penggunaan daya listrik dan estimasi biaya bulanan per ruangan serta perangkat, yang dibangun menggunakan **React.js** dan **Vite**.

- **Situs Publik (GitHub Pages):** https://ardhihanifadzka.github.io/cekwatt-react/
- **Repositori GitHub:** https://github.com/Ardhihanifadzka/cekwatt-react.git

## Konsep & Manfaat Sains/Sosial (IPAS)

Aplikasi ini membantu memantau penggunaan daya listrik (Watt/kWh) dan memperkirakan biaya listrik bulanan, serta melihat estimasi emisi CO₂ di berbagai ruangan (seperti ruang kelas atau kamar). Dari sisi sains dan sosial, alat ini memudahkan pengguna mengenali pemborosan energi listrik serta mendorong kebiasaan hemat daya dalam kehidupan sehari-hari.

## Fitur Utama

- **Ringkasan Konsumsi & Biaya:** Menampilkan total konsumsi listrik (kWh) dan estimasi biaya bulanan.
- **Perhitungan Emisi CO₂:** Menampilkan estimasi emisi CO₂ serta CO₂ dari pemborosan berdasarkan penggunaan listrik
- **Manajemen Ruangan:** Menambah dan mengelola daftar ruangan (misalnya ruang kelas).
- **Manajemen Perangkat:** Menambahkan perangkat listrik beserta daya (Watt), jumlah, dan jam aktif.
- **Pengaturan Tarif per kWh:** Menyesuaikan tarif listrik (Rp) sesuai kebutuhan perhitungan.
- **Penyimpanan Otomatis:** Perubahan data tersimpan otomatis di browser.

## Contoh Prompt AI

> "Buatkan aplikasi web interaktif bernama CekWatt menggunakan React dan Vite untuk menghitung konsumsi listrik (Watt/kWh) dan estimasi biaya bulanan per ruangan dan perangkat, lengkap dengan fitur tambah ruangan, tambah alat, atur tarif per kWh, serta penyimpanan otomatis di browser."

## Menjalankan Proyek Secara Lokal

1. Masuk ke folder proyek:
   ```bash
   cd cekwatt-react
   ```
2. Pasang *dependencies*:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```

## Mengunggah Pembaruan Kode ke GitHub Pages

Setiap *push* ke *branch* `main` akan memicu *workflow* GitHub Actions untuk membangun dan memperbarui situs secara otomatis:

```bash
git status
git add .
git commit -m "Update CekWatt"
git push origin main
```