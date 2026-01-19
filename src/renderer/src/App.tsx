// src/renderer/src/App.tsx

import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import FileUpload from './components/FileUpload'
import PdfPreview from './components/PdfPreview'
import PrintConfig from './components/PrintConfig'
import PrintButton from './components/PrintButton'
import PrintHistory from './components/PrintHistory'
import { usePrint } from './hooks/usePrint'
import { useHistory } from './hooks/useHistory'
import { UploadedFile, PrintConfig as PrintConfigType, PrintHistoryItem } from './types'
import './style/App.css'

const App: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<UploadedFile | null>(null)
  const [printConfig, setPrintConfig] = useState<PrintConfigType>({
    printerName: '',
    orientation: 'portrait',
    pageSize: 'A4',
    copies: 1,
    colorMode: 'color'
  })
  const [notification, setNotification] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)
  const [previousPrinterCount, setPreviousPrinterCount] = useState(0)

  const {
    printers,
    loading: printLoading,
    error: printError,
    print,
    refreshPrinters,
    autoDetectEnabled,
    toggleAutoDetect
  } = usePrint()
  const { history, refreshHistory, clearHistory, deleteItem } = useHistory()

  useEffect(() => {
    loadSavedConfig()
    loadSystemInfo()
  }, [])

  const loadSystemInfo = async () => {
    try {
      // Debug: cek apakah method tersedia
      if (window.printAPI && window.printAPI.getSystemInfo) {
        const info = await window.printAPI.getSystemInfo()
        console.log('System info loaded:', info)
      } else {
        console.warn('getSystemInfo method not found')
      }
    } catch (error) {
      console.error('Error loading system info:', error)
    }
  }
  // Detect new printers
  useEffect(() => {
    if (printers.length > previousPrinterCount && previousPrinterCount > 0) {
      const newPrinters = printers.length - previousPrinterCount
      showNotification(
        'success',
        `🖨️ ${newPrinters} new printer${newPrinters > 1 ? 's' : ''} detected!`
      )
    }
    setPreviousPrinterCount(printers.length)
  }, [printers])

  useEffect(() => {
    if (printers.length > 0 && !printConfig.printerName) {
      const defaultPrinter = printers.find((p) => p.isDefault) || printers[0]
      setPrintConfig((prev) => ({ ...prev, printerName: defaultPrinter.name }))
    }
  }, [printers])

  const loadSavedConfig = async () => {
    const savedConfig = await window.printAPI.loadConfig()
    if (savedConfig) {
      setPrintConfig(savedConfig)
    }
  }

  const handleFileSelect = (file: UploadedFile) => {
    setSelectedFile(file)
    console.log('File selected:')

    showNotification('success', 'File uploaded successfully!')
  }

  const handlePrint = async () => {
    if (!selectedFile) {
      showNotification('error', 'Please select a file first')
      return
    }

    if (!printConfig.printerName) {
      showNotification('error', 'Please select a printer')
      return
    }

    const success = await print(selectedFile.path, printConfig)

    if (success) {
      showNotification('success', 'Print job sent successfully!')
      await window.printAPI.saveConfig(printConfig)
      refreshHistory()
    } else {
      showNotification('error', printError || 'Print failed')
    }
  }

  const handleReprint = async (item: PrintHistoryItem) => {
    const config: PrintConfigType = {
      printerName: item.printerName,
      orientation: 'portrait',
      pageSize: 'A4',
      copies: item.copies,
      pageRanges: item.pageRanges,
      colorMode: 'color'
    }

    const success = await print(item.filePath, config)

    if (success) {
      showNotification('success', 'Reprint job sent successfully!')
      refreshHistory()
    } else {
      showNotification('error', 'Reprint failed. File may not exist.')
    }
  }

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message })
    setTimeout(() => setNotification(null), 5000)
  }

  return (
    <div className="app">
      <Header />

      {notification && (
        <div className={`notification ${notification.type}`}>
          <span>{notification.message}</span>
          <button onClick={() => setNotification(null)}>✕</button>
        </div>
      )}

      <div className="app-container">
        <div className="main-content">
          <div className="left-panel">
            {!selectedFile ? (
              <FileUpload onFileSelect={handleFileSelect} />
            ) : (
              <PdfPreview file={selectedFile} onClose={() => setSelectedFile(null)} />
            )}
          </div>

          <div className="right-panel">
            <PrintConfig
              printers={printers}
              config={printConfig}
              onChange={setPrintConfig}
              onRefreshPrinters={refreshPrinters}
              autoDetectEnabled={autoDetectEnabled}
              onToggleAutoDetect={toggleAutoDetect}
            />

            <PrintButton
              onClick={handlePrint}
              disabled={!selectedFile || !printConfig.printerName}
              loading={printLoading}
            />

            <div className="info-section">
              <h4>Quick Tips</h4>
              <ul>
                <li>Select a PDF file to preview before printing</li>
                <li>Configure printer settings to your preference</li>
                <li>Use page ranges to print specific pages (e.g., 1-3, 5)</li>
                <li>Settings are automatically saved for next time</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bottom-panel">
          <PrintHistory
            history={history}
            onClear={clearHistory}
            onDelete={deleteItem}
            onReprint={handleReprint}
          />
        </div>
      </div>
    </div>
  )
}

export default App
