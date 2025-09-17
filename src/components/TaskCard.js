import React from 'react';
import {
  Box,
  Text,
  Badge,
  Button,
  HStack,
  VStack,
  useColorModeValue,
  Divider,
} from '@chakra-ui/react';
import { EditIcon, DeleteIcon, CheckIcon, TimeIcon } from '@chakra-ui/icons';

const TaskCard = ({ task, onEdit, onDelete, onToggleStatus }) => {
  const bg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <Box
      bg={bg}
      border="1px"
      borderColor={borderColor}
      borderRadius="lg"
      p={4}
      shadow="sm"
      _hover={{ shadow: 'md' }}
      transition="all 0.2s"
    >
      <VStack align="stretch" spacing={3}>
        <HStack justify="space-between" align="start">
          <Text fontSize="lg" fontWeight="semibold" flex={1}>
            {task.title}
          </Text>
          <Badge
            colorScheme={task.status === 'completed' ? 'green' : 'yellow'}
            variant="solid"
          >
            {task.status}
          </Badge>
        </HStack>

        {task.description && (
          <>
            <Divider />
            <Text fontSize="sm" color="gray.600">
              {task.description}
            </Text>
          </>
        )}

        <Text fontSize="xs" color="gray.500">
          Created: {formatDate(task.createdAt)}
        </Text>

        <HStack spacing={2} justify="flex-end">
          <Button
            size="sm"
            leftIcon={task.status === 'completed' ? <TimeIcon /> : <CheckIcon />}
            colorScheme={task.status === 'completed' ? 'yellow' : 'green'}
            variant="outline"
            onClick={() => onToggleStatus(task.id)}
          >
            {task.status === 'completed' ? 'Reopen' : 'Complete'}
          </Button>
          
          <Button
            size="sm"
            leftIcon={<EditIcon />}
            colorScheme="blue"
            variant="outline"
            onClick={() => onEdit(task)}
          >
            Edit
          </Button>
          
          <Button
            size="sm"
            leftIcon={<DeleteIcon />}
            colorScheme="red"
            variant="outline"
            onClick={() => onDelete(task.id)}
          >
            Delete
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
};

export default TaskCard;
