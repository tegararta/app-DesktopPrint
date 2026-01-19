import {
  PrintConfig,
  PrinterInfo,
  UploadedFile,
  PrintHistoryItem,
  SystemInfo,
  AppSettings
} from '../renderer/src/types'

export {}

declare global {
  interface Window {
    printAPI: {
      uploadFile: () => Promise<UploadedFile | null>
      getFileBuffer: (filePath: string) => Promise<ArrayBuffer>

      getSystemInfo: () => Promise<SystemInfo>

      getPrinters: () => Promise<PrinterInfo[]>
      print: (
        filePath: string,
        config: PrintConfig
      ) => Promise<{ success: boolean; error?: string }>

      getHistory: () => Promise<PrintHistoryItem[]>
      clearHistory: () => Promise<void>
      deleteHistoryItem: (id: string) => Promise<void>

      saveConfig: (config: PrintConfig) => Promise<void>
      loadConfig: () => Promise<PrintConfig | null>

      saveSettings: (settings: AppSettings) => Promise<void>
      loadSettings: () => Promise<AppSettings | null>

      openExternal: (url: string) => Promise<void>
    }
  }
}
