import React, { useState } from 'react'
import { UploadedFile } from '../types'

interface FileUploadProps {
  onFileSelect: (file: UploadedFile) => void
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const [isDragging, setIsDragging] = useState(false)
  const [uploading, setUploading] = useState(false)

  const handleUpload = async () => {
    setUploading(true)
    console.log('printAPI:', window.printAPI)
    console.log('uploadFile:', window.printAPI?.uploadFile)

    try {
      console.log('Calling uploadFile...') // ✅ Debug log
      const file = await window.printAPI.uploadFile()
      console.log('File result:', file) // ✅ Debug log

      if (file) {
        onFileSelect(file)
      }
    } catch (error) {
      console.error('Upload failed:', error) // ✅ Lihat error di console
      alert(`Failed to upload file: ${error}`) // ✅ Tampilkan error detail
    } finally {
      setUploading(false)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation() // ✅ Tambahkan ini
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation() // ✅ Tambahkan ini
    setIsDragging(false)
  }

  return (
    <div className="file-upload-container">
      <div
        className={`upload-zone ${isDragging ? 'dragging' : ''} ${uploading ? 'uploading' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div className="upload-icon">📄</div>
        <h3>Upload PDF File</h3>
        <p>Drag & drop a PDF file here or click the button below</p>

        <button className="btn btn-primary upload-btn" onClick={handleUpload} disabled={uploading}>
          {uploading ? 'Processing...' : 'Select PDF File'}
        </button>

        <p className="upload-hint">PDF only • Max 50MB</p>
      </div>
    </div>
  )
}

export default FileUpload
