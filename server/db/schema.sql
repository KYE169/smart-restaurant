DROP DATABASE IF EXISTS prairie_table;
CREATE DATABASE prairie_table;
USE prairie_table;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    role ENUM('customer', 'admin') NOT NULL DEFAULT 'customer'
);
CREATE TABLE menu_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category ENUM('starters', 'mains', 'desserts', 'beverages') NOT NULL,
    description TEXT,
    ingredients TEXT,
    dietary VARCHAR(100),
    price DECIMAL(6, 2) NOT NULL,
    available BOOLEAN NOT NULL DEFAULT TRUE
);
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    type ENUM('pickup', 'delivery') NOT NULL,
    address VARCHAR(200),
    status ENUM(
        'received',
        'preparing',
        'ready',
        'delivered',
        'cancelled'
    ) NOT NULL DEFAULT 'received',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE TABLE order_items (
    order_id INT NOT NULL,
    menu_item_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(6, 2) NOT NULL,
    PRIMARY KEY (order_id, menu_item_id),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
);
CREATE TABLE restaurant_tables (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seats INT NOT NULL
);
CREATE TABLE reservations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    table_id INT NOT NULL,
    date DATE NOT NULL,
    time TIME NOT NULL,
    guests INT NOT NULL,
    type ENUM(
        'regular',
        'birthday',
        'corporate',
        'anniversary',
        'other'
    ) NOT NULL DEFAULT 'regular',
    notes TEXT,
    status ENUM('pending', 'confirmed', 'cancelled') NOT NULL DEFAULT 'confirmed',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (table_id) REFERENCES restaurant_tables(id)
);
INSERT INTO restaurant_tables (seats)
VALUES (2),
    (2),
    (4),
    (4),
    (6),
    (8),
    (12);
INSERT INTO menu_items (
        name,
        category,
        description,
        ingredients,
        dietary,
        price
    )
VALUES (
        'Crispy Calamari',
        'starters',
        'Battered squid with lemon aioli.',
        'squid, flour, lemon, aioli',
        'dairy-free',
        13.50
    ),
    (
        'Garden Salad',
        'starters',
        'Mixed greens with maple vinaigrette.',
        'greens, cucumber, carrot, tomato',
        'vegetarian,vegan,gluten-free,dairy-free',
        9.00
    ),
    (
        'Prairie Bison Burger',
        'mains',
        'Bison patty, cheddar, caramelized onion.',
        'bison, cheddar, onion, bun',
        '',
        21.00
    ),
    (
        'Mushroom Risotto',
        'mains',
        'Arborio rice with wild mushrooms.',
        'rice, mushrooms, parmesan, butter',
        'vegetarian,gluten-free',
        19.00
    ),
    (
        'Chickpea Curry Bowl',
        'mains',
        'Coconut chickpea curry with rice.',
        'chickpeas, coconut milk, rice',
        'vegetarian,vegan,dairy-free',
        17.00
    ),
    (
        'Saskatoon Berry Pie',
        'desserts',
        'Warm pie with vanilla ice cream.',
        'saskatoon berries, pastry, ice cream',
        'vegetarian',
        9.00
    ),
    (
        'Coconut Mango Sorbet',
        'desserts',
        'Dairy-free mango sorbet.',
        'mango, coconut milk, lime',
        'vegetarian,vegan,gluten-free,dairy-free',
        7.00
    ),
    (
        'Fresh Lemonade',
        'beverages',
        'House-squeezed lemonade.',
        'lemon, sugar, water',
        'vegetarian,vegan,gluten-free,dairy-free',
        4.50
    );