// src/preload/index.ts
import { contextBridge } from 'electron'
import { apiPrint } from './api/print'

console.log('[Preload] ========================================')
console.log('[Preload] Script starting...')
console.log('[Preload] contextIsolated:', process.contextIsolated)
console.log('[Preload] apiPrint exists:', !!apiPrint)

// ✅ Custom electronAPI (tanpa @electron-toolkit/preload)
const electronAPI = {
  process: {
    platform: process.platform,
    versions: process.versions
  }
}

if (process.contextIsolated) {
  try {
    console.log('[Preload] Exposing APIs with contextBridge...')

    contextBridge.exposeInMainWorld('electron', electronAPI)
    console.log('[Preload] ✅ electron API exposed')

    contextBridge.exposeInMainWorld('printAPI', apiPrint)
    console.log('[Preload] ✅ printAPI exposed')

    console.log('[Preload] SUCCESS - All APIs exposed')
  } catch (error) {
    console.error('[Preload] ❌ ERROR exposing APIs:', error)
  }
} else {
  console.log('[Preload] Context NOT isolated')
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.printAPI = apiPrint
}

console.log('[Preload] Script finished')
console.log('[Preload] ========================================')
