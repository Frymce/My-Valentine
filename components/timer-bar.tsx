"use client"

interface TimerBarProps {
  progress: number
}

export function TimerBar({ progress }: TimerBarProps) {
  return (
    <div className="w-full max-w-md overflow-hidden rounded-full bg-secondary">
      <div
        className="h-1.5 rounded-full bg-primary/40 transition-all duration-1000 ease-linear"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
