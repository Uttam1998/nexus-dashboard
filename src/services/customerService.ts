import { delay } from './api'
import { mockCustomers } from './mock/users'

export async function fetchCustomers() {
  await delay(500)
  return mockCustomers
}
