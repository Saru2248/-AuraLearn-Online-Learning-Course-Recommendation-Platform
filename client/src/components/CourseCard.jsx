import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Award } from 'lucide-react';

const CourseCard = ({ course, isEnrolled, progressPercent }) => {
  const { _id, title, description, instructor, category, level, duration, rating, image, tags } = course;

  return (
    <div className="course-card glass-panel">
      <div className="course-card-image">
        <img src={image || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3'} alt={title} />
        <span className="course-card-category">{category}</span>
      </div>
      
      <div className="course-card-content">
        <h3 className="course-card-title">{title}</h3>
        <p className="course-card-desc">{description}</p>
        
        <div className="course-tags">
          <span className="badge badge-accent">{level}</span>
          {tags.slice(0, 3).map((tag, index) => (
            <span key={index} className="badge">#{tag}</span>
          ))}
        </div>

        {isEnrolled && typeof progressPercent === 'number' && (
          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Course Progress</span>
              <span style={{ fontWeight: 'bold', color: 'var(--success)' }}>{progressPercent}%</span>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>
        )}

        <div className="course-card-meta">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Star size={14} fill="#f59e0b" color="#f59e0b" />
            <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{rating.toFixed(1)}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Clock size={14} />
            <span>{duration}</span>
          </div>
        </div>

        <div style={{ marginTop: '1.25rem' }}>
          <Link to={`/courses/${_id}`} className="btn btn-primary" style={{ width: '100%', padding: '0.55rem' }}>
            {isEnrolled ? 'Continue Course' : 'View Details'}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
