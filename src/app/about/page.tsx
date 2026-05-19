import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export default function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        {/* Profile */}
        <div className="flex flex-col items-center text-center mb-12">
          <Avatar className="w-32 h-32 mb-4">
            <AvatarImage src="/avatar.jpg" alt="头像" />
            <AvatarFallback className="text-4xl">XX</AvatarFallback>
          </Avatar>
          <h1 className="text-3xl font-bold">关于我</h1>
          <p className="mt-2 text-muted-foreground max-w-lg">
            一名热爱影像创作的视频制作者，专注于用镜头记录和讲述故事。
          </p>
        </div>

        <Separator className="mb-8" />

        {/* Bio */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-4">个人简介</h2>
            <div className="space-y-3 text-muted-foreground">
              <p>
                你好！我是一名视频创作者，拥有超过5年的影视制作经验。
                从策划、拍摄到后期剪辑，我全程参与每一个作品的创作过程。
              </p>
              <p>
                我的作品涵盖了商业广告、纪录片、旅行Vlog等多种类型。
                曾与多个品牌合作，制作宣传视频和社交媒体内容。
              </p>
              <p>
                我相信每个画面都有它的故事，每段剪辑都能传递情感。
                用影像记录世界，用创意打动人心。
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Skills & Expertise */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-4">专业技能</h2>
            <div className="flex flex-wrap gap-2">
              {["视频剪辑", "摄影摄像", "后期调色", "脚本策划", "导演", "音效设计", "动画制作", "无人机航拍"].map((skill) => (
                <Badge key={skill} variant="secondary" className="text-sm py-1.5">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Experience */}
        <Card>
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-4">经历</h2>
            <div className="space-y-4">
              {[
                { year: "2025 - 至今", title: "自由视频创作者", desc: "独立承接各类视频项目" },
                { year: "2022 - 2025", title: "XX传媒 · 视频编导", desc: "负责商业视频策划与制作" },
                { year: "2020 - 2022", title: "XX工作室 · 剪辑师", desc: "后期剪辑与特效制作" },
              ].map((item) => (
                <div key={item.year} className="border-l-2 border-primary pl-4">
                  <div className="text-xs text-muted-foreground">{item.year}</div>
                  <div className="font-medium">{item.title}</div>
                  <div className="text-sm text-muted-foreground">{item.desc}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
