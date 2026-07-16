import React, { useState, useEffect } from 'react';
import {
  ScrollView, Text, TextInput, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { COLORS } from '../services/constants';
import { getClienteById, updateCliente } from '../services/clienteService';

export default function EditClienteScreen({ route, navigation }) {
  const { clienteId } = route.params;
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');

  useEffect(() => {
    const cliente = getClienteById(clienteId);
    if (cliente) {
      setNombre(cliente.nombre);
      setTelefono(cliente.telefono || '');
      setDireccion(cliente.direccion || '');
    }
  }, [clienteId]);

  const handleSave = () => {
    if (!nombre.trim()) {
      Alert.alert('Error', 'El nombre es obligatorio.');
      return;
    }
    updateCliente(clienteId, nombre.trim(), telefono.trim(), direccion.trim());
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.label}>Nombre</Text>
      <TextInput
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
        placeholder="Nombre del cliente"
        placeholderTextColor={COLORS.textSecondary}
      />

      <Text style={styles.label}>Teléfono</Text>
      <TextInput
        style={styles.input}
        value={telefono}
        onChangeText={setTelefono}
        placeholder="Teléfono"
        keyboardType="phone-pad"
        placeholderTextColor={COLORS.textSecondary}
      />

      <Text style={styles.label}>Dirección</Text>
      <TextInput
        style={styles.input}
        value={direccion}
        onChangeText={setDireccion}
        placeholder="Dirección"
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
