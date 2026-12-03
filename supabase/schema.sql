-- Pucào Café - Supabase PostgreSQL Schema & Seed Data
-- Run this script in your Supabase SQL Editor.

create table if not exists app_users (
  id bigserial primary key,
  full_name varchar(120) not null,
  email varchar(160) not null unique,
  contact_number varchar(40),
  password_hash varchar(255) not null,
  role varchar(20) not null default 'customer', -- customer | staff | admin
  saved_address text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists categories (
  category_id bigserial primary key,
  name varchar(80) not null unique,
  is_active boolean not null default true,
  sort_order int not null default 0
);

create table if not exists products (
  product_id bigserial primary key,
  category_id bigint not null references categories(category_id) on delete cascade,
  name varchar(140) not null,
  description text not null default '',
  price numeric(10, 2) not null default 0,
  is_available boolean not null default true,
  is_archived boolean not null default false,
  image_url text not null default '',
  subheading varchar(80)
);

create table if not exists delivery_zones (
  zone_id bigserial primary key,
  name varchar(120) not null unique,
  fee numeric(10, 2) not null default 0,
  estimated_time varchar(80) not null default '30–45 minutes',
  is_active boolean not null default true
);

create table if not exists orders (
  order_id bigserial primary key,
  order_code varchar(30) not null unique,
  user_id bigint references app_users(id) on delete set null,
  customer_name varchar(120) not null,
  customer_email varchar(160) not null,
  customer_phone varchar(40) not null,
  fulfillment_type varchar(20) not null, -- Pickup | Delivery
  pickup_date varchar(60),
  pickup_slot varchar(30),
  delivery_address text,
  delivery_landmark varchar(160),
  delivery_zone varchar(120),
  delivery_instructions text,
  delivery_fee numeric(10, 2) not null default 0,
  subtotal numeric(10, 2) not null default 0,
  total numeric(10, 2) not null default 0,
  status varchar(40) not null default 'Pending',
  cancellation_reason text,
  created_at timestamptz not null default now()
);

create table if not exists order_items (
  item_id bigserial primary key,
  order_id bigint not null references orders(order_id) on delete cascade,
  product_id bigint references products(product_id) on delete set null,
  product_name varchar(140) not null,
  unit_price numeric(10, 2) not null,
  quantity int not null default 1,
  options_summary text not null default '',
  option_total numeric(10, 2) not null default 0,
  notes text not null default ''
);

create table if not exists payments (
  payment_id bigserial primary key,
  order_id bigint not null references orders(order_id) on delete cascade,
  reference_number varchar(120) not null,
  amount numeric(10, 2) not null,
  status varchar(30) not null default 'Pending', -- Pending | Successful | Failed | Refunded
  submitted_at timestamptz not null default now(),
  verified_at timestamptz
);

create table if not exists notifications (
  notification_id bigserial primary key,
  user_id bigint references app_users(id) on delete cascade,
  title varchar(140) not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Seed Categories
insert into categories (category_id, name, is_active, sort_order) values
  (1, 'Coffee', true, 1),
  (2, 'Non-Coffee', true, 2),
  (3, 'Food', true, 3),
  (4, 'Dessert', true, 4),
  (5, 'Add-Ons', true, 5)
on conflict (category_id) do nothing;

-- Seed Products
insert into products (product_id, category_id, name, description, price, is_available, image_url, subheading) values
  (1, 1, 'Americano', 'Freshly prepared coffee.', 95, true, '', null),
  (2, 1, 'Café Latte', 'Freshly prepared coffee.', 110, true, '', null),
  (3, 1, 'Vanilla Latte', 'Freshly prepared coffee.', 120, true, '', null),
  (4, 1, 'Spanish Latte', 'Freshly prepared coffee.', 120, true, '', null),
  (5, 1, 'Café Mocha', 'Freshly prepared coffee.', 135, true, '', null),
  (6, 1, 'White Mocha', 'Freshly prepared coffee.', 135, true, '', null),
  (7, 1, 'Orange Espresso', 'Freshly prepared coffee.', 135, true, '', null),
  (8, 1, 'Caramel Cream Latte', 'Freshly prepared coffee.', 150, true, '', null),

  (9, 2, 'Pucào (Hot)', 'A smooth café favorite.', 110, true, '', null),
  (10, 2, 'Pucào (Iced)', 'A smooth café favorite.', 115, true, '', null),
  (11, 2, 'Matcha Latte', 'A smooth café favorite.', 130, true, '', null),
  (12, 2, 'Matcha Cream Latte', 'A smooth café favorite.', 150, true, '', null),
  (13, 2, 'Strawberry Matcha', 'A smooth café favorite.', 145, true, '', null),
  (14, 2, 'Strawberry Ade', 'A bright, refreshing drink.', 75, true, '', 'Refreshers'),
  (15, 2, 'Passion Fruit Ade', 'A bright, refreshing drink.', 75, true, '', 'Refreshers'),
  (16, 2, 'Peach Ade', 'A bright, refreshing drink.', 75, true, '', 'Refreshers'),
  (17, 2, 'Mango Shake', 'A bright, refreshing drink.', 95, true, '', 'Refreshers'),
  (18, 2, 'Coke in Can', 'A bright, refreshing drink.', 65, true, '', 'Refreshers'),

  (19, 3, 'Breakfast Overload', 'Made fresh to order.', 245, true, '', null),
  (20, 3, 'Chicken Waffle (Good for 2)', 'Made fresh to order.', 325, true, '', null),
  (21, 3, 'Chicken Shots (Honey Garlic)', 'Choose from two serving sizes.', 130, true, '', null),
  (22, 3, 'Hungarian Waffle', 'Made fresh to order.', 195, true, '', null),
  (23, 3, 'Banana Pancake', 'Made fresh to order.', 190, true, '', null),
  (24, 3, 'Clubhouse (Good for 2)', 'Made fresh to order.', 235, true, '', 'Sandwiches'),
  (25, 3, 'Sandwich Overload', 'Made fresh to order.', 185, true, '', 'Sandwiches'),
  (26, 3, 'Nashville Chicken', 'Made fresh to order.', 200, true, '', 'Sandwiches'),

  (27, 4, 'Burnt Basque Cheesecake', 'Rich, creamy, and deeply caramelized.', 120, true, '', null),
  (28, 4, 'Cakes & Cookies', 'Varies on availability.', 0, false, '', null),

  (29, 5, 'Rice', 'Add to your order.', 20, true, '', null),
  (30, 5, 'French Fries', 'Add to your order.', 60, true, '', null),
  (31, 5, 'Waffle', 'Add to your order.', 35, true, '', null),
  (32, 5, 'Espresso Shot', 'Add to your order.', 30, true, '', null),
  (33, 5, 'Hashbrown', 'Add to your order.', 35, true, '', null),
  (34, 5, 'Sauce (pump)', 'Add to your order.', 15, true, '', null),
  (35, 5, 'Syrup (pump)', 'Add to your order.', 10, true, '', null)
on conflict (product_id) do nothing;

select setval('categories_category_id_seq', (select coalesce(max(category_id), 1) from categories));
select setval('products_product_id_seq', (select coalesce(max(product_id), 1) from products));

-- Seed Delivery Zones
insert into delivery_zones (name, fee, estimated_time, is_active) values
  ('Cebu City Center', 50, '30–45 minutes', true),
  ('Lahug / IT Park', 65, '35–50 minutes', true),
  ('Talamban', 80, '45–60 minutes', true)
on conflict (name) do nothing;

-- Seed Demo Users (password: pucao1234 - replace with hashed passwords in production)
insert into app_users (full_name, email, contact_number, password_hash, role, saved_address, is_active) values
  ('Pucào Customer', 'customer@pucao.ph', '0917 000 0001', 'pucao1234', 'customer', 'Cebu City Center, Cebu City', true),
  ('Pucào Staff', 'staff@pucao.ph', '0917 000 0002', 'pucao1234', 'staff', null, true),
  ('Pucào Admin', 'admin@pucao.ph', '0917 000 0003', 'pucao1234', 'admin', null, true)
on conflict (email) do nothing;
