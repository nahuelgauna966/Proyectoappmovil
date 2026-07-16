import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS, ESTADO_PEDIDO } from '../services/constants';
import { getAllPedidos, deletePedido } from '../services/pedidoService';
import { removeDetallesByPedido } from '../services/detallePedidoService';
import PedidoItem from '../components/PedidoItem';

export default function PedidosScreen({ navigation }) {
  const [pedidos, setPedidos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      const activos = getAllPedidos().filter(
        (p) => p.estado !== ESTADO_PEDIDO.ENTREGADO
      );
      setPedidos(activos);
    }, [])
  );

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
            const activos = getAllPedidos().filter(
              (p) => p.estado !== ESTADO_PEDIDO.ENTREGADO
            );
            setPedidos(activos);
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={pedidos}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="clipboard-outline" size={32} color={COLORS.textSecondary} style={styles.emptyIcon} />
            <Text style={styles.empty}>No hay pedidos activos.</Text>
            <Text style={styles.emptySub}>Tocá el botón para crear uno.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <PedidoItem
            pedido={item}
            onPress={() => navigation.navigate('PedidoDetail', { pedidoId: item.id })}
            onDelete={() => handleDelete(item.id)}
          />
        )}
      />
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddPedido')}
      >
        <Text style={styles.fabText}>+ Nuevo pedido</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  list: { padding: 16, paddingTop: 28, paddingBottom: 90 },
  empty: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontSize: 15,
    fontWeight: '500',
  },
  emptyBox: { alignItems: 'center', paddingVertical: 48 },
  emptyIcon: { marginBottom: 12 },
  emptySub: { fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  fab: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  fabText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
});
