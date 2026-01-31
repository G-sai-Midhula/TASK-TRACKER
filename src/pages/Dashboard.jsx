// Dashboard.jsx
import { useState } from 'react';
import { Plus, ListTodo, Clock } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import ProgressCards from '../components/ProgressCards';
import TaskList from '../components/TaskList';
import Modal from '../components/Modal';
import TaskForm from '../components/TaskForm';
import { useTask } from '../context/TaskContext';
import '../styles/dashboard.css';

const Dashboard = () => {
  const { tasks, getStats, getTodayTasks, getOverdueTasks } = useTask();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const stats = getStats();
  const todayTasks = getTodayTasks();
  const overdueTasks = getOverdueTasks();

  return (
    <div className="dashboard">
      <Sidebar />
      
      <div className="dashboard-main">
        <Navbar />
        
        <div className="dashboard-content">
          <div className="dashboard-header">
            <h1 className="dashboard-title">Dashboard</h1>
            <p className="dashboard-subtitle">Welcome back! Here's what's happening today.</p>
          </div>

          <ProgressCards stats={stats} />

          <div className="dashboard-grid">
            <div className="section-card">
              <div className="section-header">
                <div className="section-title">
                  <div className="section-title-icon">
                    <ListTodo size={18} />
                  </div>
                  Today's Tasks
                </div>
                <button className="btn-secondary" onClick={() => setIsModalOpen(true)}>
                  <Plus size={16} />
                  Add Task
                </button>
              </div>
              <TaskList tasks={todayTasks} />
            </div>

            <div className="section-card">
              <div className="section-header">
                <div className="section-title">
                  <div className="section-title-icon">
                    <Clock size={18} />
                  </div>
                  Overdue
                </div>
              </div>
              <TaskList tasks={overdueTasks} />
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Task">
        <TaskForm onClose={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default Dashboard;
