import { useState } from 'react';
import {
  ArrowLeft,
  ClipboardCheck,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
} from 'lucide-react';
import { AuthMode, UserProfile } from '../types';
import { loginLocalUser, registerLocalUser } from '../utils/storage';

interface AuthScreenProps {
  initialMode?: AuthMode;
  onAuthenticated: (user: UserProfile, mode: AuthMode) => void;
  onBackToWelcome: () => void;
}

export function AuthScreen({
  initialMode = 'login',
  onAuthenticated,
  onBackToWelcome,
}: AuthScreenProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (mode === 'register') {
      if (name.trim().length < 2) {
        setError('Please enter your full name.');
        return;
      }
      const result = registerLocalUser(name, trimmedEmail, password);
      if (result.error || !result.user) {
        setError(result.error || 'Could not create account.');
        return;
      }
      onAuthenticated(result.user, 'register');
      return;
    }

    const result = loginLocalUser(trimmedEmail, password);
    if (result.error || !result.user) {
      setError(result.error || 'Could not sign in.');
      return;
    }
    onAuthenticated(result.user, 'login');
  };

  const isRegister = mode === 'register';

  return (
    <div className="auth-screen">
      <div className="auth-hero">
        <button
          type="button"
          className="auth-back-btn"
          onClick={onBackToWelcome}
          aria-label="Back to welcome screen"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="auth-logo-badge">
          <ClipboardCheck size={28} strokeWidth={2.2} />
        </div>
        <h1 className="auth-title">
          {isRegister ? 'Create Account' : 'Welcome Back'}
        </h1>
        <p className="auth-subtitle">
          {isRegister
            ? 'Sign up to organize and track your public document translations.'
            : 'Login to access your saved Transcheck checklists.'}
        </p>
      </div>

      <div className="auth-panel">
        <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
          <button
            type="button"
            role="tab"
            aria-selected={!isRegister}
            className={`auth-tab ${!isRegister ? 'active' : ''}`}
            onClick={() => switchMode('login')}
          >
            Login
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isRegister}
            className={`auth-tab ${isRegister ? 'active' : ''}`}
            onClick={() => switchMode('register')}
          >
            Sign Up
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {isRegister && (
            <div className="auth-field">
              <label htmlFor="auth-name">Full Name</label>
              <div className="auth-input-wrap">
                <User size={17} className="auth-input-icon" />
                <input
                  id="auth-name"
                  className="auth-input"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <div className="auth-field">
            <label htmlFor="auth-email">Email Address</label>
            <div className="auth-input-wrap">
              <Mail size={17} className="auth-input-icon" />
              <input
                id="auth-email"
                className="auth-input"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="auth-password">Password</label>
            <div className="auth-input-wrap">
              <Lock size={17} className="auth-input-icon" />
              <input
                id="auth-password"
                className="auth-input auth-input-pw"
                type={showPassword ? 'text' : 'password'}
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                placeholder={isRegister ? 'Create a password (min 6 chars)' : 'Enter your password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="auth-pw-toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="welcome-cta" style={{ marginTop: 4 }}>
            {isRegister ? 'Sign Up' : 'Login'}
          </button>
        </form>

        <p className="auth-switch-text">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            className="auth-switch-link"
            onClick={() => switchMode(isRegister ? 'login' : 'register')}
          >
            {isRegister ? 'Login' : 'Sign Up'}
          </button>
        </p>

        <p className="auth-privacy-note">
          Accounts are stored locally on this device for offline demo use.
        </p>
      </div>
    </div>
  );
}
