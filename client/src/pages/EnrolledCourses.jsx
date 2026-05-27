import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import CourseCard from '../components/CourseCard';
import { BookOpenCheck, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

const EnrolledCourses = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        setLoading(true);
        const response = await api.enrollments.getMyEnrollments();
        const enrolls = response.data || [];

        // Fetch progress details for each enrollment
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
      } catch (err) {
        console.error(err);
        setError(err.message || 'Failed to load enrollments');
      } finally {
        setLoading(false);
      }
    };

    fetchEnrollments();
  }, []);

  return (
    <div className="main-content">
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <BookOpenCheck color="#6366f1" size={28} />
          <span>My Enrolled Courses</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Continue studying from where you left off and complete your syllabus to earn certificates.
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <p style={{ color: 'var(--text-secondary)' }}>Loading your classroom boards...</p>
        </div>
      ) : error ? (
        <div className="alert-banner error">
          <span>{error}</span>
        </div>
      ) : enrollments.length === 0 ? (
        <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', padding: '0.75rem', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-primary)', marginBottom: '1rem' }}>
            <Compass size={32} />
          </div>
          <h3 className="empty-state-title">No Enrolled Courses</h3>
          <p className="empty-state-desc">
            You haven't registered for any classes yet. Browse our list of curated courses to begin learning.
          </p>
          <Link to="/courses" className="btn btn-primary">
            Explore Courses
          </Link>
        </div>
      ) : (
        <div className="course-grid">
          {enrollments.map(item => (
            <CourseCard
              key={item._id}
              course={item.course}
              isEnrolled={true}
              progressPercent={item.progressPercent}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default EnrolledCourses;
