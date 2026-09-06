import { useEffect, useState } from 'react'

interface TerminalLine {
  command: string
  output: string
}

const lines: TerminalLine[] = [
  { command: 'whoami', output: 'hamza' },
  { command: 'focus', output: 'cybersecurity' },
  { command: 'current_target', output: 'bug bounty' },
]

export function TerminalCard() {
  const [cursorLine, setCursorLine] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCursorLine((prev) => {
        if (prev >= lines.length) {
          clearInterval(interval)
          return prev
        }
        return prev + 1
      })
    }, 900)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="glass-card w-full overflow-hidden rounded-xl shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-line bg-bg/60 px-4 py-3">
        <span className="size-2.5 rounded-full bg-red-400/70" />
        <span className="size-2.5 rounded-full bg-yellow-400/70" />
        <span className="size-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-2 font-mono text-xs text-muted">hamza@sec:~</span>
      </div>
      <div className="px-5 py-5 font-mono text-sm leading-relaxed">
        {lines.slice(0, cursorLine).map((line) => (
          <div key={line.command} className="mb-2">
            <p className="text-text">
              <span className="text-emerald-400">$ </span>
              {line.command}
            </p>
            <p className="text-text-dim">{line.output}</p>
          </div>
        ))}
        <div className="flex items-center gap-1">
          <span className="text-emerald-400">$</span>
          <span className="inline-block h-4 w-2 animate-[blink_1.1s_step-end_infinite] bg-emerald-400" />
        </div>
      </div>
    </div>
  )
}