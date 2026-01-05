'use client'

import { useEffect, useRef } from 'react'

interface BackgroundBoxesProps {
  className?: string
}

export default function BackgroundBoxes({ className = '' }: BackgroundBoxesProps) {
  const canvasRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const container = canvasRef.current
    const numberOfBoxes = 20

    // Clear existing boxes
    container.innerHTML = ''

    for (let i = 0; i < numberOfBoxes; i++) {
      const box = document.createElement('div')
      box.className = 'background-box'

      // Random size between 50px and 150px
      const size = Math.random() * 100 + 50

      // Random position
      const top = Math.random() * 100
      const left = Math.random() * 100

      // Random animation duration between 15s and 30s
      const duration = Math.random() * 15 + 15

      // Random delay
      const delay = Math.random() * 5

      // Random opacity
      const opacity = Math.random() * 0.1 + 0.05

      box.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        top: ${top}%;
        left: ${left}%;
        background: linear-gradient(135deg, rgba(0, 139, 156, ${opacity}), rgba(26, 187, 201, ${opacity}));
        border: 1px solid rgba(0, 139, 156, ${opacity * 2});
        border-radius: 8px;
        animation: float ${duration}s ease-in-out ${delay}s infinite;
        pointer-events: none;
      `

      container.appendChild(box)
    }
  }, [])

  return (
    <>
      <div
        ref={canvasRef}
        className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      />
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(20px, -20px) rotate(5deg);
          }
          50% {
            transform: translate(-10px, -40px) rotate(-5deg);
          }
          75% {
            transform: translate(-30px, -20px) rotate(3deg);
          }
        }
      `}</style>
    </>
  )
}
