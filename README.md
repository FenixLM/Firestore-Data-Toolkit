# 🔥 Firestore JSON Uploader

Una aplicación web simple para subir datos JSON/JavaScript a Firebase Firestore con soporte para **emulador local**.

## ✨ Características

- 📝 Editor de código con resaltado de sintaxis
- 🔧 **Soporte para Firebase Emulator y Firebase real**
- 🌙 Modo oscuro/claro
- 📋 Consola de logs en tiempo real
- ✅ Validación de datos JSON/JavaScript
- 🚀 Guardado por lotes de arrays
- 📱 Diseño responsive

## 🛠️ Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar Firebase

Edita el archivo `firebaseConfig.js` y configura:

```javascript
// CONFIGURACIÓN DEL EMULADOR
const EMULATOR_CONFIG = {
  host: "localhost", // o IP del equipo con emulador: '192.168.1.100'
  firestorePort: 8080,
  authPort: 9099,
  functionsPort: 5001,
};

// MODO DE CONEXIÓN
const USE_EMULATOR = true; // true = emulador, false = Firebase real
```

### 3. Conectar a emulador de otro proyecto

Si tienes el emulador corriendo en otro equipo/proyecto:

1. **En el equipo con el emulador:**

   ```bash
   # Iniciar emulador permitiendo conexiones externas
   firebase emulators:start --host 0.0.0.0
   ```

2. **En este proyecto:**
   ```javascript
   // En firebaseConfig.js
   const EMULATOR_CONFIG = {
     host: "192.168.1.100", // IP del equipo con emulador
     firestorePort: 8080,
     // ...
   };
   ```

## 🚀 Uso

### Iniciar servidor de desarrollo

```bash
npm start
```

### Cambiar modo de conexión

- **Desde la interfaz:** Usa el toggle "Emulador/Firebase" en la barra lateral
- **Desde código:** Cambia `USE_EMULATOR` en `firebaseConfig.js`

### Formatos de datos soportados

**Objeto simple:**

```javascript
{
  "nombre": "Juan",
  "edad": 30,
  "activo": true
}
```

**Array de objetos (guardado por lotes):**

```javascript
[
  { nombre: "Juan", edad: 30 },
  { nombre: "María", edad: 25 },
];
```

**Rutas de colección/subcolección:**

- `usuarios` → Colección simple
- `usuarios/123/posts` → Subcolección

## 🔧 Configuración avanzada

### Puertos del emulador

Puertos por defecto:

- **Firestore:** 8080
- **Auth:** 9099
- **Functions:** 5001
- **Hosting:** 5000

### Conectar desde red local

1. **Obtener IP del equipo con emulador:**

   ```bash
   # Windows
   ipconfig

   # Linux/Mac
   ifconfig
   ```

2. **Configurar firewall** (si es necesario):

   - Permitir puerto 8080 para Firestore
   - Permitir puerto 9099 para Auth

3. **Actualizar configuración:**
   ```javascript
   const EMULATOR_CONFIG = {
     host: "192.168.1.100", // IP obtenida
     firestorePort: 8080,
     // ...
   };
   ```

## 📁 Estructura del proyecto

```
├── index.html          # Interfaz principal
├── app.js              # Lógica de la aplicación
├── style.css           # Estilos y temas
├── firebaseConfig.js   # Configuración Firebase/Emulador
├── package.json        # Dependencias npm
└── README.md          # Documentación
```

## 🐛 Solución de problemas

### Error de conexión al emulador

1. **Verificar que el emulador esté corriendo:**

   ```bash
   firebase emulators:start
   ```

2. **Verificar la IP y puerto:**

   - IP correcta en `EMULATOR_CONFIG.host`
   - Puerto 8080 disponible

3. **Problemas de CORS:**
   - El emulador debe iniciarse con `--host 0.0.0.0` para conexiones externas

### Datos no se guardan

1. **Verificar modo de conexión** en la interfaz
2. **Revisar logs** en la consola de la aplicación
3. **Verificar formato JSON** en el editor

## 🔒 Seguridad

- ⚠️ `firebaseConfig.js` contiene credenciales y **NO debe subirse a Git**
- 🔧 Para desarrollo usa siempre el emulador
- ☁️ Para producción asegúrate de configurar reglas de Firestore

## Uso

1. Ingresa las credenciales de Firebase (configuración de tu proyecto).
2. Especifica la colección de Firestore.
3. Ingresa el JSON que deseas guardar.
4. Haz clic en "Guardar en Firestore".

## Instalación

1. Instala dependencias:
   ```
   npm install
   ```
2. Inicia el servidor de desarrollo:
   ```
   npm start
   ```

## Notas

- No compartas tus credenciales de Firebase públicamente.
- El JSON debe tener una estructura válida.
