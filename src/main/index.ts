// src/main/index.ts

import { app, BrowserWindow, ipcMain, shell } from 'electron'
import * as path from 'path'
import { FileService } from './services/fileService'
import { PrintService } from './services/printService'
import { HistoryService } from './services/historyService'
import { PrintConfig, AppSettings } from '../renderer/src/types'
import * as fs from 'fs'

let mainWindow: BrowserWindow | null = null
const fileService = new FileService()
const printService = new PrintService()
const historyService = new HistoryService()

function createWindow() {
  // ✅ Debug dan cari path preload yang benar
  const possiblePaths = [
    path.join(__dirname, '../preload/index.js'),
    path.join(__dirname, 'preload.js'),
    path.join(__dirname, '../../out/preload/index.js'),
    path.join(__dirname, '../../preload/index.js')
  ]

  console.log('[Main] __dirname:', __dirname)
  console.log('[Main] Checking possible preload paths:')

  let preloadPath = ''
  for (const p of possiblePaths) {
    const exists = fs.existsSync(p)
    console.log(`  ${exists ? '✅' : '❌'} ${p}`)
    if (exists && !preloadPath) {
      preloadPath = p
    }
  }

  if (!preloadPath) {
    console.error('[Main] ❌ No valid preload path found! Using fallback.')
    preloadPath = path.join(__dirname, '../preload/index.js')
  }

  console.log('[Main] Using preload path:', preloadPath)

  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false
    },
    autoHideMenuBar: true
  })

  // In development, load from Vite dev server
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173')
    mainWindow.webContents.openDevTools()
  } else {
    // In production, load the built files
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'))
  }

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

app.whenReady().then(() => {
  setupIpcHandlers()
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

function setupIpcHandlers() {
  // File operations
  ipcMain.handle('upload-file', async () => {
    try {
      console.log('[Main] upload-file handler called')
      const result = await fileService.uploadFile()
      console.log('[Main] upload-file result:', result ? `File: ${result.name}` : 'Canceled')
      return result
    } catch (error) {
      console.error('[Main] upload-file error:', error)
      throw error
    }
  })

  // ✅ Contoh API baru: Get system info
  ipcMain.handle('get-system-info', async () => {
    try {
      console.log('[Main] get-system-info called');
      return {
        platform: process.platform,
        arch: process.arch,
        version: process.version,
        memory: process.memoryUsage()
      };
    } catch (error) {
      console.error('[Main] get-system-info error:', error);
      throw error;
    }
  });

  ipcMain.handle('get-file-buffer', async (_, filePath: string) => {
    try {
      console.log('[Main] get-file-buffer called for:', filePath)
      const buffer = await fileService.getFileBuffer(filePath)
      return buffer.buffer
    } catch (error) {
      console.error('[Main] get-file-buffer error:', error)
      throw error
    }
  })

  // Printer operations
  ipcMain.handle('get-printers', async () => {
    try {
      console.log('[Main] get-printers called')
      return await printService.getPrinters()
    } catch (error) {
      console.error('[Main] get-printers error:', error)
      throw error
    }
  })

  ipcMain.handle('print-pdf', async (_, filePath: string, config: PrintConfig) => {
    try {
      console.log('[Main] print-pdf called for:', filePath)
      const result = await printService.printPdf(filePath, config)

      // Add to history
      await historyService.addHistoryItem(
        path.basename(filePath),
        filePath,
        config,
        result.success,
        result.error
      )

      return result
    } catch (error) {
      console.error('[Main] print-pdf error:', error)
      throw error
    }
  })

  // History operations
  ipcMain.handle('get-history', async () => {
    try {
      console.log('[Main] get-history called')
      return await historyService.getHistory()
    } catch (error) {
      console.error('[Main] get-history error:', error)
      throw error
    }
  })

  ipcMain.handle('clear-history', async () => {
    try {
      console.log('[Main] clear-history called')
      await historyService.clearHistory()
    } catch (error) {
      console.error('[Main] clear-history error:', error)
      throw error
    }
  })

  ipcMain.handle('delete-history-item', async (_, id: string) => {
    try {
      console.log('[Main] delete-history-item called for:', id)
      await historyService.deleteHistoryItem(id)
    } catch (error) {
      console.error('[Main] delete-history-item error:', error)
      throw error
    }
  })

  // Config operations
  ipcMain.handle('save-config', async (_, config: PrintConfig) => {
    try {
      console.log('[Main] save-config called')
      await historyService.saveConfig(config)
    } catch (error) {
      console.error('[Main] save-config error:', error)
      throw error
    }
  })

  ipcMain.handle('load-config', async () => {
    try {
      console.log('[Main] load-config called')
      return await historyService.loadConfig()
    } catch (error) {
      console.error('[Main] load-config error:', error)
      throw error
    }
  })

  // Settings operations
  ipcMain.handle('save-settings', async (_, settings: AppSettings) => {
    try {
      console.log('[Main] save-settings called')
      const settingsPath = path.join(app.getPath('userData'), 'storage', 'config', 'settings.json')
      const dirPath = path.dirname(settingsPath)

      // Ensure directory exists
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true })
      }

      await fs.promises.writeFile(settingsPath, JSON.stringify(settings, null, 2))
      console.log('[Main] Settings saved to:', settingsPath)
    } catch (error) {
      console.error('[Main] save-settings error:', error)
      throw error
    }
  })

  ipcMain.handle('load-settings', async () => {
    try {
      console.log('[Main] load-settings called')
      const settingsPath = path.join(app.getPath('userData'), 'storage', 'config', 'settings.json')

      if (!fs.existsSync(settingsPath)) {
        console.log('[Main] Settings file not found, returning null')
        return null
      }

      const data = await fs.promises.readFile(settingsPath, 'utf-8')
      const settings = JSON.parse(data)
      console.log('[Main] Settings loaded')
      return settings
    } catch (error) {
      console.error('[Main] load-settings error:', error)
      return null
    }
  })

  // App operations
  ipcMain.handle('open-external', async (_, url: string) => {
    try {
      console.log('[Main] open-external called for:', url)
      await shell.openExternal(url)
    } catch (error) {
      console.error('[Main] open-external error:', error)
      throw error
    }
  })

  console.log('[Main] ✅ All IPC handlers registered')
}
