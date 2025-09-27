import { Box, Center, Input } from "@chakra-ui/react";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../components/AppContext";
import { Card } from "../components/Card";
import DButton from "../components/DButton";
import { login } from "../services/login";
import { changeLocalStorage } from "../services/storage";

const Home = () => {
  const [ email, setEmail ] = useState<string>('')
  const [ password, setPassword ] = useState<string>('')
  const { isLoggedIn, user, setIsLoggedIn, setUser } = useContext(AppContext)
  const navigate = useNavigate()

  useEffect(() => {
    if (isLoggedIn && user) {
      navigate(`/conta/${user.id}`)
    }
  }, [isLoggedIn, user, navigate])

  const validateUser = async (email: string, password: string) => {
    const res = await login(email, password)

    if(!res.success){
      return alert('Email e/ou senha inválidos')
    }

    setIsLoggedIn(true)
    setUser(res.user)
    changeLocalStorage({ login: true, user: res.user })
    navigate(`/conta/${res.user.id}`)
  }

  return (
    <Box padding="25px">
      <Card>
        <Center>
          <h1>Faça o login</h1>
        </Center>
        <Input
          placeholder="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          marginBottom={2}
        />
        <Input
          placeholder="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <Center>
          <DButton onClick={() => validateUser(email, password)} />
        </Center>
      </Card>
    </Box>
  );
}

export default Home;