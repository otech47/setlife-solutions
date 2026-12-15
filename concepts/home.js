const find = selector => document.querySelector(selector)
const root = document.documentElement
const params = new URLSearchParams(location.search)
const comparing = params.get('studio') === '1'
const options = {
    service: {
        name: 'City Hall',
        title: 'Software for public services',
        color: '#011d39',
        task: 'service',
        method: 'process',
        reason: 'A resident applies at night and a reviewer picks it up in the morning. The story gives both people a role. A business buyer may assume we only work with government.',
    },
    speed: {
        name: 'Paperwork',
        title: 'Business software and systems integration',
        color: '#f93704',
        task: 'paperwork',
        method: 'off',
        reason: 'Operations teams can put a number on duplicate work before a call. The calculator measures time spent. It can’t predict how much an integration will save. The focus on data entry can undersell bigger projects.',
    },
    work: {
        name: 'Portfolio',
        title: 'Software projects',
        color: '#0c0e14',
        task: 'product',
        method: 'process',
        reason: 'A buyer checking a referral can inspect a product immediately. Fedi and the museum show range, though neither demonstrates past government work. I’d use this approach for the projects page.',
    },
}
const notes = find('#notes')
const engineering = find('#method-description')
const explanation = engineering.textContent
const scope = find('#inquiry .wrap > p')
const projectTypes = {
    service: ['Planning a public service?', scope.textContent],
    paperwork: ['Which systems need to share data?', 'Tell us where the information comes from and where you need it to go. We’ll look at what an integration would take and what fits your budget.'],
    upgrade: ['Ready to replace an old system?', 'Tell us what the current software does well and where it slows you down. We’ll discuss how to test a replacement while your team keeps working.'],
    product: ['What are you planning?', 'Tell us what your first customers need to do. We’ll discuss what to test with them and what fits your budget.'],
}
const residentText = find('.city p').textContent
const pressText = find('.press p').textContent
let lead = root.dataset.lead
let method = ['front', 'off', 'process'].includes(params.get('method')) ? params.get('method') : options[lead].method
let daytime = false

function select(group, index) {
    find(group).querySelectorAll('button').forEach((button, i) => button.setAttribute('aria-pressed', i === index))
}

function bind(group, callback) {
    find(group).querySelectorAll('button').forEach((button, index) => {
        button.addEventListener('click', () => callback(index, button.dataset.choice))
    })
}

function swipe(element, callback) {
    let point
    element.addEventListener('touchstart', event => {
        point = event.touches.length === 1 ? event.touches[0] : null
    }, { passive: true })
    element.addEventListener('touchend', event => {
        if (!point) return
        const dx = event.changedTouches[0].clientX - point.clientX
        const dy = event.changedTouches[0].clientY - point.clientY
        if (Math.abs(dx) > Math.max(46, 1.6 * Math.abs(dy))) callback(dx < 0 ? 1 : -1)
        point = null
    }, { passive: true })
}

const examples = {
    paperwork: 'Our team copies emailed applications into a spreadsheet. We want staff to review each request, ask for corrections and record a decision in one place.',
    service: 'Residents call us to check on permits. We want them to see the status and next step on a phone while staff keep using our current records system.',
    upgrade: 'Staff search two systems to find one case. We want a single search screen. The current service needs to stay available while we test the replacement.',
    product: 'We want customers to place a first order online. We need to test that they can complete checkout and that our team can see the order.',
}

const draft = find('#example')
const edits = {}
function setExample(id) {
    const [heading, description] = projectTypes[id]
    find('#inquiry h2').textContent = heading
    scope.textContent = description
    draft.dataset.topic = id
    draft.value = edits[id] ?? examples[id]
    find('#copy-example').disabled = !draft.value.trim()
    find('#brief-feedback').textContent = ''
}
draft.addEventListener('input', () => {
    edits[draft.dataset.topic] = draft.value
    find('#copy-example').disabled = !draft.value.trim()
    find('#brief-feedback').textContent = ''
})
document.querySelectorAll('.tasks details').forEach(task => {
    task.addEventListener('toggle', () => {
        if (task.open) setExample(task.id)
    })
})

document.querySelector('#copy-example').addEventListener('click', async () => {
    const result = document.querySelector('#brief-feedback')
    try {
        await navigator.clipboard.writeText(draft.value)
        result.textContent = 'Copied.'
    } catch {
        draft.select()
        result.textContent = 'Copy the selected text to use in the form.'
    }
})

function clock(day) {
    daytime = day
    root.toggleAttribute('data-day', day)
    find('meta[name="theme-color"]').content = day ? '#fdf4e2' : options[lead].color
    find('.city em').textContent = day ? 'at work.' : 'after hours.'
    let story = day
        ? 'Staff can review the application, ask for a missing document and send a decision without retyping a thing.'
        : residentText
    if (method === 'front') {
        story = day
            ? 'Our engineers review the code that connects the application to the records staff already use.'
            : 'We use agentic engineering to build public services. A resident can apply for a permit after dinner, right from their phone.'
    }
    find('.city p').textContent = story
    select('#clock', day ? 1 : 0)
}

bind('#clock', index => clock(index === 1))

bind('#decision', index => {
    select('#decision', index)
    find('#reply').textContent = index === 0
        ? 'Your permit is approved. You can hold your picnic at Riverside Park on Saturday.'
        : 'We need a site plan. Please add a sketch showing where you’ll set up the picnic tables.'
})

function countTime() {
    const weekly = find('#weekly').valueAsNumber
    const minutes = find('#minutes').valueAsNumber
    const hours = Math.floor(weekly * minutes / 60)
    const left = (weekly * minutes) % 60
    find('output[for="weekly"]').value = weekly
    find('output[for="minutes"]').value = minutes
    find('#math').textContent = weekly + ' records × ' + minutes + (minutes === 1 ? ' minute' : ' minutes')
    const whole = hours ? hours + (hours === 1 ? ' hour' : ' hours') : ''
    find('#total').textContent = left ? (whole + ' ' + left + ' min').trim() : whole
}

find('#weekly').addEventListener('input', countTime)
find('#minutes').addEventListener('input', countTime)
find('#integration').addEventListener('click', () => {
    find('#paperwork').open = true
    find('.brief').open = true
    examples.paperwork = 'We retype about ' + find('#weekly').value + ' records a week at ' + find('#minutes').value + ' min per record. We want to enter the details once and send them straight to the system our team uses.'
    setExample('paperwork')
})

const screens = [
    ['chat', 'A payment in a conversation on Fedi'],
    ['space', 'The community home screen in Fedi'],
    ['wallet', 'The Fedi wallet showing recent transactions'],
]
let screenIndex = 0
function showScreen(index) {
    screenIndex = (index + screens.length) % screens.length
    const [name, description] = screens[screenIndex]
    document.querySelectorAll('.phone img, #zoom img').forEach(img => {
        img.alt = description
        img.src = 'assets/' + name + '.webp'
    })
    select('#fedi .screens', screenIndex)
    select('#zoom .screens', screenIndex)
}
const zoom = find('#zoom')
find('.phone').addEventListener('click', () => zoom.showModal())
zoom.addEventListener('click', event => {
    if (event.target === zoom || event.target.closest('#zoom > button')) zoom.close()
})
bind('#fedi .screens', showScreen)
bind('#zoom .screens', showScreen)
swipe(find('.phone'), direction => showScreen(screenIndex + direction))
swipe(find('#zoom img'), direction => showScreen(screenIndex + direction))

const eras = [
    ['1926', '1939', 'Chapter 1'],
    ['1940', '1958', 'Chapter 2'],
    ['1958', '1990', 'Chapters 3 and 4'],
    ['1991', '2009', 'Chapters 5 and 6'],
    ['2010', '2023', 'Chapters 7 and 8'],
    ['2024', 'Today', 'Chapters 9 and 10'],
]

eras.forEach(() => find('.chapters').append(document.createElement('i')))
let era = 0
function changeEra(direction) {
    era = (era + direction + eras.length) % eras.length
    const [year, last, chapters] = eras[era]
    find('.timeline b').textContent = year + ' to ' + last
    find('.timeline span span').textContent = chapters
    Array.from(find('.chapters').children).forEach((item, i) => item.classList.toggle('current', i === era))
}
changeEra(0)
bind('.timeline', index => changeEra(index ? 1 : -1))
swipe(find('.timeline'), changeEra)

const collection = find('.collection')
const projects = [find('#fedi'), find('#museum')]
function showProject(index) {
    select('.pick-project', index)
    projects.forEach((project, i) => {
        project.hidden = lead === 'work' && i !== index
        project.classList.toggle('showing', lead === 'work' && i === index)
    })
}

let featured = params.get('project') === 'museum' ? 1 : 0

const opinions = {
    off: 'The buyer sees what they can test each week. A technical reader may still wonder how the team works.',
    process: 'I’d explain the method here. Buyers see the result first, then learn which decisions an engineer makes.',
    front: 'This puts a technical term before the buyer’s problem. It could interest engineering leads, but a general buyer has to work harder to understand the offer.',
}

function url(studio) {
    const link = new URL('home.html', location.href)
    if (studio) link.searchParams.set('studio', '1')
    link.searchParams.set('lead', lead)
    if (lead === 'work' && featured) link.searchParams.set('project', 'museum')
    if (method !== options[lead].method) link.searchParams.set('method', method)
    return link.href
}

function wording() {
    const upFront = method === 'front'
    clock(daytime)
    find('.press p').textContent = upFront
        ? 'We use agentic engineering to connect your software so staff can stop copying the same details between systems.'
        : pressText
    find('.exhibition h1').textContent = upFront ? 'Agentic engineering in practice' : 'Software we’ve built'
    find('#method-name').textContent = method === 'process' ? 'Agentic engineering' : 'Development and testing'
    engineering.textContent = method === 'off'
        ? 'We build and test the software in small releases. Each week you try the latest version with your staff and talk directly to the engineers about what to change.'
        : explanation
    select('#methods', Object.keys(opinions).indexOf(method))
    find('#opinion').textContent = opinions[method]
    find('#preview-text').href = upFront ? '#top' : '#approach'
    find('#view').href = url(false)
    find('#copy-link').textContent = 'Copy link'
    find('#copy-feedback').hidden = true
}

function present() {
    const choice = options[lead]
    root.dataset.lead = lead
    root.toggleAttribute('data-studio', comparing)
    document.title = (comparing ? 'Compare homepages' : choice.title) + ' | SetLife Solutions'
    const plan = find('#plan')
    const work = find('#work')
    if (lead === 'work') work.after(plan)
    else work.before(plan)
    const first = lead === 'service' ? 1 : 0
    collection.prepend(projects[first])
    showProject(featured)
    const task = find('.tasks #' + choice.task)
    task.parentNode.prepend(task)
    document.querySelectorAll('.tasks details').forEach(item => { item.open = item === task })
    setExample(choice.task)
    find('#studio').hidden = !comparing
    find('#angle').textContent = choice.name
    find('#tradeoff').textContent = choice.reason
    document.querySelectorAll('#evidence p').forEach(item => { item.hidden = item.dataset.for !== lead })
    select('#leads', Object.keys(options).indexOf(lead))
    daytime = false
    wording()
}

bind('.pick-project', index => {
    featured = index
    showProject(featured)
    find('#view').href = url(false)
    find('#copy-link').textContent = 'Copy link'
    find('#copy-feedback').hidden = true
    history.replaceState(null, '', url(comparing))
})

if (comparing) {
    bind('#leads', (index, key) => {
        if (lead !== key) {
            lead = key
            method = options[lead].method
            present()
            history.replaceState(null, '', url(true))
        }
        window.scrollTo({ top: 0, behavior: 'instant' })
    })
    bind('#methods', (index, key) => {
        method = key
        wording()
        history.replaceState(null, '', url(true))
    })
    find('#why').addEventListener('click', () => {
        notes.showModal()
        notes.scrollTop = 0
    })
    find('#close').addEventListener('click', () => notes.close())
    notes.addEventListener('click', event => {
        if (event.target === notes) notes.close()
    })
    find('#preview-text').addEventListener('click', () => notes.close())
    find('#copy-link').addEventListener('click', async event => {
        const button = event.currentTarget
        const target = url(false)
        try {
            await navigator.clipboard.writeText(target)
            button.textContent = 'Link copied'
        } catch {
            find('#copy-feedback').hidden = false
            find('#copy-feedback').textContent = target
        }
    })
}

present()
function openAnchor() {
    const item = document.getElementById(location.hash.slice(1))
    if (item && item.matches('.tasks details')) item.open = true
    if (lead === 'work' && projects.includes(item)) {
        featured = projects.indexOf(item)
        showProject(featured)
        find('#view').href = url(false)
        item.scrollIntoView()
    }
}

window.addEventListener('hashchange', openAnchor)
openAnchor()
