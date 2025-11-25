import { saveTasks, loadTasks } from './storage.js'

export let tasks = loadTasks()
export const getTasks = () => [...tasks]

export const addTask = title => {
  const task = { id: Date.now().toString(), title, completed: false }
  tasks.push(task)
  saveTasks(tasks)
  return task
}

export const removeTask = id => {
  tasks = tasks.filter(task => task.id !== id)
  saveTasks(tasks)
}

export const toggleTask = id => {
  const task = tasks.find(task => task.id === id)
  if (task) task.completed = !task.completed
  saveTasks(tasks)
}

export const updateTask = (id, title) => {
  const task = tasks.find(task => task.id === id)
  if (task) task.title = title
  saveTasks(tasks)
}

export const getStats = () => {
  const total = tasks.length
  const completed = tasks.filter(t => t.completed).length
  return { total, completed }
}
