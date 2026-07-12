"use client"

import { useState, useRef, useEffect } from "react"
import { useSession, signOut } from "next-auth/react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Bot,
  Send,
  LogOut,
  MessageSquare,
  Trash2,
  Sparkles,
  Wifi,
  Database,
  Clock,
  User,
} from "lucide-react"
import ReactMarkdown from "react-markdown"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism"

interface Message {
  role: "user" | "assistant"
  content: string
}

export function ChatPanel() {
  const { data: session } = useSession()
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hey there! I'm **webArt** 🤖 — your AI-powered coding and cybersecurity assistant. I'm connected to Firebase and synced with Google in real-time.\n\nI can help you with:\n- 💻 **Any programming question** (Python, JS, React, etc.)\n- 🔒 **Ethical hacking & cybersecurity** concepts\n- 📚 **Full coding courses** and tutorials\n- 🎯 **Bug bounty tips** and methodologies\n\nAsk me anything — I respond in under 10 seconds!",
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const timerRef = useRef<ReturnType<typeof setInterval>>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    async function loadHistory() {
      try {
        const res = await fetch("/api/history")
        if (res.ok && !cancelled) {
          const data = await res.json()
          if (data.messages?.length > 0) {
            const history: Message[] = data.messages.map(
              (m: { role: string; content: string }) => ({
                role: m.role as "user" | "assistant",
                content: m.content,
              })
            )
            setMessages([
              {
                role: "assistant",
                content:
                  "Welcome back! I've loaded your previous chat history from Firebase. 🔄\n\nWhat would you like to learn today?",
              },
              ...history,
            ])
          }
        }
      } catch {
        // History load failed silently
      }
    }
    loadHistory()
    return () => { cancelled = true }
  }, [])

  const clearHistory = async () => {
    try {
      await fetch("/api/history", { method: "DELETE" })
      setMessages([
        {
          role: "assistant",
          content:
            "Chat history cleared! Your data has been synced with Firebase. ✨\n\nReady for a fresh start — ask me anything!",
        },
      ])
    } catch {
      // silent
    }
  }

  const handleSend = async () => {
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setInput("")
    setMessages((prev) => [...prev, { role: "user", content: userMessage }])
    setLoading(true)
    setElapsed(0)

    // Start timer
    timerRef.current = setInterval(() => {
      setElapsed((prev) => prev + 1)
    }, 1000)

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, { role: "user", content: userMessage }].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      })

      if (timerRef.current) clearInterval(timerRef.current)

      if (res.ok) {
        const data = await res.json()
        setMessages((prev) => [...prev, { role: "assistant", content: data.content }])
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "Sorry, I encountered an error. Please try again. 🔌",
          },
        ])
      }
    } catch {
      if (timerRef.current) clearInterval(timerRef.current)
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Connection error. Please check your network and try again. 🌐",
        },
      ])
    } finally {
      setLoading(false)
      setElapsed(0)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-sm">webArt AI</h2>
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0 gap-1">
                <Wifi className="w-2.5 h-2.5 text-green-400" />
                Online
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Database className="w-3 h-3" />
                Firebase Synced
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                &lt;10s response
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={clearHistory}
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            title="Clear chat history"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="h-8 gap-1.5 text-muted-foreground hover:text-destructive text-xs"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence mode="popLayout">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
            >
              {msg.role === "assistant" && (
                <Avatar className="h-8 w-8 mt-1 shrink-0">
                  <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-cyan-500 text-white text-xs">
                    <Bot className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              )}
              <Card
                className={`max-w-[85%] sm:max-w-[75%] p-3 ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/50 border-border/50"
                }`}
              >
                <div className="prose prose-sm dark:prose-invert max-w-none [&_pre]:!m-0 [&_pre]:!rounded-lg [&_code]:!text-xs [&_p]:!m-0 [&_p]:!mb-2 [&_ul]:!m-0 [&_ol]:!m-0 [&_h1]:!text-sm [&_h2]:!text-sm [&_h3]:!text-xs [&_table]:!text-xs">
                  {msg.role === "assistant" ? (
                    <ReactMarkdown
                      components={{
                        code({ className, children, ...props }) {
                          const match = /language-(\w+)/.exec(className || "")
                          const isInline = !match
                          if (isInline) {
                            return (
                              <code className="bg-background/80 px-1.5 py-0.5 rounded text-xs" {...props}>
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
                                borderRadius: "0.5rem",
                                fontSize: "0.75rem",
                                background: "rgba(0,0,0,0.3)",
                              }}
                            >
                              {String(children).replace(/\n$/, "")}
                            </SyntaxHighlighter>
                          )
                        },
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  ) : (
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  )}
                </div>
              </Card>
              {msg.role === "user" && (
                <Avatar className="h-8 w-8 mt-1 shrink-0">
                  <AvatarFallback className="bg-primary/20 text-primary-foreground text-xs">
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-3"
          >
            <Avatar className="h-8 w-8 mt-1 shrink-0">
              <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-cyan-500 text-white text-xs">
                <Bot className="w-4 h-4" />
              </AvatarFallback>
            </Avatar>
            <Card className="bg-muted/50 border-border/50 p-4">
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-xs text-muted-foreground">
                    webArt is thinking
                    {elapsed > 0 && ` • ${elapsed}s`}
                  </span>
                </motion.div>
              </div>
              <div className="flex gap-1.5 mt-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                    className="w-2 h-2 rounded-full bg-emerald-400/60"
                  />
                ))}
              </div>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-border/50">
        <div className="flex gap-2 items-end">
          <div className="flex-1 relative">
            <Textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask webArt anything about coding or cybersecurity..."
              className="min-h-[48px] max-h-[120px] resize-none bg-muted/50 border-border/50 pr-12 text-sm"
              rows={1}
              disabled={loading}
            />
          </div>
          <Button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            size="icon"
            className="h-12 w-12 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 shrink-0 shadow-lg shadow-emerald-500/20"
          >
            {loading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
              />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </Button>
        </div>
        <p className="text-[10px] text-muted-foreground mt-2 text-center">
          <MessageSquare className="w-3 h-3 inline mr-1" />
          Powered by webArt AI • Connected to Firebase • Google Synced
        </p>
      </div>
    </div>
  )
}