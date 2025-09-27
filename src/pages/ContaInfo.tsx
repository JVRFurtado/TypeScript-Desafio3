import { Text } from "@chakra-ui/react"
import { useContext } from "react"
import { Link, Navigate } from "react-router-dom"
import { AppContext } from "../components/AppContext"

const ContaInfo = () => { 
  const { isLoggedIn, user } = useContext(AppContext)

  if (!isLoggedIn || !user) return <Navigate to="/" replace />

  return (
    <>
      <Text fontSize='3xl' fontWeight='bold'>
        Informações da conta
      </Text>

      <Text fontSize='xl' mt={4}>
        Nome: {user.name}
      </Text>
      <Text fontSize='xl'>
        Email: {user.email}
      </Text>

      <Link to={`/conta/${user.id}`}>
        <Text fontSize='xl' mt={6} color='blue.400' textDecoration='underline'>
          Ir para a Conta
        </Text>
      </Link>
    </>
  )
}

export default ContaInfo