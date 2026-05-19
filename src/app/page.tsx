import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import VideoCard from "@/components/VideoCard"

const featuredVideos = [
  {
    title: "示例作品 1",
    description: "这是一个示例视频作品，替换为你的实际视频链接。",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tags: ["剪辑", "创意"],
    date: "2026年1月",
  },
  {
    title: "示例作品 2",
    description: "另一个示例视频，展示你的不同风格和类型。",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tags: ["Vlog", "旅行"],
    date: "2025年12月",
  },
  {
    title: "示例作品 3",
    description: "第三个精选作品，展示你的专业能力。",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tags: ["商业", "广告"],
    date: "2025年10月",
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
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

      {/* Featured Videos */}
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
              <VideoCard key={video.title} {...video} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold">50+</div>
              <div className="text-sm text-muted-foreground mt-1">视频作品</div>
            </div>
            <div>
              <div className="text-3xl font-bold">10K+</div>
              <div className="text-sm text-muted-foreground mt-1">总播放量</div>
            </div>
            <div>
              <div className="text-3xl font-bold">5年+</div>
              <div className="text-sm text-muted-foreground mt-1">创作经验</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
