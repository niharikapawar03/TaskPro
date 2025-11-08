"use client"

import { Card } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const taskData = [
  { date: "Mon", completed: 4, inProgress: 3, todo: 5 },
  { date: "Tue", completed: 6, inProgress: 2, todo: 4 },
  { date: "Wed", completed: 5, inProgress: 4, todo: 3 },
  { date: "Thu", completed: 8, inProgress: 2, todo: 2 },
  { date: "Fri", completed: 7, inProgress: 3, todo: 3 },
  { date: "Sat", completed: 9, inProgress: 1, todo: 1 },
  { date: "Sun", completed: 6, inProgress: 2, todo: 4 },
]

const priorityData = [
  { name: "High", value: 12, color: "#ef4444" },
  { name: "Medium", value: 18, color: "#f59e0b" },
  { name: "Low", value: 15, color: "#3b82f6" },
]

const teamData = [
  { name: "Alex", tasks: 8, completed: 6 },
  { name: "Sarah", tasks: 10, completed: 8 },
  { name: "Mike", tasks: 7, completed: 5 },
  { name: "Emma", tasks: 9, completed: 7 },
]

const stats = [
  { label: "Total Tasks", value: "45", color: "text-primary" },
  { label: "Completed", value: "32", color: "text-green-600 dark:text-green-400" },
  { label: "In Progress", value: "8", color: "text-blue-600 dark:text-blue-400" },
  { label: "Team Members", value: "4", color: "text-purple-600 dark:text-purple-400" },
]

export function AnalyticsDashboard() {
  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Analytics & Reports</h1>
        <select className="px-4 py-2 rounded-lg border border-border/50 bg-card text-foreground">
          <option>This Week</option>
          <option>This Month</option>
          <option>Last 3 Months</option>
          <option>This Year</option>
        </select>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-6 border border-border/50">
            <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Tasks Chart */}
        <Card className="p-6 border border-border/50">
          <h2 className="text-lg font-semibold text-foreground mb-4">Weekly Task Progress</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={taskData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="todo" fill="var(--color-chart-2)" />
              <Bar dataKey="inProgress" fill="var(--color-chart-1)" />
              <Bar dataKey="completed" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Priority Distribution */}
        <Card className="p-6 border border-border/50">
          <h2 className="text-lg font-semibold text-foreground mb-4">Tasks by Priority</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={priorityData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Completion Rate */}
        <Card className="p-6 border border-border/50 lg:col-span-2">
          <h2 className="text-lg font-semibold text-foreground mb-4">Team Completion Rate</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={teamData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="completed"
                stroke="var(--color-chart-1)"
                strokeWidth={2}
                dot={{ fill: "var(--color-primary)" }}
              />
              <Line
                type="monotone"
                dataKey="tasks"
                stroke="var(--color-muted-foreground)"
                strokeWidth={2}
                dot={{ fill: "var(--color-muted)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6 border border-border/50">
        <h2 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {[
            { user: "Alex Johnson", action: "completed", task: "API Integration", time: "2 hours ago" },
            { user: "Sarah Chen", action: "started", task: "Database Migration", time: "4 hours ago" },
            { user: "Mike Davis", action: "completed", task: "UI Components", time: "1 day ago" },
            { user: "Emma Wilson", action: "commented on", task: "Documentation", time: "2 days ago" },
          ].map((activity, idx) => (
            <div key={idx} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
              <div>
                <p className="text-sm font-medium text-foreground">
                  <span className="text-primary">{activity.user}</span> {activity.action}{" "}
                  <span className="text-primary">"{activity.task}"</span>
                </p>
              </div>
              <span className="text-xs text-muted-foreground">{activity.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
