// src/renderer/src/components/PrintButton.tsx

import React from 'react';

interface PrintButtonProps {
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
}

const PrintButton: React.FC<PrintButtonProps> = ({ 
  onClick, 
  disabled = false,
  loading = false 
}) => {
  return (
    <div className="print-button-container">
      <button
        className="btn btn-success btn-large print-button"
        onClick={onClick}
        disabled={disabled || loading}
      >
        {loading ? (
          <>
            <span className="spinner-small"></span>
            Printing...
          </>
        ) : (
          <>
            <span className="btn-icon">🖨️</span>
            Print Document
          </>
        )}
      </button>
    </div>
  );
};

export default PrintButton;