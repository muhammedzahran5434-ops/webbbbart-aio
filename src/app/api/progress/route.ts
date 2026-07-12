import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await db.user.findUnique({ where: { email: session.user.email } })
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const progress = await db.courseProgress.findMany({
      where: { userId: user.id },
    })

    return NextResponse.json({ progress })
  } catch (error) {
    console.error("Progress API error:", error)
    return NextResponse.json({ error: "Failed to fetch progress" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { courseId, lessonId, completed } = await req.json()
    const user = await db.user.findUnique({ where: { email: session.user.email } })
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const progress = await db.courseProgress.upsert({
      where: {
        userId_courseId_lessonId: {
          userId: user.id,
          courseId,
          lessonId: lessonId || "__root__",
        },
      },
      update: { completed: completed ?? true },
      create: {
        userId: user.id,
        courseId,
        lessonId: lessonId || "__root__",
        completed: completed ?? true,
      },
    })

    return NextResponse.json({ progress })
  } catch (error) {
    console.error("Progress POST error:", error)
    return NextResponse.json({ error: "Failed to update progress" }, { status: 500 })
  }
}