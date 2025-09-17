import React, { useReducer, useRef, useEffect } from 'react';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { useTasks } from '../hooks/useTasks';

const formReducer = (state, action) => {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };
    case 'RESET':
      return { title: '', description: '' };
    case 'SET_INITIAL':
      return action.payload;
    default:
      return state;
  }
};

const TaskForm = ({ isOpen, onClose, task = null }) => {
  const { addTask, updateTask } = useTasks();
  const toast = useToast();
  const titleInputRef = useRef();

  const [formState, formDispatch] = useReducer(formReducer, {
    title: '',
    description: '',
  });

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && titleInputRef.current) {
      setTimeout(() => titleInputRef.current.focus(), 100);
    }
  }, [isOpen]);

  // Set initial values when editing
  useEffect(() => {
    if (task) {
      formDispatch({
        type: 'SET_INITIAL',
        payload: { title: task.title, description: task.description },
      });
    } else {
      formDispatch({ type: 'RESET' });
    }
  }, [task, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formState.title.trim()) {
      toast({
        title: 'Error',
        description: 'Task title is required',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (task) {
      updateTask({ ...task, ...formState });
      toast({
        title: 'Success',
        description: 'Task updated successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } else {
      addTask(formState);
      toast({
        title: 'Success',
        description: 'Task added successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    }

    formDispatch({ type: 'RESET' });
    onClose();
  };

  const handleClose = () => {
    formDispatch({ type: 'RESET' });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="md">
      <ModalOverlay />
      <ModalContent>
        <form onSubmit={handleSubmit}>
          <ModalHeader>{task ? 'Edit Task' : 'Add New Task'}</ModalHeader>
          <ModalCloseButton />
          
          <ModalBody>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Title</FormLabel>
                <Input
                  ref={titleInputRef}
                  value={formState.title}
                  onChange={(e) =>
                    formDispatch({
                      type: 'SET_FIELD',
                      field: 'title',
                      value: e.target.value,
                    })
                  }
                  placeholder="Enter task title"
                />
              </FormControl>
              
              <FormControl>
                <FormLabel>Description</FormLabel>
                <Textarea
                  value={formState.description}
                  onChange={(e) =>
                    formDispatch({
                      type: 'SET_FIELD',
                      field: 'description',
                      value: e.target.value,
                    })
                  }
                  placeholder="Enter task description"
                  rows={4}
                />
              </FormControl>
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={handleClose}>
              Cancel
            </Button>
            <Button colorScheme="brand" type="submit">
              {task ? 'Update' : 'Add'} Task
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
};

export default TaskForm;
