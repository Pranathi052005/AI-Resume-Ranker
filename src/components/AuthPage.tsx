import React, { useState } from 'react';
import { User as UserIcon, Lock, Sparkles, Key, AlertCircle, ArrowLeft } from 'lucide-react';
import { signup, login } from '../services/db';
import type { User } from '../services/db';

interface AuthPageProps {
  onNavigate: (route: 'landing' | 'auth' | 'dashboard' | 'feature') => void;
  onAuthSuccess: (user: User) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onNavigate, onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const name = username.trim();
    const pass = password.trim();

    if (!name || !pass) {
      setError('Please fill in all credentials.');
      return;
    }

    try {
      if (isLogin) {
        const user = login(name, pass);
        onAuthSuccess(user);
        onNavigate('dashboard');
      } else {
        if (pass !== confirmPassword.trim()) {
          setError('Passwords do not match.');
          return;
        }
        const user = signup(name, pass);
        onAuthSuccess(user);
        onNavigate('dashboard');
      }
    } catch (err: any) {
      setError(err?.message || 'Authentication failed.');
    }
  };

  return (
    <div className="landing-container animate-fade" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', position: 'relative', overflow: 'hidden', padding: '1rem' }}>
      
      {/* Background grids */}
      <div className="landing-grid-bg"></div>

      {/* Floating Back Action */}
      <button 
        className="btn btn-secondary" 
        onClick={() => onNavigate('landing')}
        style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', zIndex: 10, gap: '0.4rem' }}
      >
        <ArrowLeft size={14} />
        <span>Back to Landing</span>
      </button>

      {/* Auth Card Container */}
      <div className="glass-panel" style={{ width: '100%', maxWidth: '420px', padding: '2rem', zIndex: 5, border: '1px solid hsla(var(--accent-primary), 0.25)', boxShadow: 'var(--glow-primary), var(--shadow-lg)' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', marginBottom: '1.75rem', textAlign: 'center' }}>
          <Sparkles className="logo-icon" size={32} style={{ color: 'hsl(var(--accent-secondary))' }} />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>
            {isLogin ? 'Enter credentials to access your recruiter sandbox' : 'Register to persist resumes and logs'}
          </p>
        </div>

        {/* Form Toggle Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-glass)', marginBottom: '1.5rem' }}>
          <button
            className={`btn`}
            type="button"
            style={{
              flexGrow: 1,
              background: 'none',
              border: 'none',
              borderBottom: isLogin ? '2px solid hsl(var(--accent-primary))' : 'none',
              color: isLogin ? 'hsl(var(--text-primary))' : 'hsl(var(--text-muted))',
              borderRadius: 0,
              padding: '0.75rem 0',
              fontWeight: 600
            }}
            onClick={() => {
              setIsLogin(true);
              setError(null);
            }}
          >
            Log In
          </button>
          <button
            className={`btn`}
            type="button"
            style={{
              flexGrow: 1,
              background: 'none',
              border: 'none',
              borderBottom: !isLogin ? '2px solid hsl(var(--accent-primary))' : 'none',
              color: !isLogin ? 'hsl(var(--text-primary))' : 'hsl(var(--text-muted))',
              borderRadius: 0,
              padding: '0.75rem 0',
              fontWeight: 600
            }}
            onClick={() => {
              setIsLogin(false);
              setError(null);
            }}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="auth-username">Username</label>
            <div style={{ position: 'relative' }}>
              <input
                id="auth-username"
                type="text"
                className="input-field"
                style={{ paddingLeft: '2.25rem' }}
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <UserIcon size={14} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))' }} />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="auth-password">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                id="auth-password"
                type="password"
                className="input-field"
                style={{ paddingLeft: '2.25rem' }}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Lock size={14} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))' }} />
            </div>
          </div>

          {!isLogin && (
            <div className="form-group animate-slide-up">
              <label htmlFor="auth-confirm">Confirm Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="auth-confirm"
                  type="password"
                  className="input-field"
                  style={{ paddingLeft: '2.25rem' }}
                  placeholder="Repeat password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <Key size={14} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))' }} />
              </div>
            </div>
          )}

          {error && (
            <div className="form-group animate-fade" style={{ background: 'hsla(var(--color-error), 0.1)', border: '1px solid hsla(var(--color-error), 0.3)', borderRadius: '8px', padding: '0.6rem 0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'hsl(var(--color-error))', fontSize: '0.8rem' }}>
              <AlertCircle size={14} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.75rem', fontSize: '0.9rem', marginTop: '0.5rem' }}
          >
            {isLogin ? 'Sign In to Catalyst' : 'Create Sandbox Account'}
          </button>
        </form>

      </div>

    </div>
  );
};
