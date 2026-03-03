interface TodoFooterProps {
  totalTasks: number
  filter: "all" | "active" | "completed"
  onFilterChange: (filter: "all" | "active" | "completed") => void
  onClearCompleted: () => void
  completedTasks: number
}

export function TodoFooter({
  totalTasks,
  filter,
  onFilterChange,
  onClearCompleted,
  completedTasks,
}: TodoFooterProps) {
  const filters: Array<{ label: string; value: "all" | "active" | "completed" }> = [
    { label: "All", value: "all" },
    { label: "Active", value: "active" },
    { label: "Completed", value: "completed" },
  ]

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-6 py-4 sm:flex-row sm:justify-between">
        <p className="text-xs text-muted-foreground">
          {totalTasks === 0
            ? "No tasks yet. Add one above!"
            : `${totalTasks} task${totalTasks !== 1 ? "s" : ""} total`}
        </p>
        <div className="flex items-center gap-1">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => onFilterChange(f.value)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === f.value
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        {completedTasks > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-xs text-muted-foreground transition-colors hover:text-destructive"
          >
            Clear completed
          </button>
        )}
      </div>
    </footer>
  )
}
