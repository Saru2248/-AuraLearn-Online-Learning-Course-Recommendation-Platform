import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import CourseCard from '../components/CourseCard';
import { Search, Filter, BookOpen } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Web Development',
  'AI & Machine Learning',
  'Data Science',
  'Cybersecurity',
  'Cloud Computing'
];

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Trigger search and filter
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const catFilter = selectedCategory === 'All' ? '' : selectedCategory;
        const response = await api.courses.getAll(catFilter, search);
        setCourses(response.data || []);
      } catch (err) {
        console.error(err);
        setError(err.message || 'Failed to load course list');
      } finally {
        setLoading(false);
      }
    };

    // Debounce course list search if wanted, or fetch directly. Direct is simple and works great.
    fetchCourses();
  }, [selectedCategory, search]);

  return (
    <div className="main-content">
      {/* Title Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <BookOpen color="#6366f1" size={28} />
          <span>Course Catalog</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Explore interactive courses in high-demand technologies, curated by industry experts.
        </p>
      </div>

      {/* Search and Filters panel */}
      <div className="glass-panel" style={{ padding: '1.25rem', marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '380px' }}>
          <span style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
            <Search size={18} />
          </span>
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '2.5rem' }}
            placeholder="Search courses or tags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category selectors */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {CATEGORIES.map(category => (
            <button
              key={category}
              className={`btn ${selectedCategory === category ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.45rem 0.95rem', fontSize: '0.85rem' }}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Course Grid output */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <p style={{ color: 'var(--text-secondary)' }}>Searching course catalog...</p>
        </div>
      ) : error ? (
        <div className="alert-banner error">
          <span>{error}</span>
        </div>
      ) : courses.length === 0 ? (
        <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
            No courses found matching your criteria.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Try checking spelling or choosing a different category filter.
          </p>
        </div>
      ) : (
        <div className="course-grid">
          {courses.map(course => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseList;
