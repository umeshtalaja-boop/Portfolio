import { useRef } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router"

export function Eyebrow({ children, light = false }) {
  return (
    <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <i />
      {children}
    </div>
  )
}

export function PageHeader({ number, eyebrow, title, copy }) {
  return (
    <header className="page-header shell">
      <div className="page-number">{number}</div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
      >
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        {copy && <p>{copy}</p>}
      </motion.div>
    </header>
  )
}

export function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.65, delay }}
    >
      {children}
    </motion.div>
  )
}

export function MagneticLink({ to, children, variant = "primary" }) {
  const reduceMotion = useReducedMotion()
  const rectRef = useRef(null)

  function enter(event) {
    if (reduceMotion) return
    rectRef.current = event.currentTarget.getBoundingClientRect()
  }

  function move(event) {
    if (reduceMotion) return
    if (!rectRef.current) {
      rectRef.current = event.currentTarget.getBoundingClientRect()
    }
    const rect = rectRef.current
    const dx = (event.clientX - rect.left - rect.width / 2) * 0.1
    const dy = (event.clientY - rect.top - rect.height / 2) * 0.1
    event.currentTarget.style.transform = `translate3d(${dx}px, ${dy}px, 0)`
  }

  function reset(event) {
    rectRef.current = null
    event.currentTarget.style.transform = ""
  }

  return (
    <Link
      className={`action action-${variant}`}
      to={to}
      onMouseEnter={enter}
      onMouseMove={move}
      onMouseLeave={reset}
      data-cursor="interactive"
    >
      <span>{children}</span>
      <ArrowUpRight size={16} />
    </Link>
  )
}

export function PhotoCredit({ children }) {
  return <span className="photo-credit">Photo · {children}</span>
}
