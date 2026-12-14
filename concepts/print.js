const buttons = Array.from(document.querySelectorAll('.choices button'))
const panels = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')))
const layers = document.querySelectorAll('.inks g')

function selectGoal(index) {
    buttons.forEach((button, i) => {
        button.setAttribute('aria-pressed', i === index)
        panels[i].hidden = i !== index
    })
    drawPrint(layers, index)
}

function selectedGoal() {
    return panels.findIndex(panel => panel.id === 'goal-' + location.hash.slice(1))
}

buttons.forEach((button, i) => button.addEventListener('click', () => {
    selectGoal(i)
    history.replaceState(null, '', '#' + panels[i].id.slice('goal-'.length))
}))
window.addEventListener('hashchange', () => {
    const index = selectedGoal()
    if (index >= 0 || !location.hash) selectGoal(Math.max(0, index))
})
selectGoal(Math.max(0, selectedGoal()))
