import React from 'react';
import {
  VStack,
  Text,
  Button,
  Box,
  useColorModeValue,
} from '@chakra-ui/react';
import { ArrowBackIcon } from '@chakra-ui/icons';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();
  const bg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  return (
    <VStack spacing={8} align="center" py={16}>
      <Box
        bg={bg}
        border="1px"
        borderColor={borderColor}
        borderRadius="lg"
        p={12}
        textAlign="center"
        maxW="md"
      >
        <VStack spacing={6}>
          <Text fontSize="6xl" fontWeight="bold" color="brand.500">
            404
          </Text>
          
          <VStack spacing={2}>
            <Text fontSize="2xl" fontWeight="semibold">
              Page Not Found
            </Text>
            <Text color="gray.600">
              The page you're looking for doesn't exist or has been moved.
            </Text>
          </VStack>

          <VStack spacing={3} pt={4}>
            <Button
              leftIcon={<ArrowBackIcon />}
              colorScheme="brand"
              size="lg"
              onClick={() => navigate('/')}
            >
              Go to Dashboard
            </Button>
            
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
            >
              Go Back
            </Button>
          </VStack>
        </VStack>
      </Box>
    </VStack>
  );
};

export default NotFound;
