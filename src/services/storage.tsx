export interface IUserLS {
  id: string
  name: string
  email: string
  balance?: number
}

export interface IDIoBank {
  login: boolean
  user?: IUserLS | null
}

export const getAllLocalStorage = (): string | null  => {
  return localStorage.getItem('diobank')
}

export const createLocalStorage = (): void => {
  localStorage.setItem('diobank', JSON.stringify({ login: false }))
}

export const changeLocalStorage = (newState: Partial<IDIoBank>): void => {
  const storage = getAllLocalStorage()
  const current = storage ? JSON.parse(storage) : {}
  const merged = { ...current, ...newState }
  localStorage.setItem('diobank', JSON.stringify(merged))
}