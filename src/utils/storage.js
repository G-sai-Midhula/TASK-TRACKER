const STORAGE_KEYS = {
  USER: 'taskflow_user',
  TASKS: 'taskflow_tasks',
  GROUPS: 'taskflow_groups',
  SETTINGS: 'taskflow_settings',
  THEME: 'taskflow_theme'
};

export const storage = {
  // User operations
  getUser: () => {
    try {
      const user = localStorage.getItem(STORAGE_KEYS.USER);
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Error getting user from storage:', error);
      return null;
    }
  },
  
  setUser: (user) => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      return true;
    } catch (error) {
      console.error('Error saving user to storage:', error);
      return false;
    }
  },
  
  removeUser: () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.USER);
      return true;
    } catch (error) {
      console.error('Error removing user from storage:', error);
      return false;
    }
  },
  
  // Tasks operations
  getTasks: () => {
    try {
      const tasks = localStorage.getItem(STORAGE_KEYS.TASKS);
      return tasks ? JSON.parse(tasks) : [];
    } catch (error) {
      console.error('Error getting tasks from storage:', error);
      return [];
    }
  },
  
  setTasks: (tasks) => {
    try {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
      return true;
    } catch (error) {
      console.error('Error saving tasks to storage:', error);
      return false;
    }
  },
  
  // Groups operations
  getGroups: () => {
    try {
      const groups = localStorage.getItem(STORAGE_KEYS.GROUPS);
      return groups ? JSON.parse(groups) : [];
    } catch (error) {
      console.error('Error getting groups from storage:', error);
      return [];
    }
  },
  
  setGroups: (groups) => {
    try {
      localStorage.setItem(STORAGE_KEYS.GROUPS, JSON.stringify(groups));
      return true;
    } catch (error) {
      console.error('Error saving groups to storage:', error);
      return false;
    }
  },
  
  // Settings operations
  getSettings: () => {
    try {
      const settings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return settings ? JSON.parse(settings) : {
        notifications: true,
        emailUpdates: false,
        darkMode: true
      };
    } catch (error) {
      console.error('Error getting settings from storage:', error);
      return {
        notifications: true,
        emailUpdates: false,
        darkMode: true
      };
    }
  },
  
  setSettings: (settings) => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
      return true;
    } catch (error) {
      console.error('Error saving settings to storage:', error);
      return false;
    }
  },
  
  // Theme operations
  getTheme: () => {
    try {
      return localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
    } catch (error) {
      console.error('Error getting theme from storage:', error);
      return 'dark';
    }
  },
  
  setTheme: (theme) => {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
      return true;
    } catch (error) {
      console.error('Error saving theme to storage:', error);
      return false;
    }
  },
  
  // Clear all data
  clearAll: () => {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  }
};

export default storage;
