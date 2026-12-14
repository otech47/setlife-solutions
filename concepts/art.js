// Each fin is one cross section of the two strokes in the SetLife mark.
const strokes = [
    [[-135, -6], [-49, -162], [44, -162], [-42, -6]],
    [[-44, 162], [42, 6], [135, 6], [49, 162]],
]
function paintMark(canvas, degrees = 0, offset = 0) {
    const ctx = canvas.getContext('2d')
    if (canvas.hidden) return
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    const dpr = Math.min(devicePixelRatio, 2)
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
    }
    const unit = Math.min(w / 410, h / 482) * dpr
    ctx.setTransform(unit, 0, 0, unit, canvas.width / 2, canvas.height * .467)
    ctx.clearRect(-w * dpr / unit, -h * dpr / unit, 2 * w * dpr / unit, 2 * h * dpr / unit)
    ctx.save()
    ctx.translate(3, 192)
    ctx.scale(1, .115)
    const shadow = ctx.createRadialGradient(0, 0, 4, 0, 0, 183)
    shadow.addColorStop(0, 'rgba(61,40,22,.28)')
    shadow.addColorStop(.42, 'rgba(66,45,22,.15)')
    shadow.addColorStop(1, 'rgba(66,45,22,0)')
    ctx.fillStyle = shadow
    ctx.fillRect(-190, -190, 380, 380)
    ctx.restore()

    const angle = .67 + degrees * Math.PI / 180 + offset
    const c = Math.cos(angle)
    const s = Math.sin(angle)
    const pitch = .39
    const project = ([x, y], z) => [
        x * c + z * s,
        y * Math.cos(pitch) + (z * c - x * s) * Math.sin(pitch),
    ]
    function face(points, color, edge) {
        ctx.beginPath()
        points.forEach(([x, y]) => ctx.lineTo(x, y))
        ctx.closePath()
        ctx.fillStyle = color
        ctx.fill()
        ctx.strokeStyle = edge
        ctx.lineJoin = 'round'
        ctx.lineWidth = .84
        ctx.stroke()
    }

    // Draw back to front so either side can face the visitor.
    const sign = c >= 0 ? 1 : -1
    const light = ctx.createLinearGradient(-55, -180, 100, 184)
    light.addColorStop(0, '#ff8550')
    light.addColorStop(.35, '#ff4c18')
    light.addColorStop(.95, '#f3390b')
    for (let n = 0; n < 26; n++) {
        const z = (n - 12.5) * 7.4 * sign
        for (const stroke of strokes) {
            const front = stroke.map(pt => project(pt, z + 2.28 * sign))
            const back = stroke.map(pt => project(pt, z - 2.28 * sign))
            face(back, '#913010', '#9b2c07')
            for (let j = 0; j < 4; j++) {
                const k = (j + 1) % 4
                const tone = ['#e33806', '#ff9e71', '#b9310a', '#8e2009'][j]
                face([back[j], back[k], front[k], front[j]], tone, tone)
            }
            face(front, n === 25 ? light : '#a52607', '#ff8959')
        }
    }
}
function drawPrint(layers, goal) {
    layers.forEach((layer, pass) => {
        const shapes = []
        const make = (tag, attrs) => {
            const el = document.createElementNS('http://www.w3.org/2000/svg', tag)
            for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value)
            shapes.push(el)
        }

        if (goal === 0) {
            const cx = [305, 212, 398][pass]
            const cy = [158, 286, 286][pass]
            make('circle', { cx, cy, r: 144, fill: 'currentColor' })
            for (let n = 0; n < 14; n++) {
                const radius = 47 + n * 7.2
                const angle = [-90, 150, 30][pass]
                make('circle', {
                    cx: cx + (13 - n) * 3.25 * Math.cos(angle * Math.PI / 180),
                    cy: cy + (13 - n) * 3.25 * Math.sin(angle * Math.PI / 180),
                    r: radius,
                    stroke: '#fbf5e7',
                    'stroke-width': 1 + .20 * n,
                })
            }
        } else if (goal === 1) {
            for (let n = 0; n < 12; n++) {
                make('path', {
                    d: 'M0 185 L150 0 L300 185',
                    transform: 'translate(' + (42 + pass * 113) + ' ' + (151 - pass * 54 + n * 9) + ')',
                    stroke: 'currentColor',
                    'stroke-width': 4.7 - n * .16,
                })
            }
        } else if (goal === 2) {
            for (let n = 0; n < 15; n++) {
                const size = 285 - 17 * n
                make('rect', {
                    x: 305 - size / 2,
                    y: 235 - size / 2,
                    width: size,
                    height: size,
                    rx: 14,
                    transform: 'rotate(' + (pass * 30 + n * 2) + ' 305 235)',
                    stroke: 'currentColor',
                    'stroke-width': 6.4,
                })
            }
        } else {
            for (let n = 0; n < 17; n++) {
                make('ellipse', {
                    cx: 305,
                    cy: 235,
                    rx: 227 - 7 * n,
                    ry: 89 - 4 * n,
                    transform: 'rotate(' + (pass * 60) + ' 305 235)',
                    stroke: 'currentColor',
                    'stroke-width': 2.6,
                })
            }
        }
        layer.replaceChildren(...shapes)
        if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
            layer.getAnimations().forEach(animation => {
                animation.currentTime = 0
                animation.play()
            })
        }
    })
}

function rotatingMark(canvas) {
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    let degrees = 0
    let start
    let frame

    function drawMark(offset = 0) {
        paintMark(canvas, degrees, offset)
    }

    function rotate(value) {
        cancelAnimationFrame(frame)
        degrees = Math.max(-180, Math.min(180, Math.round(value)))
        canvas.setAttribute('aria-valuenow', degrees)
        canvas.setAttribute('aria-valuetext', degrees + ' degrees')
        drawMark()
    }
    canvas.addEventListener('pointerdown', event => {
        if (!event.isPrimary) return
        canvas.setPointerCapture(event.pointerId)
        start = [event.clientX, degrees]
    })
    canvas.addEventListener('pointermove', event => {
        if (!start || !canvas.hasPointerCapture(event.pointerId)) return
        rotate(start[1] + (event.clientX - start[0]) * 330 / canvas.clientWidth)
    })
    canvas.addEventListener('lostpointercapture', () => { start = null })
    canvas.addEventListener('keydown', event => {
        const dest = { ArrowLeft: degrees - 10, ArrowRight: degrees + 10, ArrowUp: degrees + 10, ArrowDown: degrees - 10, Home: -180, End: 180 }
        if (Object.hasOwn(dest, event.key)) {
            event.preventDefault()
            rotate(dest[event.key])
        }
    })
    canvas.addEventListener('dblclick', () => rotate(0))
    new ResizeObserver(() => drawMark()).observe(canvas)
    if (motion.matches) {
        const t0 = performance.now()
        const enter = t => {
            const progress = Math.min(1, Math.max(0, (t - t0) / 1100))
            drawMark(-.75 * (1 - progress) ** 4)
            if (progress < 1) frame = requestAnimationFrame(enter)
        }
        frame = requestAnimationFrame(enter)
    }
    return { draw: drawMark }
}
