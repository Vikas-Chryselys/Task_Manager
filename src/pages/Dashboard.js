import React from 'react';
import {
  Box,
  Grid,
  GridItem,
  Stat,
  StatLabel,
  StatNumber,
  StatGroup,
  Text,
  VStack,
  HStack,
  Button,
  useColorModeValue,
  Badge,
  Divider,
} from '@chakra-ui/react';
import { AddIcon, ViewIcon } from '@chakra-ui/icons';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';

const Dashboard = () => {
  const { totalTasks, completedTasks, pendingTasks, recentTasks } = useTasks();
  const navigate = useNavigate();
  const bg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <VStack spacing={8} align="stretch">
      <Box>
        <Text fontSize="3xl" fontWeight="bold" mb={2}>
          Dashboard
        </Text>
        <Text color="gray.600">
          Welcome back! Here's an overview of your tasks.
        </Text>
      </Box>

      <Grid templateColumns={{ base: '1fr', md: 'repeat(4, 1fr)' }} gap={6}>
        <GridItem>
          <Box bg={bg} p={6} borderRadius="lg" border="1px" borderColor={borderColor}>
            <Stat>
              <StatLabel>Total Tasks</StatLabel>
              <StatNumber color="brand.500">{totalTasks}</StatNumber>
            </Stat>
          </Box>
        </GridItem>
        
        <GridItem>
          <Box bg={bg} p={6} borderRadius="lg" border="1px" borderColor={borderColor}>
            <Stat>
              <StatLabel>Completed</StatLabel>
              <StatNumber color="green.500">{completedTasks}</StatNumber>
            </Stat>
          </Box>
        </GridItem>
        
        <GridItem>
          <Box bg={bg} p={6} borderRadius="lg" border="1px" borderColor={borderColor}>
            <Stat>
              <StatLabel>Pending</StatLabel>
              <StatNumber color="yellow.500">{pendingTasks}</StatNumber>
            </Stat>
          </Box>
        </GridItem>
        
        <GridItem>
          <Box bg={bg} p={6} borderRadius="lg" border="1px" borderColor={borderColor}>
            <Stat>
              <StatLabel>Completion Rate</StatLabel>
              <StatNumber color="purple.500">{completionRate}%</StatNumber>
            </Stat>
          </Box>
        </GridItem>
      </Grid>

      <Box bg={bg} p={6} borderRadius="lg" border="1px" borderColor={borderColor}>
        <HStack justify="space-between" mb={4}>
          <Text fontSize="xl" fontWeight="semibold">
            Recent Tasks
          </Text>
          <Button
            size="sm"
            leftIcon={<ViewIcon />}
            variant="outline"
            onClick={() => navigate('/tasks')}
          >
            View All
          </Button>
        </HStack>
        
        <VStack spacing={3} align="stretch">
          {recentTasks.length === 0 ? (
            <Text color="gray.500" textAlign="center" py={4}>
              No tasks yet. Create your first task to get started!
            </Text>
          ) : (
            recentTasks.map((task, index) => (
              <Box key={task.id}>
                <HStack justify="space-between" align="center">
                  <VStack align="start" spacing={1} flex={1}>
                    <Text fontWeight="medium">{task.title}</Text>
                    <Text fontSize="sm" color="gray.600" noOfLines={1}>
                      {task.description || 'No description'}
                    </Text>
                  </VStack>
                  <HStack>
                    <Text fontSize="xs" color="gray.500">
                      {formatDate(task.createdAt)}
                    </Text>
                    <Badge
                      colorScheme={task.status === 'completed' ? 'green' : 'yellow'}
                      variant="solid"
                    >
                      {task.status}
                    </Badge>
                  </HStack>
                </HStack>
                {index < recentTasks.length - 1 && <Divider mt={3} />}
              </Box>
            ))
          )}
        </VStack>
      </Box>

      <HStack justify="center">
        <Button
          leftIcon={<AddIcon />}
          colorScheme="brand"
          size="lg"
          onClick={() => navigate('/tasks')}
        >
          Create New Task
        </Button>
      </HStack>
    </VStack>
  );
};

export default Dashboard;
