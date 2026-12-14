const parameters = new URLSearchParams(location.search)
const comparing = parameters.get('studio') === '1'
const mark = rotatingMark(document.querySelector('#symbol canvas'))
const includes = (group, value) => Array.from(group.querySelectorAll('button')).some(b => b.dataset.choice === value)
const leads = document.querySelector('#leads')
const methods = document.querySelector('#methods')
let lead = includes(leads, parameters.get('lead')) ? parameters.get('lead') : 'speed'
let method = includes(methods, parameters.get('method')) ? parameters.get('method') : 'process'

const openings = {
    speed: {
        title: ['Working software,', 'sooner', '.'],
        body: document.querySelector('.copy p').textContent,
        front: 'With agentic engineering, software agents help write and test the code. Our engineers review the work and give your team a first version to try.',
        object: 'symbol',
        action: 'Plan a project',
        target: '#plan',
        heading: 'Speed appeals to a busy team.',
        reason: 'A buyer with a backlog can picture an early release. Weekly reviews show how they can track progress. Without a specific task, the opening could fit many software firms.',
    },
    service: {
        title: ['Is my permit', 'ready', '?'],
        body: 'Give residents an answer without a phone call. We build software that lets people check a request online while staff keep using the records they already have.',
        front: 'We build services like online permit tracking with agentic engineering. Software agents help write and test the code. Our engineers review it before release.',
        object: 'permit',
        action: 'Plan an online service',
        target: '#plan',
        heading: 'A familiar problem for agencies.',
        reason: 'A permit tracker could spare residents a call and free staff to review applications. Other buyers may assume SetLife only works with government.',
    },
    work: {
        title: ['10 chapters.', '6 eras', '.'],
        body: 'We turned a history book into a digital museum for Write Stuff Books. A reader can jump to a year, open a photograph or watch a film.',
        front: 'We built a digital museum for Write Stuff Books. Our approach to agentic engineering puts software agents to work on code and tests, with engineers reviewing each change.',
        object: 'volumes',
        action: 'Explore the museum timeline',
        target: '#museum',
        heading: 'A project buyers can explore.',
        reason: 'The numbers describe a real piece of work. They help a museum or library see a connection. A buyer replacing an internal system may need a closer example.',
    },
}
const engineering = document.querySelector('#engineering')
const explanation = engineering.querySelector('p').textContent
const placements = {
    off: {
        heading: 'Focus on the buyer’s role.',
        reason: 'The page describes reviews and what staff can test. It leaves readers with less information about how SetLife works.',
        copy: 'We build and test the software in small releases. Each week you’ll try the latest version with your staff and talk directly to our engineers about what to change.',
    },
    process: {
        heading: 'Explain the method after the work.',
        reason: 'Readers see what they can buy before learning who reviews the code. Someone who only reads the opening may miss the method.',
        copy: explanation,
    },
    front: {
        heading: 'Lead with the method.',
        reason: 'Technical buyers see how the team works right away. A buyer skimming for a service has to learn a new term before deciding whether to call.',
        copy: 'An engineer leads each release. Your staff try the new version and review it with us each week. Together we decide what to change and when it’s ready to launch.',
    },
}

function press(group, selected) {
    group.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', button === selected))
}

const examples = {
    paperwork: 'Our team copies emailed applications into a spreadsheet. We want staff to review each request, ask for corrections and record a decision in one place.',
    service: 'Residents call us to check on permits. We want them to see the status and next step on a phone while staff keep using our current records system.',
    upgrade: 'Staff search two systems to find one case. We want a single search screen. The current service needs to stay available while we test the replacement.',
    product: 'We want customers to place a first order online. We need to test that they can complete checkout and that our team can see the order.',
}

function setTask(id) {
    const group = document.querySelector('.task-list')
    const choice = Array.from(group.children).find(button => button.getAttribute('aria-controls') === id)
    if (!choice) return
    press(group, choice)
    document.querySelector('#example').textContent = examples[id]
    document.querySelector('#brief-feedback').textContent = ''
    document.querySelectorAll('.task-result > div').forEach(panel => { panel.hidden = panel.id !== id })
}

function pageURL(studio) {
    const url = new URL('home.html', location.href)
    if (studio) url.searchParams.set('studio', '1')
    url.searchParams.set('lead', lead)
    url.searchParams.set('method', method)
    return url.href
}

function refresh() {
    const opening = openings[lead]
    const placement = placements[method]
    const stop = document.createElement('span')
    stop.textContent = opening.title[2]
    document.querySelector('h1').replaceChildren(opening.title[0], document.createElement('br'), opening.title[1], stop)
    document.querySelector('.copy p').textContent = method === 'front' ? opening.front : opening.body
    const action = document.querySelector('.copy a')
    action.textContent = opening.action
    action.href = opening.target
    document.querySelectorAll('.stage .object').forEach(object => { object.hidden = object.id !== opening.object })
    if (lead === 'speed') mark.draw()
    engineering.querySelector('summary').textContent = method === 'process' ? 'Agentic engineering' : 'Development and testing'
    engineering.querySelector('p').textContent = placement.copy
    document.querySelector('#back').href = comparing ? '#studio' : pageURL(true)
    if (!comparing) return

    press(leads, leads.querySelector('[data-choice="' + lead + '"]'))
    press(methods, methods.querySelector('[data-choice="' + method + '"]'))
    document.querySelector('#angle').textContent = opening.heading
    document.querySelector('#tradeoff').textContent = opening.reason
    document.querySelector('#placement').textContent = placement.heading
    document.querySelector('#effect').textContent = placement.reason
    const quote = document.querySelector('#phrase')
    quote.hidden = method !== 'process'
    quote.textContent = method === 'process' ? '“' + explanation + '”' : ''
    document.querySelector('#view').href = pageURL(false)
    document.querySelector('#copy-feedback').hidden = true
    document.querySelector('#copy-link').textContent = 'Copy link'
}

function choose(nextLead, nextMethod) {
    if (lead !== nextLead) setTask(nextLead === 'service' ? 'service' : 'paperwork')
    lead = nextLead
    method = nextMethod
    refresh()
    history.replaceState(null, '', pageURL(true))
}

function connectChoices(group, fn) {
    group.querySelectorAll('button').forEach((button, index) => button.addEventListener('click', () => fn(button, index)))
}

if (comparing) {
    document.querySelector('#studio').hidden = false
    document.querySelector('#notes').hidden = false
    document.querySelector('#top').hidden = true
    document.title = 'Compare directions | SetLife Solutions'
    document.body.classList.add('comparing')
    connectChoices(leads, button => choose(button.dataset.choice, method))
    connectChoices(methods, button => choose(lead, button.dataset.choice))
    document.querySelector('#suggestion').addEventListener('click', () => {
        choose('service', 'process')
        leads.querySelector('[aria-pressed=true]').focus({ preventScroll: true })
        document.querySelector('#studio').scrollIntoView()
    })
    document.querySelector('#copy-link').addEventListener('click', async event => {
        const button = event.currentTarget
        const link = pageURL(true)
        const feedback = document.querySelector('#copy-feedback')
        try {
            await navigator.clipboard.writeText(link)
            button.textContent = 'Link copied'
        } catch {
            feedback.hidden = false
            feedback.textContent = link
        }
    })
}

const permitSteps = ['Received', 'In review', 'Ready']
document.querySelector('#copy-example').addEventListener('click', async () => {
    const result = document.querySelector('#brief-feedback')
    try {
        await navigator.clipboard.writeText(document.querySelector('#example').textContent)
        result.textContent = 'Copied. Paste it into Project Goals and edit it for your project.'
    } catch {
        result.textContent = 'Select the example above and copy it to use in the form.'
    }
})

let step = 1
document.querySelector('.permit-stack').addEventListener('click', () => {
    step = (step + 1) % permitSteps.length
    document.querySelector('.ticket').dataset.step = step
    document.querySelector('.stamp').textContent = permitSteps[step]
    document.querySelector('#permit [role="status"]').textContent = 'Sample permit 042 is ' + permitSteps[step].toLowerCase() + '.'
})

const eras = [
    ['1926', '1939', 'Chapter 1'],
    ['1940', '1958', 'Chapter 2'],
    ['1958', '1990', 'Chapters 3 and 4'],
    ['1991', '2009', 'Chapters 5 and 6'],
    ['2010', '2023', 'Chapters 7 and 8'],
    ['2024', 'Today', 'Chapters 9 and 10'],
]

function makeBook(container) {
    const block = document.createElement('div')
    block.className = 'book'
    eras.forEach(([year, last], index) => {
        const page = document.createElement('div')
        page.className = 'leaf'
        page.style.setProperty('--n', index)
        const badge = document.createElement('img')
        badge.src = 'assets/write-stuff.png'
        badge.alt = ''
        const date = document.createElement('strong')
        date.append(year, document.createElement('br'), last)
        const caption = document.createElement('span')
        caption.textContent = 'Digital Museum'
        page.append(badge, date, caption)
        block.appendChild(page)
    })
    container.appendChild(block)
    return block
}
const book = makeBook(document.querySelector('.folio'))
makeBook(document.querySelector('#volumes'))
let era = 0
function turn(direction) {
    era = (era + direction + eras.length) % eras.length
    Array.from(book.children).forEach((page, i) => {
        const order = (i - era + eras.length) % eras.length
        page.style.setProperty('--n', order)
    })
    const [start, end, chapters] = eras[era]
    document.querySelector('.era-bar .caption').textContent = 'Era ' + (era + 1) + ' of ' + eras.length + ' · ' + chapters
    document.querySelector('.era-bar .sr').textContent = start + ' to ' + end
}
connectChoices(document.querySelector('.era-bar'), (_, index) => turn(index ? 1 : -1))
const phones = document.querySelector('.phones')
const phoneBar = document.querySelector('.phone-bar')
function showScreen(index) {
    phones.dataset.active = index
    Array.from(phones.children).forEach((image, i) => {
        const offset = (i - index + 3) % 3
        image.dataset.position = ['front', 'right', 'left'][offset]
        image.setAttribute('aria-hidden', i !== index)
    })
    press(phoneBar, phoneBar.children[index])
}
connectChoices(phoneBar, (_, index) => showScreen(index))
showScreen(1)

function swipe(element, callback) {
    let start
    element.addEventListener('touchstart', event => {
        start = event.touches.length === 1 ? event.touches[0] : null
    }, { passive: true })
    element.addEventListener('touchend', event => {
        if (!start) return
        const dx = event.changedTouches[0].clientX - start.clientX
        const dy = event.changedTouches[0].clientY - start.clientY
        if (Math.abs(dx) > Math.max(46, 1.6 * Math.abs(dy))) callback(dx < 0 ? 1 : -1)
        start = null
    }, { passive: true })
}
swipe(document.querySelector('.folio'), turn)
swipe(phones, direction => showScreen((Number(phones.dataset.active) + direction + 3) % 3))
connectChoices(document.querySelector('.task-list'), button => setTask(button.getAttribute('aria-controls')))
setTask(lead === 'service' ? 'service' : 'paperwork')
refresh()
