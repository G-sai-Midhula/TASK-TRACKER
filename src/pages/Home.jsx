import { Link } from 'react-router-dom';
import { CheckCircle2, Zap, Users, Shield, TrendingUp, Calendar } from 'lucide-react';

const Home = () => {
  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <div style={styles.navContent}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>T</div>
            <span style={styles.logoText}>TaskFlow</span>
          </div>
          <div style={styles.navLinks}>
            <Link to="/login" style={styles.loginLink}>Sign In</Link>
            <Link to="/register" style={styles.registerBtn}>Get Started</Link>
          </div>
        </div>
      </nav>

      <main style={styles.main}>
        <section style={styles.hero}>
          <h1 style={styles.heroTitle}>
            Manage Tasks.<br />
            <span style={styles.heroGradient}>Achieve More.</span>
          </h1>
          <p style={styles.heroSubtitle}>
            The most intuitive task management platform for individuals and teams.
            Stay organized, collaborate effectively, and boost productivity.
          </p>
          <div style={styles.heroActions}>
            <Link to="/register" style={styles.ctaPrimary}>
              Start Free Trial
            </Link>
            <Link to="/login" style={styles.ctaSecondary}>
              Sign In
            </Link>
          </div>
        </section>

        <section style={styles.features}>
          <div style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <div key={index} style={styles.featureCard}>
                <div style={styles.featureIcon}>
                  <feature.icon size={28} />
                </div>
                <h3 style={styles.featureTitle}>{feature.title}</h3>
                <p style={styles.featureDescription}>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Intuitive interface designed for maximum speed and efficiency'
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Work together seamlessly with real-time updates and sharing'
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Enterprise-grade security to keep your data safe'
  },
  {
    icon: TrendingUp,
    title: 'Analytics',
    description: 'Track progress and insights with powerful analytics'
  },
  {
    icon: Calendar,
    title: 'Smart Scheduling',
    description: 'Never miss a deadline with intelligent reminders'
  },
  {
    icon: CheckCircle2,
    title: 'Easy to Use',
    description: 'Get started in minutes with our simple, clean interface'
  }
];

const styles = {
  container: {
    minHeight: '100vh',
    background: 'var(--bg-primary)',
    position: 'relative',
    overflow: 'hidden'
  },
  nav: {
    padding: '24px 0',
    borderBottom: '1px solid var(--border)',
    position: 'sticky',
    top: 0,
    background: 'rgba(15, 15, 35, 0.8)',
    backdropFilter: 'blur(10px)',
    zIndex: 100
  },
  navContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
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
    color: 'white'
  },
  logoText: {
    fontSize: '24px',
    fontWeight: '800',
    background: 'linear-gradient(135deg, var(--primary-light), var(--text-primary))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  navLinks: {
    display: 'flex',
    gap: '16px',
    alignItems: 'center'
  },
  loginLink: {
    padding: '10px 20px',
    color: 'var(--text-primary)',
    fontSize: '15px',
    fontWeight: '500',
    borderRadius: 'var(--radius-md)',
    transition: 'all var(--transition-fast)'
  },
  registerBtn: {
    padding: '10px 24px',
    background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
    color: 'white',
    fontSize: '15px',
    fontWeight: '600',
    borderRadius: 'var(--radius-md)',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
    transition: 'all var(--transition-fast)'
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px'
  },
  hero: {
    textAlign: 'center',
    padding: '120px 0 80px',
    maxWidth: '800px',
    margin: '0 auto'
  },
  heroTitle: {
    fontSize: '72px',
    fontWeight: '900',
    lineHeight: '1.1',
    marginBottom: '24px',
    color: 'var(--text-primary)'
  },
  heroGradient: {
    background: 'linear-gradient(135deg, var(--primary-light), var(--secondary))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  heroSubtitle: {
    fontSize: '20px',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    marginBottom: '48px'
  },
  heroActions: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center'
  },
  ctaPrimary: {
    padding: '16px 32px',
    background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    borderRadius: 'var(--radius-md)',
    boxShadow: '0 4px 16px rgba(99, 102, 241, 0.3)',
    transition: 'all var(--transition-fast)'
  },
  ctaSecondary: {
    padding: '16px 32px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    fontSize: '16px',
    fontWeight: '600',
    borderRadius: 'var(--radius-md)',
    transition: 'all var(--transition-fast)'
  },
  features: {
    padding: '80px 0 120px'
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '32px'
  },
  featureCard: {
    padding: '32px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    transition: 'all var(--transition-base)'
  },
  featureIcon: {
    width: '64px',
    height: '64px',
    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(99, 102, 241, 0.05))',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--primary-light)',
    marginBottom: '20px'
  },
  featureTitle: {
    fontSize: '20px',
    fontWeight: '700',
    marginBottom: '12px',
    color: 'var(--text-primary)'
  },
  featureDescription: {
    fontSize: '15px',
    color: 'var(--text-secondary)',
    lineHeight: '1.6'
  }
};

export default Home;
