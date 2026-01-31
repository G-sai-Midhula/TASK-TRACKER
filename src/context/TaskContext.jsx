import { createContext, useContext, useState, useEffect } from 'react';
import { tasks as initialTasks } from '../data/tasks';
import { groups as initialGroups } from '../data/groups';
import { storage } from '../utils/storage';

const TaskContext = createContext(null);

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load from storage or use initial data
    const storedTasks = storage.getTasks();
    const storedGroups = storage.getGroups();
    
    setTasks(storedTasks.length > 0 ? storedTasks : initialTasks);
    setGroups(storedGroups.length > 0 ? storedGroups : initialGroups);
    setLoading(false);
  }, []);

  // Tasks operations
  const addTask = (task) => {
    const newTask = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      completed: false
    };
    
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    storage.setTasks(updatedTasks);
    return newTask;
  };

  const updateTask = (taskId, updates) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, ...updates } : task
    );
    setTasks(updatedTasks);
    storage.setTasks(updatedTasks);
  };

  const deleteTask = (taskId) => {
    const updatedTasks = tasks.filter(task => task.id !== taskId);
    setTasks(updatedTasks);
    storage.setTasks(updatedTasks);
  };

  const toggleTaskComplete = (taskId) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId
        ? { ...task, completed: !task.completed, status: task.completed ? 'todo' : 'completed' }
        : task
    );
    setTasks(updatedTasks);
    storage.setTasks(updatedTasks);
  };

  // Groups operations
  const addGroup = (group) => {
    const newGroup = {
      ...group,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'active',
      stats: {
        total: 0,
        completed: 0,
        inProgress: 0,
        todo: 0
      }
    };
    
    const updatedGroups = [...groups, newGroup];
    setGroups(updatedGroups);
    storage.setGroups(updatedGroups);
    return newGroup;
  };

  const updateGroup = (groupId, updates) => {
    const updatedGroups = groups.map(group =>
      group.id === groupId ? { ...group, ...updates } : group
    );
    setGroups(updatedGroups);
    storage.setGroups(updatedGroups);
  };

  const deleteGroup = (groupId) => {
    const updatedGroups = groups.filter(group => group.id !== groupId);
    setGroups(updatedGroups);
    storage.setGroups(updatedGroups);
    
    // Also remove tasks associated with this group
    const updatedTasks = tasks.filter(task => task.groupId !== groupId);
    setTasks(updatedTasks);
    storage.setTasks(updatedTasks);
  };

  // Computed values
  const getTasksByGroup = (groupId) => {
    return tasks.filter(task => task.groupId === groupId);
  };

  const getPersonalTasks = () => {
    return tasks.filter(task => task.groupId === null);
  };

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  const getTasksByPriority = (priority) => {
    return tasks.filter(task => task.priority === priority);
  };

  const getOverdueTasks = () => {
    const today = new Date();
    return tasks.filter(task => {
      const dueDate = new Date(task.dueDate);
      return dueDate < today && !task.completed;
    });
  };

  const getCompletedTasks = () => {
    return tasks.filter(task => task.completed);
  };

  const getTodayTasks = () => {
    const today = new Date().toISOString().split('T')[0];
    return tasks.filter(task => task.dueDate === today);
  };

  const getStats = () => {
    return {
      total: tasks.length,
      completed: tasks.filter(t => t.completed).length,
      inProgress: tasks.filter(t => t.status === 'in-progress').length,
      todo: tasks.filter(t => t.status === 'todo').length,
      overdue: getOverdueTasks().length,
      today: getTodayTasks().length
    };
  };

  const value = {
    tasks,
    groups,
    loading,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    addGroup,
    updateGroup,
    deleteGroup,
    getTasksByGroup,
    getPersonalTasks,
    getTasksByStatus,
    getTasksByPriority,
    getOverdueTasks,
    getCompletedTasks,
    getTodayTasks,
    getStats
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export default TaskContext;
