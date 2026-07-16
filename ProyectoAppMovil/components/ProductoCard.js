import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../services/constants';
import { formatMoney } from '../services/format';

export default function ProductoCard({ producto, onEdit, onDelete }) {
  const inicial = producto.nombre ? producto.nombre.charAt(0).toUpperCase() : '?';
  const stockBajo = parseFloat(producto.stock) < 5;
  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{inicial}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.nombre}>{producto.nombre}</Text>
        <Text style={styles.precio}>${formatMoney(producto.precio)} / kg</Text>
        {stockBajo ? (
          <View style={styles.stockBajoBox}>
            <Text style={styles.stockBajoLabel}>Stock bajo</Text>
            <Text style={styles.stockBajoValue}>{+parseFloat(producto.stock).toFixed(2)} kg</Text>
          </View>
        ) : (
          <Text style={styles.stock}>Stock: {+parseFloat(producto.stock).toFixed(2)} kg</Text>
        )}
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={onEdit} style={[styles.btn, styles.btnEdit]}>
          <Ionicons name="pencil-outline" size={14} color={COLORS.textPrimary} />
          <Text style={styles.btnEditText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete} style={styles.btnDelete} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="trash-outline" size={18} color={COLORS.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: { fontSize: 18, fontWeight: '700', color: COLORS.primary },
  info: { flex: 1 },
  nombre: { fontSize: 16, fontWeight: '600', color: COLORS.textPrimary },
  precio: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, marginTop: 3 },
  stock: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  stockBajoBox: { marginTop: 3 },
  stockBajoLabel: { fontSize: 12, fontWeight: '700', color: '#FF9F0A' },
  stockBajoValue: { fontSize: 13, color: '#FF9F0A', marginTop: 1 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  btn: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 8, flexDirection: 'row', alignItems: 'center', gap: 6 },
  btnEdit: { backgroundColor: COLORS.background },
  btnEditText: { fontSize: 13, fontWeight: '500', color: COLORS.textPrimary },
  btnDelete: { padding: 7 },
});
