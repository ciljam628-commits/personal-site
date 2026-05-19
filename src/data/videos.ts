export interface Video {
  id: string
  title: string
  description: string
  platform: "bilibili" | "douyin"
  videoId: string
  thumbnail: string
  tags: string[]
  date: string
}

export const defaultVideos: Video[] = [
  {
    id: "demo-1",
    title: "示例作品 1 — B站",
    description: "B站视频示例，替换 videoId 为你的 BV 号。",
    platform: "bilibili",
    videoId: "BV1GJ411x7h7",
    thumbnail: "",
    tags: ["剪辑", "创意"],
    date: "2026年1月",
  },
  {
    id: "demo-2",
    title: "示例作品 2 — 抖音",
    description: "抖音视频示例，点击跳转抖音观看。缩略图需手动截图上传。",
    platform: "douyin",
    videoId: "",
    thumbnail: "",
    tags: ["Vlog", "旅行"],
    date: "2025年12月",
  },
  {
    id: "demo-3",
    title: "示例作品 3",
    description: "第三个精选作品，展示你的专业能力。",
    platform: "bilibili",
    videoId: "BV1GJ411x7h7",
    thumbnail: "",
    tags: ["商业", "广告"],
    date: "2025年10月",
  },
  {
    id: "demo-4",
    title: "示例作品 4",
    description: "更多作品可以在这里添加，支持分类筛选。",
    platform: "bilibili",
    videoId: "BV1GJ411x7h7",
    thumbnail: "",
    tags: ["纪录片"],
    date: "2025年8月",
  },
  {
    id: "demo-5",
    title: "示例作品 5",
    description: "不同类型和风格的作品展示。",
    platform: "bilibili",
    videoId: "BV1GJ411x7h7",
    thumbnail: "",
    tags: ["短片"],
    date: "2025年6月",
  },
  {
    id: "demo-6",
    title: "示例作品 6",
    description: "更多精彩内容持续更新中。",
    platform: "bilibili",
    videoId: "BV1GJ411x7h7",
    thumbnail: "",
    tags: ["幕后", "制作"],
    date: "2025年5月",
  },
]
