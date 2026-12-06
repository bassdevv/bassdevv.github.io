import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'pet'
const listeners = new Set<() => void>()

const read = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'off'
  } catch {
    return true
  }
}

let enabled = read()

export function setPetEnabled(next: boolean) {
  if (next === enabled) return
  enabled = next
  try {
    localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off')
  } catch {
    return
  } finally {
    listeners.forEach((l) => l())
  }
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function usePetEnabled() {
  return useSyncExternalStore(subscribe, () => enabled)
}
