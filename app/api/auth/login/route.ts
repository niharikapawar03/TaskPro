import { type NextRequest, NextResponse } from "next/server"
import { getUser } from "@/lib/auth-store"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()
    console.log("[v0] Login attempt:", email)

    if (!email || !password) {
      return NextResponse.json({ error: "Missing email or password" }, { status: 400 })
    }

    const user = getUser(email)
    if (!user) {
      console.log("[v0] User not found:", email)
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    if (user.password !== password) {
      console.log("[v0] Password mismatch for:", email)
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const token = Buffer.from(JSON.stringify({ id: user.id, email: user.email })).toString("base64")

    console.log("[v0] Login successful:", email)
    return NextResponse.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    })
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
