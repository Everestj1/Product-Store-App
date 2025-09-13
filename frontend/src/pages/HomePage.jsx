import React, { useEffect } from 'react'
import {Container, VStack, Text, HStack, Heading, SimpleGrid} from '@chakra-ui/react'
import {AiOutlineSmile, AiOutlineAppstore} from 'react-icons/ai'
import { Link } from 'react-router-dom'
import {useProductStore} from '../store/product'
import ProductCard from '../components/ProductCard'


const HomePage = () => {
  const {fetchProducts, products} = useProductStore();
// useEffect is a React hook used to run side effects (like fetching data, subscriptions,
// or updating the DOM) after a component renders.
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]); // Including it as a dependency, will make sure that useEffect re-runs whenever the fetchProducts function changes
  return (
    <Container maxWidth={"container.xl"} py={12}>
      <VStack spacing={8}>
        <Text as="span"
          fontSize={"30"}
          fontWeight={"bold"}
          bgGradient={"linear(to-r, cyan.400, blue.500)"}
          bgClip={"text"}
          textAlign={"center"}
        >
          <HStack justify={"center"} align={"center"}>
            <Heading size={"xl"}>Current Products</Heading> <AiOutlineAppstore size={25} color='#39AAAA'/>
          </HStack>
        </Text>

        <SimpleGrid
          columns={{base:1, md:2, lg:3}}
          spacing={10}
          w={"full"}
        >
          {
            products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          }
        </SimpleGrid>

        {
          products.length === 0 && (
            <Text as="span" fontSize={"xl"} textAlign={"center"} fontWeight={"bold"} color={"gray.500"}>
            No Products Found
            <Link to={"/create"}>
              <Text as="span" color={"blue.500"} _hover={{textDecoration:"underline"}}>
                <HStack spacing={2} justify={"center"} align={"center"}>
                  <Heading size={"sm"}>Create a Product</Heading> <AiOutlineSmile size={20} color="gold"/>
                </HStack>
              </Text>
            </Link>
          </Text>
          )
        }
      </VStack>
    </Container>
  )
}

export default HomePage