const reset = document.querySelector('#reset')
const plus = document.querySelector('#plus')
const minus = document.querySelector('#minus')
const counterNum = document.querySelector('#count__num')

function increaseCounterNum() {
    let current = Number(counterNum.textContent)
    current++
    counterNum.textContent = current
}

function decreaseCounterNum() {
    let current = Number(counterNum.textContent)
    current--
    counterNum.textContent = current
}

function resetCounterNum() {
    counterNum.textContent = 0
}

plus.addEventListener('click', increaseCounterNum)
minus.addEventListener('click', decreaseCounterNum)
reset.addEventListener('click', resetCounterNum)