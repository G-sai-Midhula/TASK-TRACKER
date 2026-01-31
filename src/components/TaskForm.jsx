import { useState } from 'react';
import { Calendar, Tag, AlertCircle } from 'lucide-react';
import { useTask } from '../context/TaskContext';

const TaskForm = ({ onClose, initialData = null }) => {
  const { addTask, updateTask } = useTask();
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    priority: initialData?.priority || 'medium',
    dueDate: initialData?.dueDate || '',
    tags: initialData?.tags?.join(', ') || '',
    status: initialData?.status || 'todo'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const taskData = {
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean)
    };

    if (initialData) {
      updateTask(initialData.id, taskData);
    } else {
      addTask(taskData);
    }
    
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.formGroup}>
        <label style={styles.label}>Task Title *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter task title"
          required
          style={styles.input}
        />
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Add task description"
          rows="4"
          style={{...styles.input, ...styles.textarea}}
        />
      </div>

      <div style={styles.row}>
        <div style={styles.formGroup}>
          <label style={styles.label}>
            <Calendar size={16} />
            Due Date *
          </label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>
            <AlertCircle size={16} />
            Priority
          </label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>
          <Tag size={16} />
          Tags (comma separated)
        </label>
        <input
          type="text"
          name="tags"
          value={formData.tags}
          onChange={handleChange}
          placeholder="e.g. design, urgent, frontend"
          style={styles.input}
        />
      </div>

      <div style={styles.formActions}>
        <button type="button" onClick={onClose} style={styles.btnSecondary}>
          Cancel
        </button>
        <button type="submit" style={styles.btnPrimary}>
          {initialData ? 'Update Task' : 'Create Task'}
        </button>
      </div>
    </form>
  );
};

const styles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  input: {
    padding: '12px 16px',
    background: 'var(--bg-secondary)',
    border: '2px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    color: 'var(--text-primary)',
    fontSize: '15px',
    transition: 'all var(--transition-fast)'
  },
  textarea: {
    resize: 'vertical',
    fontFamily: 'inherit'
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px'
  },
  formActions: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'flex-end',
    marginTop: '8px'
  },
  btnSecondary: {
    padding: '12px 24px',
    background: 'var(--bg-tertiary)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    color: 'var(--text-primary)',
    fontSize: '15px',
    fontWeight: '600',
    transition: 'all var(--transition-fast)'
  },
  btnPrimary: {
    padding: '12px 24px',
    background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
    borderRadius: 'var(--radius-md)',
    color: 'white',
    fontSize: '15px',
    fontWeight: '600',
    transition: 'all var(--transition-fast)',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
  }
};

export default TaskForm;
