"use client"

import { useState, useEffect } from "react"

export function useLocalContent<T>(key: string, defaults: T): [T, (v: T) => void] {
  const [content, setContent] = useState<T>(defaults)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key)
      if (saved) setContent(JSON.parse(saved))
    } catch { /* ignore */ }
  }, [key])

  const save = (value: T) => {
    setContent(value)
    localStorage.setItem(key, JSON.stringify(value))
  }

  return [content, save]
}
