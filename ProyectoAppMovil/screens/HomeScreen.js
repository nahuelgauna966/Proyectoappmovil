import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS, ESTADO_PEDIDO } from '../services/constants';
import { getPedidosByEstado, getUltimosPedidos, deletePedido } from '../services/pedidoService';
import { removeDetallesByPedido } from '../services/detallePedidoService';
import PedidoItem from '../components/PedidoItem';

export default function HomeScreen({ navigation }) {
  const [pendientes, setPendientes] = useState(0);
  const [enPreparacion, setEnPreparacion] = useState(0);
  const [entregados, setEntregados] = useState(0);
  const [ultimos, setUltimos] = useState([]);

  const cargarDatos = useCallback(() => {
    setPendientes(getPedidosByEstado(ESTADO_PEDIDO.PENDIENTE).length);
    setEnPreparacion(getPedidosByEstado(ESTADO_PEDIDO.EN_PREPARACION).length);
    setEntregados(getPedidosByEstado(ESTADO_PEDIDO.ENTREGADO).length);
    setUltimos(getUltimosPedidos(5));
  }, []);

  useFocusEffect(cargarDatos);

  const handleDelete = (id) => {
    Alert.alert(
      'Eliminar pedido',
      'Esto eliminará también todos los productos del pedido. ¿Estás seguro?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            removeDetallesByPedido(id);
            deletePedido(id);
            cargarDatos();
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Resumen del día</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Ionicons name="time-outline" size={18} color="#FFD60A" />
          <Text style={styles.statNumber}>{pendientes}</Text>
          <Text style={styles.statLabel}>Pendientes</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="sync-outline" size={18} color="#64D2FF" />
          <Text style={styles.statNumber}>{enPreparacion}</Text>
          <Text style={styles.statLabel}>En preparación</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="checkmark-circle-outline" size={18} color="#32D74B" />
          <Text style={styles.statNumber}>{entregados}</Text>
          <Text style={styles.statLabel}>Entregados</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Últimos pedidos</Text>
      {ultimos.length === 0 ? (
        <View style={styles.emptyBox}>
          <Ionicons name="clipboard-outline" size={32} color={COLORS.textSecondary} style={styles.emptyIcon} />
          <Text style={styles.emptyText}>No hay pedidos registrados aún.</Text>
        </View>
      ) : (
        ultimos.map((p) => (
          <PedidoItem
            key={p.id}
            pedido={p}
            onPress={() => navigation.navigate('PedidoDetail', { pedidoId: p.id })}
            onDelete={() => handleDelete(p.id)}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 16, paddingBottom: 24 },
  header: { marginBottom: 20 },
  greeting: { fontSize: 14, color: COLORS.textSecondary, marginBottom: 2 },
  title: { fontSize: 26, fontWeight: '700', color: COLORS.textPrimary },
  statsRow: { flexDirection: 'row', gap: 8, marginBottom: 28 },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: 8,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
  },
  statInfo: { alignItems: 'flex-end', gap: 4 },
  statNumber: { fontSize: 24, fontWeight: '700', color: COLORS.textPrimary },
  statLabel: { fontSize: 10, color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 12 },
  emptyBox: { alignItems: 'center', paddingVertical: 32 },
  emptyIcon: { marginBottom: 8 },
  emptyText: { color: COLORS.textSecondary, fontSize: 14 },
});
