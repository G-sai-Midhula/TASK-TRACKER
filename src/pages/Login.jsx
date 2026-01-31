import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Github, Chrome } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg"></div>
      
      <div className="auth-container">
        <div className="auth-hero">
          <h1 className="auth-hero-title">
            Welcome Back to TaskFlow
          </h1>
          <p className="auth-hero-subtitle">
            Sign in to continue managing your tasks and collaborating with your team.
            Stay organized and productive with our powerful task management platform.
          </p>
        </div>

        <div className="auth-form-container">
          <div className="auth-card">
            <div className="auth-card-header">
              <div className="auth-logo">T</div>
              <h2>Sign In</h2>
              <p>Enter your credentials to continue</p>
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Email Address</label>
                <div className="form-input-wrapper">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="form-input"
                    required
                  />
                  <Mail className="form-input-icon" size={20} />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="form-input-wrapper">
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="form-input"
                    required
                  />
                  <Lock className="form-input-icon" size={20} />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="form-checkbox-wrapper">
                  <input 
                    type="checkbox" 
                    className="form-checkbox" 
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <label className="form-checkbox-label">
                    Remember me
                  </label>
                </div>
                <Link to="/forgot-password" style={{ fontSize: '14px', color: 'var(--primary)' }}>
                  Forgot password?
                </Link>
              </div>

              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <div className="form-divider">
              <div className="form-divider-line"></div>
              <span className="form-divider-text">Or continue with</span>
              <div className="form-divider-line"></div>
            </div>

            <div className="social-buttons">
              <button className="btn-social">
                <Github size={18} />
                GitHub
              </button>
              <button className="btn-social">
                <Chrome size={18} />
                Google
              </button>
            </div>

            <div className="auth-footer">
              <p>
                Don't have an account?{' '}
                <Link to="/register">Sign up</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
