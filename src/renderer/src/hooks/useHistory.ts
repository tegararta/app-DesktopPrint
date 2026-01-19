// src/renderer/src/hooks/useHistory.ts

import { useState, useEffect } from 'react'
import { PrintHistoryItem } from '../types'

export const useHistory = () => {
  const [history, setHistory] = useState<PrintHistoryItem[]>([])
  const [loading, setLoading] = useState(false)

  const loadHistory = async () => {
    setLoading(true)
    try {
      const items = await window.printAPI.getHistory()
      setHistory(items)
    } catch (err) {
      console.error('Failed to load history:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadHistory()
  }, [])

  const clearHistory = async () => {
    try {
      await window.printAPI.clearHistory()
      setHistory([])
    } catch (err) {
      console.error('Failed to clear history:', err)
    }
  }

  const deleteItem = async (id: string) => {
    try {
      await window.printAPI.deleteHistoryItem(id)
      setHistory((prev) => prev.filter((item) => item.id !== id))
    } catch (err) {
      console.error('Failed to delete history item:', err)
    }
  }

  return {
    history,
    loading,
    refreshHistory: loadHistory,
    clearHistory,
    deleteItem
  }
}
