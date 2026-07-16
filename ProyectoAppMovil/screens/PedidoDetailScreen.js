import React, { useState, useCallback } from 'react';
import {
  ScrollView, View, Text, TouchableOpacity, StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS, ESTADO_PEDIDO } from '../services/constants';
import { formatMoney } from '../services/format';
import { getPedidoById, changeEstado } from '../services/pedidoService';
import { getDetallesByPedido } from '../services/detallePedidoService';
import EstadoBadge from '../components/EstadoBadge';
import DetallePedidoItem from '../components/DetallePedidoItem';

export default function PedidoDetailScreen({ route, navigation }) {
  const { pedidoId } = route.params;
  const [pedido, setPedido] = useState(null);
  const [detalles, setDetalles] = useState([]);
  const [estadoSeleccionado, setEstadoSeleccionado] = useState(null);

  useFocusEffect(
    useCallback(() => {
      const p = getPedidoById(pedidoId);
      setPedido(p);
      setEstadoSeleccionado(p?.estado);
      setDetalles(getDetallesByPedido(pedidoId));
    }, [pedidoId])
  );

  const handleGuardarCambios = () => {
    changeEstado(pedidoId, estadoSeleccionado);
    navigation.goBack();
  };

  if (!pedido) return null;

  const [fechaParte, horaParte] = pedido.fecha.split(' ');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Encabezado */}
      <View style={styles.header}>
        <Text style={styles.title}>Pedido Nº {pedido.id}</Text>
        <EstadoBadge estado={pedido.estado} />
      </View>

      {/* Info */}
      <View style={styles.card}>
        <Text style={styles.fieldLabel}>Cliente:</Text>
        <Text style={styles.fieldValue}>{pedido.cliente_nombre}</Text>
        <Text style={styles.fieldLabel}>Fecha:</Text>
        <Text style={styles.fieldValue}>{fechaParte}</Text>
        <Text style={styles.fieldLabel}>Hora:</Text>
        <Text style={styles.fieldValue}>{horaParte}</Text>
      </View>

      {/* Detalle */}
      <Text style={styles.sectionTitle}>Detalle del pedido</Text>
      <View style={styles.card}>
        {detalles.length === 0 ? (
          <Text style={styles.empty}>Sin productos.</Text>
        ) : (
          detalles.map((d) => <DetallePedidoItem key={d.id} detalle={d} />)
        )}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalValue}>
            ${formatMoney(pedido.total)}
          </Text>
        </View>
      </View>

      {/* Cambiar estado */}
      <Text style={styles.sectionTitle}>Cambiar estado</Text>
      {Object.values(ESTADO_PEDIDO).map((estado) => (
        <TouchableOpacity
          key={estado}
          style={[
            styles.estadoBtn,
            estadoSeleccionado === estado && styles.estadoBtnActive,
          ]}
          onPress={() => setEstadoSeleccionado(estado)}
          disabled={estadoSeleccionado === estado}
        >
          <Text
            style={[
              styles.estadoBtnText,
              estadoSeleccionado === estado && styles.estadoBtnTextActive,
            ]}
          >
            {estado}
          </Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.editBtn} onPress={handleGuardarCambios}>
        <Text style={styles.editBtnText}>Guardar cambios</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 16, paddingBottom: 40 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
  },
  fieldLabel: { fontSize: 12, color: COLORS.textSecondary, marginTop: 8 },
  fieldValue: { fontSize: 16, color: COLORS.textPrimary, fontWeight: '500' },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  empty: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  totalLabel: { fontSize: 16, fontWeight: '600', color: COLORS.textPrimary },
  totalValue: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary },
  estadoBtn: {
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 8,
    backgroundColor: COLORS.surface,
  },
  estadoBtnActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  estadoBtnText: { fontSize: 15, color: COLORS.textPrimary },
  estadoBtnTextActive: { color: COLORS.primary, fontWeight: '600' },
  editBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  editBtnText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
});
