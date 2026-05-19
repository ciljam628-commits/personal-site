"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import VideoCard from "@/components/VideoCard"
import { useVideos } from "@/lib/videos-store"

const stats = [
  { value: "50+", label: "视频作品" },
  { value: "10K+", label: "总播放量" },
  { value: "5年+", label: "创作经验" },
]

export default function Home() {
  const { videos } = useVideos()
  const featuredVideos = videos.slice(0, 3)

  return (
    <div>
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-4">Video Portfolio</Badge>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            用影像讲述故事
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            你好，我是 xxx — 一名视频创作者。这里展示我的精选作品。
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/videos">
              <Button size="lg">浏览作品集</Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg">关于我</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">精选作品</h2>
            <Link href="/videos">
              <Button variant="ghost">查看全部 →</Button>
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredVideos.map((video) => (
              <VideoCard key={video.id} {...video} />
            ))}
          </div>
          {featuredVideos.length === 0 && (
            <p className="text-center text-muted-foreground py-12">
              暂无作品，前往<a href="/videos" className="text-primary underline">作品集</a>添加
            </p>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
