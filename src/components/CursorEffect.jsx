import { useEffect, useRef } from "react"

export default function CursorEffect() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return
    const dot = dotRef.current
    const ring = ringRef.current
    const glow = glowRef.current
    let ringX = window.innerWidth / 2
    let ringY = window.innerHeight / 2
    let targetX = ringX
    let targetY = ringY
    let frame

    let isLooping = false

    const render = () => {
      const dx = targetX - ringX
      const dy = targetY - ringY
      ringX += dx * 0.18
      ringY += dy * 0.18
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        frame = requestAnimationFrame(render)
      } else {
        isLooping = false
      }
    }

    const startLoop = () => {
      if (!isLooping) {
        isLooping = true
        frame = requestAnimationFrame(render)
      }
    }

    const move = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
      glow.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
      startLoop()
    }

    const onPointerOver = (event) => {
      const interactive = Boolean(
        event.target.closest("a, button, input, textarea, [data-cursor]"),
      )
      ring.classList.toggle("cursor-active", interactive)
      dot.classList.toggle("cursor-active", interactive)
    }

    window.addEventListener("pointermove", move, { passive: true })
    document.addEventListener("pointerover", onPointerOver, { passive: true })
    startLoop()

    return () => {
      window.removeEventListener("pointermove", move)
      document.removeEventListener("pointerover", onPointerOver)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
      <div className="cursor-glow" ref={glowRef} />
    </>
  )
}
