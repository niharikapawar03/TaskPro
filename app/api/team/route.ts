import { type NextRequest, NextResponse } from "next/server"

interface TeamMember {
  id: string
  name: string
  email: string
  role: "admin" | "manager" | "member"
  joinedDate: string
  status: "active" | "inactive"
}

const teamMembers: TeamMember[] = []

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json(teamMembers)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch team members" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, email, role } = await request.json()

    if (!email || !name) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const member: TeamMember = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      role: role || "member",
      joinedDate: new Date().toISOString().split("T")[0],
      status: "active",
    }

    teamMembers.push(member)

    return NextResponse.json(member, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create team member" }, { status: 500 })
  }
}
