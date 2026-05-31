import React from "react";
import {
  Box,
  Container,
  VStack,
  Heading,
  Input,
  Textarea,
  Button,
  Field,
  FieldErrorText,
} from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (values) => {
    try {
      await emailjs.send(
        "service_p83m7ak",
        "template_52xyxws",
        {
          from_name: values.name,
          reply_to: values.email,
          message: values.message,
        },
        "kY9yFrnd3N6SbGx_j"
      );

      alert("Message sent!");
      reset();
    } catch (error) {
      alert("Error sending message!");
      console.error(error);
    }
  };

  return (
    <Box bg="#f5f0e6" color="black" py={20}>
      <Container maxW="container.sm">
        <Heading
          size="2xl"
          textAlign="center"
          mb={10}
          color="black"
        >
          Contact Me
        </Heading>

        <Box
          p={10}
          borderRadius="2xl"
          bg="#f1ebdf"
          boxShadow="0 0 30px rgba(80, 88, 45, 0.08)"
        >
          <VStack as="form" onSubmit={handleSubmit(onSubmit)} spacing={6}>
          
            <Field.Root isInvalid={errors.name}>
              <Field.Label color="black">Your Name</Field.Label>
              <Input
                placeholder="Enter your name"
                {...register("name", { required: "Name is required" })}
                _focus={{
                  borderColor: "black",
                  boxShadow: "0 0 10px black",
                }}
              />
              <FieldErrorText>{errors.name?.message}</FieldErrorText>
            </Field.Root>

            
            <Field.Root isInvalid={errors.email}>
              <Field.Label color="black">Email</Field.Label>
              <Input
                type="email"
                placeholder="Enter your email"
                {...register("email", { required: "Email is required" })}
                _focus={{
                  borderColor: "black",
                  boxShadow: "0 0 10px black",
                }}
              />
              <FieldErrorText>{errors.email?.message}</FieldErrorText>
            </Field.Root>

           
            <Field.Root isInvalid={errors.message}>
              <Field.Label color="black">Message</Field.Label>
              <Textarea
                rows={6}
                placeholder="Type...."
                {...register("message", { required: "Message is required" })}
                _focus={{
                  borderColor: "black",
                  boxShadow: "0 0 12px black",
                }}
              />
              <FieldErrorText>{errors.message?.message}</FieldErrorText>
            </Field.Root>

          
            <Button
              mt={4}
              width="full"
              size="lg"
              bg="black"
              color="beige"
              type="submit"
              isLoading={isSubmitting}
              _hover={{
                bg: "gray.800",
                boxShadow: "0 0 20px gray.700",
              }}
            >
              Send Message
            </Button>
          </VStack>
        </Box>
      </Container>
    </Box>
  );
}
