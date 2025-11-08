"use client"

import { useState } from "react"
import { AuthForm } from "@/components/auth-form"

export default function Home() {
  const [isSignUp, setIsSignUp] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-card dark:from-background dark:to-card flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2 text-balance">TaskPro</h1>
          <p className="text-muted-foreground text-balance">Manage your team's tasks with ease</p>
        </div>
        <AuthForm isSignUp={isSignUp} onToggleMode={() => setIsSignUp(!isSignUp)} />
      </div>
    </div>
  )
}
