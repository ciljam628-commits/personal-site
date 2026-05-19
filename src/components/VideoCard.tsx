import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Video } from "@/data/videos"

export default function VideoCard({ title, description, platform, videoId, thumbnail, tags, date }: Video) {
  const bilibiliEmbed = platform === "bilibili" && videoId
    ? `//player.bilibili.com/player.html?bvid=${videoId}&page=1&high_quality=1`
    : null

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <div className="aspect-video bg-muted relative">
        {platform === "bilibili" && bilibiliEmbed ? (
          <iframe
            src={bilibiliEmbed}
            className="w-full h-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={title}
          />
        ) : (
          <a
            href={videoId ? `https://www.douyin.com/video/${videoId}` : "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-full flex items-center justify-center"
          >
            {thumbnail ? (
              <img src={thumbnail} alt={title} className="w-full h-full object-cover" loading="lazy" />
            ) : (
              <div className="text-center text-muted-foreground">
                <div className="text-3xl mb-1">▶</div>
                <div className="text-xs">在抖音观看</div>
              </div>
            )}
          </a>
        )}
      </div>
      <CardHeader>
        <CardTitle className="line-clamp-1">{title}</CardTitle>
        <CardDescription className="text-xs text-muted-foreground">
          <span className="mr-2">{date}</span>
          <Badge variant="outline" className="text-[10px]">
            {platform === "bilibili" ? "B站" : "抖音"}
          </Badge>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <Badge key={tag} variant="secondary" className="text-xs">
            {tag}
          </Badge>
        ))}
      </CardFooter>
    </Card>
  )
}
