"use client"

import { useCallback, useRef, useState } from "react"

interface FleeButtonProps {
  onGiveUp?: () => void
}

export function FleeButton({ onGiveUp }: FleeButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [hasEscaped, setHasEscaped] = useState(false)
  const [escapeCount, setEscapeCount] = useState(0)

  const MESSAGES = [
    "Non",
    "T'es sure ?",
    "Vraiment ?",
    "Penses-y encore...",
    "Non non non !",
    "Mauvais choix !",
    "Essaie encore 😏",
    "Impossible !",
    "Jamais !",
    "Haha non !",
  ]

  const flee = useCallback(() => {
    if (!buttonRef.current) return

    const viewportW = window.innerWidth
    const viewportH = window.innerHeight
    const btnRect = buttonRef.current.getBoundingClientRect()

    const maxX = viewportW - btnRect.width - 20
    const maxY = viewportH - btnRect.height - 20

    const newX = Math.random() * maxX - viewportW / 2 + btnRect.width / 2
    const newY = Math.random() * maxY - viewportH / 2 + btnRect.height / 2

    setPosition({ x: newX, y: newY })
    setHasEscaped(true)
    setEscapeCount((c) => c + 1)
  }, [])

  const currentMessage = MESSAGES[Math.min(escapeCount, MESSAGES.length - 1)]

  return (
    <button
      ref={buttonRef}
      onMouseEnter={flee}
      onTouchStart={(e) => {
        e.preventDefault()
        flee()
        if (escapeCount > 5 && onGiveUp) {
          onGiveUp()
        }
      }}
      onClick={() => {
        flee()
      }}
      className="rounded-lg border-2 border-muted-foreground/20 bg-secondary px-8 py-4 text-lg font-semibold text-muted-foreground transition-all duration-150 hover:bg-secondary/80"
      style={{
        position: hasEscaped ? "fixed" : "relative",
        transform: hasEscaped
          ? `translate(${position.x}px, ${position.y}px)`
          : "none",
        transition: "transform 0.15s ease-out",
        zIndex: 50,
      }}
    >
      {currentMessage}
    </button>
  )
}
