-- Buat Database
CREATE DATABASE IF NOT EXISTS bank_sampah;
USE bank_sampah;

-- Karena kita menggunakan Prisma ORM, tabel-tabel bisa langsung di-generate otomatis oleh Prisma!
-- Anda HANYA PERLU menjalankan perintah CREATE DATABASE di atas di dalam MySQL Workbench.

-- Setelah menjalankan baris ke-2 dan ke-3 di MySQL Workbench, buka terminal di folder "backend"
-- dan jalankan perintah sakti Prisma ini untuk otomatis membuat semua tabel sesuai schema:
-- npx prisma db push

-- Dan untuk memasukkan data awal (admin, member, kategori, hadiah):
-- npx prisma db seed
