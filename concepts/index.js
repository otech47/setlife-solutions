const logo = document.querySelector('canvas')
new ResizeObserver(() => paintMark(logo)).observe(logo)
drawPrint(document.querySelectorAll('.inks g'), 0)
