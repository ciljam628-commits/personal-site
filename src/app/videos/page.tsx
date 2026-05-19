"use client"

import { useState, useRef } from "react"
import VideoCard from "@/components/VideoCard"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useVideos } from "@/lib/videos-store"

export default function Videos() {
  const { videos, addVideo, updateVideo, removeVideo } = useVideos()
  const [editing, setEditing] = useState(false)
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const allTags = [...new Set(videos.flatMap((v) => v.tags))]
  const filtered = activeTag ? videos.filter((v) => v.tags.includes(activeTag)) : videos

  return (
    <div className="container mx-auto px-4 py-12">
      <button
        onClick={() => setEditing(!editing)}
        className="fixed bottom-6 right-6 z-40 rounded-full bg-primary text-primary-foreground w-12 h-12 flex items-center justify-center shadow-lg hover:opacity-90 transition-opacity"
        title={editing ? "完成编辑" : "编辑内容"}
      >
        {editing ? "✓" : "✎"}
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold">作品集</h1>
        <p className="mt-2 text-muted-foreground">浏览我的所有视频作品</p>
      </div>

      {allTags.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-2">
          <span className="text-sm font-medium text-muted-foreground mr-2 leading-8">分类：</span>
          <Badge
            variant={activeTag === null ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setActiveTag(null)}
          >
            全部
          </Badge>
          {allTags.map((tag) => (
            <Badge
              key={tag}
              variant={activeTag === tag ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((video) => (
          <EditableVideoCard
            key={video.id}
            video={video}
            editing={editing}
            onChange={(patch) => updateVideo(video.id, patch)}
            onRemove={() => removeVideo(video.id)}
          />
        ))}

        {editing && (
          <Card className="border-dashed flex items-center justify-center min-h-[300px]">
            <Button variant="ghost" onClick={addVideo} className="text-muted-foreground text-lg">
              + 添加视频
            </Button>
          </Card>
        )}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">
          {activeTag ? "该分类下暂无视频" : "暂无视频，点击右下角 ✎ 开始添加"}
        </div>
      )}
    </div>
  )
}

function EditableVideoCard({
  video,
  editing,
  onChange,
  onRemove,
}: {
  video: ReturnType<typeof useVideos>["videos"][number]
  editing: boolean
  onChange: (patch: Partial<ReturnType<typeof useVideos>["videos"][number]>) => void
  onRemove: () => void
}) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => onChange({ thumbnail: reader.result as string })
    reader.readAsDataURL(file)
  }

  if (!editing) return <VideoCard {...video} />

  return (
    <Card className="overflow-hidden">
      <div className="aspect-video bg-muted flex flex-col items-center justify-center gap-2 p-4">
        {video.thumbnail ? (
          <img src={video.thumbnail} alt="" className="w-full h-full object-cover rounded" />
        ) : (
          <span className="text-xs text-muted-foreground">
            {video.platform === "bilibili" ? "B站视频播放器" : "抖音缩略图"}
          </span>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleThumbnailUpload}
        />
        <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
          上传缩略图
        </Button>
      </div>
      <CardContent className="p-4 space-y-2">
        <div className="flex items-center gap-2">
          <select
            className="bg-muted rounded px-2 py-1 text-sm"
            value={video.platform}
            onChange={(e) => onChange({ platform: e.target.value as "bilibili" | "douyin" })}
          >
            <option value="bilibili">B站</option>
            <option value="douyin">抖音</option>
          </select>
          <input
            className="flex-1 bg-muted rounded px-2 py-1 text-sm"
            placeholder={video.platform === "bilibili" ? "BV号" : "抖音视频ID"}
            value={video.videoId}
            onChange={(e) => onChange({ videoId: e.target.value })}
          />
        </div>
        <input
          className="w-full font-medium bg-muted rounded px-2 py-1"
          value={video.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="视频标题"
        />
        <textarea
          className="w-full text-sm bg-muted rounded px-2 py-1 resize-none"
          rows={2}
          value={video.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="视频描述"
        />
        <div className="flex items-center gap-1 flex-wrap">
          {video.tags.map((tag, i) => (
            <div key={i} className="flex items-center gap-0.5">
              <input
                className="bg-muted rounded px-1.5 py-0.5 text-xs w-16"
                value={tag}
                onChange={(e) => {
                  const tags = [...video.tags]
                  tags[i] = e.target.value
                  onChange({ tags })
                }}
              />
              <button
                className="text-destructive text-xs"
                onClick={() => onChange({ tags: video.tags.filter((_, j) => j !== i) })}
              >
                ×
              </button>
            </div>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="text-xs h-6"
            onClick={() => onChange({ tags: [...video.tags, ""] })}
          >
            + 标签
          </Button>
        </div>
        <input
          className="w-full text-xs bg-muted rounded px-2 py-1"
          value={video.date}
          onChange={(e) => onChange({ date: e.target.value })}
          placeholder="日期（如 2026年5月）"
        />
        <Button variant="destructive" size="sm" className="w-full mt-2" onClick={onRemove}>
          删除此视频
        </Button>
      </CardContent>
    </Card>
  )
}
