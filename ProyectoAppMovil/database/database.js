import * as SQLite from 'expo-sqlite';
import {
  CREATE_TABLE_CLIENTES,
  CREATE_TABLE_PRODUCTOS,
  CREATE_TABLE_PEDIDOS,
  CREATE_TABLE_DETALLE_PEDIDO,
} from './schema';

let db = null;

export const getDb = () => {
  if (!db) {
    db = SQLite.openDatabaseSync('carniceria.db');
  }
  return db;
};

export const initDatabase = () => {
  const database = getDb();
  database.execSync(CREATE_TABLE_CLIENTES);
  database.execSync(CREATE_TABLE_PRODUCTOS);
  database.execSync(CREATE_TABLE_PEDIDOS);
  database.execSync(CREATE_TABLE_DETALLE_PEDIDO);
};

