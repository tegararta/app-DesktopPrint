// src/renderer/src/types/electron.d.ts

import { PrintConfig, PrinterInfo, UploadedFile, PrintHistoryItem, AppSettings } from './index';

export interface printAPI {
  // File operations
  uploadFile: () => Promise<UploadedFile | null>;
  getFileBuffer: (filePath: string) => Promise<ArrayBuffer>;

  getSystemInfo: () => Promise<SystemInfo>
  
  // Printer operations
  getPrinters: () => Promise<PrinterInfo[]>;
  print: (filePath: string, config: PrintConfig) => Promise<{ success: boolean; error?: string }>;
  
  // History operations
  getHistory: () => Promise<PrintHistoryItem[]>;
  clearHistory: () => Promise<void>;
  deleteHistoryItem: (id: string) => Promise<void>;
  
  // Config operations
  saveConfig: (config: PrintConfig) => Promise<void>;
  loadConfig: () => Promise<PrintConfig | null>;
  
  // Settings operations
  saveSettings: (settings: AppSettings) => Promise<void>;
  loadSettings: () => Promise<AppSettings | null>;
  
  // App operations
  openExternal: (url: string) => Promise<void>;
}

declare global {
  interface Window {
    printAPI: printAPI;
  }
}