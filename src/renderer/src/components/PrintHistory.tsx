// src/renderer/src/components/PrintHistory.tsx

import React, { useState } from 'react';
import { PrintHistoryItem } from '../types';

interface PrintHistoryProps {
  history: PrintHistoryItem[];
  onClear: () => void;
  onDelete: (id: string) => void;
  onReprint: (item: PrintHistoryItem) => void;
}

const PrintHistory: React.FC<PrintHistoryProps> = ({ 
  history, 
  onClear, 
  onDelete,
  onReprint 
}) => {
  const [expanded, setExpanded] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString();
  };

  const handleClear = () => {
    setShowConfirm(false);
    onClear();
  };

  return (
    <div className="print-history">
      <div className="history-header">
        <h3 
          className="history-title"
          onClick={() => setExpanded(!expanded)}
        >
          <span className="toggle-icon">{expanded ? '▼' : '▶'}</span>
          Print History ({history.length})
        </h3>
        {history.length > 0 && (
          <button
            className="btn btn-danger btn-small"
            onClick={() => setShowConfirm(true)}
          >
            Clear All
          </button>
        )}
      </div>

      {showConfirm && (
        <div className="confirm-dialog">
          <p>Are you sure you want to clear all history?</p>
          <div className="confirm-actions">
            <button className="btn btn-danger" onClick={handleClear}>
              Yes, Clear
            </button>
            <button className="btn" onClick={() => setShowConfirm(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {expanded && (
        <div className="history-list">
          {history.length === 0 ? (
            <div className="empty-history">
              <p>No print history yet</p>
            </div>
          ) : (
            history.map((item) => (
              <div 
                key={item.id} 
                className={`history-item ${item.status === 'failed' ? 'failed' : 'success'}`}
              >
                <div className="history-item-main">
                  <div className="history-icon">
                    {item.status === 'success' ? '✓' : '✗'}
                  </div>
                  <div className="history-info">
                    <h4 className="history-filename">{item.fileName}</h4>
                    <p className="history-details">
                      Printer: {item.printerName} • 
                      Copies: {item.copies}
                      {item.pageRanges && ` • Pages: ${item.pageRanges}`}
                    </p>
                    <p className="history-date">{formatDate(item.printedAt)}</p>
                    {item.status === 'failed' && item.errorMessage && (
                      <p className="history-error">Error: {item.errorMessage}</p>
                    )}
                  </div>
                </div>
                <div className="history-actions">
                  <button
                    className="btn btn-small"
                    onClick={() => onReprint(item)}
                    title="Print again"
                  >
                    🔄
                  </button>
                  <button
                    className="btn btn-small btn-danger"
                    onClick={() => onDelete(item.id)}
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default PrintHistory;