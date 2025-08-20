
// Inicializar Firebase usando firebaseConfig.js
let firebaseApp = null;
let firestore = null;

// Inicializar Firebase con soporte para emulador
function initializeFirebase() {
  try {
    const { app, db } = setupFirebaseConnection();
    firebaseApp = app;
    firestore = db;
    
    setTimeout(() => {
      const useEmulator = typeof window !== 'undefined' ? window.USE_EMULATOR : USE_EMULATOR;
      if (useEmulator) {
        addLog('🔧 Conexión exitosa con Firebase Emulator', 'success');
        addLog(`🎯 Proyecto: ${firebaseConfig.projectId} (Emulador)`, 'info');
      } else {
        addLog('✅ Conexión exitosa con Firebase', 'success');
        addLog(`🔥 Proyecto conectado: ${firebaseConfig.projectId}`, 'info');
      }
    }, 100);
    
  } catch (err) {
    setTimeout(() => {
      addLog(`❌ Error al conectar con Firebase: ${err.message}`, 'error');
    }, 100);
  }
}

// Sistema de logs
function addLog(message, type = 'info') {
  const console = document.getElementById('console');
  if (!console) return;
  
  const logEntry = document.createElement('div');
  logEntry.className = `log-entry log-${type}`;
  
  const timestamp = new Date().toLocaleTimeString();
  logEntry.innerHTML = `
    <span class="log-time">${timestamp}</span>
    <span class="log-message">${message}</span>
  `;
  
  console.appendChild(logEntry);
  console.scrollTop = console.scrollHeight;
  
  // Limitar a 100 logs para evitar problemas de memoria
  const logs = console.querySelectorAll('.log-entry');
  if (logs.length > 100) {
    logs[0].remove();
  }
}

function clearLogs() {
  const console = document.getElementById('console');
  if (console) {
    console.innerHTML = '';
    addLog('🧹 Logs limpiados', 'info');
  }
}

// Configuración de tema
function initTheme() {
  // Cargar tema guardado o usar light por defecto
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  
  // Actualizar el estado del toggle
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.checked = savedTheme === "dark";
  }

  // Inicializar iconos de Lucide
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  
  addLog(`🎨 Tema cambiado a: ${newTheme === "dark" ? "Oscuro" : "Claro"}`);
}

// Función para cambiar entre emulador y Firebase real
function toggleEmulator() {
  const emulatorToggle = document.getElementById("emulatorToggle");
  const connectionStatus = document.getElementById("connectionStatus");
  
  // Actualizar configuración
  window.USE_EMULATOR = emulatorToggle.checked;
  
  // Actualizar estado visual
  if (window.USE_EMULATOR) {
    connectionStatus.textContent = "🔧 Emulador";
    connectionStatus.style.background = "#f59e0b"; // Amber
  } else {
    connectionStatus.textContent = "☁️ Firebase";
    connectionStatus.style.background = "var(--accent-color)"; // Blue
  }
  
  // Reconectar Firebase
  addLog(`🔄 Cambiando a modo: ${window.USE_EMULATOR ? 'Emulador' : 'Firebase Real'}`, 'info');
  
  // Reinicializar conexión
  setTimeout(() => {
    initializeFirebase();
  }, 500);
}

// Inicializar aplicación al cargar la página
document.addEventListener('DOMContentLoaded', function() {
  initTheme();
  initializeFirebase(); // Usar la nueva función de inicialización
  
  // Event listener para el toggle de tema
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("change", toggleTheme);
  }
  
  // Event listener para el toggle del emulador
  const emulatorToggle = document.getElementById("emulatorToggle");
  if (emulatorToggle) {
    // Configurar estado inicial
    emulatorToggle.checked = USE_EMULATOR;
    toggleEmulator(); // Configurar estado visual inicial
    
    // Agregar listener para cambios
    emulatorToggle.addEventListener("change", toggleEmulator);
  }
  
  // Event listener para limpiar logs
  const clearLogsBtn = document.getElementById("clearLogs");
  if (clearLogsBtn) {
    clearLogsBtn.addEventListener("click", clearLogs);
  }
  
  // Agregar placeholder al editor
  const editor = document.getElementById('editor');
  if (editor) {
    editor.addEventListener('focus', function() {
      if (this.innerText.trim() === '') {
        this.innerHTML = '';
      }
    });
    
    editor.addEventListener('blur', function() {
      if (this.innerText.trim() === '') {
        this.innerHTML = '<span class="placeholder">Escribe tu objeto JS/JSON aquí...</span>';
      }
    });
    
    // Inicializar placeholder
    if (editor.innerText.trim() === '') {
      editor.innerHTML = '<span class="placeholder">Escribe tu objeto JS/JSON aquí...</span>';
    }
  }
});

document.getElementById('data-form').addEventListener('submit', async function(e) {
  e.preventDefault();
  const collectionPath = document.getElementById('collection').value.trim();
  const docId = document.getElementById('docId').value.trim();
  
  // Validar ID de documento si se proporciona
  if (docId && /[\/#?\[\]]/.test(docId)) {
    addLog('⚠️ El ID del documento no puede contener /, #, ?, [ o ]', 'warning');
    return;
  }
  if (!collectionPath) {
    addLog('⚠️ Debes ingresar una ruta de colección válida', 'warning');
    return;
  }
  
  addLog('🔍 Validando datos de entrada...', 'info');
  
  let jsonData;
  try {
    // Obtener el texto del editor (div contenteditable)
    const editor = document.getElementById('editor');
    const input = editor ? editor.innerText.trim() : '';
    if (!input) {
      addLog('⚠️ Debes ingresar un objeto JS/JSON válido', 'warning');
      return;
    }
    if (input.startsWith('{') && input.endsWith('}')) {
      // Intentar evaluar como objeto JS
      jsonData = (0,eval)(`(${input})`);
      addLog('✅ Objeto JS validado correctamente', 'success');
    } else {
      // Intentar parsear como JSON
      jsonData = JSON.parse(input);
      addLog('✅ JSON validado correctamente', 'success');
    }
  } catch (err) {
    addLog(`❌ Objeto inválido: ${err.message}`, 'error');
    return;
  }
  
  // Mostrar modal de confirmación
  addLog('📋 Abriendo modal de confirmación...', 'info');
  showConfirmationModal(collectionPath, docId, jsonData);
});

function showConfirmationModal(collectionPath, docId, jsonData) {
  // Llenar datos del modal
  document.getElementById('modalCollection').textContent = collectionPath;
  document.getElementById('modalDocId').textContent = docId || 'ID automático';
  document.getElementById('modalData').textContent = JSON.stringify(jsonData, null, 2);
  
  // Mostrar modal
  document.getElementById('confirmModal').style.display = 'block';
  
  // Configurar botones
  document.getElementById('cancelBtn').onclick = function() {
    document.getElementById('confirmModal').style.display = 'none';
    addLog('❌ Operación cancelada por el usuario', 'warning');
  };
  
  document.getElementById('confirmBtn').onclick = function() {
    document.getElementById('confirmModal').style.display = 'none';
    addLog('🚀 Iniciando guardado en Firestore...', 'info');
    saveToFirestore(collectionPath, docId, jsonData);
  };
}

async function saveToFirestore(collectionPath, docId, jsonData) {
  try {
    // Permitir rutas de subcolección (ej: usuarios/1234/posts)
    const parts = collectionPath.split('/').filter(Boolean);
    if (parts.length === 0) {
      addLog('❌ La ruta de colección no puede estar vacía', 'error');
      return;
    }
    const ref = parts.reduce((acc, part, idx) => {
      if (idx % 2 === 0) {
        return acc.collection(part);
      } else {
        return acc.doc(part);
      }
    }, firestore);

    if (Array.isArray(jsonData)) {
      // Si es un array, agrega cada elemento como un documento
      addLog(`📦 Guardando ${jsonData.length} documentos en lote...`, 'info');
      const batch = firestore.batch();
      jsonData.forEach(obj => {
        const docRef = ref.doc();
        batch.set(docRef, obj);
      });
      await batch.commit();
      addLog(`✅ ${jsonData.length} documentos guardados exitosamente`, 'success');
    } else {
      // Si es un objeto, usa el ID si se proporciona
      if (docId) {
        addLog(`📝 Guardando documento con ID: ${docId}`, 'info');
        await ref.doc(docId).set(jsonData);
        addLog(`✅ Documento guardado con ID: ${docId}`, 'success');
      } else {
        addLog('📝 Guardando documento con ID automático...', 'info');
        const docRef = await ref.add(jsonData);
        addLog(`✅ Documento guardado con ID: ${docRef.id}`, 'success');
      }
    }
    addLog(`🎯 Colección: ${collectionPath}`, 'info');
    // No limpiar el editor automáticamente para permitir edición
  } catch (err) {
    addLog(`❌ Error al guardar: ${err.message}`, 'error');
  }
}
