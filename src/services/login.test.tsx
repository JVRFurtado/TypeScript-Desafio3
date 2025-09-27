import { login } from "./login"

describe('login', () => {
  it('Deve retornar success=true e user quando email e senha forem válidos', async () => {
    const res = await login('cleison@dio.bank', 'VerdaStone')
    expect(res.success).toBe(true)
    if (res.success) {
      expect(res.user).toEqual(
        expect.objectContaining({
          id: '0',
          name: 'Cleison da Silva',
          email: 'cleison@dio.bank',
        })
      )
    }
  })

  it('Deve retornar success=false quando o email for inválido', async () => {
    const res = await login('email@invalido.com', 'VerdaStone')
    expect(res.success).toBe(false)
  })

  it('Deve retornar success=false quando a senha for inválida', async () => {
    const res = await login('cleison@dio.bank', 'SenhaErrada')
    expect(res.success).toBe(false)
  })
})