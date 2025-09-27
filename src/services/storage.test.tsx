import { changeLocalStorage } from "./storage"

describe('storage (extra)', () => {
  const mockSetItem = jest.spyOn(Storage.prototype, 'setItem')

  it('Deve salvar os dados do usuário ao logar', () => {
    const user = { id: '0', name: 'Cleison da Silva', email: 'cleison@dio.bank' }
    changeLocalStorage({ login: true, user })
    expect(mockSetItem).toHaveBeenCalledWith('diobank', JSON.stringify({ login: true, user }))
  })
})