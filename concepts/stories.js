const stories = [
    {
        opening: 'A fishing trip starts',
        closing: 'with a booking.',
        intro: 'We design and build custom software. For Angling Lines, we made it easier to find and book a fishing holiday in France from a phone.',
        action: 'See the booking platform',
        body: [
            'Anglers choose a lake, look up available dates and book their trip. We redesigned those steps and rewrote the code behind the booking system.',
            'Our engineers also ran the production system and supported the platform through more than two years of development.',
        ],
        image: 'Angling_tile',
        alt: 'Angling Lines lake listings on mobile',
        id: 11,
    },
    {
        opening: 'Safety starts',
        closing: 'before day one.',
        intro: 'We build software for the people behind everyday decisions. For WorkSTEPS, we modernized the tools used to test whether someone can safely do a job.',
        action: 'See the testing project',
        body: [
            'WorkSTEPS had a prototype for a new employment testing interface. Our engineers built and tested it, then rewrote two older codebases behind the product.',
            'We also managed the production systems over more than three years of development.',
        ],
        image: 'Worsteps_tile',
        alt: 'WorkSTEPS on a tablet',
        id: 8,
    },
    {
        opening: 'After graduation,',
        closing: 'the job search.',
        intro: 'We design and build custom software. For CareerScore, we helped schools follow their students’ job searches from application to offer.',
        action: 'See the application tracker',
        body: [
            'Career advisors need to know where each student stands. We built a job application tracker that schools could use to measure placements and see who still needed support.',
            'Our team led development, managed the production system and maintained the product for more than three years.',
        ],
        image: 'CareerScore_tile',
        alt: 'CareerScore job search dashboard on a laptop',
        id: 9,
    },
]

const choices = document.querySelectorAll('.strip [aria-pressed]')
const scenes = document.querySelectorAll('.scenes img')
const reel = document.querySelector('.reel')
const project = document.querySelector('#project')
let current = 0

function choose(i) {
    current = (i + stories.length) % stories.length
    const item = stories[current]
    choices.forEach((button, index) => {
        button.setAttribute('aria-pressed', index === current)
        scenes[index].classList.toggle('current', index === current)
    })
    const end = document.createElement('em')
    end.textContent = item.closing
    document.querySelector('h1').replaceChildren(item.opening, document.createElement('br'), end)
    document.querySelector('.story p').textContent = item.intro
    document.querySelector('.story a').textContent = item.action
    project.querySelector('h2').textContent = choices[current].textContent
    project.querySelectorAll('p').forEach((p, index) => { p.textContent = item.body[index] })
    project.querySelector('a').href = 'https://www.setlife.solutions/projects/' + item.id
    project.querySelector('img').src = 'assets/' + item.image + '.webp'
    project.querySelector('img').alt = item.alt
    project.dataset.project = item.image
}
choices.forEach((choice, i) => choice.addEventListener('click', () => choose(i)))
document.querySelector('.forward').addEventListener('click', () => choose(current + 1))

let touch
reel.addEventListener('touchstart', e => {
    touch = e.touches.length === 1 ? e.touches[0] : null
}, { passive: true })
reel.addEventListener('touchend', e => {
    if (!touch) return
    const dx = e.changedTouches[0].clientX - touch.clientX
    const dy = e.changedTouches[0].clientY - touch.clientY
    if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.6)) choose(current + (dx < 0 ? 1 : -1))
    touch = null
}, { passive: true })
