import { Check, Calendar, Trash2, Edit, MoreVertical } from 'lucide-react';
import { formatDate, isOverdue } from '../utils/dateUtils';
import { useTask } from '../context/TaskContext';
import '../styles/tasks.css';

const TaskCard = ({ task, onClick }) => {
  const { toggleTaskComplete, deleteTask } = useTask();

  const handleCheckboxClick = (e) => {
    e.stopPropagation();
    toggleTaskComplete(task.id);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'var(--danger)';
      case 'medium':
        return 'var(--warning)';
      case 'low':
        return 'var(--success)';
      default:
        return 'var(--text-muted)';
    }
  };

  const isTaskOverdue = isOverdue(task.dueDate) && !task.completed;

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`} onClick={onClick}>
      <div className="task-card-header">
        <div 
          className={`task-checkbox ${task.completed ? 'checked' : ''}`}
          onClick={handleCheckboxClick}
        >
          {task.completed && <Check size={16} color="white" />}
        </div>

        <div className="task-content">
          <h3 className="task-title">{task.title}</h3>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}

          <div className="task-meta">
            <span className={`task-priority ${task.priority}`}>
              {task.priority}
            </span>

            <div className={`task-due ${isTaskOverdue ? 'overdue' : ''}`}>
              <Calendar size={14} />
              <span>{formatDate(task.dueDate)}</span>
            </div>

            {task.tags && task.tags.length > 0 && (
              <div className="task-tags">
                {task.tags.slice(0, 2).map((tag, index) => (
                  <span key={index} className="task-tag">
                    {tag}
                  </span>
                ))}
                {task.tags.length > 2 && (
                  <span className="task-tag">+{task.tags.length - 2}</span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="task-actions">
          <button className="task-action-btn" title="Edit task">
            <Edit size={16} />
          </button>
          <button 
            className="task-action-btn delete" 
            onClick={handleDeleteClick}
            title="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
