import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS, ESTADO_PEDIDO } from '../services/constants';
import { getPedidosByEstado, deletePedido } from '../services/pedidoService';
import { removeDetallesByPedido } from '../services/detallePedidoService';
import PedidoItem from '../components/PedidoItem';

export default function HistorialScreen({ navigation }) {
  const [pedidos, setPedidos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      setPedidos(getPedidosByEstado(ESTADO_PEDIDO.ENTREGADO));
    }, [])
  );

  const handleDelete = (id) => {
    Alert.alert('Eliminar del historial', '¿Eliminar este pedido del historial?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => {
          removeDetallesByPedido(id);
          deletePedido(id);
          setPedidos(getPedidosByEstado(ESTADO_PEDIDO.ENTREGADO));
        },
      },
    ]);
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
            <Text style={styles.empty}>No existen pedidos entregados.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <PedidoItem
            pedido={item}
            onPress={() =>
              navigation.navigate('PedidoDetail', { pedidoId: item.id })
            }
            onDelete={() => handleDelete(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  list: { padding: 16, paddingTop: 28 },
  empty: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontSize: 15,
    fontWeight: '500',
  },
  emptyBox: { alignItems: 'center', paddingVertical: 48 },
  emptyIcon: { marginBottom: 12 },
});
