import { CheckCircle2 } from "lucide-react"

interface TodoHeaderProps {
  totalTasks: number
  completedTasks: number
}

export function TodoHeader({ totalTasks, completedTasks }: TodoHeaderProps) {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="size-7 text-primary" />
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            Taskflow
          </h1>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>
            {completedTasks}
            <span className="text-foreground/40">{" / "}</span>
            {totalTasks} done
          </span>
          {totalTasks > 0 && (
            <div className="h-2 w-24 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{
                  width: `${totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0}%`,
                }}
              />
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
