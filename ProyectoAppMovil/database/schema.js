export const CREATE_TABLE_CLIENTES = `
  CREATE TABLE IF NOT EXISTS Clientes (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre    TEXT    NOT NULL,
    telefono  TEXT,
    direccion TEXT
  );
`;

export const CREATE_TABLE_PRODUCTOS = `
  CREATE TABLE IF NOT EXISTS Productos (
    id     INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT    NOT NULL,
    precio INTEGER    NOT NULL,
    stock  INTEGER    NOT NULL DEFAULT 0
  );
`;

export const CREATE_TABLE_PEDIDOS = `
  CREATE TABLE IF NOT EXISTS Pedidos (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente_id INTEGER NOT NULL,
    fecha      TEXT    NOT NULL,
    estado     TEXT    NOT NULL DEFAULT 'Pendiente',
    total      INTEGER    NOT NULL DEFAULT 0,
    FOREIGN KEY (cliente_id) REFERENCES Clientes(id)
  );
`;

export const CREATE_TABLE_DETALLE_PEDIDO = `
  CREATE TABLE IF NOT EXISTS DetallePedido (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    pedido_id   INTEGER NOT NULL,
    producto_id INTEGER NOT NULL,
    cantidad    INTEGER    NOT NULL,
    subtotal    INTEGER    NOT NULL,
    FOREIGN KEY (pedido_id)   REFERENCES Pedidos(id),
    FOREIGN KEY (producto_id) REFERENCES Productos(id)
  );
`;
