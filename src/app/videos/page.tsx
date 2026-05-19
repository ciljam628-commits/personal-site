import VideoCard from "@/components/VideoCard"
import { Badge } from "@/components/ui/badge"
import { allVideos } from "@/data/videos"

const allTags = [...new Set(allVideos.flatMap((v) => v.tags))]

export default function Videos() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">作品集</h1>
        <p className="mt-2 text-muted-foreground">浏览我的所有视频作品</p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <span className="text-sm font-medium text-muted-foreground mr-2 leading-8">分类：</span>
        {allTags.map((tag) => (
          <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-muted">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {allVideos.map((video) => (
          <VideoCard key={video.id} {...video} />
        ))}
      </div>
    </div>
  )
}
