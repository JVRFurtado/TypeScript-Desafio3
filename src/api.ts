const conta = {
    email: 'cleison@dio.bank',
    password: 'VerdaStone',
    name: 'Cleison da Silva',
    balance: 2.25,
    id: '0'
}

export const api = new Promise((resolve) => {
    setTimeout(() => {
        resolve(conta)
    }, 3000)
})