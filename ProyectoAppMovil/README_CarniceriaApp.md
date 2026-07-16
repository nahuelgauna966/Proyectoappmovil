# CARNICERIAAPP

## Descripción General

CarniceriaApp es una aplicación móvil desarrollada en React Native cuyo
objetivo es facilitar la gestión de pedidos de una carnicería de forma
simple, rápida e intuitiva.

La aplicación permitirá administrar clientes, productos y pedidos,
además de llevar un control del estado de cada pedido y consultar el
historial de ventas.

Toda la información será almacenada localmente mediante SQLite,
permitiendo utilizar la aplicación sin conexión a Internet.

------------------------------------------------------------------------

# Objetivos del Proyecto

## Objetivo General

Desarrollar una aplicación móvil multiplataforma para la gestión de
pedidos de una carnicería utilizando React Native.

## Objetivos Específicos

-   Gestionar clientes.
-   Gestionar productos.
-   Gestionar pedidos.
-   Registrar el estado de cada pedido.
-   Almacenar la información utilizando SQLite.
-   Implementar una interfaz sencilla y fácil de utilizar.
-   Aplicar navegación mediante React Navigation.

------------------------------------------------------------------------

# Usuarios

La aplicación está orientada a dueños o empleados de carnicerías que
necesiten administrar pedidos, clientes y productos desde un dispositivo
móvil.

------------------------------------------------------------------------

# Funcionalidades Principales

## Gestión de Clientes

-   Registrar clientes.
-   Editar clientes.
-   Eliminar clientes.
-   Consultar listado de clientes.

## Gestión de Productos

-   Registrar productos.
-   Editar productos.
-   Eliminar productos.
-   Consultar stock disponible.

## Gestión de Pedidos

-   Crear pedidos.
-   Asociar un cliente al pedido.
-   Agregar productos y cantidades.
-   Cambiar el estado del pedido:
    -   Pendiente.
    -   En preparación.
    -   Entregado.
-   Eliminar pedidos.
-   Consultar historial de pedidos.

## Inicio

Visualización de:

-   Pedidos pendientes.
-   Pedidos entregados.
-   Productos registrados.
-   Últimos pedidos realizados.

------------------------------------------------------------------------

# Navegación

La aplicación utilizará React Navigation para acceder a las siguientes
pantallas:

-   Inicio
-   Clientes
-   Productos
-   Pedidos
-   Historial

------------------------------------------------------------------------

# Tecnologías Utilizadas

## Frontend

-   React Native
-   Expo
-   JavaScript

## Navegación

-   React Navigation

## Persistencia

-   SQLite

------------------------------------------------------------------------

# Base de Datos

## Tabla Clientes

-   ID
-   Nombre
-   Teléfono
-   Dirección

## Tabla Productos

-   ID
-   Nombre
-   Precio por kilogramo
-   Stock disponible

## Tabla Pedidos

-   ID
-   Cliente asociado
-   Fecha
-   Estado del pedido
-   Total

## Tabla DetallePedido

-   ID
-   Pedido asociado
-   Producto
-   Cantidad
-   Subtotal

------------------------------------------------------------------------

# Beneficios de la Aplicación

-   Organización de pedidos.
-   Administración de clientes.
-   Control de productos y stock.
-   Consulta rápida del historial.
-   Funcionamiento sin conexión a Internet.
-   Interfaz simple e intuitiva.

------------------------------------------------------------------------

# Alcance del Proyecto

La primera versión incluirá:

-   CRUD de Clientes.
-   CRUD de Productos.
-   CRUD de Pedidos.
-   Pantalla principal con resumen.
-   Base de datos SQLite.

Versiones futuras podrán incorporar:

-   Inicio de sesión.
-   Gestión de repartidores.
-   Notificaciones de pedidos.
-   Exportación de pedidos a PDF.
-   Reportes de ventas.
-   Sincronización con la nube.


Etapa 2: más adelante

Versión web / sistema más completo
Ahí ya le podés agregar:

Login de usuarios
Backend con FastAPI o Node.js
Base de datos centralizada
Panel para el dueño
Clientes haciendo pedidos desde la web
Repartidores viendo entregas
Reportes de ventas
Stock en tiempo real
