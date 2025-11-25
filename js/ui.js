import { tasks, toggleTask, removeTask, updateTask, getStats } from './tasks.js'
import { applyFilter, currentFilter } from './filters.js'

export const selectors = {
  listSection: document.querySelector('.task-list-section'),
  listEl: document.querySelector('.task-list-section__list'),
  emptySection: document.querySelector('.empty-list-section'),
  totalEl: document.querySelector('[data-js-total]'),
  completedEl: document.querySelector('[data-js-completed]'),
  template: document.getElementById('task-item-template'),
}

export const updateStats = () => {
  const stats = getStats()
  selectors.totalEl.textContent = stats.total
  selectors.completedEl.textContent = `${stats.completed} из ${stats.total}`
}

export const renderTasks = (filter = currentFilter) => {
  const filteredTasks = applyFilter(filter)

  if (filteredTasks.length === 0) {
    selectors.listSection.hidden = true
    selectors.emptySection.hidden = false
    updateStats()
    return
  } else {
    selectors.listSection.hidden = false
    selectors.emptySection.hidden = true
  }

  selectors.listEl.innerHTML = ''

  filteredTasks.map(task => {
    const clone = selectors.template.content.cloneNode(true)
    const li = clone.querySelector('li')
    li.dataset.id = task.id

    const textEl = clone.querySelector('[data-js-text]')
    textEl.textContent = task.title

    const statusCheckbox = clone.querySelector('[data-js-status]')
    statusCheckbox.checked = task.completed

    statusCheckbox.addEventListener('change', () => {
      toggleTask(task.id)
      renderTasks(filter)
    })

    clone.querySelector('[data-js-delete]').addEventListener('click', () => {
      removeTask(task.id)
      renderTasks(filter)
    })

    const editBtn = clone.querySelector('[data-js-edit]')
    const saveBtn = clone.querySelector('[data-js-save]')
    const cancelBtn = clone.querySelector('[data-js-cancel]')

    editBtn.addEventListener('click', () => {
      textEl.contentEditable = true
      textEl.focus()
      editBtn.hidden = true
      saveBtn.hidden = false
      cancelBtn.hidden = false
    })

    saveBtn.addEventListener('click', () => {
      const newTitle = textEl.textContent.trim()
      if (newTitle) updateTask(task.id, newTitle)
      textEl.contentEditable = false
      editBtn.hidden = false
      saveBtn.hidden = true
      cancelBtn.hidden = true
      renderTasks(filter)
    })

    cancelBtn.addEventListener('click', () => {
      textEl.textContent = task.title
      textEl.contentEditable = false
      editBtn.hidden = false
      saveBtn.hidden = true
      cancelBtn.hidden = true
    })

    selectors.listEl.appendChild(clone)
  })

  updateStats()
}

export const initObserver = () => {
  const observer = new MutationObserver(() => {
    updateStats()
  })

  observer.observe(selectors.listEl, { childList: true, subtree: true })
}
