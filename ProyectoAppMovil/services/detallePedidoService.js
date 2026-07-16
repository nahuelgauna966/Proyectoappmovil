import { getDb } from '../database/database';

export const getDetallesByPedido = (pedidoId) => {
  const db = getDb();
  return db.getAllSync(
    `SELECT dp.*, pr.nombre AS producto_nombre
     FROM DetallePedido dp
     JOIN Productos pr ON dp.producto_id = pr.id
     WHERE dp.pedido_id = ?`,
    [pedidoId]
  );
};

export const addDetalle = (pedidoId, productoId, cantidad, subtotal) => {
  const db = getDb();
  const result = db.runSync(
    'INSERT INTO DetallePedido (pedido_id, producto_id, cantidad, subtotal) VALUES (?, ?, ?, ?)',
    [pedidoId, productoId, cantidad, subtotal]
  );
  return result.lastInsertRowId;
};

export const removeDetalle = (id) => {
  const db = getDb();
  db.runSync('DELETE FROM DetallePedido WHERE id = ?', [id]);
};

export const removeDetallesByPedido = (pedidoId) => {
  const db = getDb();
  db.runSync('DELETE FROM DetallePedido WHERE pedido_id = ?', [pedidoId]);
};
