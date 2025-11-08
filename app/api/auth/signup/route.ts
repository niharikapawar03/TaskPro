import { type NextRequest, NextResponse } from "next/server"
import { userExists, addUser } from "@/lib/auth-store"

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json()
    console.log("[v0] Signup attempt:", { email, name })

    if (!email || !password || !name) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (userExists(email)) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 })
    }

    const user = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
    }

    addUser(email, user)
    console.log("[v0] User created:", email)

    const token = Buffer.from(JSON.stringify({ id: user.id, email: user.email })).toString("base64")

    return NextResponse.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    })
  } catch (error) {
    console.error("[v0] Signup error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
