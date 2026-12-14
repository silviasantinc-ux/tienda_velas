'use client'

import { useEffect, useRef } from 'react'

interface Props {
  width?: number
  height?: number
  n?: number
  amp?: number
  gap?: number
  waves?: number
  ph?: number
  color?: string
  strokeWidth?: number
  opacity?: number
  className?: string
}

export default function FlameLines({
  width = 180,
  height = 1160,
  n = 3,
  amp = 38,
  gap = 22,
  waves = 1.25,
  ph = 0,
  color = '#FB8466',
  strokeWidth = 2.4,
  opacity = 0.35,
  className = '',
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return

    const NS = 'http://www.w3.org/2000/svg'
    const N = 48
    const paths: SVGPathElement[] = Array.from({ length: n }, (_, j) => {
      const p = document.createElementNS(NS, 'path') as SVGPathElement
      p.setAttribute('fill', 'none')
      p.setAttribute('stroke', color)
      p.setAttribute('stroke-width', String(strokeWidth))
      p.setAttribute('stroke-linecap', 'round')
      p.setAttribute('opacity', String(opacity))
      svg.appendChild(p)
      return p
    })

    function draw(t: number) {
      for (let j = 0; j < n; j++) {
        let d = ''
        for (let k = 0; k <= N; k++) {
          const u = k / N
          const y = height - u * height
          const off = (j - (n - 1) / 2) * gap * (1 - 0.3 * u)
          const x = width / 2 + off + amp * (0.7 + 0.3 * u) * Math.sin(2 * Math.PI * waves * u - t + ph + j * 0.22)
          d += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)
        }
        paths[j].setAttribute('d', d)
      }
    }

    let startTs: number | null = null
    let raf: number

    function animate(ts: number) {
      if (!startTs) startTs = ts
      const t = ((ts - startTs) / 1000) * (2 * Math.PI / 7.5)
      draw(t)
      raf = requestAnimationFrame(animate)
    }

    raf = requestAnimationFrame(animate)
    return () => {
      cancelAnimationFrame(raf)
      paths.forEach(p => p.remove())
    }
  }, [n, amp, gap, waves, ph, color, strokeWidth, opacity, width, height])

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      className={`overflow-visible pointer-events-none ${className}`}
    />
  )
}
