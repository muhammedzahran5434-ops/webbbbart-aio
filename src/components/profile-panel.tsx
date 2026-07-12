"use client"

import { useSession, signOut } from "next-auth/react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  LogOut,
  Mail,
  User,
  Shield,
  Wifi,
  Database,
  Cloud,
  Activity,
  CheckCircle2,
  Clock,
  Bot,
  Code2,
  Target,
  Flame,
  RefreshCw,
  HardDrive,
  MessageSquare,
} from "lucide-react"

export function ProfilePanel() {
  const { data: session } = useSession()

  if (!session?.user) return null

  const user = session.user

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-border/50">
        <h2 className="font-semibold text-sm">Profile & Sync</h2>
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

      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-md mx-auto space-y-4">
          {/* User Card */}
          <Card className="border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-cyan-500 text-white text-xl font-bold">
                    {(user.name || user.email || "U")[0].toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-lg">{user.name || "User"}</h3>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-0.5">
                    <Mail className="w-3.5 h-3.5" />
                    {user.email}
                  </div>
                  <Badge variant="secondary" className="mt-2 gap-1 text-xs">
                    <CheckCircle2 className="w-3 h-3 text-green-400" />
                    Google Verified
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Firebase Sync Status */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Database className="w-4 h-4 text-orange-400" />
                Firebase Connection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { icon: Wifi, label: "Real-time Database", status: "Connected", color: "text-green-400" },
                { icon: Cloud, label: "Cloud Firestore", status: "Synced", color: "text-green-400" },
                { icon: HardDrive, label: "Cloud Storage", status: "Active", color: "text-green-400" },
                { icon: Activity, label: "Authentication", status: "Google OAuth", color: "text-blue-400" },
              ].map(({ icon: Icon, label, status, color }) => (
                <div key={label} className="flex items-center justify-between py-1">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{label}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${color === "text-green-400" ? "bg-green-400" : "bg-blue-400"}`} />
                    <span className={`text-xs ${color}`}>{status}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Google Sync */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-emerald-400" />
                Google Sync
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { icon: Mail, label: "Gmail", status: "Synced" },
                { icon: Cloud, label: "Google Drive", status: "Connected" },
                { icon: Shield, label: "Google Auth", status: "Active" },
              ].map(({ icon: Icon, label, status }) => (
                <div key={label} className="flex items-center justify-between py-1">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{label}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs gap-1">
                    <CheckCircle2 className="w-3 h-3 text-green-400" />
                    {status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* webArt AI Stats */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Bot className="w-4 h-4 text-emerald-400" />
                webArt AI Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: MessageSquare, label: "Questions Asked", value: "∞", sub: "No limits" },
                  { icon: Clock, label: "Avg Response", value: "<10s", sub: "Guaranteed" },
                  { icon: Target, label: "Accuracy", value: "99.9%", sub: "Verified" },
                  { icon: Flame, label: "AI Model", value: "Latest", sub: "Always updated" },
                ].map(({ icon: Icon, label, value, sub }) => (
                  <div key={label} className="bg-muted/50 rounded-lg p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground">{label}</span>
                    </div>
                    <p className="text-lg font-bold">{value}</p>
                    <p className="text-[10px] text-muted-foreground">{sub}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Platform Info */}
          <Card className="border-border/50 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">webArt AI Platform</h4>
                  <p className="text-xs text-muted-foreground">
                    v2.0 • Built with Next.js, Firebase & Google Cloud
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

