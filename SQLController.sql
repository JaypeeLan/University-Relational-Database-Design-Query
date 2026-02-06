const mysql = require('mysql2/promise');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'testdb'
});

exports.createProduct = async (req, res) => {
  const { name, price, category, inStock } = req.body;

  const [result] = await db.execute(
    'INSERT INTO products (name, price, category, inStock) VALUES (?, ?, ?, ?)',
    [name, price, category, inStock]
  );

  res.status(201).json({ id: result.insertId });
};

exports.getProducts = async (req, res) => {
  const [rows] = await db.execute('SELECT * FROM products');
  res.json(rows);
};

exports.getProduct = async (req, res) => {
  const [rows] = await db.execute(
    'SELECT * FROM products WHERE id = ?',
    [req.params.id]
  );
  res.json(rows[0]);
};

exports.updateProduct = async (req, res) => {
  const { name, price, category, inStock } = req.body;

  await db.execute(
    'UPDATE products SET name=?, price=?, category=?, inStock=? WHERE id=?',
    [name, price, category, inStock, req.params.id]
  );

  res.json({ status: 'updated' });
};

exports.deleteProduct = async (req, res) => {
  await db.execute(
    'DELETE FROM products WHERE id=?',
    [req.params.id]
  );
  res.status(204).send();
};
