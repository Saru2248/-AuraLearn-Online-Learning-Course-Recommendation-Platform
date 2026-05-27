import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { Award, Clock, Star, Users, CheckSquare, PlayCircle, ShieldCheck, ArrowLeft } from 'lucide-react';

const CourseDetail = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [progressData, setProgressData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrollLoading, setEnrollLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourseDetails = async () => {
      try {
        setLoading(true);
        // Fetch course info
        const courseRes = await api.courses.getById(id);
        setCourse(courseRes.data);

        // If user logged in, check enrollment status
        if (user) {
          const enrollRes = await api.enrollments.getMyEnrollments();
          const enrolledList = enrollRes.data || [];
          const match = enrolledList.find(e => e.course._id === id);
          
          if (match) {
            setIsEnrolled(true);
            // Fetch progress percentage
            const progressRes = await api.progress.get(id);
            setProgressData(progressRes.data);
          }
        }
      } catch (err) {
        console.error(err);
        setError(err.message || 'Failed to load course details');
      } finally {
        setLoading(false);
      }
    };

    fetchCourseDetails();
  }, [id, user]);

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setEnrollLoading(true);
      await api.enrollments.enroll(id);
      setIsEnrolled(true);
      
      // Fetch initial progress
      const progressRes = await api.progress.get(id);
      setProgressData(progressRes.data);
      
      // Navigate straight to classroom progress tracker
      navigate(`/courses/${id}/classroom`);
    } catch (err) {
      console.error(err);
      alert(err.message || 'Failed to enroll in course');
    } finally {
      setEnrollLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="main-content" style={{ textAlign: 'center', marginTop: '4rem' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Loading syllabus and material...</p>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="main-content">
        <div className="alert-banner error">
          <span>{error || 'Course not found'}</span>
        </div>
        <Link to="/courses" className="btn btn-secondary" style={{ marginTop: '1rem' }}>
          Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="main-content">
      {/* Back Button */}
      <Link to="/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontWeight: '500' }}>
        <ArrowLeft size={16} />
        <span>Back to Catalog</span>
      </Link>

      <div className="detail-grid">
        {/* Left Side: Image, Details, Syllabus */}
        <div>
          <div className="detail-img-container">
            <img src={course.image} alt={course.title} />
          </div>

          <span className="badge badge-accent" style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>{course.category}</span>
          <h1 style={{ fontSize: '2.2rem', marginBottom: '1rem', lineHeight: '1.2' }}>{course.title}</h1>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Users size={16} />
              <span>Instructor: <strong>{course.instructor}</strong></span>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Clock size={16} />
              <span>Duration: <strong>{course.duration}</strong></span>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Award size={16} />
              <span>Level: <strong>{course.level}</strong></span>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Star size={16} fill="#f59e0b" color="#f59e0b" />
              <span>Rating: <strong>{course.rating.toFixed(1)} / 5.0</strong></span>
            </span>
          </div>

          <div style={{ marginBottom: '2.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>About this course</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
              {course.description}
            </p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <PlayCircle size={20} color="#6366f1" />
              <span>Course Syllabus ({course.lessons.length} Modules)</span>
            </h3>
            
            <div className="lesson-list">
              {course.lessons.map((lesson, idx) => (
                <div key={idx} className="lesson-item">
                  <div className="lesson-left">
                    <span style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 'bold' }}>
                      {idx + 1}
                    </span>
                    <span className="lesson-title">{lesson.title}</span>
                  </div>
                  <span className="lesson-duration">{lesson.duration || 'Flexible'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Enrollment Box */}
        <div>
          <div className="glass-panel" style={{ padding: '2rem', position: 'sticky', top: '100px' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Enrollment Details</h3>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              <p style={{ marginBottom: '0.5rem' }}>✓ Self-paced, flexible scheduling</p>
              <p style={{ marginBottom: '0.5rem' }}>✓ Professional certification of completion</p>
              <p style={{ marginBottom: '0.5rem' }}>✓ Free lifetime sandbox simulator access</p>
            </div>

            {isEnrolled ? (
              <div>
                <div className="alert-banner success" style={{ marginBottom: '1.25rem' }}>
                  <ShieldCheck size={18} />
                  <span>You are enrolled!</span>
                </div>
                
                {progressData && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                      <span>Syllabus completed</span>
                      <strong>{progressData.overallProgress}%</strong>
                    </div>
                    <div className="progress-bar-container">
                      <div className="progress-bar-fill" style={{ width: `${progressData.overallProgress}%` }}></div>
                    </div>
                  </div>
                )}

                <Link to={`/courses/${course._id}/classroom`} className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>
                  Open Classroom
                </Link>
              </div>
            ) : (
              <button
                onClick={handleEnroll}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.75rem' }}
                disabled={enrollLoading}
              >
                {enrollLoading ? 'Enrolling...' : 'Enroll in Course'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
