"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { TeamManagement } from "@/components/team-management"

export default function TeamPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userData = localStorage.getItem("user")

    if (!token) {
      router.push("/")
      return
    }

    setUser(userData ? JSON.parse(userData) : null)
    setLoading(false)
  }, [router])

  if (loading) return <div>Loading...</div>

  return (
    <DashboardLayout user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Team</h1>
          <p className="text-muted-foreground">Manage team members</p>
        </div>
        <TeamManagement />
      </div>
    </DashboardLayout>
  )
}
