-- NAVIRA database setup (MySQL 8). This script does not drop existing data.
CREATE DATABASE IF NOT EXISTS navira CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE navira;

CREATE TABLE IF NOT EXISTS store_users (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL UNIQUE,
  password_hash VARCHAR(100) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'USER',
  phone VARCHAR(30),
  address VARCHAR(1200)
);

CREATE TABLE IF NOT EXISTS support_messages (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL,
  subject VARCHAR(160) NOT NULL,
  message VARCHAR(4000) NOT NULL,
  status VARCHAR(24) NOT NULL DEFAULT 'NEW',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Categories, products and orders are created/updated by Spring Data JPA
-- when the backend starts (spring.jpa.hibernate.ddl-auto=update).
