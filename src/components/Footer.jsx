import React from "react";
import {
  Box,
  Container,
  VStack,
  Text,
  HStack,
  Link,
  Icon,
} from "@chakra-ui/react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import personal from "../data/personal.json";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <Box
      py={12}
      borderTop="1px solid #e0d6c3"
      bg="#f1ebdf"
    >
      <Container maxW="container.xl">
        <HStack justify="space-between" align="flex-start" spacing={12}>
         
          <VStack align="flex-start" spacing={3}>
            <Text fontSize="xl" fontWeight="bold" color="#a68b5b">
              {personal.name}
            </Text>
            <Text fontSize="sm" color="#6b5b4b" maxW="300px">
              {personal.title} — {personal.bio}
            </Text>
            <Text fontSize="xs" color="#8a7a66">
              © {year} {personal.name}. All rights reserved.
            </Text>
          </VStack>

         
          <VStack align="flex-end" spacing={4}>
            <HStack spacing={6}>
              <Link
                href="#"
                isExternal
                color="#3b2f2f"
                _hover={{ color: "#a68b5b" }}
              >
                <Text>GitHub</Text>
              </Link>
              <Link
                href="#"
                isExternal
                color="#3b2f2f"
                _hover={{ color: "#a68b5b" }}
              >
                <Text>LinkedIn</Text>
              </Link>
              <Link
                href={`mailto:${personal.email}`}
                color="#3b2f2f"
                _hover={{ color: "#a68b5b" }}
              >
                <Text>Email</Text>
              </Link>
            </HStack>

            
            <HStack spacing={5}>
              <Link
                href="#"
                isExternal
                color="#3b2f2f"
                _hover={{ color: "#a68b5b" }}
              >
                <Icon as={FaGithub} w={5} h={5} />
              </Link>
              <Link
                href="#"
                isExternal
                color="#3b2f2f"
                _hover={{ color: "#a68b5b" }}
              >
                <Icon as={FaLinkedin} w={5} h={5} />
              </Link>
              <Link
                href={`mailto:${personal.email}`}
                color="#3b2f2f"
                _hover={{ color: "#a68b5b" }}
              >
                <Icon as={FaEnvelope} w={5} h={5} />
              </Link>
            </HStack>
          </VStack>
        </HStack>
      </Container>
    </Box>
  );
}
