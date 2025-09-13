import { Button, Container, Flex, HStack, Text, useColorMode} from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'
import {AiFillSun, AiFillMoon, AiFillPlusSquare, AiOutlineShoppingCart} from 'react-icons/ai'


const NavBar = () => {
  const {colorMode, toggleColorMode} = useColorMode();
  return (
    <Container maxWidth={"1140px"} px={4}>
      <Flex
        h={16}
        alignItems={"center"}
        justifyContent={"space-between"}
        flexDir={{
          base:"column", sm:"row"
        }}
      >
        <HStack spacing={2} justify={"center"}>
          <Text
            fontSize={{base:"22", sm:"28"}}
            fontWeight={"bold"}
            textTransform={"uppercase"}
            textAlign={"center"}
            bgGradient={"linear(to-r, cyan.400, blue.500)"}
            bgClip={"text"}
          >
            <Link to={"/"}>Product Store</Link>
          </Text>
            <AiOutlineShoppingCart color='#39AAAA' size={30} />
          </HStack>
          <HStack spacing={2} justify={"center"}>
            <Link to={"/create"}>
              <Button>
                <AiFillPlusSquare size={30} />
              </Button>
            </Link>
            <Button onClick={toggleColorMode}>
              {colorMode === "light" ? <AiFillSun/> : <AiFillMoon/>}
            </Button>
          </HStack>
      </Flex>
    </Container>
  )
}

export default NavBar