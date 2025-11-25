import { selectors, renderTasks, initObserver } from './ui.js'
import { addTask } from './tasks.js'
import { bindFilterEvents } from './filters.js'

const modal = document.getElementById('modal')
const modalClose = document.getElementById('modal-close')

const showModal = () => (modal.style.display = 'flex')
const closeModal = () => (modal.style.display = 'none')

modalClose.addEventListener('click', closeModal)
modal.addEventListener('click', e => {
  if (e.target === modal) closeModal()
})

const form = document.forms['todo-form']
const input = form.elements['title']
const activeCheckbox = document.querySelector('[data-js-active-only]')
const completedCheckbox = document.querySelector('[data-js-completed-only]')

form.addEventListener('submit', e => {
  e.preventDefault()

  const title = input.value.trim()

  if (!title) {
    showModal()
    return
  }

  addTask(title)
  input.value = ''
  renderTasks()
})

bindFilterEvents(activeCheckbox, completedCheckbox, renderTasks)
initObserver()

renderTasks()
