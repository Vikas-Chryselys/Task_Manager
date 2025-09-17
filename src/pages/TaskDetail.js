import React from 'react';
import {
  Box,
  Text,
  VStack,
  HStack,
  Badge,
  Button,
  Divider,
  useColorModeValue,
  Alert,
  AlertIcon,
} from '@chakra-ui/react';
import { ArrowBackIcon, EditIcon, DeleteIcon, CheckIcon, TimeIcon } from '@chakra-ui/icons';
import { useParams, useNavigate } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, toggleTaskStatus, deleteTask } = useTasks();
  const bg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  const task = getTaskById(id);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleToggleStatus = () => {
    toggleTaskStatus(task.id);
  };

  const handleDelete = () => {
    deleteTask(task.id);
    navigate('/tasks');
  };

  if (!task) {
    return (
      <VStack spacing={4} align="stretch">
        <Button
          leftIcon={<ArrowBackIcon />}
          variant="ghost"
          alignSelf="flex-start"
          onClick={() => navigate('/tasks')}
        >
          Back to Tasks
        </Button>
        
        <Alert status="error">
          <AlertIcon />
          Task not found. The task might have been deleted or the ID is invalid.
        </Alert>
      </VStack>
    );
  }

  return (
    <VStack spacing={6} align="stretch">
      <Button
        leftIcon={<ArrowBackIcon />}
        variant="ghost"
        alignSelf="flex-start"
        onClick={() => navigate('/tasks')}
      >
        Back to Tasks
      </Button>

      <Box
        bg={bg}
        border="1px"
        borderColor={borderColor}
        borderRadius="lg"
        p={8}
        shadow="sm"
      >
        <VStack spacing={6} align="stretch">
          <HStack justify="space-between" align="start">
            <Text fontSize="2xl" fontWeight="bold" flex={1}>
              {task.title}
            </Text>
            <Badge
              colorScheme={task.status === 'completed' ? 'green' : 'yellow'}
              variant="solid"
              fontSize="md"
              px={3}
              py={1}
              borderRadius="full"
            >
              {task.status}
            </Badge>
          </HStack>

          <Divider />

          <VStack spacing={4} align="stretch">
            <Box>
              <Text fontSize="lg" fontWeight="semibold" mb={2}>
                Description
              </Text>
              <Text color="gray.600">
                {task.description || 'No description provided for this task.'}
              </Text>
            </Box>

            <Box>
              <Text fontSize="lg" fontWeight="semibold" mb={2}>
                Created Date
              </Text>
              <Text color="gray.600">
                {formatDate(task.createdAt)}
              </Text>
            </Box>

            <Box>
              <Text fontSize="lg" fontWeight="semibold" mb={2}>
                Task ID
              </Text>
              <Text color="gray.600" fontSize="sm" fontFamily="mono">
                {task.id}
              </Text>
            </Box>
          </VStack>

          <Divider />

          <HStack spacing={4} justify="flex-end">
            <Button
              leftIcon={task.status === 'completed' ? <TimeIcon /> : <CheckIcon />}
              colorScheme={task.status === 'completed' ? 'yellow' : 'green'}
              onClick={handleToggleStatus}
            >
              {task.status === 'completed' ? 'Mark as Pending' : 'Mark as Complete'}
            </Button>
            
            <Button
              leftIcon={<EditIcon />}
              colorScheme="blue"
              variant="outline"
              onClick={() => navigate('/tasks')}
            >
              Edit Task
            </Button>
            
            <Button
              leftIcon={<DeleteIcon />}
              colorScheme="red"
              variant="outline"
              onClick={handleDelete}
            >
              Delete Task
            </Button>
          </HStack>
        </VStack>
      </Box>
    </VStack>
  );
};

export default TaskDetail;
