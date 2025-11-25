import { getStats, tasks, getTasks } from './tasks.js'
import { renderTasks } from './ui.js'

export let currentFilter = 'all'
export const getCurrentFilter = () => currentFilter
export const setCurrentFilter = value => {
  currentFilter = value
}

export const applyFilter = () => {
  switch (currentFilter) {
    case 'active':
      return tasks.filter(t => !t.completed)
    case 'completed':
      return tasks.filter(t => t.completed)
    default:
      return [...tasks]
  }
}

export const bindFilterEvents = (activeCheckbox, completedCheckbox) => {
  const updateFilter = filterName => {
    setCurrentFilter(filterName)

    if (filterName === 'active') completedCheckbox.checked = false
    if (filterName === 'completed') activeCheckbox.checked = false

    renderTasks()
  }

  activeCheckbox.addEventListener('change', () => {
    updateFilter(activeCheckbox.checked ? 'active' : 'all')
  })

  completedCheckbox.addEventListener('change', () => {
    updateFilter(completedCheckbox.checked ? 'completed' : 'all')
  })
}
