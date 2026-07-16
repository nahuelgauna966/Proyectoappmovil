import React, { useState, useEffect } from 'react';
import {
  ScrollView, Text, TextInput, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { COLORS } from '../services/constants';
import { getProductoById, updateProducto } from '../services/productoService';

export default function EditProductoScreen({ route, navigation }) {
  const { productoId } = route.params;
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');

  useEffect(() => {
    const producto = getProductoById(productoId);
    if (producto) {
      setNombre(producto.nombre);
      setPrecio(String(producto.precio));
      setStock(String(producto.stock));
    }
  }, [productoId]);

  const handleSave = () => {
    if (!nombre.trim() || !precio.trim()) {
      Alert.alert('Error', 'Nombre y precio son obligatorios.');
      return;
    }
    const precioNum = parseInt(precio, 10);
    if (isNaN(precioNum) || precioNum < 0) {
      Alert.alert('Error', 'El precio debe ser un número válido.');
      return;
    }
    const stockNum = parseInt(stock, 10) || 0;
    updateProducto(productoId, nombre.trim(), precioNum, stockNum);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.label}>Nombre</Text>
      <TextInput
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
        placeholder="Nombre del producto"
        placeholderTextColor={COLORS.textSecondary}
      />

      <Text style={styles.label}>Precio por kg *</Text>
      <TextInput
        style={styles.input}
        value={precio}
        onChangeText={setPrecio}
        placeholder="0"
        keyboardType="number-pad"
        placeholderTextColor={COLORS.textSecondary}
      />

      <Text style={styles.label}>Stock disponible (kg)</Text>
      <TextInput
        style={styles.input}
        value={stock}
        onChangeText={setStock}
        placeholder="0"
        keyboardType="number-pad"
        placeholderTextColor={COLORS.textSecondary}
      />

      <TouchableOpacity style={styles.btn} onPress={handleSave}>
        <Text style={styles.btnText}>Guardar cambios</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 16 },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: 16,
    marginBottom: 6,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: COLORS.textPrimary,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  btn: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 28,
  },
  btnText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
});
