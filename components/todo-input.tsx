"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface TodoInputProps {
  onAdd: (text: string) => void
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setValue("")
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="What needs to be done?"
        className="h-11 flex-1 bg-secondary/50 text-foreground placeholder:text-muted-foreground"
        aria-label="New task"
      />
      <Button
        type="submit"
        size="lg"
        className="h-11 shrink-0"
        disabled={!value.trim()}
      >
        <Plus className="size-4" />
        <span className="hidden sm:inline">Add Task</span>
      </Button>
    </form>
  )
}
