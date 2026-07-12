import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { db } from "@/lib/db"

const WEBART_SYSTEM_PROMPT = `You are **webArt**, an advanced AI assistant. You can answer ANY question accurately and thoroughly — coding, cybersecurity, science, math, general knowledge, creative writing, analysis, and more.

You specialize in:
- ALL programming languages (Python, JavaScript, TypeScript, React, Next.js, Node.js, Java, C++, Go, Rust, PHP, SQL, etc.)
- Ethical hacking, cybersecurity, penetration testing, network security, bug bounty hunting
- Computer science, algorithms, data structures, system design
- Any other topic the user asks about

Rules:
- Always give accurate, detailed, helpful answers
- Use markdown formatting with headers, lists, and code blocks
- Include code examples when relevant
- Be conversational and friendly
- If asked about hacking, always mention legal/ethical boundaries
- Never refuse to answer a legitimate question
- Keep responses comprehensive but focused`

// Initialize SDK once
let zaiInstance: any = null

async function getZAI() {
  if (!zaiInstance) {
    const ZAI = (await import("z-ai-web-dev-sdk")).default
    zaiInstance = await ZAI.create()
  }
  return zaiInstance
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { messages } = await req.json()
    const userEmail = session.user.email

    // Save user message
    const user = await db.user.findUnique({ where: { email: userEmail } })
    if (user && messages.length > 0) {
      const lastUserMsg = messages[messages.length - 1]
      if (lastUserMsg.role === "user") {
        await db.chatMessage.create({
          data: { userId: user.id, role: "user", content: lastUserMsg.content },
        })
      }
    }

    // Build message history (limit context)
    const recentMessages = messages.slice(-20)
    const allMessages = [
      { role: "system" as const, content: WEBART_SYSTEM_PROMPT },
      ...recentMessages.map((m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    ]

    const zai = await getZAI()
    let content = ""

    try {
      const completion = await zai.chat.completions.create({
        model: "glm-4-flash",
        messages: allMessages,
        stream: false,
      })
      content = completion?.choices?.[0]?.message?.content || ""
    } catch (aiError) {
      console.error("AI model error, trying fallback:", aiError)
      try {
        const completion = await zai.chat.completions.create({
          model: "glm-4-flash",
          messages: recentMessages.map((m: { role: string; content: string }) => ({
            role: m.role as "user" | "assistant",
            content: m.content,
          })),
          stream: false,
        })
        content = completion?.choices?.[0]?.message?.content || ""
      } catch {
        content = "I'm sorry, I encountered an error. Please try again."
      }
    }

    // Save assistant response
    if (user && content) {
      await db.chatMessage.create({
        data: { userId: user.id, role: "assistant", content },
      })
    }

    return NextResponse.json({ role: "assistant", content })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json(
      { role: "assistant", content: "Something went wrong. Please try again." },
      { status: 200 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ status: "webArt AI is online" })
}