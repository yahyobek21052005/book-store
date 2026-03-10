DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS carts;
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS books;
DROP TABLE IF EXISTS reviews;

CREATE TABLE users(
    id BIGSERIAL PRIMARY KEY,
    email TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    position TEXT NOT NULL,
    refreshToken TEXT
);

CREATE TABLE books(
    id BIGSERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    price NUMERIC(10,2) NOT NULL CHECK(price>=0),
    stock INT NOT NULL CHECK(stock>=0)
);

CREATE TABLE carts(
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    bookId BIGINT REFERENCES books(id),
    quantity INT NOT NULL CHECK(quantity>=0),
);

CREATE TABLE orders(
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id),
    totalAmount NUMERIC(10,2) NOT NULL CHECK(totalAmount>=0),
    paymentStatus TEXT NOT NULL DEFAULT 'pending',
    shipping_address TEXT
);

CREATE TABLE reviews(
    id BIGSERIAL PRIMARY KEY,
    bookId BIGINT NOT NULL REFERENCES books(id),
    user_id BIGINT NOT NULL REFERENCES users(id),
    stars INT NOT NULL CHECK(stars>=0),
    review TEXT NOT NULL
);