// src/renderer/src/components/PrintConfig.tsx

import React, { useState, useEffect } from 'react';
import { PrintConfig as PrintConfigType, PrinterInfo } from '../types';
import PageSelector from './PageSelector';

interface PrintConfigProps {
  printers: PrinterInfo[];
  config: PrintConfigType;
  onChange: (config: PrintConfigType) => void;
  onRefreshPrinters: () => void;
  autoDetectEnabled?: boolean;
  onToggleAutoDetect?: () => void;
}

const PrintConfig: React.FC<PrintConfigProps> = ({ 
  printers, 
  config, 
  onChange,
  onRefreshPrinters,
  autoDetectEnabled = true,
  onToggleAutoDetect
}) => {
  const [localConfig, setLocalConfig] = useState<PrintConfigType>(config);

  useEffect(() => {
    setLocalConfig(config);
  }, [config]);

  const handleChange = (field: keyof PrintConfigType, value: any) => {
    const newConfig = { ...localConfig, [field]: value };
    setLocalConfig(newConfig);
    onChange(newConfig);
  };

  return (
    <div className="print-config">
      <div className="config-header">
        <h3 className="config-title">Print Configuration</h3>
        
        {onToggleAutoDetect && (
          <div className="auto-detect-toggle">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={autoDetectEnabled}
                onChange={onToggleAutoDetect}
              />
              <span className="toggle-text">
                {autoDetectEnabled ? '🔄 Auto-detect ON' : '⏸️ Auto-detect OFF'}
              </span>
            </label>
          </div>
        )}
      </div>

      <div className="config-grid">
        {/* Printer Selection */}
        <div className="form-group">
          <label className="form-label">
            Printer
            <button 
              className="btn-icon"
              onClick={onRefreshPrinters}
              title="Refresh printers"
            >
              🔄
            </button>
          </label>
          <select
            className="form-select"
            value={localConfig.printerName}
            onChange={(e) => handleChange('printerName', e.target.value)}
          >
            {printers.length === 0 && (
              <option value="">No printers available</option>
            )}
            {printers.map((printer) => (
              <option key={printer.name} value={printer.name}>
                {printer.displayName} {printer.isDefault ? '(Default)' : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Orientation */}
        <div className="form-group">
          <label className="form-label">Orientation</label>
          <select
            className="form-select"
            value={localConfig.orientation}
            onChange={(e) => handleChange('orientation', e.target.value)}
          >
            <option value="portrait">Portrait</option>
            <option value="landscape">Landscape</option>
          </select>
        </div>

        {/* Page Size */}
        <div className="form-group">
          <label className="form-label">Page Size</label>
          <select
            className="form-select"
            value={localConfig.pageSize}
            onChange={(e) => handleChange('pageSize', e.target.value)}
          >
            <option value="A4">A4</option>
            <option value="Letter">Letter</option>
            <option value="Legal">Legal</option>
          </select>
        </div>

        {/* Copies */}
        <div className="form-group">
          <label className="form-label">Copies</label>
          <input
            type="number"
            className="form-input"
            min="1"
            max="999"
            value={localConfig.copies}
            onChange={(e) => handleChange('copies', parseInt(e.target.value) || 1)}
          />
        </div>

        {/* Color Mode */}
        <div className="form-group">
          <label className="form-label">Color Mode</label>
          <select
            className="form-select"
            value={localConfig.colorMode}
            onChange={(e) => handleChange('colorMode', e.target.value)}
          >
            <option value="color">Color</option>
            <option value="bw">Grayscale</option>
          </select>
        </div>
      </div>

      {/* Page Range */}
      <PageSelector
        value={localConfig.pageRanges || ''}
        onChange={(value) => handleChange('pageRanges', value || undefined)}
      />
    </div>
  );
};

export default PrintConfig;