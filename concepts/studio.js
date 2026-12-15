const directions = {
    service: {
        name: 'City Hall',
        reason: 'A resident applies at night and a reviewer picks it up in the morning. The story gives both people a role. A business buyer may assume we only work with government.',
    },
    speed: {
        name: 'Paperwork',
        reason: 'Operations teams can put a number on duplicate work before a call. The calculator measures time spent. It can’t predict how much an integration will save. The focus on data entry can undersell bigger projects.',
    },
    work: {
        name: 'Portfolio',
        reason: 'A buyer checking a referral can inspect a product immediately. Fedi and the museum show range, though neither demonstrates past government work. I’d use this approach for the projects page.',
    },
}

const opinions = {
    off: 'The buyer sees what they can test each week. A technical reader may still wonder how the team works.',
    process: 'I’d explain the method here. Buyers see the result first, then learn which decisions an engineer makes.',
    front: 'This puts a technical term before the buyer’s problem. It could interest engineering leads, but a general buyer has to work harder to understand the offer.',
}

export default function mountStudio({ find, bind, select, url, changeLead, changeMethod }) {
    document.body.insertAdjacentHTML('beforeend', `
    <aside id="studio" aria-label="Compare homepages">
        <div role="group" aria-label="Homepage designs" id="leads">
            <button data-choice="service" aria-pressed="true">City Hall</button>
            <button data-choice="speed" aria-pressed="false">Paperwork</button>
            <button data-choice="work" aria-pressed="false">Portfolio</button>
        </div>
        <button type="button" id="why" aria-haspopup="dialog">Why?</button>
    </aside>
    <dialog aria-labelledby="angle" id="notes">
        <div class="sheet">
            <button type="button" id="close" aria-label="Close"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button>
            <h2 id="angle"></h2>
            <p id="tradeoff"></p>
            <div id="evidence">
                <p data-for="service">The <a href="https://www.gov.uk/service-manual/service-standard/point-2-solve-a-whole-problem">UK Service Standard</a> asks teams to solve a whole problem. Seeing both sides of the application shows how the work fits together.</p>
                <p data-for="speed">The <a href="https://playbook.cio.gov/#play4">US Digital Services Playbook</a> recommends small releases people can test. One repeated task gives a buyer somewhere to start.</p>
                <p data-for="work">In a <a href="https://www.nashville.gov/sites/default/files/2026-02/1027664__Nashville.gov_Website_Re-design_User_Engagement_and_Deployment.pdf?ct=1770926013#page=2">Nashville website evaluation</a>, similar projects counted for 30 of 100 first-round points. The approach counted for 35. Buyers need to see both.</p>
            </div>
            <h3>How much should we say about agents?</h3>
            <div id="methods" role="group" aria-label="Where to mention agentic engineering">
                <button data-choice="off" aria-pressed="false">Leave it out</button>
                <button data-choice="process" aria-pressed="true">In the process</button>
                <button data-choice="front" aria-pressed="false">Up front</button>
            </div>
            <p id="opinion"></p>
            <a id="preview-text" href="#approach">See the wording</a>
            <div class="sharing">
                <a class="action" id="view" href="home.html">View full page</a>
                <button id="copy-link">Copy link</button>
            </div>
            <p id="copy-feedback" role="status" hidden></p>
        </div>
    </dialog>`)
    const notes = find('#notes')
    document.title = 'Compare homepages | SetLife Solutions'
    bind('#leads', (index, key) => {
        changeLead(key)
        window.scrollTo({ top: 0, behavior: 'instant' })
    })
    bind('#methods', (index, key) => changeMethod(key))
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

    return (lead, method) => {
        const choice = directions[lead]
        find('#angle').textContent = choice.name
        find('#tradeoff').textContent = choice.reason
        document.querySelectorAll('#evidence p').forEach(item => { item.hidden = item.dataset.for !== lead })
        select('#leads', Object.keys(directions).indexOf(lead))
        select('#methods', Object.keys(opinions).indexOf(method))
        find('#opinion').textContent = opinions[method]
        find('#preview-text').href = method === 'front' ? '#top' : '#approach'
        find('#view').href = url(false)
        find('#copy-link').textContent = 'Copy link'
        find('#copy-feedback').hidden = true
    }
}
