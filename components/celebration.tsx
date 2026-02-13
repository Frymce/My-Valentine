"use client"

import { HeartsRain } from "./hearts-rain"

export function Celebration() {
  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-background/95 backdrop-blur-sm">
      <HeartsRain />
      <div className="relative z-50 flex flex-col items-center gap-6 px-6 text-center">
        <span
          className="animate-scale-in text-7xl md:text-9xl"
          role="img"
          aria-label="coeur"
        >
          {"💖"}
        </span>

        <h1
          className="animate-scale-in font-serif text-4xl font-bold text-primary md:text-6xl"
          style={{ animationDelay: "0.3s", animationFillMode: "both" }}
        >
          {"Je savais que tu dirais oui"}
        </h1>

        <p
          className="animate-scale-in text-xl text-muted-foreground md:text-2xl"
          style={{ animationDelay: "0.6s", animationFillMode: "both" }}
        >
          {"Mon coeur est tout a toi..."}
        </p>

        <div
          className="animate-scale-in mt-4 flex gap-3 text-4xl"
          style={{ animationDelay: "1s", animationFillMode: "both" }}
        >
          {["❤️", "🥰", "💕", "😘", "💗"].map((e, i) => (
            <span
              key={i}
              className="animate-float"
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              {e}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
