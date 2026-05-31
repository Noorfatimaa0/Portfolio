import React from "react";
import { Box, Container, HStack, Text } from "@chakra-ui/react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <Box
      position="sticky"
      top={0}
      zIndex={1000}
      bg="#f1ebdf"
      borderBottom="1px solid var(--border)"
    >
      <Container maxW="container.xl" py={4}>
        <HStack justify="space-between">
          
          <Text
            fontSize="2xl"
            fontWeight="bold"
            color="black"
          >
            Noor Fatima
          </Text>

          
          <HStack spacing={8}>
            <NavLink to="/" style={{ color: "black", textDecoration: "none" }}>
              Home
            </NavLink>
            <NavLink to="/education" style={{ color: "black", textDecoration: "none" }}>
              Education
            </NavLink>
            <NavLink to="/projects" style={{ color: "black", textDecoration: "none" }}>
              Projects
            </NavLink>
            <NavLink to="/contact" style={{ color: "black", textDecoration: "none" }}>
              Contact
            </NavLink>
          </HStack>
        </HStack>
      </Container>
    </Box>
  );
}
