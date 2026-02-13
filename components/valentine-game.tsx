"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Celebration } from "./celebration"
import { FleeButton } from "./flee-button"
import { TimerBar } from "./timer-bar"

const TOTAL_SECONDS = 30

export function ValentineGame() {
  const [accepted, setAccepted] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [showHint, setShowHint] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const handleAccept = useCallback(() => {
    setAccepted(true)
    if (intervalRef.current) clearInterval(intervalRef.current)
  }, [])

  useEffect(() => {
    if (accepted) return

    intervalRef.current = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= TOTAL_SECONDS) {
          clearInterval(intervalRef.current!)
          setAccepted(true)
          return TOTAL_SECONDS
        }
        return prev + 1
      })
    }, 1000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [accepted])

  useEffect(() => {
    if (elapsed >= 15 && !accepted) {
      setShowHint(true)
    }
  }, [elapsed, accepted])

  const progress = (elapsed / TOTAL_SECONDS) * 100

  if (accepted) {
    return <Celebration />
  }

  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center gap-10 overflow-hidden bg-background px-6 py-12">
      {/* Floating decorative hearts */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {["❤️", "💕", "💗", "🩷", "💖"].map((h, i) => (
          <span
            key={i}
            className="absolute animate-float text-2xl opacity-20 md:text-4xl"
            style={{
              left: `${10 + i * 20}%`,
              top: `${15 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${3 + i * 0.5}s`,
            }}
          >
            {h}
          </span>
        ))}
      </div>

      {/* Main question area */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        <span
          className="animate-pulse-soft text-6xl md:text-8xl"
          role="img"
          aria-label="coeur"
        >
          {"💝"}
        </span>

        <h1 className="text-balance text-center font-serif text-3xl font-bold text-foreground md:text-5xl lg:text-6xl">
          {"Est-ce que tu veux etre ma Valentine ?"}
        </h1>

        <p className="text-center text-lg text-muted-foreground">
          {"Choisis bien... ou pas 😏"}
        </p>
      </div>

      {/* Buttons */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-6">
        <button
          onClick={handleAccept}
          className="animate-pulse-soft rounded-lg bg-primary px-10 py-4 text-xl font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/30 active:scale-95"
        >
          {"Oui ! ❤️"}
        </button>

        <FleeButton onGiveUp={handleAccept} />
      </div>

      {/* Subtle timer */}
      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-2">
        <TimerBar progress={progress} />
        {showHint && (
          <p className="animate-scale-in text-sm text-muted-foreground/60">
            {"Le silence est aussi une reponse... ⏳"}
          </p>
        )}
      </div>
    </main>
  )
}
