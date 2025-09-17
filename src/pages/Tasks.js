import React from 'react';
import { Box, Text, VStack } from '@chakra-ui/react';
import { Outlet, useLocation } from 'react-router-dom';
import TaskList from '../components/TaskList';

const Tasks = () => {
  const location = useLocation();
  const isTasksRoot = location.pathname === '/tasks';

  return (
    <VStack spacing={6} align="stretch">
      <Box>
        <Text fontSize="3xl" fontWeight="bold" mb={2}>
          {isTasksRoot ? 'All Tasks' : 'Task Details'}
        </Text>
        {isTasksRoot && (
          <Text color="gray.600">
            Manage your tasks here. Create, edit, and track your progress.
          </Text>
        )}
      </Box>

      {isTasksRoot ? <TaskList /> : <Outlet />}
    </VStack>
  );
};

export default Tasks;
