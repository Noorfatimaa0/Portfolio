import React from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  Badge,
  HStack,
} from "@chakra-ui/react";
import data from "../data/experience.json";

export default function Experience() {
  const { skills, projects } = data;

  return (
    <Box bg="#f5f0e6" color="black" py={20}>
      <Container maxW="container.xl">
        
        <Heading
          size="2xl"
          mb={12}
          textAlign="center"
          color="black"
        >
          Projects
        </Heading>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10} gap={10}>
          {projects.map((p, i) => (
            <Box
              key={i}
              p={8}
              borderRadius="2xl"
              bg="white"
              boxShadow="0 0 25px rgba(0, 0, 0, 0.1)"
              _hover={{
                transform: "scale(1.02)",
                transition: "0.3s",
                boxShadow: "0 0 30px rgba(0, 0, 0, 0.2)",
              }}
            >
              <Heading size="lg" color="black">
                {p.title}
              </Heading>

              <Text color="black" mt={1}>
                {p.role} • {p.year}
              </Text>

              <Text mt={3} color="black">
                {p.summary}
              </Text>
            </Box>
          ))}
        </SimpleGrid>

        
        <Heading
          size="2xl"
          mt={20}
          mb={8}
          textAlign="center"
          color="black"
        >
          Skills
        </Heading>

        <HStack spacing={4} wrap="wrap" justify="center">
          {skills.map((s, i) => (
            <Badge
              key={i}
              px={5}
              py={3}
              size="lg"
              borderRadius="full"
              bg="white"
              color="black"
              fontWeight="bold"
              boxShadow="0 0 10px rgba(0,0,0,0.1)"
            >
              {s.name}{s.level ? ` - ${s.level}` : ""}
            </Badge>
          ))}
        </HStack>
      </Container>
    </Box>
  );
}
