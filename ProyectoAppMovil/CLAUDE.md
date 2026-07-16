# CLAUDE

## Project: CarniceriaApp

Mobile app for managing a butcher shop. React Native + Expo + SQLite, no backend, offline-only.

## Tech Stack

- **React Native** 0.74 + **Expo** 51
- **expo-sqlite** ~14 — synchronous API (`openDatabaseSync`, `runSync`, `getAllSync`, `getFirstSync`, `execSync`)
- **React Navigation** v6 — Bottom Tabs + Native Stack
- **JavaScript** — no TypeScript

## Project Structure

```
ProyectoAppMovil/
├── App.js                      ← Entry point + all navigation
├── app.json                    ← Expo configuration
├── package.json                ← deps + "babel" config key
├── .gitignore
├── assets/
│   ├── images/                 ← logo.png, placeholder.png
│   └── icons/                  ← tab bar icons
├── components/
│   ├── ClienteCard.js
│   ├── ProductoCard.js
│   ├── PedidoItem.js
│   ├── DetallePedidoItem.js
│   └── EstadoBadge.js
├── database/
│   ├── database.js             ← getDb(), initDatabase()
│   └── schema.js               ← CREATE TABLE statements
├── screens/
│   ├── HomeScreen.js
│   ├── ClientesScreen.js
│   ├── AddClienteScreen.js
│   ├── EditClienteScreen.js
│   ├── ProductosScreen.js
│   ├── AddProductoScreen.js
│   ├── EditProductoScreen.js
│   ├── PedidosScreen.js
│   ├── AddPedidoScreen.js
│   ├── EditPedidoScreen.js
│   ├── PedidoDetailScreen.js
│   └── HistorialScreen.js
└── services/
    ├── constants.js            ← COLORS, ESTADO_PEDIDO, ESTADO_COLORS
    ├── clienteService.js
    ├── productoService.js
    ├── pedidoService.js
    └── detallePedidoService.js
```

## Design System (services/constants.js)

| Token | Value |
|---|---|
| background | `#F5F5F5` |
| surface | `#FFFFFF` |
| primary | `#C0392B` |
| textPrimary | `#1A1A1A` |
| textSecondary | `#757575` |
| border | `#E0E0E0` |

**Order states**: Pendiente (yellow), En preparación (blue), Entregado (green)

## Coding Conventions

- **Data refresh**: use `useFocusEffect(useCallback(() => { ... }, []))` to reload data on screen focus
- **Services**: all functions are synchronous, return data directly (no promises, no async/await)
- **Validation**: check required fields and parse numbers in screen before calling service
- **Delete**: always confirm with `Alert.alert` before deleting
- **Navigation params**: pass IDs only (`clienteId`, `productoId`, `pedidoId`)
- **Styles**: each file has its own `StyleSheet.create({})` at the bottom
- **Cards**: `borderRadius: 12`, `elevation: 2`, `shadowOpacity: 0.07`
- **Buttons**: full-width, `borderRadius: 12`, `padding: 16`

## Database API Reference

```js
const db = getDb();
db.execSync(sql)                       // DDL, no params
db.runSync(sql, [params])              // INSERT/UPDATE/DELETE → { lastInsertRowId, changes }
db.getAllSync(sql, [params])            // SELECT → array of rows
db.getFirstSync(sql, [params])         // SELECT → first row or null
```

## Commands

```bash
npm install          # Install dependencies
npx expo start       # Start dev server
npx expo start --android
npx expo start --ios
```
