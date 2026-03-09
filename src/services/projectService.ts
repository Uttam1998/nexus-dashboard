import { delay } from './api'
import { mockProjects } from './mock/projects'

export async function fetchProjects() {
  await delay(500)
  return mockProjects
}
