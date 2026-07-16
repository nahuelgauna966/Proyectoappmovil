import React, { useState, useEffect } from 'react';
import {
  ScrollView, View, Text, TextInput, FlatList,
  TouchableOpacity, StyleSheet, Alert, Modal,
} from 'react-native';
import { COLORS, ESTADO_PEDIDO } from '../services/constants';
import { formatMoney } from '../services/format';
import { getAllClientes } from '../services/clienteService';
import { getAllProductos } from '../services/productoService';
import { addPedido } from '../services/pedidoService';
import { addDetalle } from '../services/detallePedidoService';

export default function AddPedidoScreen({ navigation }) {
  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [items, setItems] = useState([]);
  const [showClienteModal, setShowClienteModal] = useState(false);
  const [showProductoModal, setShowProductoModal] = useState(false);
  const [productoActual, setProductoActual] = useState(null);
  const [cantidad, setCantidad] = useState('');

  useEffect(() => {
    setClientes(getAllClientes());
    setProductos(getAllProductos());
  }, []);

  const total = items.reduce(
    (sum, item) => sum + item.cantidad * item.producto.precio,
    0
  );

  const handleAgregarProducto = () => {
    const cantNum = parseFloat(cantidad);
    if (isNaN(cantNum) || cantNum <= 0) {
      Alert.alert('Error', 'Ingresá una cantidad válida.');
      return;
    }
    const existe = items.find((i) => i.producto.id === productoActual.id);
    if (existe) {
      setItems(
        items.map((i) =>
          i.producto.id === productoActual.id
            ? { ...i, cantidad: i.cantidad + cantNum }
            : i
        )
      );
    } else {
      setItems([...items, { producto: productoActual, cantidad: cantNum }]);
    }
    setShowProductoModal(false);
    setProductoActual(null);
    setCantidad('');
  };

  const handleRemoverItem = (productoId) => {
    setItems(items.filter((i) => i.producto.id !== productoId));
  };

  const handleGuardar = () => {
    if (!clienteSeleccionado) {
      Alert.alert('Error', 'Seleccioná un cliente.');
      return;
    }
    if (items.length === 0) {
      Alert.alert('Error', 'Agregá al menos un producto.');
      return;
    }
    const now = new Date();
    const fecha = now.toLocaleDateString('es-AR') + ' ' + now.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
    const pedidoId = addPedido(
      clienteSeleccionado.id,
      fecha,
      ESTADO_PEDIDO.PENDIENTE,
      total
    );
    items.forEach((item) => {
      addDetalle(
        pedidoId,
        item.producto.id,
        item.cantidad,
        item.cantidad * item.producto.precio
      );
    });
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Cliente */}
      <Text style={styles.sectionTitle}>Cliente</Text>
      <TouchableOpacity
        style={styles.selector}
        onPress={() => setShowClienteModal(true)}
      >
        <Text
          style={
            clienteSeleccionado ? styles.selectorText : styles.placeholder
          }
        >
          {clienteSeleccionado
            ? clienteSeleccionado.nombre
            : 'Seleccionar cliente...'}
        </Text>
      </TouchableOpacity>

      {/* Productos */}
      <Text style={styles.sectionTitle}>Productos</Text>
      {items.map((item) => (
        <View key={item.producto.id} style={styles.itemRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.itemNombre}>{item.producto.nombre}</Text>
            <Text style={styles.itemSub}>
              {+item.cantidad.toFixed(2)} kg × ${formatMoney(item.producto.precio)}
            </Text>
          </View>
          <Text style={styles.itemSubtotal}>
            ${formatMoney(item.cantidad * item.producto.precio)}
          </Text>
          <TouchableOpacity
            onPress={() => handleRemoverItem(item.producto.id)}
            style={styles.removeBtn}
          >
            <Text style={styles.removeTxt}>✕</Text>
          </TouchableOpacity>
        </View>
      ))}

      <TouchableOpacity
        style={styles.addProductoBtn}
        onPress={() => setShowProductoModal(true)}
      >
        <Text style={styles.addProductoBtnText}>+ Agregar producto</Text>
      </TouchableOpacity>

      {/* Total */}
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total:</Text>
        <Text style={styles.totalValue}>${formatMoney(total)}</Text>
      </View>

      <TouchableOpacity style={styles.saveBtn} onPress={handleGuardar}>
        <Text style={styles.saveBtnText}>Crear pedido</Text>
      </TouchableOpacity>

      {/* Modal Clientes */}
      <Modal visible={showClienteModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Seleccionar cliente</Text>
            <FlatList
              data={clientes}
              keyExtractor={(i) => i.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setClienteSeleccionado(item);
                    setShowClienteModal(false);
                  }}
                >
                  <Text style={styles.modalItemText}>{item.nombre}</Text>
                </TouchableOpacity>
              )}
              ListEmptyComponent={
                <Text style={styles.modalEmpty}>No hay clientes registrados.</Text>
              }
            />
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setShowClienteModal(false)}
            >
              <Text style={styles.modalCloseText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal Productos */}
      <Modal visible={showProductoModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Agregar producto</Text>
            {!productoActual ? (
              <>
                <FlatList
                  data={productos}
                  keyExtractor={(i) => i.id.toString()}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={styles.modalItem}
                      onPress={() => setProductoActual(item)}
                    >
                      <Text style={styles.modalItemText}>{item.nombre}</Text>
                      <Text style={styles.modalItemSub}>
                        ${formatMoney(item.precio)}/kg
                      </Text>
                    </TouchableOpacity>
                  )}
                  ListEmptyComponent={
                    <Text style={styles.modalEmpty}>No hay productos registrados.</Text>
                  }
                />
                <TouchableOpacity
                  style={styles.modalClose}
                  onPress={() => setShowProductoModal(false)}
                >
                  <Text style={styles.modalCloseText}>Cancelar</Text>
                </TouchableOpacity>
              </>
            ) : (
              <View style={styles.cantidadBox}>
                <Text style={styles.modalItemText}>{productoActual.nombre}</Text>
                <Text style={styles.label}>Cantidad (kg)</Text>
                <TextInput
                  style={styles.input}
                  value={cantidad}
                  onChangeText={setCantidad}
                  placeholder="0"
                  keyboardType="number-pad"
                  autoFocus
                  placeholderTextColor={COLORS.textSecondary}
                />
                <TouchableOpacity
                  style={styles.saveBtn}
                  onPress={handleAgregarProducto}
                >
                  <Text style={styles.saveBtnText}>Agregar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => { setProductoActual(null); setCantidad(''); }}
                  style={styles.backBtn}
                >
                  <Text style={styles.backBtnText}>← Volver a lista</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 16, paddingBottom: 40 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: 20,
    marginBottom: 8,
  },
  selector: {
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selectorText: { fontSize: 16, color: COLORS.textPrimary },
  placeholder: { fontSize: 16, color: COLORS.textSecondary },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  itemNombre: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary },
  itemSub: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  itemSubtotal: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.primary,
    marginHorizontal: 8,
  },
  removeBtn: { padding: 4 },
  removeTxt: { color: COLORS.primary, fontSize: 18, fontWeight: '700' },
  addProductoBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  addProductoBtnText: { color: '#FFF', fontWeight: '600', fontSize: 15 },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  totalLabel: { fontSize: 18, fontWeight: '600', color: COLORS.textPrimary },
  totalValue: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  saveBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  saveBtnText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    backgroundColor: COLORS.background,
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: COLORS.textPrimary,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalBox: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
    paddingBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalItemText: { fontSize: 16, color: COLORS.textPrimary },
  modalItemSub: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  modalClose: { margin: 16, alignItems: 'center', paddingVertical: 8 },
  modalCloseText: { color: COLORS.primary, fontSize: 16, fontWeight: '600' },
  modalEmpty: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    padding: 24,
    fontSize: 14,
  },
  cantidadBox: { padding: 16 },
  backBtn: { alignItems: 'center', marginTop: 12, paddingVertical: 8 },
  backBtnText: { color: COLORS.textSecondary, fontSize: 14 },
});
