const find = selector => document.querySelector(selector)
const root = document.documentElement
const params = new URLSearchParams(location.search)
const comparing = params.get('studio') === '1'
const options = {
    handoff: {
        title: 'Custom software your team can run',
        color: '#e8e8e6',
        task: 'service',
        method: 'process',
    },
    record: {
        title: 'Software development and maintenance',
        color: '#0d141b',
        task: 'upgrade',
        method: 'off',
    },
    scope: {
        title: 'Define a first release',
        color: '#1739c5',
        task: 'service',
        method: 'off',
    },
    speed: {
        title: 'Business software and systems integration',
        color: '#f93704',
        task: 'paperwork',
        method: 'off',
    },
    work: {
        title: 'Software projects',
        color: '#0c0e14',
        task: 'product',
        method: 'process',
    },
}
let updateStudio
const engineering = find('#method-description')
const explanation = engineering.textContent
const scope = find('#inquiry .wrap > p')
const projectTypes = {
    service: [find('#inquiry h2').textContent, scope.textContent],
    paperwork: ['Which systems need to share data?', 'Tell us where the information comes from and where you need it to go. We’ll look at what an integration would take and what fits your budget.'],
    upgrade: ['Ready to replace an old system?', 'Tell us what the current software does well and where it slows you down. We’ll discuss how to test a replacement while your team keeps working.'],
    product: ['What are you planning?', 'Tell us what your first customers need to do. We’ll discuss what to test with them and what fits your budget.'],
}
const descriptions = [
    ['.handoff .intro', 'We use agentic engineering to build custom software. Your team gets the code, instructions and tests to run it independently.'],
    ['.record .intro', 'We’ve supported WorkSTEPS since 2019. Today we use agentic engineering to maintain its employment testing software.'],
    ['.scope .intro', 'We use agentic engineering to build software for a fixed price. Before we quote, we agree on a test your staff will run.'],
    ['.press p', 'We use agentic engineering to connect your software so staff can stop copying the same details between systems.'],
].map(([selector, alternative]) => {
    const intro = find(selector)
    return { intro, alternative, original: intro.textContent }
})
let lead = root.dataset.lead
let method = ['front', 'off', 'process'].includes(params.get('method')) ? params.get('method') : options[lead].method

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
    service: 'We need a cost estimate for replacing a shared spreadsheet. Staff should be able to assign each request once and see who has it. Our IT team will manage access after launch.',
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

find('#copy-test').addEventListener('click', async () => {
    const test = find('#handoff-test')
    const result = find('#test-result')
    try {
        await navigator.clipboard.writeText(test.textContent)
        result.textContent = 'Test copied.'
    } catch {
        const range = document.createRange()
        range.selectNodeContents(test)
        window.getSelection().removeAllRanges()
        window.getSelection().addRange(range)
        result.textContent = 'Copy the selected text.'
    }
})

find('#print-record').addEventListener('click', () => window.print())

const jobs = {
    search: [find('#criterion').textContent, find('#exclusion').textContent],
    import: [
        'Upload the same file twice. Each valid row should appear once. Staff should see the row number and reason for each rejection.',
        'Correcting earlier imports or connecting other file formats.',
    ],
    archive: [
        'Search for a name in a photo caption. Open the photo and follow the link to its chapter, all on a phone.',
        'Scanning originals or clearing publication rights.',
    ],
}

const job = find('#job')
if (Object.hasOwn(jobs, params.get('job'))) job.value = params.get('job')
function previewJob() {
    const [criterion, exclusion] = jobs[job.value]
    find('#criterion').textContent = criterion
    find('#exclusion').textContent = exclusion
    find('#write-brief').href = 'brief.html?project=' + job.value
}
job.addEventListener('change', () => {
    previewJob()
    history.replaceState(null, '', url(comparing))
    updateStudio?.(lead, method)
})
previewJob()
window.addEventListener('pageshow', previewJob)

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

function url(studio) {
    const link = new URL('home.html', location.href)
    if (studio) link.searchParams.set('studio', '1')
    link.searchParams.set('lead', lead)
    if (lead === 'scope' && job.value !== 'search') link.searchParams.set('job', job.value)
    if (lead === 'work' && featured) link.searchParams.set('project', 'museum')
    if (method !== options[lead].method) link.searchParams.set('method', method)
    return link.href
}

function wording() {
    const upFront = method === 'front'
    descriptions.forEach(({ intro, alternative, original }) => {
        intro.textContent = upFront ? alternative : original
    })
    find('.exhibition h1').textContent = upFront ? 'Agentic engineering in practice' : 'Software we’ve built'
    find('#method-name').textContent = method === 'process' ? 'Agentic engineering' : 'Development and testing'
    engineering.textContent = method === 'off'
        ? 'We build and test the software in small releases. Each week you try the latest version with your staff and talk directly to the engineers about what to change.'
        : explanation
    updateStudio?.(lead, method)
}

function present() {
    const choice = options[lead]
    root.dataset.lead = lead
    root.toggleAttribute('data-studio', comparing)
    if (!comparing) document.title = choice.title + ' | SetLife Solutions'
    const plan = find('#plan')
    const work = find('#work')
    if (lead === 'work') work.after(plan)
    else work.before(plan)
    const first = lead === 'handoff' ? 1 : 0
    collection.prepend(projects[first])
    showProject(featured)
    const task = find('.tasks #' + choice.task)
    task.parentNode.prepend(task)
    document.querySelectorAll('.tasks details').forEach(item => { item.open = item === task })
    setExample(choice.task)
    find('meta[name="theme-color"]').content = choice.color
    wording()
}

bind('.pick-project', index => {
    featured = index
    showProject(featured)
    updateStudio?.(lead, method)
    history.replaceState(null, '', url(comparing))
})

present()
function openAnchor() {
    const item = document.getElementById(location.hash.slice(1))
    if (item && item.matches('.tasks details')) item.open = true
    if (lead === 'work' && projects.includes(item)) {
        featured = projects.indexOf(item)
        showProject(featured)
        updateStudio?.(lead, method)
        item.scrollIntoView()
    }
}

window.addEventListener('hashchange', openAnchor)
openAnchor()

if (comparing) {
    import('./studio.js').then(({ default: mountStudio }) => {
        updateStudio = mountStudio({
            find,
            bind,
            select,
            url,
            changeLead(key) {
                if (key === lead) return
                lead = key
                method = options[lead].method
                present()
                history.replaceState(null, '', url(true))
            },
            changeMethod(key) {
                method = key
                wording()
                history.replaceState(null, '', url(true))
            },
        })
        updateStudio(lead, method)
    })
}
