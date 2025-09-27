import { createContext, useEffect, useState } from "react"
import { getAllLocalStorage } from "../services/storage"

export interface IUserContext {
  id: string
  name: string
  email: string
  balance?: number
}

interface IAppContext {
  user: IUserContext | null
  setUser: (user: IUserContext | null) => void
  isLoggedIn: boolean
  setIsLoggedIn: (isLoggedIn: boolean) => void
}

export const AppContext = createContext({} as IAppContext)

export const AppContextProvider = ({ children }: any) => {
  const [ isLoggedIn, setIsLoggedIn ] = useState<boolean>(false)
  const [ user, setUser ] = useState<IUserContext | null>(null)

  useEffect(() => {
    const storage = getAllLocalStorage()
    if (storage) {
      const parsed = JSON.parse(storage)
      if (typeof parsed?.login === 'boolean') setIsLoggedIn(parsed.login)
      if (parsed?.user) setUser(parsed.user)
    }
  }, [])

  return (
    <AppContext.Provider value={{ user, setUser, isLoggedIn, setIsLoggedIn }}>
      { children }
    </AppContext.Provider>
  )
}