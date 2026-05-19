"use client"

import { useState, useEffect, useCallback } from "react"
import type { Video } from "@/data/videos"
import { defaultVideos } from "@/data/videos"

function generateId() {
  return "vid-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6)
}

export function useVideos(): {
  videos: Video[]
  addVideo: () => void
  updateVideo: (id: string, patch: Partial<Video>) => void
  removeVideo: (id: string) => void
} {
  const [videos, setVideos] = useState<Video[]>(defaultVideos)

  useEffect(() => {
    try {
      const saved = localStorage.getItem("site-videos")
      if (saved) setVideos(JSON.parse(saved))
    } catch { /* ignore */ }
  }, [])

  const save = useCallback((next: Video[]) => {
    setVideos(next)
    localStorage.setItem("site-videos", JSON.stringify(next))
  }, [])

  const addVideo = useCallback(() => {
    setVideos((prev) => {
      const next = [
        ...prev,
        {
          id: generateId(),
          title: "",
          description: "",
          platform: "bilibili" as Video["platform"],
          videoId: "",
          thumbnail: "",
          tags: [],
          date: new Date().toISOString().slice(0, 7),
        },
      ]
      localStorage.setItem("site-videos", JSON.stringify(next))
      return next
    })
  }, [])

  const updateVideo = useCallback((id: string, patch: Partial<Video>) => {
    setVideos((prev) => {
      const next = prev.map((v) => (v.id === id ? { ...v, ...patch } : v))
      localStorage.setItem("site-videos", JSON.stringify(next))
      return next
    })
  }, [])

  const removeVideo = useCallback((id: string) => {
    setVideos((prev) => {
      const next = prev.filter((v) => v.id !== id)
      localStorage.setItem("site-videos", JSON.stringify(next))
      return next
    })
  }, [])

  return { videos, addVideo, updateVideo, removeVideo }
}
