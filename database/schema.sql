USE uas_db;
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  no_hp VARCHAR(20),
  alamat VARCHAR(255),
  role ENUM('pelanggan','admin') NOT NULL DEFAULT 'pelanggan',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_layanan VARCHAR(100) NOT NULL,
  harga INT NOT NULL
);

CREATE TABLE IF NOT EXISTS technicians (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  spesialis VARCHAR(100),
  no_hp VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  no_pesanan VARCHAR(20) NOT NULL UNIQUE,
  user_id INT NOT NULL,
  service_id INT NOT NULL,
  teknisi_id INT NULL,
  merk_laptop VARCHAR(100) NOT NULL,
  deskripsi TEXT,
  foto VARCHAR(255),
  status ENUM('menunggu','dikonfirmasi','proses','selesai','batal') NOT NULL DEFAULT 'menunggu',
  estimasi_selesai DATE NULL,
  tanggal TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (service_id) REFERENCES services(id),
  FOREIGN KEY (teknisi_id) REFERENCES technicians(id)
);

CREATE TABLE IF NOT EXISTS payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  metode ENUM('transfer','ewallet','qris') NOT NULL,
  nominal INT NOT NULL,
  status ENUM('menunggu','berhasil','ditolak') NOT NULL DEFAULT 'menunggu',
  tanggal TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id)
);

CREATE TABLE IF NOT EXISTS reset_password (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  token VARCHAR(64) NOT NULL UNIQUE,
  kadaluarsa DATETIME NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

INSERT INTO services (nama_layanan, harga) VALUES
 ('Upgrade RAM',150000),('Ganti SSD',200000),('Ganti Baterai',250000),
 ('Installasi',100000),('Perbaikan Hardware',150000),('Pembersihan Laptop',250000),
 ('Service LCD',100000),('Service WI-FI',100000);

INSERT INTO technicians (nama, spesialis, no_hp) VALUES
 ('Jamal','Hardware','0812-3456-7890'),
 ('Rizki Ps','Software','0812-3456-7890'),
 ('Ilham Salim','Hardware dan Software','0812-3456-7890');