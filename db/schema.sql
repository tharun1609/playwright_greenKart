-- Schema + seed data for the MySQL-backed GreenKart suite
-- (tests/test_greenkart_db.spec.ts). Apply with:
--   mysql -u root -p < db/schema.sql
-- Then copy .env.example to .env, fill in the credentials, and run `npm test`.

CREATE DATABASE IF NOT EXISTS GreenKartAutomation;
USE GreenKartAutomation;

CREATE TABLE IF NOT EXISTS ProductsToTest (
  ProductID   INT PRIMARY KEY AUTO_INCREMENT,
  ProductName VARCHAR(100) NOT NULL,
  IsActive    TINYINT(1)   NOT NULL DEFAULT 1
);

INSERT INTO ProductsToTest (ProductName, IsActive) VALUES
  ('Tomato',      1),
  ('Cucumber',    1),
  ('Beetroot',    1),
  ('Carrot',      1),
  ('Cauliflower', 1),
  ('Mushroom',    0);  -- inactive: excluded by the WHERE IsActive = 1 filter
