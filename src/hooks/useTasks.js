import { useCallback, useMemo } from 'react';
import { useTaskContext } from '../context/TaskContext';

export const useTasks = () => {
  const { state, dispatch } = useTaskContext();

  // Memoized computed values
  const totalTasks = useMemo(() => state.tasks.length, [state.tasks]);
  
  const completedTasks = useMemo(
    () => state.tasks.filter(task => task.status === 'completed').length,
    [state.tasks]
  );

  const pendingTasks = useMemo(
    () => state.tasks.filter(task => task.status === 'pending').length,
    [state.tasks]
  );

  const recentTasks = useMemo(
    () => state.tasks
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 3),
    [state.tasks]
  );

  // Optimized functions with useCallback
  const addTask = useCallback((taskData) => {
    dispatch({ type: 'ADD_TASK', payload: taskData });
  }, [dispatch]);

  const updateTask = useCallback((taskData) => {
    dispatch({ type: 'UPDATE_TASK', payload: taskData });
  }, [dispatch]);

  const deleteTask = useCallback((taskId) => {
    dispatch({ type: 'DELETE_TASK', payload: taskId });
  }, [dispatch]);

  const toggleTaskStatus = useCallback((taskId) => {
    dispatch({ type: 'TOGGLE_STATUS', payload: taskId });
  }, [dispatch]);

  const getTaskById = useCallback((taskId) => {
    return state.tasks.find(task => task.id === taskId);
  }, [state.tasks]);

  return {
    tasks: state.tasks,
    loading: state.loading,
    totalTasks,
    completedTasks,
    pendingTasks,
    recentTasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
    getTaskById,
  };
};
