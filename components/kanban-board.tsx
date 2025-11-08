"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TaskCard } from "./task-card"
import { useNotifications } from "./notifications-provider"

interface Task {
  id: string
  title: string
  description: string
  status: "todo" | "in-progress" | "done"
  priority: "low" | "medium" | "high"
  assignee?: string
  dueDate?: string
}

interface Column {
  id: string
  title: string
  color: string
}

export function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "Design homepage",
      description: "Create mockups for the new homepage",
      status: "todo",
      priority: "high",
      dueDate: "2025-01-15",
    },
    {
      id: "2",
      title: "Setup database",
      description: "Configure PostgreSQL and migrations",
      status: "in-progress",
      priority: "high",
      dueDate: "2025-01-10",
    },
    {
      id: "3",
      title: "Write documentation",
      description: "Document API endpoints",
      status: "todo",
      priority: "medium",
    },
    {
      id: "4",
      title: "Code review",
      description: "Review PRs from team",
      status: "done",
      priority: "medium",
    },
  ])

  const [newTask, setNewTask] = useState("")
  const [draggedTask, setDraggedTask] = useState<Task | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { addNotification } = useNotifications()

  useEffect(() => {
    const loadTasks = async () => {
      try {
        setIsLoading(true)
        const user = JSON.parse(localStorage.getItem("user") || "{}")
        const response = await fetch(`/api/tasks?userId=${user.id}`)
        if (response.ok) {
          const data = await response.json()
          if (data.length > 0) {
            setTasks(data)
          }
        }
      } catch (error) {
        console.error("Failed to load tasks:", error)
      } finally {
        setIsLoading(false)
      }
    }
    loadTasks()
  }, [])

  const columns: Column[] = [
    { id: "todo", title: "To Do", color: "bg-slate-100 dark:bg-slate-900" },
    { id: "in-progress", title: "In Progress", color: "bg-blue-100 dark:bg-blue-950" },
    { id: "done", title: "Done", color: "bg-green-100 dark:bg-green-950" },
  ]

  const handleAddTask = async (status: Task["status"]) => {
    if (!newTask.trim()) return

    setIsLoading(true)
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}")
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTask,
          description: "",
          priority: "medium",
          userId: user.id,
        }),
      })

      if (!response.ok) throw new Error("Failed to create task")

      const task = await response.json()
      task.status = status
      setTasks([...tasks, task])
      setNewTask("")
      addNotification({
        type: "success",
        title: "Task created",
        message: `"${newTask}" added to ${status}`,
      })
    } catch (error) {
      addNotification({
        type: "error",
        title: "Error",
        message: "Failed to create task",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDragStart = (task: Task) => {
    setDraggedTask(task)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = async (status: Task["status"]) => {
    if (!draggedTask) return

    const oldStatus = draggedTask.status
    setTasks(tasks.map((task) => (task.id === draggedTask.id ? { ...task, status } : task)))
    setDraggedTask(null)

    try {
      await fetch(`/api/tasks/${draggedTask.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      })

      addNotification({
        type: "info",
        title: "Task updated",
        message: `"${draggedTask.title}" moved to ${status}`,
      })
    } catch (error) {
      setTasks(tasks.map((task) => (task.id === draggedTask.id ? { ...task, status: oldStatus } : task)))
      addNotification({
        type: "error",
        title: "Error",
        message: "Failed to update task",
      })
    }
  }

  const handleDeleteTask = async (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId)
    const originalTasks = tasks
    setTasks(tasks.filter((t) => t.id !== taskId))

    try {
      await fetch(`/api/tasks/${taskId}`, {
        method: "DELETE",
      })

      addNotification({
        type: "warning",
        title: "Task deleted",
        message: `"${task?.title}" removed`,
      })
    } catch (error) {
      setTasks(originalTasks)
      addNotification({
        type: "error",
        title: "Error",
        message: "Failed to delete task",
      })
    }
  }

  return (
    <div className="w-full h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground mb-4">Kanban Board</h1>
        <div className="flex gap-2">
          <Input
            placeholder="Add a new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleAddTask("todo")}
            className="flex-1"
            disabled={isLoading}
          />
          <Button
            onClick={() => handleAddTask("todo")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
            disabled={isLoading}
          >
            {isLoading ? "Adding..." : "Add Task"}
          </Button>
        </div>
      </div>

      {isLoading && (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <span className="ml-2 text-muted-foreground">Loading tasks...</span>
        </div>
      )}

      {!isLoading && (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((column) => (
            <div
              key={column.id}
              className="flex-shrink-0 w-96"
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(column.id as Task["status"])}
            >
              <div className={`${column.color} rounded-lg p-4 min-h-96`}>
                <h2 className="font-semibold text-foreground mb-4">
                  {column.title}
                  <span className="ml-2 text-sm text-muted-foreground">
                    ({tasks.filter((t) => t.status === column.id).length})
                  </span>
                </h2>
                <div className="space-y-3">
                  {tasks
                    .filter((task) => task.status === column.id)
                    .map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onDragStart={() => handleDragStart(task)}
                        onDelete={() => handleDeleteTask(task.id)}
                      />
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
