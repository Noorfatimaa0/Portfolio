import React from "react";
import {
  Box,
  Container,
  Heading,
  VStack,
  Text,
  HStack,
  Separator,
} from "@chakra-ui/react";
import education from "../data/education.json";

export default function Education() {
  return (
    <Box bg="#f5f0e6"  py={20} color="black">
      <Container maxW="container.lg">
        <Heading
          size="2xl"
          mb={12}
          textAlign="center"
          color="black" 
        >
          Education
        </Heading>

        <VStack spacing={10} align="stretch" position="relative">
          {education.map((item, index) => (
            <Box key={index}>
              <HStack align="flex-start" spacing={6}>
               
                <Box
                  w="16px"
                  h="16px"
                  borderRadius="full"
                  bg="black"
                  mt={1}
                />

              
                <VStack align="flex-start" spacing={1}>
                  <Heading size="lg" color="black">
                    {item.level}
                  </Heading>

                  <Text fontSize="md" color="black">
                    {item.institution} • {item.year}
                  </Text>

                  <Text fontSize="sm" color="black">
                    {item.details}
                  </Text>
                </VStack>
              </HStack>

              {index < education.length - 1 && (
                <Separator borderColor="blackAlpha.200" opacity={0.2} my={8} />
              )}
            </Box>
          ))}
        </VStack>
      </Container>
    </Box>
  );
}
