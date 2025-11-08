import { type NextRequest, NextResponse } from "next/server"

interface Task {
  id: string
  title: string
  description: string
  status: "todo" | "in-progress" | "done"
  priority: "low" | "medium" | "high"
  userId: string
  createdAt: string
  dueDate?: string
}

const tasks: Task[] = []

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get("userId")
    const status = request.nextUrl.searchParams.get("status")

    let filtered = tasks

    if (userId) {
      filtered = filtered.filter((t) => t.userId === userId)
    }

    if (status) {
      filtered = filtered.filter((t) => t.status === status)
    }

    return NextResponse.json(filtered)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch tasks" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, description, priority, dueDate, userId } = await request.json()

    if (!title || !userId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const task: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description,
      priority: priority || "medium",
      status: "todo",
      userId,
      dueDate,
      createdAt: new Date().toISOString(),
    }

    tasks.push(task)

    return NextResponse.json(task, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create task" }, { status: 500 })
  }
}
