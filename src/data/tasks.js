export const tasks = [
  {
    id: '1',
    title: 'Design new landing page',
    description: 'Create wireframes and mockups for the new product landing page with modern design aesthetics',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2026-02-05',
    tags: ['design', 'ui/ux', 'priority'],
    assignee: 'You',
    groupId: null,
    completed: false,
    createdAt: '2026-01-28'
  },
  {
    id: '2',
    title: 'Update API documentation',
    description: 'Review and update all API endpoints documentation with new examples',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-02-10',
    tags: ['documentation', 'backend'],
    assignee: 'You',
    groupId: null,
    completed: false,
    createdAt: '2026-01-29'
  },
  {
    id: '3',
    title: 'Fix authentication bug',
    description: 'Users are experiencing logout issues on mobile devices',
    status: 'completed',
    priority: 'high',
    dueDate: '2026-01-30',
    tags: ['bug', 'authentication', 'mobile'],
    assignee: 'You',
    groupId: null,
    completed: true,
    createdAt: '2026-01-27'
  },
  {
    id: '4',
    title: 'Review pull requests',
    description: 'Review and merge pending pull requests from team members',
    status: 'in-progress',
    priority: 'medium',
    dueDate: '2026-02-01',
    tags: ['code-review', 'teamwork'],
    assignee: 'You',
    groupId: null,
    completed: false,
    createdAt: '2026-01-30'
  },
  {
    id: '5',
    title: 'Optimize database queries',
    description: 'Identify and optimize slow database queries to improve performance',
    status: 'todo',
    priority: 'low',
    dueDate: '2026-02-15',
    tags: ['performance', 'database', 'optimization'],
    assignee: 'You',
    groupId: null,
    completed: false,
    createdAt: '2026-01-29'
  },
  {
    id: '6',
    title: 'Setup CI/CD pipeline',
    description: 'Configure automated testing and deployment pipeline',
    status: 'completed',
    priority: 'high',
    dueDate: '2026-01-28',
    tags: ['devops', 'automation'],
    assignee: 'You',
    groupId: '1',
    completed: true,
    createdAt: '2026-01-25'
  },
  {
    id: '7',
    title: 'Team meeting preparation',
    description: 'Prepare slides and agenda for quarterly review meeting',
    status: 'in-progress',
    priority: 'medium',
    dueDate: '2026-02-03',
    tags: ['meeting', 'planning'],
    assignee: 'Sarah Chen',
    groupId: '1',
    completed: false,
    createdAt: '2026-01-28'
  },
  {
    id: '8',
    title: 'Write unit tests',
    description: 'Add comprehensive unit tests for the new features',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-02-08',
    tags: ['testing', 'quality'],
    assignee: 'Mike Johnson',
    groupId: '1',
    completed: false,
    createdAt: '2026-01-29'
  }
];

export const getTasksByStatus = (status) => {
  return tasks.filter(task => task.status === status);
};

export const getTasksByPriority = (priority) => {
  return tasks.filter(task => task.priority === priority);
};

export const getPersonalTasks = () => {
  return tasks.filter(task => task.groupId === null);
};

export const getGroupTasks = (groupId) => {
  return tasks.filter(task => task.groupId === groupId);
};

export const getOverdueTasks = () => {
  const today = new Date();
  return tasks.filter(task => {
    const dueDate = new Date(task.dueDate);
    return dueDate < today && !task.completed;
  });
};

export const getCompletedTasks = () => {
  return tasks.filter(task => task.completed);
};

export const getTodayTasks = () => {
  const today = new Date().toISOString().split('T')[0];
  return tasks.filter(task => task.dueDate === today);
};
