import { getDb } from '../database/database';

export const getAllProductos = () => {
  const db = getDb();
  return db.getAllSync('SELECT * FROM Productos ORDER BY nombre ASC', []);
};

export const getProductoById = (id) => {
  const db = getDb();
  return db.getFirstSync('SELECT * FROM Productos WHERE id = ?', [id]);
};

export const addProducto = (nombre, precio, stock) => {
  const db = getDb();
  const result = db.runSync(
    'INSERT INTO Productos (nombre, precio, stock) VALUES (?, ?, ?)',
    [nombre, precio, stock]
  );
  return result.lastInsertRowId;
};

export const updateProducto = (id, nombre, precio, stock) => {
  const db = getDb();
  db.runSync(
    'UPDATE Productos SET nombre = ?, precio = ?, stock = ? WHERE id = ?',
    [nombre, precio, stock, id]
  );
};

export const deleteProducto = (id) => {
  const db = getDb();
  db.runSync('DELETE FROM Productos WHERE id = ?', [id]);
};
