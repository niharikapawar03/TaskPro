import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get("userId")
    const period = request.nextUrl.searchParams.get("period") || "week"

    const analytics = {
      totalTasks: 45,
      completedTasks: 32,
      inProgressTasks: 8,
      todoTasks: 5,
      completionRate: 71.1,
      averageCompletionTime: 3.5,
      tasksByPriority: {
        high: 12,
        medium: 18,
        low: 15,
      },
      weeklyProgress: [
        { date: "Mon", completed: 4, inProgress: 3, todo: 5 },
        { date: "Tue", completed: 6, inProgress: 2, todo: 4 },
        { date: "Wed", completed: 5, inProgress: 4, todo: 3 },
        { date: "Thu", completed: 8, inProgress: 2, todo: 2 },
        { date: "Fri", completed: 7, inProgress: 3, todo: 3 },
        { date: "Sat", completed: 9, inProgress: 1, todo: 1 },
        { date: "Sun", completed: 6, inProgress: 2, todo: 4 },
      ],
      teamPerformance: [
        { name: "Alex", tasks: 8, completed: 6 },
        { name: "Sarah", tasks: 10, completed: 8 },
        { name: "Mike", tasks: 7, completed: 5 },
        { name: "Emma", tasks: 9, completed: 7 },
      ],
    }

    return NextResponse.json(analytics)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}
