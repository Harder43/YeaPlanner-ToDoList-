import { getStats, tasks } from './tasks.js'

export let currentFilter = 'all'

export const applyFilter = filter => {
  currentFilter = filter
  switch (filter) {
    case 'active':
      return tasks.filter(t => !t.completed)
    case 'completed':
      return tasks.filter(t => t.completed)
    default:
      return tasks
  }
}

export const bindFilterEvents = (activeCheckbox, completedCheckbox, renderTasks) => {
  activeCheckbox.addEventListener('change', () => {
    if (activeCheckbox.checked) {
      completedCheckbox.checked = false
      currentFilter = 'active'
    } else {
      currentFilter = 'all'
    }
    renderTasks(currentFilter)
  })

  completedCheckbox.addEventListener('change', () => {
    if (completedCheckbox.checked) {
      activeCheckbox.checked = false
      currentFilter = 'completed'
    } else {
      currentFilter = 'all'
    }
    renderTasks(currentFilter)
  })
}
