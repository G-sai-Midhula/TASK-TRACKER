import TaskCard from './TaskCard';
import { FileX } from 'lucide-react';
import '../styles/tasks.css';

const TaskList = ({ tasks, onTaskClick }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <FileX size={40} />
        </div>
        <p className="empty-state-text">No tasks found</p>
        <p className="empty-state-subtext">Create a new task to get started</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onClick={() => onTaskClick && onTaskClick(task)} />
      ))}
    </div>
  );
};

export default TaskList;
