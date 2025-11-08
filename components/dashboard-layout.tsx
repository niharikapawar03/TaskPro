"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { KanbanBoard } from "./kanban-board"
import { AnalyticsDashboard } from "./analytics-dashboard"
import { TeamManagement } from "./team-management"
import { SettingsPage } from "./settings-page"

interface DashboardLayoutProps {
  user: {
    id: string
    name: string
    email: string
  }
}

export function DashboardLayout({ user }: DashboardLayoutProps) {
  const [activeTab, setActiveTab] = useState("board")
  const [hasUpdates, setHasUpdates] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setHasUpdates(true)
        setTimeout(() => setHasUpdates(false), 3000)
      }
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    window.location.href = "/"
  }

  const tabs = [
    { id: "board", label: "Kanban Board", icon: "📋" },
    { id: "analytics", label: "Analytics", icon: "📊" },
    { id: "team", label: "Team", icon: "👥" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ]

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 border-r border-border/50 bg-card p-6 flex flex-col">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-primary mb-2">TaskPro</h2>
          <p className="text-sm text-muted-foreground">Welcome, {user.name}</p>
        </div>

        <nav className="space-y-2 flex-1">
          {tabs.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center justify-between ${
                activeTab === item.id ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-primary/10"
              }`}
            >
              <span>
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </span>
              {item.id === "board" && hasUpdates && (
                <span className="h-2 w-2 bg-accent rounded-full animate-pulse"></span>
              )}
            </button>
          ))}
        </nav>

        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full text-destructive border-destructive/30 hover:bg-destructive/10 bg-transparent"
        >
          Logout
        </Button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {activeTab === "board" && <KanbanBoard />}
          {activeTab === "analytics" && <AnalyticsDashboard />}
          {activeTab === "team" && <TeamManagement />}
          {activeTab === "settings" && <SettingsPage />}
        </div>
      </div>
    </div>
  )
}
