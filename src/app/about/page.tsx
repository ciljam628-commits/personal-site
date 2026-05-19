"use client"

import { useState, useRef } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { useLocalContent } from "@/lib/content-store"

const defaults = {
  name: "关于我",
  tagline: "一名热爱影像创作的视频制作者，专注于用镜头记录和讲述故事。",
  avatar: "",
  bio: [
    "你好！我是一名视频创作者，拥有超过5年的影视制作经验。从策划、拍摄到后期剪辑，我全程参与每一个作品的创作过程。",
    "我的作品涵盖了商业广告、纪录片、旅行Vlog等多种类型。曾与多个品牌合作，制作宣传视频和社交媒体内容。",
    "我相信每个画面都有它的故事，每段剪辑都能传递情感。用影像记录世界，用创意打动人心。",
  ],
  skills: ["视频剪辑", "摄影摄像", "后期调色", "脚本策划", "导演", "音效设计", "动画制作", "无人机航拍"],
  experiences: [
    { year: "2025 - 至今", title: "自由视频创作者", desc: "独立承接各类视频项目" },
    { year: "2022 - 2025", title: "XX传媒 · 视频编导", desc: "负责商业视频策划与制作" },
    { year: "2020 - 2022", title: "XX工作室 · 剪辑师", desc: "后期剪辑与特效制作" },
  ],
}

export default function About() {
  const [content, setContent] = useLocalContent("about-content", defaults)
  const [editing, setEditing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setContent({ ...content, avatar: reader.result as string })
    reader.readAsDataURL(file)
  }

  const handleRemoveAvatar = () => setContent({ ...content, avatar: "" })

  const avatarSrc = content.avatar || "/avatar.svg"

  return (
    <div className="container mx-auto px-4 py-12">
      <button
        onClick={() => setEditing(!editing)}
        className="fixed bottom-6 right-6 z-40 rounded-full bg-primary text-primary-foreground w-12 h-12 flex items-center justify-center shadow-lg hover:opacity-90 transition-opacity"
        title={editing ? "完成编辑" : "编辑内容"}
      >
        {editing ? "✓" : "✎"}
      </button>

      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="relative mb-4">
            <Avatar className="w-32 h-32">
              <AvatarImage src={avatarSrc} alt="头像" />
              <AvatarFallback className="text-4xl">XX</AvatarFallback>
            </Avatar>
            {editing && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 hover:opacity-100 transition-opacity">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatarUpload}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white text-xs"
                  onClick={() => fileInputRef.current?.click()}
                >
                  更换
                </Button>
                {content.avatar && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white text-xs"
                    onClick={handleRemoveAvatar}
                  >
                    ×
                  </Button>
                )}
              </div>
            )}
          </div>

          {editing ? (
            <div className="w-full max-w-md space-y-3">
              <input
                className="w-full text-center text-3xl font-bold bg-muted rounded px-3 py-2"
                value={content.name}
                onChange={(e) => setContent({ ...content, name: e.target.value })}
              />
              <textarea
                className="w-full text-center text-muted-foreground bg-muted rounded px-3 py-2 resize-none"
                rows={2}
                value={content.tagline}
                onChange={(e) => setContent({ ...content, tagline: e.target.value })}
              />
            </div>
          ) : (
            <>
              <h1 className="text-3xl font-bold">{content.name}</h1>
              <p className="mt-2 text-muted-foreground max-w-lg">{content.tagline}</p>
            </>
          )}
        </div>

        <Separator className="mb-8" />

        <Card className="mb-8">
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-4">个人简介</h2>
            {editing ? (
              <div className="space-y-2">
                {content.bio.map((p, i) => (
                  <textarea
                    key={i}
                    className="w-full bg-muted rounded px-3 py-2 resize-none text-sm"
                    rows={3}
                    value={p}
                    onChange={(e) => {
                      const bio = [...content.bio]
                      bio[i] = e.target.value
                      setContent({ ...content, bio })
                    }}
                  />
                ))}
                <Button
                  variant="outline" size="sm"
                  onClick={() => setContent({ ...content, bio: [...content.bio, ""] })}
                >
                  + 添加段落
                </Button>
              </div>
            ) : (
              <div className="space-y-3 text-muted-foreground">
                {content.bio.map((p, i) => (p ? <p key={i}>{p}</p> : null))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-4">专业技能</h2>
            {editing ? (
              <div className="flex flex-wrap gap-2">
                {content.skills.map((skill, i) => (
                  <div key={i} className="flex items-center gap-1">
                    <input
                      className="bg-muted rounded px-2 py-1 text-sm w-24"
                      value={skill}
                      onChange={(e) => {
                        const skills = [...content.skills]
                        skills[i] = e.target.value
                        setContent({ ...content, skills })
                      }}
                    />
                    <button
                      className="text-destructive text-xs"
                      onClick={() =>
                        setContent({ ...content, skills: content.skills.filter((_, j) => j !== i) })
                      }
                    >
                      ×
                    </button>
                  </div>
                ))}
                <Button
                  variant="outline" size="sm"
                  onClick={() => setContent({ ...content, skills: [...content.skills, ""] })}
                >
                  + 添加
                </Button>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {content.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm py-1.5">
                    {skill}
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-4">经历</h2>
            {editing ? (
              <div className="space-y-4">
                {content.experiences.map((exp, i) => (
                  <div key={i} className="border-l-2 border-primary pl-4 space-y-1">
                    <input
                      className="w-full text-xs text-muted-foreground bg-muted rounded px-2 py-1"
                      value={exp.year}
                      onChange={(e) => {
                        const exps = [...content.experiences]
                        exps[i] = { ...exps[i], year: e.target.value }
                        setContent({ ...content, experiences: exps })
                      }}
                    />
                    <input
                      className="w-full font-medium bg-muted rounded px-2 py-1"
                      value={exp.title}
                      onChange={(e) => {
                        const exps = [...content.experiences]
                        exps[i] = { ...exps[i], title: e.target.value }
                        setContent({ ...content, experiences: exps })
                      }}
                    />
                    <input
                      className="w-full text-sm text-muted-foreground bg-muted rounded px-2 py-1"
                      value={exp.desc}
                      onChange={(e) => {
                        const exps = [...content.experiences]
                        exps[i] = { ...exps[i], desc: e.target.value }
                        setContent({ ...content, experiences: exps })
                      }}
                    />
                    <button
                      className="text-xs text-destructive"
                      onClick={() =>
                        setContent({
                          ...content,
                          experiences: content.experiences.filter((_, j) => j !== i),
                        })
                      }
                    >
                      删除
                    </button>
                  </div>
                ))}
                <Button
                  variant="outline" size="sm"
                  onClick={() =>
                    setContent({
                      ...content,
                      experiences: [...content.experiences, { year: "", title: "", desc: "" }],
                    })
                  }
                >
                  + 添加经历
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {content.experiences.map((item) => (
                  <div key={item.year} className="border-l-2 border-primary pl-4">
                    <div className="text-xs text-muted-foreground">{item.year}</div>
                    <div className="font-medium">{item.title}</div>
                    <div className="text-sm text-muted-foreground">{item.desc}</div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
