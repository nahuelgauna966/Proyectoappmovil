import { getDb } from '../database/database';

export const getAllClientes = () => {
  const db = getDb();
  return db.getAllSync('SELECT * FROM Clientes ORDER BY nombre ASC', []);
};

export const getClienteById = (id) => {
  const db = getDb();
  return db.getFirstSync('SELECT * FROM Clientes WHERE id = ?', [id]);
};

export const addCliente = (nombre, telefono, direccion) => {
  const db = getDb();
  const result = db.runSync(
    'INSERT INTO Clientes (nombre, telefono, direccion) VALUES (?, ?, ?)',
    [nombre, telefono, direccion]
  );
  return result.lastInsertRowId;
};

export const updateCliente = (id, nombre, telefono, direccion) => {
  const db = getDb();
  db.runSync(
    'UPDATE Clientes SET nombre = ?, telefono = ?, direccion = ? WHERE id = ?',
    [nombre, telefono, direccion, id]
  );
};

export const deleteCliente = (id) => {
  const db = getDb();
  db.runSync('DELETE FROM Clientes WHERE id = ?', [id]);
};
