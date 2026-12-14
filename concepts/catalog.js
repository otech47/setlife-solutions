const projects = [
    {
        name: 'Working software,',
        line: 'sooner',
        copy: 'Our engineers build the most useful part of your product first. Try it with your team and decide what comes next.',
    },
    {
        name: 'WorkSTEPS',
        line: 'Employment testing',
        copy: 'We rewrote two aging codebases, tested a new interface for employment assessments and managed the production systems.',
        id: 8,
    },
    {
        name: 'Compass Mining',
        line: 'Bitcoin mining',
        copy: 'We built the first release of the mining platform. As Compass hired engineers, we documented the system and reviewed their code.',
        id: 7,
    },
    {
        name: 'CareerScore',
        line: 'Career services',
        copy: 'We built and maintained a job application tracker so schools could see which students found work and who still needed help.',
        id: 9,
    },
    {
        name: 'Angling Lines',
        line: 'Travel booking',
        copy: 'We rebuilt the booking system for fishing holidays in France and updated the interface so anglers could plan trips on a phone.',
        id: 11,
    },
]

const controls = Array.from(document.querySelectorAll('.selector button'))
const next = document.querySelector('#next')
const link = document.querySelector('#case')
const heading = document.querySelector('.copy h1')
const description = document.querySelector('.copy p')
const image = document.querySelector('.model')
const canvas = document.querySelector('canvas')
const hint = document.querySelector('.rotate')

function showProject(index) {
    const project = projects[index]
    controls.forEach((button, i) => button.setAttribute('aria-pressed', index === i))
    const dot = document.createElement('span')
    dot.textContent = '.'
    heading.replaceChildren(project.name)
    if (!index) heading.append(document.createElement('br'), project.line)
    heading.append(dot)
    description.textContent = project.copy
    next.hidden = canvas.hidden = hint.hidden = index > 0
    link.hidden = image.hidden = index === 0

    if (index) {
        image.src = controls[index].querySelector('img').src
        image.alt = project.name + ' · ' + project.line
        image.toggleAttribute('data-large', index === 1 || index === 4)
        link.href = 'https://www.setlife.solutions/projects/' + project.id
    } else {
        drawMark()
    }
}
next.addEventListener('click', () => {
    showProject(1)
    link.focus({ preventScroll: true })
})
controls.forEach((button, i) => button.addEventListener('click', () => showProject(i)))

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
