import { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import TaskList from '../components/TaskList';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import TaskForm from '../components/TaskForm';
import { useTask } from '../context/TaskContext';
import '../styles/tasks.css';
import '../styles/dashboard.css';

const PersonalTasks = () => {
  const { getPersonalTasks, getTasksByStatus, getTasksByPriority } = useTask();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const allTasks = getPersonalTasks();
  
  const getFilteredTasks = () => {
    let filtered = allTasks;
    
    // Apply status filter
    if (activeFilter === 'todo') filtered = getTasksByStatus('todo').filter(t => !t.groupId);
    else if (activeFilter === 'in-progress') filtered = getTasksByStatus('in-progress').filter(t => !t.groupId);
    else if (activeFilter === 'completed') filtered = allTasks.filter(t => t.completed);
    else if (activeFilter === 'high') filtered = getTasksByPriority('high').filter(t => !t.groupId);
    
    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="dashboard">
      <Sidebar />
      
      <div className="dashboard-main">
        <Navbar />
        
        <div className="dashboard-content">
          <div className="dashboard-header">
            <div>
              <h1 className="dashboard-title">My Tasks</h1>
              <p className="dashboard-subtitle">Manage your personal tasks and stay organized</p>
            </div>
            <button className="btn-secondary" onClick={() => setIsModalOpen(true)}>
              <Plus size={16} />
              Add Task
            </button>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>

          <div className="task-filters">
            <button 
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All Tasks
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'todo' ? 'active' : ''}`}
              onClick={() => setActiveFilter('todo')}
            >
              To Do
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'in-progress' ? 'active' : ''}`}
              onClick={() => setActiveFilter('in-progress')}
            >
              In Progress
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'completed' ? 'active' : ''}`}
              onClick={() => setActiveFilter('completed')}
            >
              Completed
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'high' ? 'active' : ''}`}
              onClick={() => setActiveFilter('high')}
            >
              High Priority
            </button>
          </div>

          <TaskList tasks={filteredTasks} />
        </div>
      </div>

      <button className="add-task-btn" onClick={() => setIsModalOpen(true)}>
        <Plus />
      </button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Task">
        <TaskForm onClose={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default PersonalTasks;
