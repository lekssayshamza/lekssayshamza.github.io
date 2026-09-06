import { useEffect, useState } from 'react'

export function PageLoader() {
  const [hidden, setHidden] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true))
    const timer = window.setTimeout(() => {
      setHidden(true)
      document.body.style.overflow = ''
    }, 700)
    document.body.style.overflow = 'hidden'

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-bg transition-opacity duration-500 ${
        hidden ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-center">
        <p
          className={`font-mono text-sm text-primary transition-opacity duration-500 ${
            mounted ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="text-text">$</span> loading portfolio...
        </p>
        <div className="mt-4 h-px w-48 overflow-hidden rounded bg-line">
          <div className="h-full w-1/3 animate-[slide_1.1s_ease-in-out_infinite] bg-primary" />
        </div>
      </div>
    </div>
  )
}