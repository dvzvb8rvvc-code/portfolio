import React, { useEffect, useRef } from 'react'

/* 24-hour canvas scene: sky, sun/moon, city skyline, the tyre box + self-service wash.
   The hour (0..24) drives everything; the amber "24/7" sign never switches off. */

const SKY = [
  [0, '#060913', '#151b30'], [4.5, '#0c1024', '#2a2346'], [5.8, '#2b2350', '#b35a52'], [7, '#4f78b8', '#f6b27a'],
  [9, '#4a90d4', '#bfe0f4'], [15, '#468bd0', '#cfe6f4'], [17.5, '#5a6fb0', '#f3a065'], [19, '#2c2652', '#d0674a'],
  [20.5, '#11142a', '#3b2a4d'], [22, '#070a16', '#191f36'], [24, '#060913', '#151b30'],
]
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})` }
function skyAt(h) {
  for (let i = 0; i < SKY.length - 1; i++) {
    const [h0, t0, b0] = SKY[i], [h1, t1, b1] = SKY[i + 1]
    if (h >= h0 && h <= h1) { const t = (h - h0) / (h1 - h0); return [mix(t0, t1, t), mix(b0, b1, t)] }
  }
  return [SKY[0][1], SKY[0][2]]
}
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const rand = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(42)

export default function SkyScene({ hourRef, active = true }) {
  const cv = useRef(null)
  useEffect(() => {
    const c = cv.current, g = c.getContext('2d')
    let w = 0, H = 0, dpr = 1, raf, run = true
    const stars = Array.from({ length: 140 }, () => ({ x: rand(), y: rand() * 0.62, r: rand() * 1.3 + 0.3, p: rand() * 6.28 }))
    const city = []
    let x = 0
    while (x < 1.05) { const bw = 0.03 + rand() * 0.05; city.push({ x, w: bw, h: 0.08 + rand() * 0.2, win: Array.from({ length: 24 }, () => rand()) }); x += bw + 0.004 }
    const mist = Array.from({ length: 60 }, () => ({ x: rand(), y: rand(), s: 0.3 + rand() * 0.7 }))
    let carX = -0.3
    const resize = () => { const r = c.getBoundingClientRect(); dpr = Math.min(1.6, devicePixelRatio || 1); w = r.width; H = r.height; c.width = w * dpr; c.height = H * dpr }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(c)
    let shown = hourRef.current
    let last = performance.now()
    const draw = now => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      let target = hourRef.current, d = target - shown
      if (d > 12) d -= 24; if (d < -12) d += 24
      shown = (shown + d * Math.min(1, dt * 6) + 24) % 24
      const h = shown
      const sunT = (h - 6) / 12, day = clamp(Math.sin(sunT * Math.PI) * 2.2), night = 1 - clamp(Math.sin(sunT * Math.PI) * 4 + 0.15)
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      const hz = H * (w < 560 ? 0.5 : 0.56)
      const [top, bot] = skyAt(h)
      const sg = g.createLinearGradient(0, 0, 0, hz); sg.addColorStop(0, top); sg.addColorStop(1, bot)
      g.fillStyle = sg; g.fillRect(0, 0, w, hz + 1)
      // stars
      if (night > 0.02) stars.forEach(s => { g.globalAlpha = night * (0.5 + 0.5 * Math.sin(now / 700 + s.p)); g.fillStyle = '#fff'; g.beginPath(); g.arc(s.x * w, s.y * hz, s.r, 0, 6.29); g.fill() })
      g.globalAlpha = 1
      // sun
      if (sunT > -0.05 && sunT < 1.05) {
        const sx = w * (0.08 + 0.84 * sunT), sy = hz - Math.sin(clamp(sunT, 0, 1) * Math.PI) * hz * 0.78 + 10
        const rg = g.createRadialGradient(sx, sy, 0, sx, sy, 90); rg.addColorStop(0, 'rgba(255,236,190,.9)'); rg.addColorStop(1, 'rgba(255,200,120,0)')
        g.fillStyle = rg; g.beginPath(); g.arc(sx, sy, 90, 0, 6.29); g.fill()
        g.fillStyle = '#fff3d6'; g.beginPath(); g.arc(sx, sy, 22, 0, 6.29); g.fill()
      }
      // moon
      const mT = ((h - 18 + 24) % 24) / 12
      if (mT < 1.05) {
        const mx = w * (0.08 + 0.84 * mT), my = hz - Math.sin(clamp(mT, 0, 1) * Math.PI) * hz * 0.7 + 10
        g.fillStyle = 'rgba(230,236,255,.95)'; g.beginPath(); g.arc(mx, my, 16, 0, 6.29); g.fill()
        g.fillStyle = top; g.beginPath(); g.arc(mx + 7, my - 4, 14, 0, 6.29); g.fill()
      }
      // skyline
      const cityCol = mix('#0d1120', '#5f6f86', day)
      city.forEach(bd => {
        const bx = bd.x * w, bh = bd.h * H, by = hz - bh
        g.fillStyle = cityCol; g.fillRect(bx, by, bd.w * w, bh + 1)
        if (night > 0.05) {
          const cols = Math.max(1, Math.floor(bd.w * w / 9)), rows = Math.floor(bh / 11)
          for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
            const v = bd.win[(r * cols + k) % 24]
            if (v > 0.55) { g.fillStyle = `rgba(255,${190 + Math.round(v * 40)},120,${night * 0.8 * v})`; g.fillRect(bx + 4 + k * 9, by + 5 + r * 11, 4, 5) }
          }
        }
      })
      // ground
      const gg = g.createLinearGradient(0, hz, 0, H); gg.addColorStop(0, mix('#11141b', '#3d434d', day)); gg.addColorStop(1, mix('#07080b', '#262a31', day))
      g.fillStyle = gg; g.fillRect(0, hz, w, H - hz)
      // road line
      g.strokeStyle = `rgba(255,255,255,${0.15 + day * 0.2})`; g.setLineDash([18, 16]); g.lineWidth = 2
      g.beginPath(); g.moveTo(0, H * 0.93); g.lineTo(w, H * 0.93); g.stroke(); g.setLineDash([])
      // building: tyre box
      const S = Math.min(w / 600, H / 430)
      const bx = w * 0.12, bw = 250 * S, bh = 120 * S, by = hz + 6 * S - bh + 40 * S
      g.fillStyle = mix('#1c2028', '#c9ced6', day * 0.85); g.fillRect(bx, by, bw, bh)
      g.fillStyle = mix('#14171d', '#9aa1ab', day * 0.85); g.fillRect(bx - 6 * S, by - 10 * S, bw + 12 * S, 12 * S)
      // garage doors (lit inside)
      for (let k = 0; k < 2; k++) {
        const dx = bx + 18 * S + k * 112 * S, dy = by + 34 * S, dw = 96 * S, dh = bh - 34 * S
        const ig = g.createLinearGradient(0, dy, 0, dy + dh); ig.addColorStop(0, '#ffe4a8'); ig.addColorStop(1, '#ffb44a')
        g.globalAlpha = 0.55 + night * 0.45; g.fillStyle = ig; g.fillRect(dx, dy, dw, dh); g.globalAlpha = 1
        // tyre stack inside
        g.fillStyle = '#1b1c1f'; for (let t = 0; t < 3; t++) { g.beginPath(); g.ellipse(dx + 24 * S, dy + dh - 9 * S - t * 13 * S, 18 * S, 6.5 * S, 0, 0, 6.29); g.fill() }
        // light spill on ground
        if (night > 0.05) { const lg = g.createLinearGradient(0, dy + dh, 0, dy + dh + 50 * S); lg.addColorStop(0, `rgba(255,190,90,${0.35 * night})`); lg.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = lg; g.beginPath(); g.moveTo(dx, dy + dh); g.lineTo(dx + dw, dy + dh); g.lineTo(dx + dw + 30 * S, dy + dh + 50 * S); g.lineTo(dx - 30 * S, dy + dh + 50 * S); g.fill() }
      }
      // sign (always on)
      const sx0 = bx + 30 * S, sy0 = by + 6 * S, sw = bw - 60 * S, sh = 22 * S
      g.shadowColor = '#ffb11b'; g.shadowBlur = 18 + night * 18
      g.fillStyle = '#ffb11b'; g.fillRect(sx0, sy0, sw, sh)
      g.shadowBlur = 0
      g.fillStyle = '#0e1013'; g.font = `700 ${15 * S}px Oswald, "Arial Narrow", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'
      g.fillText('ШИНТАЙЕР · 24/7', sx0 + sw / 2, sy0 + sh / 2 + 1)
      // wash bay canopy
      const wx = bx + bw + 40 * S, ww = 170 * S, wy = by - 6 * S, wh = bh + 6 * S
      g.fillStyle = mix('#2a3240', '#e6ebf1', day * 0.8); g.fillRect(wx - 8 * S, wy, ww + 16 * S, 14 * S)
      g.fillStyle = mix('#11151c', '#8e98a6', day * 0.8); g.fillRect(wx, wy + 14 * S, 6 * S, wh - 14 * S); g.fillRect(wx + ww - 6 * S, wy + 14 * S, 6 * S, wh - 14 * S)
      const lightA = 0.25 + night * 0.6
      const cg = g.createLinearGradient(0, wy + 14 * S, 0, wy + wh); cg.addColorStop(0, `rgba(170,215,255,${lightA})`); cg.addColorStop(1, 'rgba(170,215,255,0)')
      g.fillStyle = cg; g.fillRect(wx + 6 * S, wy + 14 * S, ww - 12 * S, wh - 14 * S)
      g.fillStyle = mix('#7cc8f2', '#1d5f8f', day); g.font = `700 ${11 * S}px Oswald, sans-serif`; g.fillText('МОЙКА 24/7', wx + ww / 2, wy + 7.5 * S)
      // mist / water drops under canopy
      mist.forEach(m => {
        m.y += dt * m.s * 0.6; if (m.y > 1) { m.y = 0; m.x = Math.random() }
        g.fillStyle = `rgba(200,230,255,${(0.25 + night * 0.4) * (1 - m.y)})`
        g.fillRect(wx + 10 * S + m.x * (ww - 20 * S), wy + 16 * S + m.y * (wh - 20 * S), 1.4, 5 * S * m.s)
      })
      // street lamps
      ;[0.06, 0.94].forEach(lx => {
        const px = w * lx, py = hz + 40 * S - 150 * S
        g.fillStyle = mix('#0b0d12', '#525a66', day); g.fillRect(px - 2, py, 4, 150 * S); g.fillRect(px - 2, py, (lx < 0.5 ? 18 : -18) * S, 4)
        if (night > 0.05) { const lx2 = px + (lx < 0.5 ? 18 : -18) * S, rg = g.createRadialGradient(lx2, py + 4, 0, lx2, py + 4, 70 * S); rg.addColorStop(0, `rgba(255,200,120,${0.55 * night})`); rg.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = rg; g.beginPath(); g.arc(lx2, py + 4, 70 * S, 0, 6.29); g.fill() }
      })
      // passing car
      carX += dt * 0.12; if (carX > 1.3) carX = -0.3
      const cx = carX * w, cy = H * 0.9
      g.fillStyle = mix('#05060a', '#2b3038', day); g.beginPath(); g.roundRect ? g.roundRect(cx, cy - 18 * S, 90 * S, 18 * S, 6 * S) : g.rect(cx, cy - 18 * S, 90 * S, 18 * S); g.fill()
      g.beginPath(); g.moveTo(cx + 20 * S, cy - 18 * S); g.lineTo(cx + 32 * S, cy - 32 * S); g.lineTo(cx + 64 * S, cy - 32 * S); g.lineTo(cx + 76 * S, cy - 18 * S); g.fill()
      g.fillStyle = '#111'; [cx + 20 * S, cx + 70 * S].forEach(wx2 => { g.beginPath(); g.arc(wx2, cy, 8 * S, 0, 6.29); g.fill() })
      if (night > 0.1) { const hg = g.createLinearGradient(cx + 90 * S, 0, cx + 200 * S, 0); hg.addColorStop(0, `rgba(255,245,210,${0.6 * night})`); hg.addColorStop(1, 'rgba(255,245,210,0)'); g.fillStyle = hg; g.beginPath(); g.moveTo(cx + 88 * S, cy - 12 * S); g.lineTo(cx + 200 * S, cy - 26 * S); g.lineTo(cx + 200 * S, cy + 6 * S); g.fill() }
      if (run) raf = requestAnimationFrame(draw)
    }
    if (active) raf = requestAnimationFrame(draw)
    else { run = false; draw(performance.now()) }
    return () => { run = false; cancelAnimationFrame(raf); ro.disconnect() }
  }, [active])
  return <canvas ref={cv} className="absolute inset-0 h-full w-full" aria-hidden="true" />
}
