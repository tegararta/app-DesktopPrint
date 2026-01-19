// src/renderer/src/hooks/usePrint.ts

import { useState, useEffect, useRef } from 'react';
import { PrintConfig, PrinterInfo } from '../types';

export const usePrint = () => {
  const [printers, setPrinters] = useState<PrinterInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [autoDetectEnabled, setAutoDetectEnabled] = useState(true);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    loadPrinters();
    
    // Start auto-detect
    if (autoDetectEnabled) {
      startAutoDetect();
    }

    return () => {
      stopAutoDetect();
    };
  }, [autoDetectEnabled]);

  const startAutoDetect = () => {
    // Check for new printers every 5 seconds
    intervalRef.current = window.setInterval(() => {
      loadPrintersQuietly();
    }, 5000);
  };

  const stopAutoDetect = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const loadPrintersQuietly = async () => {
    // Load without showing loading state
    try {
      const printerList = await window.printAPI.getPrinters();
      
      // Only update if printer list changed
      if (JSON.stringify(printerList) !== JSON.stringify(printers)) {
        setPrinters(printerList);
      }
    } catch (err) {
      // Silently fail for background checks
      console.error('Background printer check failed:', err);
    }
  };

  const loadPrinters = async () => {
    setLoading(true);
    setError(null);

    try {
      const printerList = await window.printAPI.getPrinters();
      setPrinters(printerList);
    } catch (err) {
      setError('Failed to load printers');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const print = async (filePath: string, config: PrintConfig) => {
    setLoading(true);
    setError(null);

    try {
      const result = await window.printAPI.print(filePath, config);
      
      if (!result.success) {
        setError(result.error || 'Print failed');
        return false;
      }

      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const toggleAutoDetect = () => {
    setAutoDetectEnabled(!autoDetectEnabled);
  };

  return {
    printers,
    loading,
    error,
    autoDetectEnabled,
    print,
    refreshPrinters: loadPrinters,
    toggleAutoDetect,
  };
};