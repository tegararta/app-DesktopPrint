// src/main/services/historyService.ts

import * as fs from 'fs'
import * as path from 'path'
import { app } from 'electron'
import { PrintHistoryItem, PrintConfig } from '../../renderer/src/types'

export class HistoryService {
  private historyFile: string
  private configFile: string

  constructor() {
    const storageDir = path.join(app.getPath('userData'), 'storage')
    const historyDir = path.join(storageDir, 'history')
    const configDir = path.join(storageDir, 'config')

    this.ensureDirectory(historyDir)
    this.ensureDirectory(configDir)

    this.historyFile = path.join(historyDir, 'print-history.json')
    this.configFile = path.join(configDir, 'printer-config.json')
  }

  private ensureDirectory(dir: string): void {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }
  }

  async addHistoryItem(
    fileName: string,
    filePath: string,
    config: PrintConfig,
    success: boolean,
    errorMessage?: string
  ): Promise<void> {
    const history = await this.getHistory()

    const item: PrintHistoryItem = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      fileName,
      filePath,
      printerName: config.printerName,
      printedAt: new Date().toISOString(),
      copies: config.copies,
      pageRanges: config.pageRanges,
      status: success ? 'success' : 'failed',
      errorMessage
    }

    history.unshift(item) // Add to beginning

    // Keep only last 100 items
    const trimmedHistory = history.slice(0, 100)

    await fs.promises.writeFile(this.historyFile, JSON.stringify(trimmedHistory, null, 2))
  }

  async getHistory(): Promise<PrintHistoryItem[]> {
    try {
      if (!fs.existsSync(this.historyFile)) {
        return []
      }
      const data = await fs.promises.readFile(this.historyFile, 'utf-8')
      return JSON.parse(data)
    } catch (error) {
      return []
    }
  }

  async clearHistory(): Promise<void> {
    await fs.promises.writeFile(this.historyFile, JSON.stringify([], null, 2))
  }

  async deleteHistoryItem(id: string): Promise<void> {
    const history = await this.getHistory()
    const filtered = history.filter((item) => item.id !== id)
    await fs.promises.writeFile(this.historyFile, JSON.stringify(filtered, null, 2))
  }

  async saveConfig(config: PrintConfig): Promise<void> {
    await fs.promises.writeFile(this.configFile, JSON.stringify(config, null, 2))
  }

  async loadConfig(): Promise<PrintConfig | null> {
    try {
      if (!fs.existsSync(this.configFile)) {
        return null
      }
      const data = await fs.promises.readFile(this.configFile, 'utf-8')
      return JSON.parse(data)
    } catch (error) {
      return null
    }
  }
}
