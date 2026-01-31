import { Bell, Settings, Search, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/dashboard.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.navLeft}>
        <div style={styles.logo}>
          <div style={styles.logoIcon}>T</div>
          <span style={styles.logoText}>TaskFlow</span>
        </div>
      </div>

      <div style={styles.navRight}>
        <button style={styles.iconBtn} title="Search">
          <Search size={20} />
        </button>
        
        <button style={styles.iconBtn} title="Notifications">
          <Bell size={20} />
          <span style={styles.badge}>3</span>
        </button>
        
        <button style={styles.iconBtn} title="Settings">
          <Settings size={20} />
        </button>
        
        <div style={styles.divider} />
        
        <div style={styles.userMenu}>
          <div style={styles.userAvatar}>
            {user?.avatar || user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div style={styles.userInfo}>
            <div style={styles.userName}>{user?.name || 'User'}</div>
            <div style={styles.userEmail}>{user?.email || 'user@example.com'}</div>
          </div>
          <button style={styles.logoutBtn} onClick={handleLogout} title="Logout">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    height: '72px',
    background: 'var(--bg-card)',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 32px',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    backdropFilter: 'blur(10px)',
    backgroundColor: 'rgba(30, 30, 63, 0.8)'
  },
  navLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  logoIcon: {
    width: '40px',
    height: '40px',
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    fontWeight: '800',
    color: 'white',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
  },
  logoText: {
    fontSize: '24px',
    fontWeight: '800',
    background: 'linear-gradient(135deg, var(--primary-light), var(--text-primary))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  iconBtn: {
    width: '40px',
    height: '40px',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--text-secondary)',
    background: 'transparent',
    transition: 'all var(--transition-fast)',
    position: 'relative'
  },
  badge: {
    position: 'absolute',
    top: '6px',
    right: '6px',
    width: '18px',
    height: '18px',
    background: 'var(--danger)',
    borderRadius: '50%',
    fontSize: '10px',
    fontWeight: '700',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  divider: {
    width: '1px',
    height: '32px',
    background: 'var(--border)',
    margin: '0 8px'
  },
  userMenu: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px 12px',
    borderRadius: 'var(--radius-md)',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border)',
    transition: 'all var(--transition-fast)'
  },
  userAvatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    fontWeight: '700',
    color: 'white'
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column'
  },
  userName: {
    fontSize: '14px',
    fontWeight: '600',
    color: 'var(--text-primary)'
  },
  userEmail: {
    fontSize: '12px',
    color: 'var(--text-muted)'
  },
  logoutBtn: {
    width: '32px',
    height: '32px',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--text-secondary)',
    background: 'transparent',
    transition: 'all var(--transition-fast)'
  }
};

// Add hover styles via CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  nav button:hover {
    background: var(--bg-hover) !important;
    color: var(--primary) !important;
  }
  
  .user-menu:hover {
    border-color: var(--primary) !important;
  }
`;
document.head.appendChild(styleSheet);

export default Navbar;
