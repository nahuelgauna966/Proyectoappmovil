import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../services/constants';
import { formatMoney } from '../services/format';

export default function DetallePedidoItem({ detalle }) {
  return (
    <View style={styles.row}>
      <Text style={styles.nombre}>{detalle.producto_nombre}</Text>
      <Text style={styles.cantidad}>{+parseFloat(detalle.cantidad).toFixed(2)} kg</Text>
      <Text style={styles.subtotal}>${formatMoney(detalle.subtotal)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  nombre: { flex: 1, fontSize: 14, color: COLORS.textPrimary },
  cantidad: { fontSize: 14, color: COLORS.textSecondary, marginHorizontal: 12 },
  subtotal: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
});
