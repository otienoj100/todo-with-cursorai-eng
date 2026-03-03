"use client"

import { useState, useCallback } from "react"
import { TodoHeader } from "@/components/todo-header"
import { TodoFooter } from "@/components/todo-footer"
import { TodoInput } from "@/components/todo-input"
import { TodoList } from "@/components/todo-list"
import type { Todo } from "@/components/todo-item"

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all")

  const addTodo = useCallback((text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    }
    setTodos((prev) => [newTodo, ...prev])
  }, [])

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }, [])

  const updateTodo = useCallback((id: string, text: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text } : t))
    )
  }, [])

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.completed))
  }, [])

  const completedCount = todos.filter((t) => t.completed).length

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed
    if (filter === "completed") return t.completed
    return true
  })

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <TodoHeader totalTasks={todos.length} completedTasks={completedCount} />

      <main className="flex flex-1 flex-col">
        <div className="mx-auto w-full max-w-2xl flex-1 px-6 py-8">
          <div className="flex flex-col gap-6">
            <TodoInput onAdd={addTodo} />
            <TodoList
              todos={filteredTodos}
              onToggle={toggleTodo}
              onUpdate={updateTodo}
              onDelete={deleteTodo}
            />
          </div>
        </div>
      </main>

      <TodoFooter
        totalTasks={todos.length}
        completedTasks={completedCount}
        filter={filter}
        onFilterChange={setFilter}
        onClearCompleted={clearCompleted}
      />
    </div>
  )
}
