import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, ESTADO_COLORS, ESTADO_PEDIDO } from '../services/constants';
import { formatMoney } from '../services/format';
import EstadoBadge from './EstadoBadge';

const BORDER_COLORS = {
  [ESTADO_PEDIDO.PENDIENTE]: '#FFD60A',
  [ESTADO_PEDIDO.EN_PREPARACION]: COLORS.textSecondary,
  [ESTADO_PEDIDO.ENTREGADO]: '#32D74B',
};

export default function PedidoItem({ pedido, onPress, onDelete }) {
  const borderColor = BORDER_COLORS[pedido.estado] || COLORS.border;
  const [fechaParte, horaParte] = pedido.fecha ? pedido.fecha.split(' ') : ['', ''];
  return (
    <TouchableOpacity
      style={[styles.card]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.row}>
        <Text style={styles.id}>Pedido Nº {pedido.id}</Text>
        <EstadoBadge estado={pedido.estado} />
      </View>
      <Text style={[styles.metaLine, styles.metaLineFirst]}>
        <Text style={styles.metaLabel}>Cliente: </Text>{pedido.cliente_nombre}
      </Text>
      <Text style={styles.metaLine}>
        <Text style={styles.metaLabel}>Fecha: </Text>{fechaParte}
      </Text>
      {horaParte ? (
        <Text style={styles.metaLine}>
          <Text style={styles.metaLabel}>Hora: </Text>{horaParte}
        </Text>
      ) : null}
      <View style={styles.footer}>
        <Text style={styles.total}>Total: ${formatMoney(pedido.total)}</Text>
        <TouchableOpacity onPress={onDelete} style={styles.deleteBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="trash-outline" size={18} color={COLORS.primary} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  id: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  metaLabel: { fontWeight: '600', color: COLORS.textSecondary },
  metaLine: { fontSize: 12, color: COLORS.textPrimary, marginTop: 3 },
  metaLineFirst: { marginTop: 6 },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  total: { fontSize: 16, fontWeight: '600', color: COLORS.textPrimary },
  deleteBtn: { padding: 4 },
});
