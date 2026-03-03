"use client"

import { useState, useRef, useEffect } from "react"
import { Pencil, Trash2, Check, X } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export interface Todo {
  id: string
  text: string
  completed: boolean
}

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onUpdate: (id: string, text: string) => void
  onDelete: (id: string) => void
}

export function TodoItem({ todo, onToggle, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.text)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  function handleSave() {
    const trimmed = editValue.trim()
    if (!trimmed) return
    onUpdate(todo.id, trimmed)
    setIsEditing(false)
  }

  function handleCancel() {
    setEditValue(todo.text)
    setIsEditing(false)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleSave()
    if (e.key === "Escape") handleCancel()
  }

  return (
    <div
      className={`group flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 transition-all hover:border-primary/30 ${
        todo.completed ? "opacity-60" : ""
      }`}
    >
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        aria-label={`Mark "${todo.text}" as ${todo.completed ? "incomplete" : "complete"}`}
      />

      {isEditing ? (
        <div className="flex flex-1 items-center gap-2">
          <Input
            ref={inputRef}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="h-8 flex-1 bg-secondary/50 text-foreground"
            aria-label="Edit task"
          />
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={handleSave}
            disabled={!editValue.trim()}
            aria-label="Save edit"
          >
            <Check className="size-4 text-primary" />
          </Button>
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={handleCancel}
            aria-label="Cancel edit"
          >
            <X className="size-4 text-muted-foreground" />
          </Button>
        </div>
      ) : (
        <>
          <span
            className={`flex-1 text-sm text-foreground ${
              todo.completed ? "line-through text-muted-foreground" : ""
            }`}
          >
            {todo.text}
          </span>
          <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
            <Button
              size="icon-sm"
              variant="ghost"
              onClick={() => setIsEditing(true)}
              aria-label={`Edit "${todo.text}"`}
            >
              <Pencil className="size-3.5 text-muted-foreground" />
            </Button>
            <Button
              size="icon-sm"
              variant="ghost"
              onClick={() => onDelete(todo.id)}
              aria-label={`Delete "${todo.text}"`}
            >
              <Trash2 className="size-3.5 text-destructive" />
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
