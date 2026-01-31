import { Home, CheckSquare, Users, Calendar, TrendingUp, Archive, Plus } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: CheckSquare, label: 'My Tasks', path: '/tasks' },
    { icon: Users, label: 'Team Groups', path: '/groups' },
    { icon: Calendar, label: 'Calendar', path: '/calendar' },
    { icon: TrendingUp, label: 'Analytics', path: '/analytics' },
    { icon: Archive, label: 'Archive', path: '/archive' }
  ];

  return (
    <aside style={styles.sidebar}>
      <div style={styles.sidebarContent}>
        <nav style={styles.nav}>
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                ...styles.navItem,
                ...(isActive ? styles.navItemActive : {})
              })}
              className="nav-link"
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div style={styles.sidebarFooter}>
          <button style={styles.createBtn}>
            <Plus size={20} />
            <span>Create Task</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: '280px',
    height: '100vh',
    background: 'var(--bg-card)',
    borderRight: '1px solid var(--border)',
    position: 'fixed',
    left: 0,
    top: 0,
    display: 'flex',
    flexDirection: 'column',
    zIndex: 50
  },
  sidebarContent: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    padding: '24px 16px'
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flex: 1,
    marginTop: '80px'
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '14px 16px',
    borderRadius: 'var(--radius-md)',
    color: 'var(--text-secondary)',
    fontSize: '15px',
    fontWeight: '500',
    transition: 'all var(--transition-fast)',
    textDecoration: 'none',
    position: 'relative',
    overflow: 'hidden'
  },
  navItemActive: {
    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(99, 102, 241, 0.05))',
    color: 'var(--primary-light)',
    fontWeight: '600'
  },
  sidebarFooter: {
    paddingTop: '24px',
    borderTop: '1px solid var(--border)'
  },
  createBtn: {
    width: '100%',
    padding: '14px 16px',
    background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
    borderRadius: 'var(--radius-md)',
    color: 'white',
    fontSize: '15px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    transition: 'all var(--transition-fast)',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
  }
};

// Add hover styles and active indicator via CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  .nav-link:hover {
    background: var(--bg-hover) !important;
    color: var(--text-primary) !important;
    transform: translateX(4px);
  }
  
  .nav-link::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: var(--primary);
    transform: scaleY(0);
    transition: transform var(--transition-base);
  }
  
  .nav-link:hover::before,
  .nav-link.active::before {
    transform: scaleY(1);
  }
  
  aside button:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(99, 102, 241, 0.4) !important;
  }

  @media (max-width: 1024px) {
    aside {
      transform: translateX(-100%);
      transition: transform 0.3s ease;
    }
    
    aside.open {
      transform: translateX(0);
    }
  }
`;
document.head.appendChild(styleSheet);

export default Sidebar;
