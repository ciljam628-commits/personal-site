import VideoCard from "@/components/VideoCard"

const videos = [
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
  {
    title: "示例作品 4",
    description: "更多作品可以在这里添加，支持分类筛选。",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tags: ["纪录片"],
    date: "2025年8月",
  },
  {
    title: "示例作品 5",
    description: "不同类型和风格的作品展示。",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tags: ["短片"],
    date: "2025年6月",
  },
  {
    title: "示例作品 6",
    description: "更多精彩内容持续更新中。",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tags: ["幕后", "制作"],
    date: "2025年5月",
  },
]

export default function Videos() {
  // Get all unique tags for filtering
  const allTags = [...new Set(videos.flatMap((v) => v.tags))]

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">作品集</h1>
        <p className="mt-2 text-muted-foreground">浏览我的所有视频作品</p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <span className="text-sm font-medium text-muted-foreground mr-2 leading-8">分类：</span>
        {allTags.map((tag) => (
          <button
            key={tag}
            className="rounded-full border px-4 py-1.5 text-sm transition-colors hover:bg-secondary"
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <VideoCard key={video.title} {...video} />
        ))}
      </div>
    </div>
  )
}
