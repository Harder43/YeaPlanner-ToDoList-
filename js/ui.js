import { toggleTask, removeTask, updateTask, getStats } from './tasks.js'
import { applyFilter } from './filters.js'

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

export const renderTasks = () => {
  const filteredTasks = applyFilter()
  selectors.listEl.innerHTML = ''

  if (filteredTasks.length === 0) {
    selectors.listSection.hidden = true
    selectors.emptySection.hidden = false
  } else {
    selectors.listSection.hidden = false
    selectors.emptySection.hidden = true

    filteredTasks.forEach(task => {
      const clone = selectors.template.content.cloneNode(true)
      const li = clone.querySelector('li')
      li.dataset.id = task.id
      li.querySelector('[data-js-text]').textContent = task.title
      li.querySelector('[data-js-status]').checked = task.completed
      selectors.listEl.appendChild(clone)
    })
  }

  updateStats()
}

export const bindListEvents = () => {
  selectors.listEl.addEventListener('click', e => {
    const li = e.target.closest('li')
    if (!li) return
    const id = li.dataset.id

    if (e.target.closest('[data-js-delete]')) {
      removeTask(id)
      renderTasks()
    } else if (e.target.closest('[data-js-edit]')) {
      const textEl = li.querySelector('[data-js-text]')
      const editBtn = li.querySelector('[data-js-edit]')
      const saveBtn = li.querySelector('[data-js-save]')
      const cancelBtn = li.querySelector('[data-js-cancel]')
      textEl.contentEditable = true
      textEl.focus()
      editBtn.hidden = true
      saveBtn.hidden = false
      cancelBtn.hidden = false
    } else if (e.target.closest('[data-js-save]')) {
      const textEl = li.querySelector('[data-js-text]')
      const newTitle = textEl.textContent.trim()
      if (newTitle) updateTask(id, newTitle)
      textEl.contentEditable = false
      li.querySelector('[data-js-edit]').hidden = false
      li.querySelector('[data-js-save]').hidden = true
      li.querySelector('[data-js-cancel]').hidden = true
      renderTasks()
    } else if (e.target.closest('[data-js-cancel]')) {
      const textEl = li.querySelector('[data-js-text]')
      const originalTask = applyFilter().find(t => t.id === id)
      if (originalTask) textEl.textContent = originalTask.title
      textEl.contentEditable = false
      li.querySelector('[data-js-edit]').hidden = false
      li.querySelector('[data-js-save]').hidden = true
      li.querySelector('[data-js-cancel]').hidden = true
    }
  })

  selectors.listEl.addEventListener('change', e => {
    const li = e.target.closest('li')
    if (!li) return
    const id = li.dataset.id
    if (e.target.matches('[data-js-status]')) {
      toggleTask(id)
      renderTasks()
    }
  })
}
