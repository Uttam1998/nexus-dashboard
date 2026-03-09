import { delay } from './api'
import { mockReports } from './mock/reports'

export async function fetchReports() {
  await delay(400)
  return mockReports
}
