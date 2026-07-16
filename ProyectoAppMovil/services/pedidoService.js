import { getDb } from '../database/database';

export const getAllPedidos = () => {
  const db = getDb();
  return db.getAllSync(
    `SELECT p.*, c.nombre AS cliente_nombre
     FROM Pedidos p
     JOIN Clientes c ON p.cliente_id = c.id
     ORDER BY p.fecha DESC`,
    []
  );
};

export const getPedidoById = (id) => {
  const db = getDb();
  return db.getFirstSync(
    `SELECT p.*, c.nombre AS cliente_nombre
     FROM Pedidos p
     JOIN Clientes c ON p.cliente_id = c.id
     WHERE p.id = ?`,
    [id]
  );
};

export const getPedidosByEstado = (estado) => {
  const db = getDb();
  return db.getAllSync(
    `SELECT p.*, c.nombre AS cliente_nombre
     FROM Pedidos p
     JOIN Clientes c ON p.cliente_id = c.id
     WHERE p.estado = ?
     ORDER BY p.fecha DESC`,
    [estado]
  );
};

export const getUltimosPedidos = (limit = 5) => {
  const db = getDb();
  return db.getAllSync(
    `SELECT p.*, c.nombre AS cliente_nombre
     FROM Pedidos p
     JOIN Clientes c ON p.cliente_id = c.id
     ORDER BY p.id DESC LIMIT ?`,
    [limit]
  );
};

export const addPedido = (clienteId, fecha, estado, total) => {
  const db = getDb();
  const result = db.runSync(
    'INSERT INTO Pedidos (cliente_id, fecha, estado, total) VALUES (?, ?, ?, ?)',
    [clienteId, fecha, estado, total]
  );
  return result.lastInsertRowId;
};

export const updatePedido = (id, clienteId, estado, total) => {
  const db = getDb();
  db.runSync(
    'UPDATE Pedidos SET cliente_id = ?, estado = ?, total = ? WHERE id = ?',
    [clienteId, estado, total, id]
  );
};

export const changeEstado = (id, nuevoEstado) => {
  const db = getDb();
  db.runSync('UPDATE Pedidos SET estado = ? WHERE id = ?', [nuevoEstado, id]);
};

export const deletePedido = (id) => {
  const db = getDb();
  db.runSync('DELETE FROM Pedidos WHERE id = ?', [id]);
  db.runSync(
    `UPDATE sqlite_sequence SET seq = (SELECT COALESCE(MAX(id), 0) FROM Pedidos) WHERE name = 'Pedidos'`,
    []
  );
};
