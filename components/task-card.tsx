"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface TaskCardProps {
  task: {
    id: string
    title: string
    description: string
    priority: "low" | "medium" | "high"
    dueDate?: string
  }
  onDragStart: () => void
  onDelete: () => void
}

const priorityColors = {
  low: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
}

export function TaskCard({ task, onDragStart, onDelete }: TaskCardProps) {
  return (
    <Card
      draggable
      onDragStart={onDragStart}
      className="p-3 bg-card hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing border border-border/50"
    >
      <h3 className="font-medium text-foreground text-sm mb-2 line-clamp-2">{task.title}</h3>
      {task.description && <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{task.description}</p>}
      <div className="flex items-center justify-between gap-2">
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
        {task.dueDate && <span className="text-xs text-muted-foreground">{task.dueDate}</span>}
        <Button
          variant="ghost"
          size="sm"
          onClick={onDelete}
          className="h-6 w-6 p-0 text-destructive hover:bg-destructive/10"
        >
          ×
        </Button>
      </div>
    </Card>
  )
}
