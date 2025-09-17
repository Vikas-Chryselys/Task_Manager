import React from 'react';
import {
  Box,
  Text,
  VStack,
  HStack,
  List,
  ListItem,
  ListIcon,
  Badge,
  Divider,
  useColorModeValue,
} from '@chakra-ui/react';
import { CheckCircleIcon } from '@chakra-ui/icons';

const About = () => {
  const bg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  const features = [
    'Create and manage tasks with titles and descriptions',
    'Mark tasks as completed or pending',
    'Edit and delete existing tasks',
    'Real-time dashboard with task statistics',
    'Task filtering by status',
    'Detailed task view pages',
    'Dark/Light mode toggle',
    'Responsive design for all devices',
    'Context API for state management',
    'Optimized with React hooks (useMemo, useCallback)',
  ];

  const technologies = [
    { name: 'React 18', color: 'blue' },
    { name: 'React Router v6', color: 'purple' },
    { name: 'Chakra UI', color: 'teal' },
    { name: 'Context API', color: 'green' },
    { name: 'React Hooks', color: 'orange' },
    { name: 'UUID', color: 'gray' },
  ];

  return (
    <VStack spacing={8} align="stretch" maxW="4xl" mx="auto">
      <Box>
        <Text fontSize="3xl" fontWeight="bold" mb={2}>
          About Task Manager
        </Text>
        <Text color="gray.600" fontSize="lg">
          A modern, feature-rich task management application built with React.
        </Text>
      </Box>

      <Box bg={bg} p={8} borderRadius="lg" border="1px" borderColor={borderColor}>
        <VStack spacing={6} align="stretch">
          <Box>
            <Text fontSize="2xl" fontWeight="semibold" mb={4}>
              Project Overview
            </Text>
            <Text color="gray.600" lineHeight="1.7">
              This Task Manager application was built as a comprehensive React project 
              to demonstrate proficiency in modern React development patterns, including 
              hooks, routing, state management, and UI libraries. The app provides a 
              complete task management solution with an intuitive interface and robust functionality.
            </Text>
          </Box>

          <Divider />

          <Box>
            <Text fontSize="xl" fontWeight="semibold" mb={4}>
              Key Features
            </Text>
            <List spacing={2}>
              {features.map((feature, index) => (
                <ListItem key={index}>
                  <ListIcon as={CheckCircleIcon} color="green.500" />
                  {feature}
                </ListItem>
              ))}
            </List>
          </Box>

          <Divider />

          <Box>
            <Text fontSize="xl" fontWeight="semibold" mb={4}>
              Technologies Used
            </Text>
            <HStack spacing={2} wrap="wrap">
              {technologies.map((tech, index) => (
                <Badge
                  key={index}
                  colorScheme={tech.color}
                  variant="solid"
                  px={3}
                  py={1}
                  borderRadius="full"
                >
                  {tech.name}
                </Badge>
              ))}
            </HStack>
          </Box>

          <Divider />

          <Box>
            <Text fontSize="xl" fontWeight="semibold" mb={4}>
              React Concepts Demonstrated
            </Text>
            <VStack spacing={3} align="stretch">
              <Box>
                <Text fontWeight="medium">State Management</Text>
                <Text fontSize="sm" color="gray.600">
                  Utilizes useState, useReducer, and Context API for comprehensive state management
                </Text>
              </Box>
              <Box>
                <Text fontWeight="medium">Performance Optimization</Text>
                <Text fontSize="sm" color="gray.600">
                  Implements useMemo and useCallback for optimized re-renders
                </Text>
              </Box>
              <Box>
                <Text fontWeight="medium">Routing</Text>
                <Text fontSize="sm" color="gray.600">
                  React Router v6 with nested routes, parameters, and navigation
                </Text>
              </Box>
              <Box>
                <Text fontWeight="medium">Side Effects</Text>
                <Text fontSize="sm" color="gray.600">
                  useEffect for API simulation and component lifecycle management
                </Text>
              </Box>
              <Box>
                <Text fontWeight="medium">Refs</Text>
                <Text fontSize="sm" color="gray.600">
                  useRef for DOM manipulation and focus management
                </Text>
              </Box>
            </VStack>
          </Box>
        </VStack>
      </Box>
    </VStack>
  );
};

export default About;
