# 🖨️ Printer Pro banget

Professional PDF Printing Application built with Electron, React, and TypeScript.

## ✨ Features

- 📄 **PDF Upload & Preview** - Upload and preview PDF files before printing
- 🖨️ **Advanced Print Configuration** - Configure printer, orientation, page size, copies, and color mode
- 📊 **Page Range Selection** - Print all pages or specific page ranges (e.g., 1-3, 5, 7-9)
- 🔄 **Auto-Detect Printers** - Automatically detect new printers in real-time (every 5 seconds)
- 📜 **Print History** - Track all print jobs with detailed information
- 🌓 **Dark Mode** - Toggle between light and dark themes
- 💾 **Persistent Settings** - All configurations are saved automatically
- ♻️ **Reprint** - Quickly reprint from history

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (recommended) or npm

### Installation

1. **Clone or download the project:**
   ```bash
   cd app-DesktopPrint
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

## 📁 Project Structure

```
app-DesktopPrint/
├── src/
│   ├── main/                    # Electron main process
│   │   ├── main.ts             # Main entry point
│   │   ├── preload.ts          # Preload script
│   │   └── services/           # Backend services
│   │       ├── fileService.ts  # File management
│   │       ├── printService.ts # Printing logic
│   │       └── historyService.ts # History management
│   │
│   └── renderer/               # React frontend
│       ├── src/
│       │   ├── App.tsx         # Main app component
│       │   ├── main.tsx        # React entry point
│       │   ├── components/     # React components
│       │   ├── hooks/          # Custom hooks
│       │   ├── context/        # React context
│       │   ├── types/          # TypeScript types
│       │   └── styles/         # CSS styles
│       └── index.html
│
├── storage/                    # Application data (auto-created)
│   ├── uploads/               # Uploaded PDF files
│   ├── config/                # Configuration files
│   └── history/               # Print history
│
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🛠️ Development

### Run in Development Mode

```bash
pnpm dev
```

This will:
1. Start Vite dev server on `http://localhost:5173`
2. Launch Electron application with hot-reload

### Build for Production

```bash
# Build only (creates dist folder)
pnpm build

# Build and package for Windows
pnpm build:win

# Build and package for macOS
pnpm build:mac

# Build and package for Linux
pnpm build:linux
```

### Output

Distributable packages will be created in the `release/` directory:
- Windows: `.exe` installer
- macOS: `.dmg` or `.app`
- Linux: `.AppImage` or `.deb`

## 📝 Usage Guide

### 1. Upload PDF File
- Click "Select PDF File" button
- Choose a PDF file from your computer
- File will be uploaded and preview will appear

### 2. Configure Print Settings
- **Printer**: Select from available printers (default printer is pre-selected)
  - Click 🔄 to manually refresh printer list
  - Toggle "🔄 Auto-detect ON" to enable/disable automatic printer detection
- **Orientation**: Choose Portrait or Landscape
- **Page Size**: A4, Letter, or Legal
- **Copies**: Number of copies (1-999)
- **Color Mode**: Color or Grayscale
- **Page Range**: 
  - All Pages: Print entire document
  - Custom Pages: Enter specific pages (e.g., "1-3, 5, 7-9")

### 3. Auto-Detect Printers ⭐ NEW
- **Enabled by default** - App checks for new printers every 5 seconds
- **Plug & Play** - Connect USB printer → Auto-detected in 1-5 seconds
- **Smart Notifications** - Only notifies when new printers are found
- **Toggle Control** - Click checkbox to turn auto-detect on/off
- **Manual Refresh** - Click 🔄 button for instant refresh

### 4. Print
- Click "Print Document" button
- Print dialog may appear depending on your system
- Print job will be added to history

### 5. View History
- Scroll down to see print history
- Each entry shows:
  - File name
  - Printer used
  - Number of copies
  - Page ranges (if specified)
  - Status (success/failed)
  - Timestamp
- Actions:
  - 🔄 Reprint: Print the same file again
  - 🗑️ Delete: Remove from history
  - Clear All: Remove all history entries

### 6. Toggle Dark Mode
- Click the moon (🌙) / sun (☀️) icon in the header
- Theme preference is saved automatically

## 🔧 Configuration Files

All configuration is stored in:
```
{userData}/storage/
├── config/
│   ├── printer-config.json    # Last used print settings
│   └── settings.json          # App settings (theme, etc.)
├── history/
│   └── print-history.json     # Print history
└── uploads/
    └── [uploaded-files]       # Permanent file storage
```

**Location by OS:**
- **Windows**: `C:\Users\{Username}\AppData\Roaming\pdf-printer-pro\storage\`
- **macOS**: `~/Library/Application Support/pdf-printer-pro/storage/`
- **Linux**: `~/.config/pdf-printer-pro/storage/`

## 🐛 Troubleshooting

### No Printers Available
1. Ensure you have printers installed on your system
2. Click the refresh button (🔄) next to printer dropdown
3. Check printer driver installation
4. Verify printer is turned on and connected

### Auto-Detect Not Working
1. Check if toggle shows "🔄 Auto-detect ON"
2. Wait up to 10 seconds for detection
3. Try manual refresh with 🔄 button
4. Restart the application

### PDF Preview Not Loading
1. Ensure the PDF file is not corrupted
2. Try uploading a different PDF file
3. Check file permissions
4. File size should be reasonable (<50MB recommended)

### Print Job Failed
1. Check if printer is online and ready
2. Verify printer has paper and ink/toner
3. Check page range format (e.g., "1-3, 5" not "1,2,3")
4. Review error message in history
5. Try printing from another application to verify printer works

### Dark Mode Not Persisting
1. Check storage directory permissions
2. Clear app data and restart
3. Check if settings.json exists in config folder

## 🎨 Customization

### Change Auto-Detect Interval

Edit `src/renderer/src/hooks/usePrint.ts`:

```typescript
// Change from 5000 (5 seconds) to another value
intervalRef.current = window.setInterval(() => {
  loadPrintersQuietly();
}, 5000); // milliseconds
```

### Change Theme Colors

Edit `src/renderer/src/styles/App.css`:

```css
:root {
  --color-primary: #0d6efd;  /* Change primary color */
  --color-success: #198754;  /* Change success color */
  /* ... other variables */
}
```

### Add New Features

1. Create new component in `src/renderer/src/components/`
2. Add service logic in `src/main/services/`
3. Connect via IPC in `src/main/main.ts` and `src/main/preload.ts`
4. Update types in `src/renderer/src/types/`

## 📦 Built With

- **Electron** ^28.0.0 - Desktop application framework
- **React** ^18.2.0 - UI library
- **TypeScript** ^5.3.3 - Type-safe JavaScript
- **Vite** ^5.0.8 - Build tool and dev server
- **Node.js** v18+ - Runtime environment

## 🎯 System Requirements

### Development
- Node.js 18 or higher
- 4GB RAM minimum
- 500MB disk space

### Running the App
- Windows 10/11, macOS 10.13+, or Linux (Ubuntu 18.04+)
- 2GB RAM minimum
- 200MB disk space

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the project
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

If you encounter any issues, please:
1. Check the troubleshooting section above
2. Review console logs (View > Toggle Developer Tools)
3. Check existing issues on GitHub
4. Create a new issue with detailed error information

## 🆕 What's New

### v1.0.0
- ✨ Initial release
- 📄 PDF upload and preview
- 🖨️ Advanced print configuration
- 📊 Page range selection
- 🔄 Auto-detect printers (real-time)
- 📜 Print history with reprint
- 🌓 Dark mode support
- 💾 Persistent settings

---

**Enjoy printing! 🖨️✨**

Made with ❤️ using Electron + React + TypeScript