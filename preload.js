const { contextBridge, ipcRenderer } = require('electron');

// Exponer APIs seguras al renderer
contextBridge.exposeInMainWorld('electronAPI', {
  // Abrir diálogo para seleccionar archivo CSV
  openFileDialog: () => ipcRenderer.invoke('open-file-dialog'),
  
  // Escuchar eventos del menú
  onOpenFileDialog: (callback) => {
    ipcRenderer.on('open-file-dialog', callback);
  },
  onResetApp: (callback) => {
    ipcRenderer.on('reset-app', callback);
  },
  
  // Remover listeners
  removeAllListeners: (channel) => {
    ipcRenderer.removeAllListeners(channel);
  }
});