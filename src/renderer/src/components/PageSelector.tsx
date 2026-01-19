// src/renderer/src/components/PageSelector.tsx

import React, { useState } from 'react';

interface PageSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const PageSelector: React.FC<PageSelectorProps> = ({ value, onChange }) => {
  const [mode, setMode] = useState<'all' | 'custom'>(value ? 'custom' : 'all');
  const [customPages, setCustomPages] = useState(value || '');

  const handleModeChange = (newMode: 'all' | 'custom') => {
    setMode(newMode);
    if (newMode === 'all') {
      onChange('');
      setCustomPages('');
    }
  };

  const handleCustomPagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomPages(val);
    onChange(val);
  };

  return (
    <div className="page-selector">
      <label className="form-label">Page Range</label>
      
      <div className="radio-group">
        <label className="radio-label">
          <input
            type="radio"
            name="pageMode"
            checked={mode === 'all'}
            onChange={() => handleModeChange('all')}
          />
          <span>All Pages</span>
        </label>
        
        <label className="radio-label">
          <input
            type="radio"
            name="pageMode"
            checked={mode === 'custom'}
            onChange={() => handleModeChange('custom')}
          />
          <span>Custom Pages</span>
        </label>
      </div>

      {mode === 'custom' && (
        <div className="custom-pages-input">
          <input
            type="text"
            className="form-input"
            placeholder="e.g., 1-3, 5, 7-9"
            value={customPages}
            onChange={handleCustomPagesChange}
          />
          <p className="input-hint">
            Enter page numbers or ranges separated by commas
          </p>
        </div>
      )}
    </div>
  );
};

export default PageSelector;