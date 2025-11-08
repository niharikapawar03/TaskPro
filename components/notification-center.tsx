"use client"

import type { Notification } from "./notifications-provider"

interface NotificationCenterProps {
  notifications: Notification[]
  onRemove: (id: string) => void
}

const notificationStyles = {
  success: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-300 dark:border-green-700",
  error: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-300 dark:border-red-700",
  info: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border-blue-300 dark:border-blue-700",
  warning:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-300 dark:border-yellow-700",
}

export function NotificationCenter({ notifications, onRemove }: NotificationCenterProps) {
  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-md space-y-2">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`p-4 rounded-lg border animate-in fade-in slide-in-from-right-4 duration-300 ${
            notificationStyles[notification.type]
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <h3 className="font-medium">{notification.title}</h3>
              {notification.message && <p className="text-sm opacity-90 mt-1">{notification.message}</p>}
            </div>
            <button
              onClick={() => onRemove(notification.id)}
              className="flex-shrink-0 text-lg opacity-70 hover:opacity-100 transition-opacity"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
