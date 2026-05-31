import React from "react";
import {
  Box,
  Container,
  VStack,
  HStack,
  Heading,
  Text,
  Button,
  Image,
  SimpleGrid,
  Link,
} from "@chakra-ui/react";
import personal from "../data/personal.json";
import { FaArrowRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function Home() {
  return (
    <Box bg="#f5f0e6" color="#3b2f2f" py={20}>
      <Container maxW="container.xl">
        <SimpleGrid
          columns={{ base: 1, md: 2 }}
          spacing={20}
          alignItems="center"
        >
          
          <VStack align="flex-start" spacing={6}>
            <Heading
              size="2xl"
              lineHeight="1.2"
              bgGradient="linear(to-r, #c2a878, #a68b5b)"
              bgClip="text"
            >
              Hi, I’m {personal.name}
            </Heading>

            <Text fontSize="lg" color="#6b5b4b" maxW="500px">
              Hi,I'm Noor Fatima.
              A front-end developer with  interest in building clean, responsive,
and user-friendly web interfaces. Currently working with modern web
technologies and continuously improving my skills in UI development,
component-based design, and interactive experiences. 

            </Text>

            <HStack spacing={4}>
              <NavLink to="/contact">
                <Button
                  size="lg"
                  bg="#c2a878"
                  color="#2f241c"
                  rightIcon={<FaArrowRight />}
                  as={Link}
                  _hover={{ bg: "#b1996b" }}
                >
                  Contact Me
                </Button>
              </NavLink>

              <NavLink to="/experience">
                <Button
                  size="lg"
                  variant="outline"
                  borderColor="#c2a878"
                  color="#8a6f3e"
                  as={Link}
                  _hover={{ bg: "#efe6d4" }}
                >
                  View Projects
                </Button>
              </NavLink>
            </HStack>
          </VStack>

         
          <Box
            width="380px"
            height="380px"
            borderRadius="full"
            overflow="hidden"
            mx="auto"
            boxShadow="0 0 30px rgba(194, 168, 120, 0.45)"
          >
            <Image
              src="/Noor.jpg"
              alt="Profile Image"
              width="100%"
              height="100%"
              objectFit="cover"
            />
          </Box>
        </SimpleGrid>

        
        <Box mt={32}>
          <Heading size="xl" mb={4} color="#a68b5b">
            About Me
          </Heading>
          <Text maxW="800px" color="#6b5b4b">
           I completed my matriculation and intermediate education from reputable
institutions and have been consistently developing my digital skill set.
My learning journey includes front-end development, modern web tools,
and foundational programming concepts. 

          </Text>
        </Box>

   
        <Box mt={28}>
          <Heading size="xl" mb={6} color="#c2a878">
            Education Snapshot
          </Heading>
          <VStack align="flex-start" spacing={3}>
          
            <Text>- Matriculation from Nishat Schools</Text>
            <Text>- Intermediate from Punjab Group of  Colleges</Text>
            <Text>- Currently pursuing my Bachelor’s degree from NFC Institute of Engineering and Technology.</Text>
          </VStack>
        </Box>


        <Box mt={32} textAlign="center">
          <Heading size="lg" mb={4}>
            Want to work together?
          </Heading>
          <Text color="#6b5b4b" maxW="600px" mx="auto" mb={6}>
            I’m always interested in exploring new ideas and taking on creative
challenges. If you’re looking for someone to help bring a concept to life
or work together on something innovative, I’d love to connect.

          </Text>

          <Button
            size="lg"
            bg="#a68b5b"
            color="#2f241c"
            rightIcon={<FaArrowRight />}
            as={Link}
            href="/contact"
            _hover={{ bg: "#957a4d" }}
          >
            Let’s Connect
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
