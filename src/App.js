import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Container, VStack } from '@chakra-ui/react';
import { TaskProvider } from './context/TaskContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import TaskDetail from './pages/TaskDetail';
import About from './pages/About';
import NotFound from './pages/NotFound';

function App() {
  return (
    <TaskProvider>
      <VStack spacing={0} minH="100vh">
        <Navbar />
        <Container maxW="6xl" py={8} flex={1}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tasks" element={<Tasks />}>
              <Route path=":id" element={<TaskDetail />} />
            </Route>
            <Route path="/about" element={<About />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Container>
      </VStack>
    </TaskProvider>
  );
}

export default App;
