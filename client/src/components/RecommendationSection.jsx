import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import CourseCard from './CourseCard';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const RecommendationSection = ({ user }) => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        const response = await api.recommendations.get();
        setRecommendations(response.data || []);
      } catch (err) {
        console.error('Error fetching recommendations:', err);
        setError(err.message || 'Failed to load recommendations');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchRecommendations();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Analyzing your interest profile & matching courses...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', borderColor: 'var(--error)' }}>
        <p style={{ color: 'var(--error)' }}>{error}</p>
      </div>
    );
  }

  const hasPreferences = (user.interests && user.interests.length > 0) || (user.skills && user.skills.length > 0);

  return (
    <div style={{ marginBottom: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.6rem' }}>
            <Sparkles color="#a855f7" size={24} />
            <span>Recommended for You</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            {hasPreferences 
              ? `Personalized match score computed using your ${user.interests.length} interests and ${user.skills.length} skills.`
              : "Showing our top-rated courses. Update interests in your profile card to unlock AI recommendation matches!"}
          </p>
        </div>
        
        {hasPreferences && (
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {user.interests.slice(0, 3).map((item, idx) => (
              <span key={idx} className="badge badge-accent" style={{ fontSize: '0.75rem' }}>{item}</span>
            ))}
            {user.skills.slice(0, 3).map((item, idx) => (
              <span key={idx} className="badge" style={{ fontSize: '0.75rem' }}>{item}</span>
            ))}
          </div>
        )}
      </div>

      {recommendations.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>No recommended courses found.</p>
          <Link to="/courses" className="btn btn-secondary">
            Browse All Courses
          </Link>
        </div>
      ) : (
        <div className="course-grid">
          {recommendations.map(course => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RecommendationSection;
