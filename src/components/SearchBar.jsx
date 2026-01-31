// SearchBar.jsx
import { Search } from 'lucide-react';

export const SearchBar = ({ value, onChange, placeholder = 'Search tasks...' }) => {
  return (
    <div style={styles.searchContainer}>
      <Search size={20} style={styles.searchIcon} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={styles.searchInput}
      />
    </div>
  );
};

const styles = {
  searchContainer: {
    position: 'relative',
    width: '100%',
    maxWidth: '400px'
  },
  searchIcon: {
    position: 'absolute',
    left: '16px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--text-muted)',
    pointerEvents: 'none'
  },
  searchInput: {
    width: '100%',
    padding: '12px 16px 12px 48px',
    background: 'var(--bg-secondary)',
    border: '2px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    color: 'var(--text-primary)',
    fontSize: '15px',
    transition: 'all var(--transition-fast)'
  }
};

export default SearchBar;
