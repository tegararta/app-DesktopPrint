// src/renderer/src/components/PdfPreview.tsx

import React, { useState, useEffect } from 'react';
import { UploadedFile } from '../types';

interface PdfPreviewProps {
  file: UploadedFile;
  onClose: () => void;
}

const PdfPreview: React.FC<PdfPreviewProps> = ({ file, onClose }) => {
  const [pdfUrl, setPdfUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPdf();
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [file]);

  const loadPdf = async () => {
    try {
      setLoading(true);
      const buffer = await window.printAPI.getFileBuffer(file.path);
      const blob = new Blob([buffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      setPdfUrl(url);
    } catch (error) {
      console.error('Failed to load PDF:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  return (
    <div className="pdf-preview-container">
      <div className="preview-header">
        <div className="file-info">
          <h3>{file.name}</h3>
          <p className="file-meta">
            Size: {formatFileSize(file.size)} • 
            Uploaded: {new Date(file.uploadedAt).toLocaleString()}
          </p>
        </div>
        <button className="btn-close" onClick={onClose} title="Close preview">
          ✕
        </button>
      </div>

      <div className="preview-body">
        {loading ? (
          <div className="preview-loading">
            <div className="spinner"></div>
            <p>Loading PDF...</p>
          </div>
        ) : (
          <iframe
            src={pdfUrl}
            className="pdf-viewer"
            title="PDF Preview"
          />
        )}
      </div>
    </div>
  );
};

export default PdfPreview;