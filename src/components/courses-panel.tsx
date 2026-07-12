"use client"

import { useState, useEffect, useCallback } from "react"
import { useSession, signOut } from "next-auth/react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import ReactMarkdown from "react-markdown"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism"
import {
  BookOpen,
  Code2,
  Shield,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Circle,
  Clock,
  LogOut,
  GraduationCap,
  Bot,
  Wifi,
  Database,
  Trophy,
  Target,
} from "lucide-react"
import { courses, type Course, type Lesson, getCoursesByCategory } from "@/lib/courses-data"

type Tab = "coding" | "hacking"

export function CoursesPanel() {
  const { data: session } = useSession()
  const [activeTab, setActiveTab] = useState<Tab>("coding")
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set())
  const [progressMap, setProgressMap] = useState<Record<string, number>>({})

  useEffect(() => {
    let cancelled = false
    async function loadProgress() {
      try {
        const res = await fetch("/api/progress")
        if (res.ok && !cancelled) {
          const data = await res.json()
          const completed = new Set<string>()
          const pMap: Record<string, number> = {}
          data.progress?.forEach((p: { courseId: string; lessonId: string; completed: boolean }) => {
            if (p.completed) {
              const key = `${p.courseId}-${p.lessonId}`
              completed.add(key)
            }
            if (!pMap[p.courseId]) pMap[p.courseId] = 0
            if (p.completed && p.lessonId !== "__root__") pMap[p.courseId]++
          })
          setCompletedLessons(completed)
          setProgressMap(pMap)
        }
      } catch {
        // silent
      }
    }
    loadProgress()
    return () => { cancelled = true }
  }, [])

  const markComplete = async (courseId: string, lessonId: string) => {
    const key = `${courseId}-${lessonId}`
    const newCompleted = new Set(completedLessons)
    newCompleted.add(key)
    setCompletedLessons(newCompleted)

    const newPMap = { ...progressMap }
    newPMap[courseId] = (newPMap[courseId] || 0) + 1
    setProgressMap(newPMap)

    try {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId, lessonId, completed: true }),
      })
    } catch {
      // silent
    }
  }

  const filteredCourses = getCoursesByCategory(activeTab)

  const goBack = () => {
    if (selectedLesson) {
      setSelectedLesson(null)
    } else {
      setSelectedCourse(null)
    }
  }

  // Course Detail View
  if (selectedCourse) {
    if (selectedLesson) {
      const lessonIndex = selectedCourse.lessons.findIndex((l) => l.id === selectedLesson.id)
      const prevLesson = lessonIndex > 0 ? selectedCourse.lessons[lessonIndex - 1] : null
      const nextLesson =
        lessonIndex < selectedCourse.lessons.length - 1 ? selectedCourse.lessons[lessonIndex + 1] : null
      const isCompleted = completedLessons.has(`${selectedCourse.id}-${selectedLesson.id}`)

      return (
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border/50">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={goBack} className="h-8 w-8">
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <div>
                <p className="text-xs text-muted-foreground">{selectedCourse.title}</p>
                <h2 className="font-semibold text-sm">{selectedLesson.title}</h2>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs gap-1">
                <Clock className="w-3 h-3" />
                {selectedLesson.duration}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="h-8 gap-1.5 text-muted-foreground hover:text-destructive text-xs"
              >
                <LogOut className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>

          {/* Lesson Content */}
          <ScrollArea className="flex-1 p-4">
            <div className="max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="prose prose-sm dark:prose-invert max-w-none [&_pre]:!m-0 [&_pre]:!rounded-lg [&_pre]:!mb-4 [&_code]:!text-xs [&_h2]:!text-lg [&_h2]:!mb-3 [&_h3]:!text-base [&_h3]:!mt-4 [&_h3]:!mb-2 [&_p]:!mb-3 [&_ul]:!mb-3 [&_ol]:!mb-3 [&_li]:!mb-1 [&_table]:!text-xs [&_th]:!text-xs [&_td]:!p-1 [&_td]:!text-xs"
              >
                <ReactMarkdown
                  components={{
                    code({ className, children, ...props }) {
                      const match = /language-(\w+)/.exec(className || "")
                      const isInline = !match
                      if (isInline) {
                        return (
                          <code className="bg-muted px-1.5 py-0.5 rounded text-xs" {...props}>
                            {children}
                          </code>
                        )
                      }
                      return (
                        <SyntaxHighlighter
                          style={oneDark}
                          language={match[1]}
                          PreTag="div"
                          customStyle={{
                            margin: 0,
                            marginBottom: "1rem",
                            borderRadius: "0.75rem",
                            fontSize: "0.8rem",
                            background: "rgba(0,0,0,0.4)",
                          }}
                        >
                          {String(children).replace(/\n$/, "")}
                        </SyntaxHighlighter>
                      )
                    },
                  }}
                >
                  {selectedLesson.content}
                </ReactMarkdown>
              </motion.div>

              {selectedLesson.codeExample && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-6"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Code2 className="w-4 h-4 text-emerald-400" />
                    <h3 className="text-sm font-semibold">Code Example</h3>
                    {selectedLesson.codeLanguage && (
                      <Badge variant="outline" className="text-xs">
                        {selectedLesson.codeLanguage}
                      </Badge>
                    )}
                  </div>
                  <SyntaxHighlighter
                    style={oneDark}
                    language={selectedLesson.codeLanguage || "text"}
                    customStyle={{
                      borderRadius: "0.75rem",
                      fontSize: "0.8rem",
                      background: "rgba(0,0,0,0.4)",
                    }}
                  >
                    {selectedLesson.codeExample}
                  </SyntaxHighlighter>
                </motion.div>
              )}
            </div>
          </ScrollArea>

          {/* Bottom Navigation */}
          <div className="p-4 border-t border-border/50">
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() => prevLesson && setSelectedLesson(prevLesson)}
                disabled={!prevLesson}
                className="gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
              <Button
                onClick={() => markComplete(selectedCourse.id, selectedLesson.id)}
                disabled={isCompleted}
                variant={isCompleted ? "secondary" : "default"}
                size="sm"
                className={`gap-1.5 ${!isCompleted ? "bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500" : ""}`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Completed
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Mark Complete
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => nextLesson && setSelectedLesson(nextLesson)}
                disabled={!nextLesson}
                className="gap-1.5"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )
    }

    // Course Lessons View
    const completedCount = progressMap[selectedCourse.id] || 0
    const totalCount = selectedCourse.lessons.length
    const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-4 border-b border-border/50">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => setSelectedCourse(null)} className="h-8 w-8">
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div>
              <h2 className="font-semibold text-sm">{selectedCourse.title}</h2>
              <p className="text-xs text-muted-foreground">{totalCount} lessons</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="h-8 gap-1.5 text-muted-foreground hover:text-destructive text-xs"
          >
            <LogOut className="w-3.5 h-3.5" />
          </Button>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="max-w-2xl mx-auto space-y-3">
            {/* Progress Card */}
            <Card className="border-border/50 bg-muted/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Course Progress</span>
                  <span className="text-xs text-muted-foreground">
                    {completedCount}/{totalCount} lessons • {progressPct}%
                  </span>
                </div>
                <Progress value={progressPct} className="h-2" />
                {progressPct === 100 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-2 mt-2 text-emerald-400"
                  >
                    <Trophy className="w-4 h-4" />
                    <span className="text-sm font-medium">Course Completed! 🎉</span>
                  </motion.div>
                )}
              </CardContent>
            </Card>

            {/* Lesson List */}
            {selectedCourse.lessons.map((lesson, idx) => {
              const isCompleted = completedLessons.has(`${selectedCourse.id}-${lesson.id}`)
              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card
                    className="border-border/50 hover:border-emerald-500/30 transition-colors cursor-pointer group"
                    onClick={() => setSelectedLesson(lesson)}
                  >
                    <CardContent className="p-4 flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-muted shrink-0">
                        {isCompleted ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <span className="text-xs font-mono text-muted-foreground">{idx + 1}</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium truncate">{lesson.title}</h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <Badge variant="secondary" className="text-[10px] px-1.5 py-0 gap-1">
                            <Clock className="w-2.5 h-2.5" />
                            {lesson.duration}
                          </Badge>
                          {isCompleted && (
                            <Badge className="text-[10px] px-1.5 py-0 bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                              Done
                            </Badge>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </ScrollArea>
      </div>
    )
  }

  // Course List View
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-sm">Courses</h2>
            <p className="text-xs text-muted-foreground">Full coding & hacking courses</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => signOut({ callbackUrl: "/" })}
          className="h-8 gap-1.5 text-muted-foreground hover:text-destructive text-xs"
        >
          <LogOut className="w-3.5 h-3.5" />
        </Button>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-1 p-3 border-b border-border/50">
        <Button
          variant={activeTab === "coding" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("coding")}
          className={`text-xs gap-1.5 ${activeTab === "coding" ? "bg-gradient-to-r from-emerald-600 to-cyan-600" : ""}`}
        >
          <Code2 className="w-3.5 h-3.5" />
          Coding
        </Button>
        <Button
          variant={activeTab === "hacking" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("hacking")}
          className={`text-xs gap-1.5 ${activeTab === "hacking" ? "bg-gradient-to-r from-red-600 to-rose-600" : ""}`}
        >
          <Shield className="w-3.5 h-3.5" />
          Ethical Hacking
        </Button>
      </div>

      {/* Course Cards */}
      <ScrollArea className="flex-1 p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course, idx) => {
              const completedCount = progressMap[course.id] || 0
              const totalCount = course.lessons.length
              const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card
                    className="cursor-pointer group hover:shadow-lg hover:shadow-black/10 transition-all duration-300 overflow-hidden"
                    onClick={() => setSelectedCourse(course)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center text-2xl">
                          {course.icon}
                        </div>
                        <Badge variant="outline" className="text-[10px]">
                          {totalCount} lessons
                        </Badge>
                      </div>
                      <CardTitle className="text-base mt-3">{course.title}</CardTitle>
                      <CardDescription className="text-xs line-clamp-2">
                        {course.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      {completedCount > 0 && (
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>{completedCount}/{totalCount} completed</span>
                            <span>{pct}%</span>
                          </div>
                          <Progress value={pct} className="h-1.5" />
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </ScrollArea>
    </div>
  )
}