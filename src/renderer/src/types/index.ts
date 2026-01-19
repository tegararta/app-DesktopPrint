// src/renderer/src/types/index.ts

export interface PrintConfig {
  printerName: string
  orientation: 'portrait' | 'landscape'
  pageSize: 'A4' | 'Letter' | 'Legal'
  copies: number
  pageRanges?: string // e.g., "1-3,5,7-9"
  colorMode?: 'color' | 'bw'
}

export interface PrinterInfo {
  name: string
  displayName: string
  description?: string
  isDefault?: boolean
  status?: string
}

export interface SystemInfo {
  platform: string
  arch: string
  version: string
  memory: any
}

export interface UploadedFile {
  id: string
  name: string
  path: string
  size: number
  uploadedAt: string
  pageCount?: number
}

export interface PrintHistoryItem {
  id: string
  fileName: string
  filePath: string
  printerName: string
  printedAt: string
  copies: number
  pageRanges?: string
  status: 'success' | 'failed'
  errorMessage?: string
}

export interface AppSettings {
  theme: 'light' | 'dark'
  defaultPrinter?: string
  lastConfig?: PrintConfig
}

export type PageRange = {
  start: number
  end: number
}
