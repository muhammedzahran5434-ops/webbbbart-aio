"use client"

import { useState, useCallback, useEffect } from "react"
import { useSession } from "next-auth/react"
import { motion, AnimatePresence } from "framer-motion"
import { Providers } from "@/components/providers"
import { SignIn } from "@/components/sign-in"
import { ChatPanel } from "@/components/chat-panel"
import { CoursesPanel } from "@/components/courses-panel"
import { ProfilePanel } from "@/components/profile-panel"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Bot,
  MessageSquare,
  BookOpen,
  User,
  Shield,
  Code2,
  Wifi,
} from "lucide-react"

type View = "chat" | "courses" | "profile"

function AppContent() {
  const { data: session, status } = useSession()
  const [authenticated, setAuthenticated] = useState(false)
  const [activeView, setActiveView] = useState<View>("chat")

  // Auto-detect when Google OAuth completes and session becomes available
  useEffect(() => {
    if (session) {
      const handler = () => setAuthenticated(true)
      handler()
    }
  }, [session])

  const handleAuthenticated = useCallback(() => {
    setAuthenticated(true)
  }, [])

  // Show loading while checking session
  if (!authenticated && status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full"
        />
      </div>
    )
  }

  // Show sign-in screen only if not authenticated and session is confirmed unauthenticated
  if (!authenticated && status === "unauthenticated") {
    return <SignIn onAuthenticated={handleAuthenticated} />
  }

  const navItems: { id: View; icon: typeof Bot; label: string; badge?: string }[] = [
    { id: "chat", icon: MessageSquare, label: "AI Chat", badge: "webArt" },
    { id: "courses", icon: BookOpen, label: "Courses" },
    { id: "profile", icon: User, label: "Profile" },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col flex-1">
        {/* Top Header (Desktop) */}
        <header className="hidden sm:flex items-center justify-between px-6 py-3 border-b border-border/50 bg-card/50 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-base bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                webArt
              </h1>
              <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <Wifi className="w-2.5 h-2.5 text-green-400" />
                Firebase Connected • Google Synced
              </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="flex items-center gap-1 bg-muted/50 rounded-xl p-1">
            {navItems.map(({ id, icon: Icon, label, badge }) => (
              <Button
                key={id}
                variant={activeView === id ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveView(id)}
                className={`rounded-lg text-xs gap-1.5 transition-all duration-200 ${
                  activeView === id
                    ? "bg-gradient-to-r from-emerald-600 to-cyan-600 shadow-md shadow-emerald-500/20"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
                {badge && (
                  <Badge
                    variant="secondary"
                    className="text-[9px] px-1 py-0 h-4 bg-white/10 text-emerald-300"
                  >
                    {badge}
                  </Badge>
                )}
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {session?.user?.email && (
              <Badge variant="outline" className="text-xs gap-1">
                <Shield className="w-3 h-3 text-green-400" />
                {session.user.email}
              </Badge>
            )}
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col sm:h-0">
          <AnimatePresence mode="wait">
            {activeView === "chat" && (
              <motion.div
                key="chat"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col sm:h-0"
              >
                {/* Mobile Header for Chat */}
                <div className="sm:hidden flex items-center justify-between p-3 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold">webArt AI</h2>
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                        Online • Firebase
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex-1 sm:h-0">
                  <ChatPanel />
                </div>
              </motion.div>
            )}

            {activeView === "courses" && (
              <motion.div
                key="courses"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 flex flex-col sm:h-0"
              >
                <div className="flex-1 sm:h-0">
                  <CoursesPanel />
                </div>
              </motion.div>
            )}

            {activeView === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 flex flex-col sm:h-0"
              >
                <div className="flex-1 sm:h-0">
                  <ProfilePanel />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="sm:hidden flex items-center justify-around border-t border-border/50 bg-card/80 backdrop-blur-xl px-2 py-2">
          {navItems.map(({ id, icon: Icon, label, badge }) => (
            <Button
              key={id}
              variant="ghost"
              size="sm"
              onClick={() => setActiveView(id)}
              className={`flex-col gap-0.5 h-auto py-2 px-3 rounded-xl ${
                activeView === id
                  ? "text-emerald-400 bg-emerald-500/10"
                  : "text-muted-foreground"
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {id === "chat" && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full" />
                )}
              </div>
              <span className="text-[10px]">{label}</span>
            </Button>
          ))}
        </nav>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <Providers>
      <AppContent />
    </Providers>
  )
}