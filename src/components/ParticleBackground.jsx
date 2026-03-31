import { useEffect, useRef } from 'react'

export default function ParticleBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Particle config
    const PARTICLE_COUNT = 90
    const MAX_DIST = 120

    class Particle {
      constructor() {
        this.reset()
      }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.vx = (Math.random() - 0.5) * 0.4
        this.vy = (Math.random() - 0.5) * 0.4
        this.radius = Math.random() * 1.5 + 0.5
        // Color: cyan or purple
        const hue = Math.random() > 0.5 ? 195 : 270
        this.hue = hue + (Math.random() - 0.5) * 30
        this.alpha = Math.random() * 0.6 + 0.2
        this.pulseSpeed = Math.random() * 0.02 + 0.005
        this.pulsePhase = Math.random() * Math.PI * 2
      }
      update(t) {
        this.x += this.vx
        this.y += this.vy
        this.pulsePhase += this.pulseSpeed
        if (this.x < -10) this.x = canvas.width + 10
        if (this.x > canvas.width + 10) this.x = -10
        if (this.y < -10) this.y = canvas.height + 10
        if (this.y > canvas.height + 10) this.y = -10
      }
      draw() {
        const pulse = Math.sin(this.pulsePhase) * 0.3 + 0.7
        const alpha = this.alpha * pulse
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${this.hue}, 100%, 70%, ${alpha})`
        ctx.shadowBlur = 6
        ctx.shadowColor = `hsla(${this.hue}, 100%, 70%, 0.5)`
        ctx.fill()
        ctx.shadowBlur = 0
      }
    }

    const particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle())

    // Mouse tracking for interactive effect
    let mouse = { x: -9999, y: -9999 }
    const onMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    window.addEventListener('mousemove', onMouseMove)

    let t = 0
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach(p => p.update(t))

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.15
            const avgHue = (particles[i].hue + particles[j].hue) / 2
            ctx.beginPath()
            ctx.strokeStyle = `hsla(${avgHue}, 100%, 70%, ${alpha})`
            ctx.lineWidth = 0.5
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }

        // Mouse repulsion
        const mdx = particles[i].x - mouse.x
        const mdy = particles[i].y - mouse.y
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy)
        if (mdist < 100) {
          const alpha = (1 - mdist / 100) * 0.4
          ctx.beginPath()
          ctx.strokeStyle = `hsla(${particles[i].hue}, 100%, 80%, ${alpha})`
          ctx.lineWidth = 0.8
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.stroke()
        }
      }

      particles.forEach(p => p.draw())

      t++
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
