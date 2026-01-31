export const groups = [
  {
    id: '1',
    name: 'Frontend Team',
    description: 'Building amazing user interfaces and experiences',
    icon: '🎨',
    color: '#6366f1',
    members: [
      { id: '1', name: 'You', email: 'you@example.com', role: 'Lead', avatar: 'Y' },
      { id: '2', name: 'Sarah Chen', email: 'sarah@example.com', role: 'Developer', avatar: 'S' },
      { id: '3', name: 'Mike Johnson', email: 'mike@example.com', role: 'Designer', avatar: 'M' },
      { id: '4', name: 'Emma Davis', email: 'emma@example.com', role: 'Developer', avatar: 'E' }
    ],
    stats: {
      total: 12,
      completed: 7,
      inProgress: 3,
      todo: 2
    },
    status: 'active',
    createdAt: '2026-01-15'
  },
  {
    id: '2',
    name: 'Backend Team',
    description: 'Powering the platform with robust APIs and services',
    icon: '⚙️',
    color: '#ec4899',
    members: [
      { id: '5', name: 'Alex Kumar', email: 'alex@example.com', role: 'Lead', avatar: 'A' },
      { id: '6', name: 'Lisa Wong', email: 'lisa@example.com', role: 'Developer', avatar: 'L' },
      { id: '7', name: 'Tom Brown', email: 'tom@example.com', role: 'DevOps', avatar: 'T' }
    ],
    stats: {
      total: 8,
      completed: 5,
      inProgress: 2,
      todo: 1
    },
    status: 'active',
    createdAt: '2026-01-15'
  },
  {
    id: '3',
    name: 'Product Design',
    description: 'Creating delightful and intuitive product experiences',
    icon: '✨',
    color: '#14b8a6',
    members: [
      { id: '8', name: 'Rachel Green', email: 'rachel@example.com', role: 'Lead Designer', avatar: 'R' },
      { id: '9', name: 'David Lee', email: 'david@example.com', role: 'UX Designer', avatar: 'D' },
      { id: '10', name: 'Nina Patel', email: 'nina@example.com', role: 'UI Designer', avatar: 'N' }
    ],
    stats: {
      total: 15,
      completed: 10,
      inProgress: 4,
      todo: 1
    },
    status: 'active',
    createdAt: '2026-01-10'
  },
  {
    id: '4',
    name: 'Marketing',
    description: 'Spreading the word and growing our community',
    icon: '📢',
    color: '#f59e0b',
    members: [
      { id: '11', name: 'Sophie Martin', email: 'sophie@example.com', role: 'Marketing Lead', avatar: 'S' },
      { id: '12', name: 'Chris Anderson', email: 'chris@example.com', role: 'Content Writer', avatar: 'C' }
    ],
    stats: {
      total: 6,
      completed: 4,
      inProgress: 1,
      todo: 1
    },
    status: 'active',
    createdAt: '2026-01-20'
  }
];

export const getGroupById = (id) => {
  return groups.find(group => group.id === id);
};

export const getGroupMembers = (groupId) => {
  const group = getGroupById(groupId);
  return group ? group.members : [];
};

export const getActiveGroups = () => {
  return groups.filter(group => group.status === 'active');
};

export const getUserGroups = (userId) => {
  return groups.filter(group => 
    group.members.some(member => member.id === userId)
  );
};
