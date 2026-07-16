import React, { useState } from 'react';
import {
  ScrollView, Text, TextInput, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { COLORS } from '../services/constants';
import { addCliente } from '../services/clienteService';

export default function AddClienteScreen({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');
  const [focused, setFocused] = useState(null);

  const handleSave = () => {
    if (!nombre.trim()) {
      Alert.alert('Error', 'El nombre es obligatorio.');
      return;
    }
    addCliente(nombre.trim(), telefono.trim(), direccion.trim());
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.label}>Nombre</Text>
      <TextInput
        style={[styles.input, focused === 'nombre' && styles.inputFocused]}
        value={nombre}
        onChangeText={setNombre}
        placeholder="Nombre del cliente"
        placeholderTextColor={COLORS.textSecondary}
        onFocus={() => setFocused('nombre')}
        onBlur={() => setFocused(null)}
      />

      <Text style={styles.label}>Teléfono</Text>
      <TextInput
        style={[styles.input, focused === 'telefono' && styles.inputFocused]}
        value={telefono}
        onChangeText={setTelefono}
        placeholder="Teléfono"
        keyboardType="phone-pad"
        placeholderTextColor={COLORS.textSecondary}
        onFocus={() => setFocused('telefono')}
        onBlur={() => setFocused(null)}
      />

      <Text style={styles.label}>Dirección</Text>
      <TextInput
        style={[styles.input, focused === 'direccion' && styles.inputFocused]}
        value={direccion}
        onChangeText={setDireccion}
        placeholder="Dirección"
        placeholderTextColor={COLORS.textSecondary}
        onFocus={() => setFocused('direccion')}
        onBlur={() => setFocused(null)}
      />

      <TouchableOpacity style={styles.btn} onPress={handleSave}>
        <Text style={styles.btnText}>Guardar cliente</Text>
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
