import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, CheckCircle2, Zap, Users, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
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

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      await register(formData.name, formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to create account');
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
            Start Managing Tasks Like a Pro
          </h1>
          <p className="auth-hero-subtitle">
            Join thousands of teams already using TaskFlow to stay organized,
            collaborate better, and achieve more every day.
          </p>

          <div className="auth-features">
            <div className="auth-feature">
              <div className="auth-feature-icon">
                <Zap size={24} />
              </div>
              <div className="auth-feature-text">
                <h3>Lightning Fast</h3>
                <p>Intuitive interface designed for speed and efficiency</p>
              </div>
            </div>

            <div className="auth-feature">
              <div className="auth-feature-icon">
                <Users size={24} />
              </div>
              <div className="auth-feature-text">
                <h3>Team Collaboration</h3>
                <p>Work together seamlessly with your team</p>
              </div>
            </div>

            <div className="auth-feature">
              <div className="auth-feature-icon">
                <Shield size={24} />
              </div>
              <div className="auth-feature-text">
                <h3>Secure & Private</h3>
                <p>Your data is encrypted and protected</p>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-form-container">
          <div className="auth-card">
            <div className="auth-card-header">
              <div className="auth-logo">T</div>
              <h2>Create Account</h2>
              <p>Get started with TaskFlow today</p>
            </div>

            {error && (
              <div className="error-message">
                <CheckCircle2 size={16} />
                {error}
              </div>
            )}

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <div className="form-input-wrapper">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="form-input"
                    required
                  />
                  <User className="form-input-icon" size={20} />
                </div>
              </div>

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

              <div className="form-group">
                <label>Confirm Password</label>
                <div className="form-input-wrapper">
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="form-input"
                    required
                  />
                  <Lock className="form-input-icon" size={20} />
                </div>
              </div>

              <div className="form-checkbox-wrapper">
                <input type="checkbox" className="form-checkbox" required />
                <label className="form-checkbox-label">
                  I agree to the Terms of Service and Privacy Policy
                </label>
              </div>

              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            <div className="auth-footer">
              <p>
                Already have an account?{' '}
                <Link to="/login">Sign in</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
