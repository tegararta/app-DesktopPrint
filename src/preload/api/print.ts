// src/preload/api/print.ts
import { ipcRenderer } from 'electron'

console.log('[Print API] Loading module...')

export const apiPrint = {
  uploadFile: () => {
    console.log('[Print API] uploadFile called')
    return ipcRenderer.invoke('upload-file')
  },

  getSystemInfo: () => ipcRenderer.invoke('get-system-info'),

  getFileBuffer: (filePath: string) => ipcRenderer.invoke('get-file-buffer', filePath),

  getPrinters: () => ipcRenderer.invoke('get-printers'),

  print: (filePath: string, config: any) => ipcRenderer.invoke('print-pdf', filePath, config),

  getHistory: () => ipcRenderer.invoke('get-history'),

  clearHistory: () => ipcRenderer.invoke('clear-history'),

  deleteHistoryItem: (id: string) => ipcRenderer.invoke('delete-history-item', id),

  saveConfig: (config: any) => ipcRenderer.invoke('save-config', config),

  loadConfig: () => ipcRenderer.invoke('load-config'),

  saveSettings: (settings: any) => ipcRenderer.invoke('save-settings', settings),

  loadSettings: () => ipcRenderer.invoke('load-settings'),

  openExternal: (url: string) => ipcRenderer.invoke('open-external', url)
}

console.log('[Print API] Module loaded successfully')
console.log('[Print API] apiPrint.uploadFile:', typeof apiPrint.uploadFile)
