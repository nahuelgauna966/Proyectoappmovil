import React, { useState } from 'react';
import {
  ScrollView, Text, TextInput, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { COLORS } from '../services/constants';
import { addProducto } from '../services/productoService';

export default function AddProductoScreen({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [focused, setFocused] = useState(null);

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
    addProducto(nombre.trim(), precioNum, stockNum);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.label}>Nombre</Text>
      <TextInput
        style={[styles.input, focused === 'nombre' && styles.inputFocused]}
        value={nombre}
        onChangeText={setNombre}
        placeholder="Nombre del producto"
        placeholderTextColor={COLORS.textSecondary}
        onFocus={() => setFocused('nombre')}
        onBlur={() => setFocused(null)}
      />

      <Text style={styles.label}>Precio por kg</Text>
      <TextInput
        style={[styles.input, focused === 'precio' && styles.inputFocused]}
        value={precio}
        onChangeText={setPrecio}
        placeholder="$"
        keyboardType="number-pad"
        placeholderTextColor={COLORS.textSecondary}
        onFocus={() => setFocused('precio')}
        onBlur={() => setFocused(null)}
      />

      <Text style={styles.label}>Stock disponible (kg)</Text>
      <TextInput
        style={[styles.input, focused === 'stock' && styles.inputFocused]}
        value={stock}
        onChangeText={setStock}
        placeholder="0"
        keyboardType="number-pad"
        placeholderTextColor={COLORS.textSecondary}
        onFocus={() => setFocused('stock')}
        onBlur={() => setFocused(null)}
      />

      <TouchableOpacity style={styles.btn} onPress={handleSave}>
        <Text style={styles.btnText}>Guardar producto</Text>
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
  inputFocused: {
    borderColor: COLORS.primary,
    borderWidth: 2,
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
