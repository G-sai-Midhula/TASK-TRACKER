import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import TaskList from '../components/TaskList';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import TaskForm from '../components/TaskForm';
import { useTask } from '../context/TaskContext';
import '../styles/dashboard.css';
import '../styles/groups.css';

const GroupTasks = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const { groups, getTasksByGroup } = useTask();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const group = groups.find(g => g.id === groupId);
  const groupTasks = getTasksByGroup(groupId);

  const filteredTasks = searchQuery
    ? groupTasks.filter(task =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : groupTasks;

  if (!group) {
    return (
      <div className="dashboard">
        <Sidebar />
        <div className="dashboard-main">
          <Navbar />
          <div className="dashboard-content">
            <div className="empty-state">
              <p className="empty-state-text">Group not found</p>
              <button className="btn-secondary" onClick={() => navigate('/groups')}>
                Back to Groups
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Sidebar />
      
      <div className="dashboard-main">
        <Navbar />
        
        <div className="dashboard-content">
          <button 
            className="btn-secondary" 
            onClick={() => navigate('/groups')}
            style={{ marginBottom: '24px' }}
          >
            <ArrowLeft size={16} />
            Back to Groups
          </button>

          <div className="dashboard-header">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  background: `linear-gradient(135deg, ${group.color}, ${group.color}dd)`,
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px'
                }}>
                  {group.icon}
                </div>
                <div>
                  <h1 className="dashboard-title">{group.name}</h1>
                  <p className="dashboard-subtitle">{group.description}</p>
                </div>
              </div>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginTop: '16px'
              }}>
                <div className="group-members-list">
                  {group.members.slice(0, 5).map((member, idx) => (
                    <div key={idx} className="member-avatar" title={member.name}>
                      {member.avatar}
                    </div>
                  ))}
                  {group.members.length > 5 && (
                    <div className="member-count">+{group.members.length - 5}</div>
                  )}
                </div>
                <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                  <Users size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
                  {group.members.length} members
                </span>
              </div>
            </div>
            
            <button className="btn-secondary" onClick={() => setIsModalOpen(true)}>
              <Plus size={16} />
              Add Task
            </button>
          </div>

          <div style={{ marginBottom: '24px', marginTop: '32px' }}>
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>

          <div className="stats-grid" style={{ marginBottom: '32px' }}>
            <div className="stat-card">
              <div className="stat-card-value">{group.stats.total}</div>
              <div className="stat-card-label">Total Tasks</div>
            </div>
            <div className="stat-card">
              <div className="stat-card-value">{group.stats.inProgress}</div>
              <div className="stat-card-label">In Progress</div>
            </div>
            <div className="stat-card">
              <div className="stat-card-value">{group.stats.completed}</div>
              <div className="stat-card-label">Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-card-value">{group.stats.todo}</div>
              <div className="stat-card-label">To Do</div>
            </div>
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

export default GroupTasks;
