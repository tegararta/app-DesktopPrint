// src/main/services/printService.ts

import { BrowserWindow } from 'electron'
import * as fs from 'fs'
import { PrintConfig, PrinterInfo } from '../../renderer/src/types'

export class PrintService {
  async getPrinters(): Promise<PrinterInfo[]> {
    const window = BrowserWindow.getAllWindows()[0]
    if (!window) return []

    const printers = await window.webContents.getPrintersAsync()

    return printers.map((printer: any) => ({
      name: printer.name,
      displayName: printer.displayName || printer.name,
      description: printer.description || '',
      isDefault: printer.isDefault || false,
      status: printer.status || 'idle'
    }))
  }

  async printPdf(
    filePath: string,
    config: PrintConfig
  ): Promise<{ success: boolean; error?: string }> {
    try {
      if (!fs.existsSync(filePath)) {
        return { success: false, error: 'File not found' }
      }

      // Create hidden window for printing
      const printWindow = new BrowserWindow({
        show: false,
        webPreferences: {
          nodeIntegration: false,
          contextIsolation: true
        }
      })

      await printWindow.loadURL(`file://${filePath}`)

      return new Promise((resolve) => {
        printWindow.webContents.print(
          {
            silent: false,
            printBackground: true,
            deviceName: config.printerName,
            copies: config.copies,
            landscape: config.orientation === 'landscape',
            pageSize: config.pageSize,
            pageRanges: config.pageRanges ? this.parsePageRanges(config.pageRanges) : undefined,
            color: config.colorMode === 'color'
          },
          (success, errorType) => {
            printWindow.close()

            if (success) {
              resolve({ success: true })
            } else {
              resolve({ success: false, error: errorType || 'Print failed' })
            }
          }
        )
      })
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  }

  private parsePageRanges(rangesStr: string): Array<{ from: number; to: number }> {
    const ranges: Array<{ from: number; to: number }> = []
    const parts = rangesStr.split(',')

    for (const part of parts) {
      const trimmed = part.trim()
      if (trimmed.includes('-')) {
        const [from, to] = trimmed.split('-').map((n) => parseInt(n.trim()))
        ranges.push({ from, to })
      } else {
        const page = parseInt(trimmed)
        ranges.push({ from: page, to: page })
      }
    }

    return ranges
  }
}
