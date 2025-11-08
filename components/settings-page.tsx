"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface UserSettings {
  name: string
  email: string
  timezone: string
  language: string
  notifications: {
    email: boolean
    push: boolean
    weekly: boolean
  }
}

export function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings>({
    name: "John Doe",
    email: "john@example.com",
    timezone: "UTC",
    language: "English",
    notifications: {
      email: true,
      push: true,
      weekly: false,
    },
  })

  const [saved, setSaved] = useState(false)

  const handleChange = (field: string, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [field]: value,
    }))
    setSaved(false)
  }

  const handleNotificationChange = (field: keyof UserSettings["notifications"]) => {
    setSettings((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: !prev.notifications[field],
      },
    }))
    setSaved(false)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your account and preferences</p>
      </div>

      {saved && (
        <div className="p-4 bg-green-100 border border-green-300 rounded-lg text-green-800 dark:bg-green-900 dark:border-green-700 dark:text-green-200">
          Settings saved successfully!
        </div>
      )}

      {/* Account Settings */}
      <Card className="p-6 border border-border/50">
        <h2 className="text-lg font-semibold text-foreground mb-4">Account Settings</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={settings.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="bg-card border-border/50"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={settings.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className="bg-card border-border/50"
            />
          </div>
        </div>
      </Card>

      {/* Preferences */}
      <Card className="p-6 border border-border/50">
        <h2 className="text-lg font-semibold text-foreground mb-4">Preferences</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="timezone">Timezone</Label>
            <select
              id="timezone"
              value={settings.timezone}
              onChange={(e) => handleChange("timezone", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border/50 bg-card text-foreground"
            >
              <option>UTC</option>
              <option>EST</option>
              <option>CST</option>
              <option>MST</option>
              <option>PST</option>
              <option>GMT</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="language">Language</Label>
            <select
              id="language"
              value={settings.language}
              onChange={(e) => handleChange("language", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border/50 bg-card text-foreground"
            >
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
              <option>Chinese</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card className="p-6 border border-border/50">
        <h2 className="text-lg font-semibold text-foreground mb-4">Notifications</h2>
        <div className="space-y-4">
          {[
            { key: "email", label: "Email Notifications", desc: "Receive updates via email" },
            { key: "push", label: "Push Notifications", desc: "Receive browser notifications" },
            { key: "weekly", label: "Weekly Digest", desc: "Receive weekly summary emails" },
          ].map((option) => (
            <div
              key={option.key}
              className="flex items-center justify-between p-3 rounded-lg border border-border/30 hover:bg-primary/5 transition-colors"
            >
              <div>
                <p className="font-medium text-foreground">{option.label}</p>
                <p className="text-sm text-muted-foreground">{option.desc}</p>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications[option.key as keyof UserSettings["notifications"]]}
                onChange={() => handleNotificationChange(option.key as keyof UserSettings["notifications"])}
                className="w-5 h-5 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="p-6 border border-destructive/30 bg-destructive/5">
        <h2 className="text-lg font-semibold text-destructive mb-4">Danger Zone</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-foreground">Delete Account</p>
            <p className="text-sm text-muted-foreground">Permanently delete your account and all data</p>
          </div>
          <Button
            variant="outline"
            className="text-destructive border-destructive/30 hover:bg-destructive/10 bg-transparent"
          >
            Delete Account
          </Button>
        </div>
      </Card>

      <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-primary-foreground">
        Save Changes
      </Button>
    </div>
  )
}
