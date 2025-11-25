import { addTask } from './tasks.js'
import { renderTasks, bindListEvents, selectors } from './ui.js'
import { getCurrentFilter, setCurrentFilter } from './filters.js'

const modal = document.getElementById('modal')
const modalClose = document.getElementById('modal-close')

const openModal = () => modal.classList.add('modal--open')
const closeModal = () => modal.classList.remove('modal--open')

modalClose.addEventListener('click', closeModal)
modal.addEventListener('click', e => {
  if (e.target === modal) closeModal()
})

const form = document.forms['todo-form']
const input = form.elements['title']
const activeCheckbox = document.querySelector('[data-js-active-only]')
const completedCheckbox = document.querySelector('[data-js-completed-only]')

activeCheckbox.addEventListener('change', () => {
  if (activeCheckbox.checked) {
    completedCheckbox.checked = false
    setCurrentFilter('active')
  } else setCurrentFilter('all')
  renderTasks()
})

completedCheckbox.addEventListener('change', () => {
  if (completedCheckbox.checked) {
    activeCheckbox.checked = false
    setCurrentFilter('completed')
  } else setCurrentFilter('all')
  renderTasks()
})

form.addEventListener('submit', e => {
  e.preventDefault()
  const title = input.value.trim()
  if (!title) {
    openModal()
    return
  }
  addTask(title)
  input.value = ''
  renderTasks()
})

renderTasks()
bindListEvents()
