import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const TaskContext = createContext();

const initialState = {
  tasks: [],
  loading: true,
};

const taskReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_TASKS':
      return { ...state, tasks: action.payload, loading: false };
    case 'ADD_TASK':
      return { 
        ...state, 
        tasks: [...state.tasks, { 
          id: uuidv4(), 
          ...action.payload, 
          createdAt: new Date().toISOString(),
          status: 'pending' 
        }] 
      };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? { ...task, ...action.payload } : task
        ),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
      };
    case 'TOGGLE_STATUS':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, status: task.status === 'completed' ? 'pending' : 'completed' }
            : task
        ),
      };
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // Simulate API fetch with useEffect
  useEffect(() => {
    const fetchTasks = () => {
      setTimeout(() => {
        const dummyTasks = [
          {
            id: uuidv4(),
            title: 'Complete React Project',
            description: 'Build a task manager app with hooks and routing',
            status: 'pending',
            createdAt: new Date().toISOString(),
          },
          {
            id: uuidv4(),
            title: 'Learn Chakra UI',
            description: 'Master the component library for better UI development',
            status: 'completed',
            createdAt: new Date(Date.now() - 86400000).toISOString(),
          },
          {
            id: uuidv4(),
            title: 'Set up CI/CD Pipeline',
            description: 'Configure automated deployment for the project',
            status: 'pending',
            createdAt: new Date(Date.now() - 172800000).toISOString(),
          },
        ];
        dispatch({ type: 'SET_TASKS', payload: dummyTasks });
      }, 1000);
    };

    fetchTasks();
  }, []);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};
