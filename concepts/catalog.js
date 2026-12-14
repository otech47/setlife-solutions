const projects = [
    {
        name: 'Working software,',
        line: 'sooner',
        copy: document.querySelector('.copy p').textContent,
    },
    {
        name: 'WorkSTEPS',
        line: 'Employment testing',
        copy: 'Over three years, we modernized the software staff use to assess whether someone can safely do a job. We also ran the system.',
        id: 8,
        large: true,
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
        large: true,
    },
    {
        name: 'Compass Mining',
        line: 'Bitcoin mining',
        copy: 'We built the first release of the mining platform. As Compass hired engineers, we documented the system and reviewed their code.',
        id: 7,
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
        image.toggleAttribute('data-large', Boolean(project.large))
        link.href = 'https://www.setlife.solutions/projects/' + project.id
    } else {
        mark.draw()
    }
}
next.addEventListener('click', () => {
    showProject(1)
    link.focus({ preventScroll: true })
})
controls.forEach((button, i) => button.addEventListener('click', () => showProject(i)))

const mark = rotatingMark(canvas)
