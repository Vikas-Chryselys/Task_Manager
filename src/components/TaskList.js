import React, { useState } from 'react';
import {
  VStack,
  HStack,
  Button,
  Select,
  Text,
  Spinner,
  Center,
  useDisclosure,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  useToast,
} from '@chakra-ui/react';
import { AddIcon } from '@chakra-ui/icons';
import { useTasks } from '../hooks/useTasks';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';

const TaskList = () => {
  const { tasks, loading, deleteTask, toggleTaskStatus } = useTasks();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();
  
  const [selectedTask, setSelectedTask] = useState(null);
  const [deleteTaskId, setDeleteTaskId] = useState(null);
  const [filter, setFilter] = useState('all');
  const toast = useToast();
  const cancelRef = React.useRef();

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  const handleEdit = (task) => {
    setSelectedTask(task);
    onOpen();
  };

  const handleDelete = (taskId) => {
    setDeleteTaskId(taskId);
    onDeleteOpen();
  };

  const confirmDelete = () => {
    deleteTask(deleteTaskId);
    toast({
      title: 'Task deleted',
      description: 'Task has been successfully deleted.',
      status: 'info',
      duration: 3000,
      isClosable: true,
    });
    onDeleteClose();
    setDeleteTaskId(null);
  };

  const handleAddNew = () => {
    setSelectedTask(null);
    onOpen();
  };

  const handleModalClose = () => {
    setSelectedTask(null);
    onClose();
  };

  if (loading) {
    return (
      <Center py={10}>
        <Spinner size="xl" color="brand.500" />
      </Center>
    );
  }

  return (
    <VStack spacing={6} align="stretch">
      <HStack justify="space-between" wrap="wrap" spacing={4}>
        <HStack spacing={4}>
          <Text fontSize="sm" color="gray.600">
            Filter by status:
          </Text>
          <Select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            width="150px"
            size="sm"
          >
            <option value="all">All Tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </Select>
        </HStack>
        
        <Button
          leftIcon={<AddIcon />}
          colorScheme="brand"
          onClick={handleAddNew}
        >
          Add Task
        </Button>
      </HStack>

      {filteredTasks.length === 0 ? (
        <Center py={10}>
          <Text color="gray.500">
            {filter === 'all' ? 'No tasks found.' : `No ${filter} tasks found.`}
          </Text>
        </Center>
      ) : (
        <VStack spacing={4} align="stretch">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggleStatus={toggleTaskStatus}
            />
          ))}
        </VStack>
      )}

      <TaskForm
        isOpen={isOpen}
        onClose={handleModalClose}
        task={selectedTask}
      />

      <AlertDialog
        isOpen={isDeleteOpen}
        leastDestructiveRef={cancelRef}
        onClose={onDeleteClose}
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              Delete Task
            </AlertDialogHeader>

            <AlertDialogBody>
              Are you sure you want to delete this task? This action cannot be undone.
            </AlertDialogBody>

            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onDeleteClose}>
                Cancel
              </Button>
              <Button colorScheme="red" onClick={confirmDelete} ml={3}>
                Delete
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </VStack>
  );
};

export default TaskList;
