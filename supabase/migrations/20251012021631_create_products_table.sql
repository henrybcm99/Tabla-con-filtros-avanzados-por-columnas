/*
  # Create products table for advanced filtering demo

  1. New Tables
    - `products`
      - `id` (uuid, primary key) - Unique identifier
      - `name` (text) - Product name
      - `category` (text) - Product category
      - `price` (numeric) - Product price
      - `stock` (integer) - Available stock
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `products` table
    - Add policy for public read access (demo purposes)

  3. Sample Data
    - Insert sample products for testing filters
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  price numeric(10, 2) NOT NULL DEFAULT 0,
  stock integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read products"
  ON products
  FOR SELECT
  TO anon
  USING (true);

-- Insert sample data
INSERT INTO products (name, category, price, stock, created_at) VALUES
  ('Laptop Dell XPS 13', 'Electronics', 1299.99, 15, '2025-01-15 10:00:00'),
  ('iPhone 15 Pro', 'Electronics', 999.99, 25, '2025-02-20 14:30:00'),
  ('Samsung Galaxy S24', 'Electronics', 899.99, 30, '2025-03-10 09:15:00'),
  ('Desk Chair Executive', 'Furniture', 299.99, 50, '2025-01-25 11:20:00'),
  ('Standing Desk', 'Furniture', 599.99, 20, '2025-02-05 16:45:00'),
  ('Office Lamp LED', 'Furniture', 79.99, 100, '2025-03-18 08:30:00'),
  ('Running Shoes Nike', 'Sports', 129.99, 75, '2025-01-30 13:10:00'),
  ('Yoga Mat Premium', 'Sports', 49.99, 120, '2025-02-15 10:25:00'),
  ('Dumbbell Set 20kg', 'Sports', 89.99, 40, '2025-03-22 15:50:00'),
  ('Coffee Maker Deluxe', 'Appliances', 159.99, 35, '2025-01-20 12:00:00'),
  ('Blender Pro 3000', 'Appliances', 199.99, 28, '2025-02-28 09:40:00'),
  ('Air Fryer XL', 'Appliances', 129.99, 45, '2025-03-12 14:15:00'),
  ('Mechanical Keyboard RGB', 'Electronics', 149.99, 60, '2025-01-18 11:30:00'),
  ('Wireless Mouse', 'Electronics', 39.99, 150, '2025-02-08 10:20:00'),
  ('Monitor 27 inch 4K', 'Electronics', 449.99, 22, '2025-03-25 16:00:00'),
  ('Bookshelf Oak Wood', 'Furniture', 249.99, 18, '2025-01-12 09:45:00'),
  ('Bean Bag Chair', 'Furniture', 89.99, 42, '2025-02-22 13:30:00'),
  ('Tennis Racket Wilson', 'Sports', 179.99, 33, '2025-01-28 15:20:00'),
  ('Basketball Official', 'Sports', 29.99, 85, '2025-03-05 11:10:00'),
  ('Microwave 1000W', 'Appliances', 119.99, 38, '2025-02-18 14:55:00')
ON CONFLICT DO NOTHING;