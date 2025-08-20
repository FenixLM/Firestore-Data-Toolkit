// Firebase Configuration Template
// Copia este archivo como 'firebaseConfig.js' y completa con tus credenciales reales

// INSTRUCCIONES:
// 1. Ve a https://console.firebase.google.com/
// 2. Selecciona tu proyecto o crea uno nuevo
// 3. Ve a "Configuración del proyecto" (ícono de engranaje)
// 4. En la pestaña "General", busca "Tus aplicaciones"
// 5. Si no tienes una app web, haz clic en "Agregar app" y selecciona "Web"
// 6. Copia los valores de configuración y reemplaza los valores de arriba
// 7. Guarda este archivo como 'firebaseConfig.js' (sin el .example)
// 8. Asegúrate de que Firestore esté habilitado en tu proyecto Firebase

// IMPORTANTE: No subas el archivo firebaseConfig.js real a Git
// Este archivo .example es solo una plantilla


const EMULATOR_CONFIG = {
  // Cambia esta IP por la del equipo donde corre el emulador
  host: 'localhost', // o la IP del otro equipo, ej: '192.168.1.100'
  firestorePort: 8080,
  authPort: 9099,
  functionsPort: 5001
};


const firebaseConfig = {
    projectId: 'xxxxxx',
    appId: 'xxxxxx',
    storageBucket: 'xxxxxx',
    locationId: 'southamerica-east1',
    apiKey: 'xxxxxx',
    authDomain: 'xxxxxx',
    messagingSenderId: 'xxxxxx',
};

// MODO DE CONEXIÓN
// Cambia esto a true para usar el emulador, false para Firebase real
const USE_EMULATOR = true;

// Función para configurar la conexión
function setupFirebaseConnection() {
  try {
    // Eliminar la app anterior si existe
    if (firebase.apps && firebase.apps.length) {
      firebase.apps.forEach(app => {
        if (app && typeof app.delete === 'function') app.delete();
      });
    }

    const app = firebase.initializeApp(firebaseConfig);
    const db = firebase.firestore();

    // Leer el valor dinámico de window.USE_EMULATOR (o global)
    const useEmulator = typeof window !== 'undefined' ? window.USE_EMULATOR : USE_EMULATOR;
    if (useEmulator) {
      db.useEmulator(EMULATOR_CONFIG.host, EMULATOR_CONFIG.firestorePort);
      // Si también usas Auth
      if (firebase.auth) {
        firebase.auth().useEmulator(`http://${EMULATOR_CONFIG.host}:${EMULATOR_CONFIG.authPort}`);
      }
      // Si también usas Functions
      if (firebase.functions) {
        firebase.functions().useEmulator(EMULATOR_CONFIG.host, EMULATOR_CONFIG.functionsPort);
      }
      console.log(`🔧 Conectado al emulador en ${EMULATOR_CONFIG.host}`);
      if (typeof addLog === 'function') {
        addLog(`🔧 Modo Emulador: ${EMULATOR_CONFIG.host}:${EMULATOR_CONFIG.firestorePort}`, 'info');
      }
    } else {
      console.log('☁️ Conectado a Firebase real');
      if (typeof addLog === 'function') {
        addLog('☁️ Conectado a Firebase real', 'success');
      }
    }
    return { app, db };
  } catch (error) {
    console.error('Error al conectar Firebase:', error);
    if (typeof addLog === 'function') {
      addLog(`❌ Error de conexión: ${error.message}`, 'error');
    }
    throw error;
  }
}

// Exportar configuración
window.firebaseConfig = firebaseConfig;
window.setupFirebaseConnection = setupFirebaseConnection;
window.USE_EMULATOR = USE_EMULATOR;

