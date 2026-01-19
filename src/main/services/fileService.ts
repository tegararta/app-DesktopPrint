// src/main/services/fileService.ts

import { app, dialog } from 'electron'
import * as fs from 'fs'
import * as path from 'path'
import { UploadedFile } from '../../renderer/src/types'

export class FileService {
  private uploadsDir: string

  constructor() {
    this.uploadsDir = path.join(app.getPath('userData'), 'storage', 'uploads')
    this.ensureDirectory()
  }

  private ensureDirectory(): void {
    if (!fs.existsSync(this.uploadsDir)) {
      fs.mkdirSync(this.uploadsDir, { recursive: true })
    }
  }

  async uploadFile(): Promise<UploadedFile | null> {
    const result = await dialog.showOpenDialog({
      properties: ['openFile'],
      filters: [{ name: 'PDF Files', extensions: ['pdf'] }]
    })

    if (result.canceled || result.filePaths.length === 0) {
      return null
    }

    const sourcePath = result.filePaths[0]
    const fileName = path.basename(sourcePath)
    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const destPath = path.join(this.uploadsDir, `${id}-${fileName}`)

    // Copy file to uploads directory
    fs.copyFileSync(sourcePath, destPath)

    const stats = await fs.promises.stat(destPath)

    const uploadedFile: UploadedFile = {
      id,
      name: fileName,
      path: destPath,
      size: stats.size,
      uploadedAt: new Date().toISOString()
    }

    return uploadedFile
  }

  async getFileBuffer(filePath: string): Promise<Buffer> {
    return fs.promises.readFile(filePath)
  }

  fileExists(filePath: string): boolean {
    return fs.existsSync(filePath)
  }

  deleteFile(filePath: string): void {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath)
    }
  }
}
