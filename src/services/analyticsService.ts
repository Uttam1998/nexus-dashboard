import { delay } from './api'
import {
  mockTrafficSources,
  mockGrowthOverTime,
  mockDeviceData,
  mockSessionDuration,
} from './mock/analytics'

export async function fetchTrafficSources() {
  await delay(400)
  return mockTrafficSources
}

export async function fetchGrowthOverTime() {
  await delay(450)
  return mockGrowthOverTime
}

export async function fetchDeviceData() {
  await delay(350)
  return mockDeviceData
}

export async function fetchSessionDuration() {
  await delay(400)
  return mockSessionDuration
}
