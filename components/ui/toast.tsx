"use client"

import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from "lucide-react"
import { useState } from "react"

interface ToastProps {
  type: "success" | "error" | "info" | "warning"
  message: string
}

export function Toast({ type, message }: ToastProps) {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  const styles = {
    success:
      "bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-200 border-green-200 dark:border-green-800",
    error: "bg-red-50 dark:bg-red-900/30 text-red-800 dark:text-red-200 border-red-200 dark:border-red-800",
    info: "bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 border-blue-200 dark:border-blue-800",
    warning:
      "bg-yellow-50 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 border-yellow-200 dark:border-yellow-800",
  }

  const icons = {
    success: <CheckCircle className="w-5 h-5" />,
    error: <AlertCircle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />,
    warning: <AlertTriangle className="w-5 h-5" />,
  }

  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-lg border ${styles[type]} animate-in fade-in slide-in-from-bottom`}
    >
      {icons[type]}
      <p className="flex-1 text-sm font-medium">{message}</p>
      <button onClick={() => setVisible(false)} className="flex-shrink-0 ml-2 hover:opacity-70">
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
