"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface TeamMember {
  id: string
  name: string
  email: string
  role: "admin" | "manager" | "member"
  joinedDate: string
  status: "active" | "inactive"
}

export function TeamManagement() {
  const [members, setMembers] = useState<TeamMember[]>([
    {
      id: "1",
      name: "Alex Johnson",
      email: "alex@example.com",
      role: "admin",
      joinedDate: "2024-01-15",
      status: "active",
    },
    {
      id: "2",
      name: "Sarah Chen",
      email: "sarah@example.com",
      role: "manager",
      joinedDate: "2024-02-20",
      status: "active",
    },
    {
      id: "3",
      name: "Mike Davis",
      email: "mike@example.com",
      role: "member",
      joinedDate: "2024-03-10",
      status: "active",
    },
    {
      id: "4",
      name: "Emma Wilson",
      email: "emma@example.com",
      role: "member",
      joinedDate: "2024-03-25",
      status: "inactive",
    },
  ])

  const [showInvite, setShowInvite] = useState(false)
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteRole, setInviteRole] = useState<"member" | "manager">("member")

  const handleInvite = () => {
    if (!inviteEmail.trim()) return

    const newMember: TeamMember = {
      id: Math.random().toString(36).substr(2, 9),
      name: inviteEmail.split("@")[0],
      email: inviteEmail,
      role: inviteRole,
      joinedDate: new Date().toISOString().split("T")[0],
      status: "active",
    }

    setMembers([...members, newMember])
    setInviteEmail("")
    setShowInvite(false)
  }

  const handleRemove = (memberId: string) => {
    setMembers(members.filter((m) => m.id !== memberId))
  }

  const handleRoleChange = (memberId: string, newRole: TeamMember["role"]) => {
    setMembers(members.map((m) => (m.id === memberId ? { ...m, role: newRole } : m)))
  }

  const getRoleBadgeColor = (role: TeamMember["role"]) => {
    switch (role) {
      case "admin":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "manager":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Team Management</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {members.filter((m) => m.status === "active").length} active members
          </p>
        </div>
        <Button
          onClick={() => setShowInvite(!showInvite)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          {showInvite ? "Cancel" : "Invite Member"}
        </Button>
      </div>

      {showInvite && (
        <Card className="p-6 border border-border/50 bg-card/50">
          <h2 className="text-lg font-semibold text-foreground mb-4">Invite New Member</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="colleague@example.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleInvite()}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <select
                id="role"
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value as "member" | "manager")}
                className="w-full px-3 py-2 rounded-lg border border-border/50 bg-card text-foreground"
              >
                <option value="member">Member</option>
                <option value="manager">Manager</option>
              </select>
            </div>
            <Button onClick={handleInvite} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Send Invite
            </Button>
          </div>
        </Card>
      )}

      <Card className="p-6 border border-border/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Email</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Role</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Joined</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.id} className="border-b border-border/30 hover:bg-primary/5 transition-colors">
                  <td className="py-3 px-4 text-foreground font-medium">{member.name}</td>
                  <td className="py-3 px-4 text-muted-foreground text-sm">{member.email}</td>
                  <td className="py-3 px-4">
                    <select
                      value={member.role}
                      onChange={(e) => handleRoleChange(member.id, e.target.value as TeamMember["role"])}
                      className={`px-2 py-1 rounded text-xs font-medium ${getRoleBadgeColor(member.role)} border-0 cursor-pointer`}
                    >
                      <option value="member">Member</option>
                      <option value="manager">Manager</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{member.joinedDate}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        member.status === "active"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
                      }`}
                    >
                      {member.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemove(member.id)}
                      className="text-destructive hover:bg-destructive/10 h-8"
                    >
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
