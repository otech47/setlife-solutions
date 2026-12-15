const directions = {
    handoff: {
        name: 'Handoff',
        reason: 'An IT lead can check how a second supplier would take over. Write Stuff Books hosts its own copy of the museum website we built for them. The brief makes the handoff tangible, though a single file can’t show how we’d transfer a production database.',
    },
    record: {
        name: 'Record',
        reason: 'Use this approach for a buyer replacing a vendor. WorkSTEPS shows that we can take responsibility for an existing system over several years. A buyer looking for a government reference will still need one.',
    },
    scope: {
        name: 'Scope',
        reason: 'This helps a manager explain a purchase before a budget meeting. The test and exclusions give vendors the same work to price. A fixed price only makes sense once we know which systems we can access.',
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
            <button data-choice="handoff" aria-pressed="true">Handoff</button>
            <button data-choice="record" aria-pressed="false">Record</button>
            <button data-choice="scope" aria-pressed="false">Scope</button>
        </div>
        <button type="button" id="why" aria-haspopup="dialog">Why?</button>
    </aside>
    <dialog aria-labelledby="angle" id="notes">
        <div class="sheet">
            <button type="button" id="close" aria-label="Close"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button>
            <h2 id="angle"></h2>
            <p id="tradeoff"></p>
            <div id="evidence">
                <p data-for="handoff">A <a href="https://www.michigan.gov/-/media/Project/Websites/dtmb/Procurement/Contracts/005/210000001444.pdf?rev=c3782921412c4833ae03c194b452ac33#page=104">Michigan software contract</a> specifies source code, documentation and build instructions for the next team. The <a href="https://playbook.cio.gov/#play5">US Digital Services Playbook</a> also asks for an exit plan.</p>
                <p data-for="record">In <a href="https://www.nashville.gov/sites/default/files/2026-02/1027664__Nashville.gov_Website_Re-design_User_Engagement_and_Deployment.pdf?ct=1770926013#page=2">Nashville’s website evaluation</a>, comparable projects counted for 30 of the first 100 points. Reviewers questioned government references that lacked the relevant Drupal work.</p>
                <p data-for="scope"><a href="https://www.nashville.gov/sites/default/files/2026-02/1027664__Nashville.gov_Website_Re-design_User_Engagement_and_Deployment.pdf?ct=1770926013#page=2">Nashville</a> gave the proposed approach 35 out of 100 points in its first round. The <a href="https://playbook.cio.gov/#play5">US Digital Services Playbook</a> recommends contracts that require frequent deliveries.</p>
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
        requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' }))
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
        select('#leads', Array.from(find('#leads').children).findIndex(button => button.dataset.choice === lead))
        select('#methods', Object.keys(opinions).indexOf(method))
        find('#opinion').textContent = opinions[method]
        find('#preview-text').href = method === 'front' ? '#top' : '#approach'
        find('#view').href = url(false)
        find('#copy-link').textContent = 'Copy link'
        find('#copy-feedback').hidden = true
    }
}
