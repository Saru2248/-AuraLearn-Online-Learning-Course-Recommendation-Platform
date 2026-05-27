import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { UserPlus, User, Mail, Key, AlertCircle, Check } from 'lucide-react';

const INTERESTS_OPTIONS = [
  'Web Development',
  'AI & Machine Learning',
  'Data Science',
  'Cybersecurity',
  'Cloud Computing'
];

const SKILLS_OPTIONS = [
  'react', 'javascript', 'node.js', 'express', 'mongodb', 
  'python', 'pytorch', 'machine learning', 'deep learning',
  'sql', 'pandas', 'security', 'hacking', 'aws', 'docker'
];

const Register = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleInterestToggle = (interest) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleSkillToggle = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await api.auth.register(
        username,
        email,
        password,
        selectedInterests,
        selectedSkills
      );
      localStorage.setItem('token', response.token);
      onLoginSuccess(response);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Registration failed. Try a different email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container" style={{ minHeight: '90vh', padding: '2rem 0' }}>
      <div className="auth-card glass-panel" style={{ maxWidth: '600px' }}>
        <div className="auth-header">
          <div style={{ display: 'inline-flex', padding: '0.75rem', borderRadius: '12px', background: 'rgba(168, 85, 247, 0.1)', color: 'var(--accent-secondary)', marginBottom: '0.5rem' }}>
            <UserPlus size={32} />
          </div>
          <h2>Create Account</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Sign up to get personalized course recommendations
          </p>
        </div>

        {error && (
          <div className="alert-banner error">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="username">Username</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <User size={16} />
              </span>
              <input
                type="text"
                id="username"
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="Learner123"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <Mail size={16} />
              </span>
              <input
                type="email"
                id="email"
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="learner@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <Key size={16} />
              </span>
              <input
                type="password"
                id="password"
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />
            </div>
          </div>

          {/* Interests Selector */}
          <div className="form-group" style={{ marginTop: '1.5rem' }}>
            <label className="form-label">Choose Domain Interests (Select multiple)</label>
            <div className="tag-selector-grid">
              {INTERESTS_OPTIONS.map((interest) => {
                const isSelected = selectedInterests.includes(interest);
                return (
                  <div
                    key={interest}
                    className={`tag-select-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleInterestToggle(interest)}
                  >
                    {interest}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Skills Selector */}
          <div className="form-group" style={{ marginTop: '1.5rem' }}>
            <label className="form-label">Select Skills to Learn (Select multiple)</label>
            <div className="tag-selector-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))' }}>
              {SKILLS_OPTIONS.map((skill) => {
                const isSelected = selectedSkills.includes(skill);
                return (
                  <div
                    key={skill}
                    className={`tag-select-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleSkillToggle(skill)}
                  >
                    {isSelected && <Check size={10} style={{ marginRight: '3px', display: 'inline' }} />}
                    {skill}
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.75rem', marginTop: '1.5rem' }}
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Get Started'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent-primary)', fontWeight: '600' }}>
            Log in here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
