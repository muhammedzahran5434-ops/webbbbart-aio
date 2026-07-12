"use client"

import { useState, useEffect } from "react"
import { useSession, signIn } from "next-auth/react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Bot } from "lucide-react"

interface SignInProps {
  onAuthenticated: () => void
}

export function SignIn({ onAuthenticated }: SignInProps) {
  const { data: session, status } = useSession()
  const [loading, setLoading] = useState(false)
  const [showEmailFallback, setShowEmailFallback] = useState(false)
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [googleEnabled, setGoogleEnabled] = useState<boolean | null>(null)

  // Check if real Google OAuth is configured
  useEffect(() => {
    fetch("/api/auth/config")
      .then((r) => r.json())
      .then((data) => setGoogleEnabled(data.googleAuthEnabled))
      .catch(() => setGoogleEnabled(false))
  }, [])

  // If user already has a session, skip sign-in
  useEffect(() => {
    if (session) {
      onAuthenticated()
    }
  }, [session, onAuthenticated])

  if (status === "loading" || session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-background">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-6 h-6 border-2 border-neutral-300 border-t-neutral-800 dark:border-neutral-600 dark:border-t-neutral-200 rounded-full"
        />
      </div>
    )
  }

  const handleGoogleClick = () => {
    if (googleEnabled) {
      // Real Google OAuth configured — redirect to Google
      setLoading(true)
      signIn("google", { callbackUrl: "/", redirect: true })
    } else {
      // No Google OAuth creds — show email input (simulates the flow)
      setShowEmailFallback(true)
    }
  }

  const handleEmailSignIn = async () => {
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address")
      return
    }
    setLoading(true)
    setError("")
    try {
      const result = await signIn("google-signin", {
        email: email.toLowerCase().trim(),
        name: email.split("@")[0],
        redirect: false,
      })
      if (result?.error) {
        setError("Sign in failed. Please try again.")
      } else {
        onAuthenticated()
      }
    } catch {
      setError("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-neutral-900 dark:text-foreground tracking-tight">
            Welcome to webArt
          </h1>
          <p className="text-neutral-500 dark:text-muted-foreground mt-2 text-sm leading-relaxed">
            AI-Powered Coding & Cybersecurity Platform
          </p>
        </div>

        {/* Auth Buttons */}
        {!showEmailFallback ? (
          <div className="space-y-3">
            {/* Continue with Google - Primary Button */}
            <Button
              onClick={handleGoogleClick}
              disabled={loading}
              className="w-full h-11 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-200 font-medium text-sm rounded-lg shadow-sm transition-colors gap-3"
            >
              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-4 h-4 border-2 border-neutral-300 border-t-neutral-700 dark:border-neutral-600 dark:border-t-neutral-300 rounded-full"
                />
              ) : (
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
              )}
              Continue with Google
            </Button>

            {/* Continue with Email - Secondary Button */}
            <Button
              onClick={() => setShowEmailFallback(true)}
              variant="outline"
              className="w-full h-11 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 font-medium text-sm rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800/50 gap-2"
            >
              <svg className="w-5 h-5 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
              Continue with email
            </Button>
          </div>
        ) : (
          /* Email Fallback Form */
          <div className="space-y-3">
            <div>
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleEmailSignIn()}
                className="w-full h-11 px-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-colors"
                autoFocus
              />
              {error && (
                <p className="text-red-500 text-xs mt-1.5">{error}</p>
              )}
            </div>
            <Button
              onClick={handleEmailSignIn}
              disabled={loading || !email}
              className="w-full h-11 bg-neutral-900 dark:bg-white hover:bg-neutral-800 dark:hover:bg-neutral-100 text-white dark:text-neutral-900 font-medium text-sm rounded-lg transition-colors"
            >
              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-4 h-4 border-2 border-neutral-400 border-t-neutral-700 dark:border-neutral-300 dark:border-t-neutral-600 rounded-full"
                />
              ) : (
                "Continue"
              )}
            </Button>
            <button
              onClick={() => { setShowEmailFallback(false); setError("") }}
              className="w-full text-center text-sm text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors py-1"
            >
              Back to sign-in options
            </button>
          </div>
        )}

        {/* Disclaimer */}
        <p className="text-center text-xs text-neutral-400 dark:text-neutral-500 mt-6 leading-relaxed px-4">
          By continuing, you acknowledge webArt&apos;s{" "}
          <a href="#" className="underline hover:text-neutral-600 dark:hover:text-neutral-300">Privacy Policy</a>
          {" "}and agree to receive occasional notifications.
        </p>

        {/* Bottom links */}
        <div className="flex items-center justify-center gap-4 mt-4 text-xs text-neutral-400 dark:text-neutral-500">
          <a href="#" className="hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors">Privacy</a>
          <span>·</span>
          <a href="#" className="hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors">Terms</a>
        </div>
      </motion.div>
    </div>
  )
}