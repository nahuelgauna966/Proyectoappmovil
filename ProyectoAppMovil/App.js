import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer, CommonActions } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { initDatabase } from './database/database';
import { COLORS } from './services/constants';

// Inicializar la BD de forma síncrona antes del primer render
initDatabase();

// Screens
import HomeScreen from './screens/HomeScreen';
import ClientesScreen from './screens/ClientesScreen';
import AddClienteScreen from './screens/AddClienteScreen';
import EditClienteScreen from './screens/EditClienteScreen';
import ProductosScreen from './screens/ProductosScreen';
import AddProductoScreen from './screens/AddProductoScreen';
import EditProductoScreen from './screens/EditProductoScreen';
import PedidosScreen from './screens/PedidosScreen';
import AddPedidoScreen from './screens/AddPedidoScreen';
import PedidoDetailScreen from './screens/PedidoDetailScreen';
import HistorialScreen from './screens/HistorialScreen';

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const ClientesStack = createNativeStackNavigator();
const ProductosStack = createNativeStackNavigator();
const PedidosStack = createNativeStackNavigator();
const HistorialStack = createNativeStackNavigator();

const stackScreenOptions = {
  headerStyle: { backgroundColor: COLORS.surface },
  headerTintColor: COLORS.primary,
  headerTitleStyle: { fontWeight: '700', color: COLORS.textPrimary },
  contentStyle: { backgroundColor: COLORS.background },
};

function HomeStackScreen() {
  return (
    <HomeStack.Navigator screenOptions={stackScreenOptions}>
      <HomeStack.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
      <HomeStack.Screen name="PedidoDetail" component={PedidoDetailScreen} options={{ title: 'Detalle del pedido' }} />
    </HomeStack.Navigator>
  );
}

function ClientesStackScreen() {
  return (
    <ClientesStack.Navigator screenOptions={stackScreenOptions}>
      <ClientesStack.Screen name="Clientes" component={ClientesScreen} options={{ title: 'Clientes' }} />
      <ClientesStack.Screen name="AddCliente" component={AddClienteScreen} options={{ title: 'Nuevo cliente' }} />
      <ClientesStack.Screen name="EditCliente" component={EditClienteScreen} options={{ title: 'Editar cliente' }} />
    </ClientesStack.Navigator>
  );
}

function ProductosStackScreen() {
  return (
    <ProductosStack.Navigator screenOptions={stackScreenOptions}>
      <ProductosStack.Screen name="Productos" component={ProductosScreen} options={{ title: 'Productos' }} />
      <ProductosStack.Screen name="AddProducto" component={AddProductoScreen} options={{ title: 'Nuevo producto' }} />
      <ProductosStack.Screen name="EditProducto" component={EditProductoScreen} options={{ title: 'Editar producto' }} />
    </ProductosStack.Navigator>
  );
}

function PedidosStackScreen() {
  return (
    <PedidosStack.Navigator screenOptions={stackScreenOptions}>
      <PedidosStack.Screen name="Pedidos" component={PedidosScreen} options={{ title: 'Pedidos' }} />
      <PedidosStack.Screen name="AddPedido" component={AddPedidoScreen} options={{ title: 'Nuevo pedido' }} />
      <PedidosStack.Screen name="PedidoDetail" component={PedidoDetailScreen} options={{ title: 'Detalle del pedido' }} />
    </PedidosStack.Navigator>
  );
}

function HistorialStackScreen() {
  return (
    <HistorialStack.Navigator screenOptions={stackScreenOptions}>
      <HistorialStack.Screen name="Historial" component={HistorialScreen} options={{ title: 'Historial' }} />
      <HistorialStack.Screen name="PedidoDetail" component={PedidoDetailScreen} options={{ title: 'Detalle del pedido' }} />
    </HistorialStack.Navigator>
  );
}

const resetTabOnPress = ({ navigation, route }) => ({
  tabPress: (e) => {
    const state = navigation.getState();
    const tabRoute = state.routes.find((r) => r.name === route.name);
    if (tabRoute?.state && tabRoute.state.index > 0) {
      e.preventDefault();
      navigation.dispatch({
        ...CommonActions.reset({
          index: 0,
          routes: [{ name: tabRoute.state.routes[0].name }],
        }),
        target: tabRoute.state.key,
      });
    }
  },
});

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textSecondary,
          tabBarStyle: {
            backgroundColor: COLORS.surface,
            borderTopColor: COLORS.border,
            height: 60,
            paddingBottom: 6,
            paddingTop: 4,
          },
          tabBarLabelStyle: { fontSize: 11, fontWeight: '500' },
        }}
      >
        <Tab.Screen
          name="InicioTab"
          component={HomeStackScreen}
          listeners={resetTabOnPress}
          options={{
            title: 'Inicio',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={26} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="ClientesTab"
          component={ClientesStackScreen}
          listeners={resetTabOnPress}
          options={{
            title: 'Clientes',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person-outline" size={26} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="ProductosTab"
          component={ProductosStackScreen}
          listeners={resetTabOnPress}
          options={{
            title: 'Productos',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="cube-outline" size={26} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="PedidosTab"
          component={PedidosStackScreen}
          listeners={resetTabOnPress}
          options={{
            title: 'Pedidos',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="clipboard-outline" size={26} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="HistorialTab"
          component={HistorialStackScreen}
          listeners={resetTabOnPress}
          options={{
            title: 'Historial',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="time-outline" size={26} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
