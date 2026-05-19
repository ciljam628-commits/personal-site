export interface Video {
  id: string
  title: string
  description: string
  embedUrl: string
  tags: string[]
  date: string
}

export const allVideos: Video[] = [
  {
    id: "demo-1",
    title: "示例作品 1",
    description: "这是一个示例视频作品，替换为你的实际视频链接。",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tags: ["剪辑", "创意"],
    date: "2026年1月",
  },
  {
    id: "demo-2",
    title: "示例作品 2",
    description: "另一个示例视频，展示你的不同风格和类型。",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tags: ["Vlog", "旅行"],
    date: "2025年12月",
  },
  {
    id: "demo-3",
    title: "示例作品 3",
    description: "第三个精选作品，展示你的专业能力。",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tags: ["商业", "广告"],
    date: "2025年10月",
  },
  {
    id: "demo-4",
    title: "示例作品 4",
    description: "更多作品可以在这里添加，支持分类筛选。",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tags: ["纪录片"],
    date: "2025年8月",
  },
  {
    id: "demo-5",
    title: "示例作品 5",
    description: "不同类型和风格的作品展示。",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tags: ["短片"],
    date: "2025年6月",
  },
  {
    id: "demo-6",
    title: "示例作品 6",
    description: "更多精彩内容持续更新中。",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tags: ["幕后", "制作"],
    date: "2025年5月",
  },
]
