import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import RecommendationSection from '../components/RecommendationSection';
import CourseCard from '../components/CourseCard';
import { BookOpen, Award, CheckCircle, Settings, Save, Sparkles, User, List } from 'lucide-react';

const ALL_INTERESTS = [
  'Web Development',
  'AI & Machine Learning',
  'Data Science',
  'Cybersecurity',
  'Cloud Computing'
];

const ALL_SKILLS = [
  'react', 'javascript', 'node.js', 'express', 'mongodb', 
  'python', 'pytorch', 'machine learning', 'deep learning',
  'sql', 'pandas', 'security', 'hacking', 'aws', 'docker'
];

const Dashboard = ({ user, onUserUpdate }) => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Profile editing state
  const [isEditing, setIsEditing] = useState(false);
  const [editInterests, setEditInterests] = useState([]);
  const [editSkills, setEditSkills] = useState([]);
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const enrollResponse = await api.enrollments.getMyEnrollments();
        const enrolls = enrollResponse.data || [];
        
        // Fetch progress for each enrollment to display on the dashboard
        const enrollsWithProgress = await Promise.all(
          enrolls.map(async (item) => {
            try {
              const progressRes = await api.progress.get(item.course._id);
              return {
                ...item,
                progressPercent: progressRes.data ? progressRes.data.overallProgress : 0
              };
            } catch (err) {
              return { ...item, progressPercent: 0 };
            }
          })
        );
        
        setEnrollments(enrollsWithProgress);
        
        if (user) {
          setEditInterests(user.interests || []);
          setEditSkills(user.skills || []);
        }
      } catch (err) {
        console.error(err);
        setError(err.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user]);

  const handleInterestToggle = (interest) => {
    if (editInterests.includes(interest)) {
      setEditInterests(editInterests.filter(i => i !== interest));
    } else {
      setEditInterests([...editInterests, interest]);
    }
  };

  const handleSkillToggle = (skill) => {
    if (editSkills.includes(skill)) {
      setEditSkills(editSkills.filter(s => s !== skill));
    } else {
      setEditSkills([...editSkills, skill]);
    }
  };

  const handleSaveProfile = async () => {
    setSaveLoading(true);
    setSaveSuccess(false);
    try {
      const response = await api.auth.updateProfile({
        interests: editInterests,
        skills: editSkills
      });
      onUserUpdate(response); // update main app state
      setSaveSuccess(true);
      setIsEditing(false);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to save preferences');
    } finally {
      setSaveLoading(false);
    }
  };

  // Computations
  const enrolledCount = enrollments.length;
  const completedCount = enrollments.filter(e => e.progressPercent === 100).length;
  const avgProgress = enrolledCount > 0 
    ? Math.round(enrollments.reduce((sum, e) => sum + e.progressPercent, 0) / enrolledCount)
    : 0;

  if (loading) {
    return (
      <div className="main-content" style={{ textAlign: 'center', marginTop: '4rem' }}>
        <h2 style={{ color: 'var(--text-secondary)' }}>Loading your learning workspace...</h2>
      </div>
    );
  }

  return (
    <div className="main-content">
      {/* Welcome Banner */}
      <div className="hero-section glass-panel" style={{ padding: '2.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', textAlign: 'left' }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>
            Welcome back, <span className="gradient-text">{user?.username || 'Learner'}</span>! 👋
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxW: '500px' }}>
            Ready to learn something new today? Keep track of your progress or check below for course recommendations.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={() => setIsEditing(!isEditing)} className="btn btn-secondary">
            <Settings size={16} />
            <span>Customize Feed</span>
          </button>
        </div>
      </div>

      {/* Profile/Preference Customization Modal (Collapsible Panel) */}
      {isEditing && (
        <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', borderColor: 'var(--accent-primary)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Settings color="#6366f1" size={20} />
            <span>Customize Recommendation Preferences</span>
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Our content-based recommendation system matches these tags against course categories and keywords in real-time.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <h4 style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Domain Interests</h4>
              <div className="tag-selector-grid">
                {ALL_INTERESTS.map(interest => {
                  const isSelected = editInterests.includes(interest);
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

            <div>
              <h4 style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Technologies & Skills</h4>
              <div className="tag-selector-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))' }}>
                {ALL_SKILLS.map(skill => {
                  const isSelected = editSkills.includes(skill);
                  return (
                    <div
                      key={skill}
                      className={`tag-select-item ${isSelected ? 'selected' : ''}`}
                      onClick={() => handleSkillToggle(skill)}
                    >
                      {skill}
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button onClick={handleSaveProfile} className="btn btn-primary" disabled={saveLoading}>
                <Save size={16} />
                <span>{saveLoading ? 'Saving...' : 'Save & Update Feed'}</span>
              </button>
              <button onClick={() => { setIsEditing(false); setEditInterests(user.interests); setEditSkills(user.skills); }} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="alert-banner success" style={{ marginBottom: '2rem' }}>
          <CheckCircle size={18} />
          <span>Interests updated successfully! Recommendations refreshed.</span>
        </div>
      )}

      {/* Stats Counter Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="stat-card glass-panel">
          <div className="stat-icon" style={{ color: 'var(--accent-primary)', background: 'rgba(99, 102, 241, 0.1)' }}>
            <BookOpen size={24} />
          </div>
          <div className="stat-info">
            <h4>{enrolledCount}</h4>
            <p>Courses Enrolled</p>
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-icon" style={{ color: 'var(--success)', background: 'rgba(16, 185, 129, 0.1)' }}>
            <CheckCircle size={24} />
          </div>
          <div className="stat-info">
            <h4>{completedCount}</h4>
            <p>Completed Courses</p>
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-icon" style={{ color: 'var(--accent-secondary)', background: 'rgba(168, 85, 247, 0.1)' }}>
            <Award size={24} />
          </div>
          <div className="stat-info">
            <h4>{avgProgress}%</h4>
            <p>Average Progress</p>
          </div>
        </div>
      </div>

      {/* 2-Column Dashboard Content */}
      <div className="dashboard-grid">
        {/* Left Side - Recommendations */}
        <div>
          <RecommendationSection user={user} />
        </div>

        {/* Right Side - Recent Enrolled Courses List */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={20} color="#6366f1" />
              <span>Current Progress</span>
            </h2>
          </div>

          {enrollments.length === 0 ? (
            <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                You are not enrolled in any courses yet.
              </p>
              <a href="/courses" className="btn btn-primary" style={{ fontSize: '0.85rem' }}>
                Browse Catalog
              </a>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {enrollments.slice(0, 4).map(item => (
                <div key={item._id} className="glass-panel" style={{ padding: '1.25rem' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '0.25rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.course.title}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                    Instructor: {item.course.instructor}
                  </p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Progress</span>
                    <span style={{ fontWeight: 'bold', color: 'var(--success)' }}>{item.progressPercent}%</span>
                  </div>
                  
                  <div className="progress-bar-container" style={{ height: '6px', marginBottom: '1rem' }}>
                    <div className="progress-bar-fill" style={{ width: `${item.progressPercent}%` }}></div>
                  </div>

                  <a href={`/courses/${item.course._id}`} className="btn btn-secondary" style={{ width: '100%', padding: '0.45rem', fontSize: '0.8rem' }}>
                    Continue Study
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
