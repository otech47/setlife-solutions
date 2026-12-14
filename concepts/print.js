const goals = [
    {
        title: 'Start with one task.',
        text: 'Choose the first thing a customer should be able to do. We’ll design and build that part of your software so you can test it early.',
        example: 'For CareerScore, we built a way for students to track job applications and for schools to follow their progress.',
        client: 'CareerScore',
        id: 9,
    },
    {
        title: 'Fix the slowest step.',
        text: 'Show us where people get stuck in your software. We’ll prototype a shorter path and test it with the people who use it.',
        example: 'For WorkSTEPS, we built and tested a new interface for employment testing and rewrote two older codebases.',
        client: 'WorkSTEPS',
        id: 8,
    },
    {
        title: 'Decide what can wait.',
        text: 'Walk an engineer through your idea. We’ll identify what the software needs at launch, estimate the work and explain what you can leave for later.',
        example: 'For Guatt, we assessed the scope of a banking app and mapped the business rules and system architecture for its first working version.',
        client: 'Guatt',
        id: 10,
    },
]
const buttons = document.querySelectorAll('.choices button')
const result = document.querySelector('.recommendation')
const layers = document.querySelectorAll('.inks g')

function selectGoal(index) {
    const goal = goals[index]
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index))
    result.querySelector('h2').textContent = goal.title
    const paragraphs = result.querySelectorAll('p')
    paragraphs[0].textContent = goal.text
    paragraphs[1].textContent = goal.example
    const link = result.querySelector('a')
    link.textContent = 'See ' + goal.client
    link.href = 'https://www.setlife.solutions/projects/' + goal.id
    drawPrint(layers, index)
}

buttons.forEach((button, i) => button.addEventListener('click', () => selectGoal(i)))
drawPrint(layers, 0)
