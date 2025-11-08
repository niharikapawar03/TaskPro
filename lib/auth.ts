import jwt from "jsonwebtoken"

export function generateToken(userId: string, email: string) {
  return jwt.sign({ id: userId, email }, process.env.JWT_SECRET || "dev-secret", { expiresIn: "7d" })
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, process.env.JWT_SECRET || "dev-secret")
  } catch (error) {
    return null
  }
}

export function extractToken(authHeader?: string) {
  if (!authHeader) return null
  const parts = authHeader.split(" ")
  if (parts.length !== 2 || parts[0] !== "Bearer") return null
  return parts[1]
}
