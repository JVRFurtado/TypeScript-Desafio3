import { api } from "../api"

export interface IAuthUser {
  id: string
  name: string
  email: string
  balance: number
}

type LoginSuccess = {
  success: true
  user: IAuthUser
}

type LoginFail = {
  success: false
}

export type LoginResult = LoginSuccess | LoginFail

export const login = async (email: string, password: string): Promise<LoginResult> => {
  const data: any = await api

  const isValid = email === data.email && password === data.password

  if (!isValid) return { success: false }

  const user: IAuthUser = {
    id: data.id,
    name: data.name,
    email: data.email,
    balance: data.balance,
  }

  return { success: true, user }
}