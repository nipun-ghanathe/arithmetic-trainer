// 12-19 tables
A_MIN = 12
A_MAX = 19
B_MIN = 2
B_MAX = 19

// // 2-digit multiplication
// A_MIN = 12
// A_MAX = 99
// B_MIN = 2
// B_MAX = 99

// // doubling
// A_MIN = 11
// A_MAX = 99
// B_MIN = 2
// B_MAX = 2

let a
let b

function get_question() {
  const a = Math.floor(Math.random() * (A_MAX - A_MIN + 1) + A_MIN)
  const b = Math.floor(Math.random() * (B_MAX - B_MIN + 1) + B_MIN)
  return [a, b]
}

function update_question() {
  const q = document.querySelector('.question')
  ;[a, b] = get_question()
  q.textContent = `${a} x ${b}`
}

const ab = document.querySelector('.answer-box')
ab.addEventListener('input', () => {
  const answer = ab.value
  if (Number(answer) === a * b) {
    update_question()
    ab.value = ''
  }
})

update_question()
