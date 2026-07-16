import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS } from '../services/constants';
import { getAllProductos, deleteProducto } from '../services/productoService';
import ProductoCard from '../components/ProductoCard';

export default function ProductosScreen({ navigation }) {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState('');

  useFocusEffect(
    useCallback(() => {
      setProductos(getAllProductos());
    }, [])
  );

  const productosFiltrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  const handleDelete = (id) => {
    Alert.alert('Eliminar producto', '¿Estás seguro?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => {
          deleteProducto(id);
          setProductos(getAllProductos());
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={18} color={COLORS.textSecondary} />
        <TextInput
          style={styles.searchInput}
          value={busqueda}
          onChangeText={setBusqueda}
          placeholder="Buscar producto..."
          placeholderTextColor={COLORS.textSecondary}
        />
      </View>
      <FlatList
        data={productosFiltrados}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}></Text>
            {busqueda && productos.length > 0 ? (
              <Text style={styles.empty}>No se encontraron resultados.</Text>
            ) : (
              <>
                <Text style={styles.empty}>No hay productos registrados.</Text>
                <Text style={styles.emptySub}>Tocá el botón para agregar uno.</Text>
              </>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <ProductoCard
            producto={item}
            onEdit={() => navigation.navigate('EditProducto', { productoId: item.id })}
            onDelete={() => handleDelete(item.id)}
          />
        )}
      />
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddProducto')}
      >
        <Text style={styles.fabText}>+ Agregar producto</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginTop: 28,
  },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.textPrimary, padding: 0 },
  list: { padding: 16, paddingBottom: 90 },
  empty: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontSize: 15,
    fontWeight: '500',
  },
  emptyBox: { alignItems: 'center', paddingVertical: 48 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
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
