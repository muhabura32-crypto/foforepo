-- Stock Inventory Management System (SIMS) Database Schema
-- MySQL Database Setup

-- Create database
CREATE DATABASE IF NOT EXISTS sims_db;
USE sims_db;

-- Table: users
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'manager') DEFAULT 'manager',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: spare_parts
CREATE TABLE spare_parts (
    part_id INT AUTO_INCREMENT PRIMARY KEY,
    part_name VARCHAR(255) NOT NULL,
    description TEXT,
    unit_price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    quantity INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: stock_in
CREATE TABLE stock_in (
    stock_in_id INT AUTO_INCREMENT PRIMARY KEY,
    part_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    date_in TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id INT NOT NULL,
    FOREIGN KEY (part_id) REFERENCES spare_parts(part_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- Table: stock_out
CREATE TABLE stock_out (
    stock_out_id INT AUTO_INCREMENT PRIMARY KEY,
    part_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    date_out TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id INT NOT NULL,
    FOREIGN KEY (part_id) REFERENCES spare_parts(part_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- Trigger: Increase spare_parts quantity after stock_in
DELIMITER //
CREATE TRIGGER after_stock_in_insert
AFTER INSERT ON stock_in
FOR EACH ROW
BEGIN
    UPDATE spare_parts 
    SET quantity = quantity + NEW.quantity 
    WHERE part_id = NEW.part_id;
END//
DELIMITER ;

-- Trigger: Decrease spare_parts quantity after stock_out
DELIMITER //
CREATE TRIGGER after_stock_out_insert
AFTER INSERT ON stock_out
FOR EACH ROW
BEGIN
    UPDATE spare_parts 
    SET quantity = quantity - NEW.quantity 
    WHERE part_id = NEW.part_id;
END//
DELIMITER ;

-- Insert sample user (admin)
-- Password: admin123 (hashed)
INSERT INTO users (full_name, email, password, role) VALUES 
('Admin User', 'admin@sims.com', '$2b$10$YourHashedPasswordHere', 'admin');

-- Create indexes for better performance
CREATE INDEX idx_stock_in_part ON stock_in(part_id);
CREATE INDEX idx_stock_in_user ON stock_in(user_id);
CREATE INDEX idx_stock_out_part ON stock_out(part_id);
CREATE INDEX idx_stock_out_user ON stock_out(user_id);
CREATE INDEX idx_spare_parts_name ON spare_parts(part_name);