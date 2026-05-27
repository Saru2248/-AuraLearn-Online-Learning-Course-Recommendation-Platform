import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { Check, Award, ArrowLeft, CheckSquare, ChevronDown, ChevronUp, PlayCircle, FileText, Youtube } from 'lucide-react';

// Generate contextual notes from lesson title
const generateNotes = (lessonTitle, courseTitle) => {
  const t = (lessonTitle + ' ' + courseTitle).toLowerCase();
  const notes = [];
  if (t.includes('intro') || t.includes('overview') || t.includes('getting started')) {
    notes.push('Understand the core purpose and real-world applications of this topic');
    notes.push('Set up your development environment and required tools');
    notes.push('Review key terminology and foundational concepts before diving deeper');
  }
  if (t.includes('react') || t.includes('component') || t.includes('jsx')) {
    notes.push('Components are the building blocks of React — each is a reusable UI piece');
    notes.push('JSX lets you write HTML-like syntax inside JavaScript');
    notes.push('Props pass data down; State manages dynamic values inside a component');
    notes.push('Use `useState` for local state, `useEffect` for side-effects like API calls');
  }
  if (t.includes('node') || t.includes('express') || t.includes('server') || t.includes('api')) {
    notes.push('Node.js runs JavaScript outside the browser using the V8 engine');
    notes.push('Express.js adds routing, middleware, and HTTP helpers on top of Node');
    notes.push('REST APIs use HTTP verbs: GET (read), POST (create), PUT (update), DELETE (remove)');
    notes.push('Always validate request bodies and handle errors with proper status codes');
  }
  if (t.includes('database') || t.includes('mongodb') || t.includes('sql') || t.includes('schema')) {
    notes.push('MongoDB stores data as BSON documents — flexible, schema-optional by default');
    notes.push('Mongoose adds schema validation and relation helpers on top of MongoDB');
    notes.push('Index frequently queried fields to dramatically speed up read performance');
    notes.push('Use population (`.populate()`) to resolve ObjectId references between collections');
  }
  if (t.includes('auth') || t.includes('jwt') || t.includes('login') || t.includes('security')) {
    notes.push('Never store plain-text passwords — always hash with bcrypt (saltRounds ≥ 10)');
    notes.push('JWT tokens have three parts: Header, Payload, and Signature');
    notes.push('Store tokens in memory or httpOnly cookies — avoid plain localStorage in production');
    notes.push('Always verify token expiry and revoke on logout');
  }
  if (t.includes('python') || t.includes('machine learning') || t.includes('ai') || t.includes('model')) {
    notes.push('Python is the dominant language for ML due to NumPy, Pandas, and scikit-learn');
    notes.push('Supervised learning needs labelled data; unsupervised learning finds hidden patterns');
    notes.push('Always split your dataset: Training (70%), Validation (15%), Test (15%)');
    notes.push('Overfitting means the model memorizes data — use regularisation and dropout to prevent it');
  }
  if (t.includes('css') || t.includes('style') || t.includes('design') || t.includes('layout')) {
    notes.push('CSS Flexbox handles one-dimensional layouts (row or column)');
    notes.push('CSS Grid handles two-dimensional layouts (rows AND columns together)');
    notes.push('Use CSS custom properties (variables) for a consistent design token system');
    notes.push('Mobile-first design means writing base styles for small screens and scaling up');
  }
  if (t.includes('cloud') || t.includes('aws') || t.includes('docker') || t.includes('deploy')) {
    notes.push('Docker containers package your app with all its dependencies for consistent deployment');
    notes.push('AWS core services: EC2 (compute), S3 (storage), RDS (databases), Lambda (serverless)');
    notes.push('CI/CD pipelines automate testing and deployment on every code push');
    notes.push('Use environment variables for secrets — never hardcode credentials in source code');
  }
  if (notes.length === 0) {
    notes.push(`Study the key concepts covered in "${lessonTitle}"`);
    notes.push('Take notes on unfamiliar terms and look them up after watching');
    notes.push('Try to implement a small example on your own after the video');
    notes.push('Connect what you learned here to concepts in previous lessons');
  }
  return notes;
};

const ProgressTracking = ({ user }) => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Expanded lesson state: which lesson index is open
  const [expandedLesson, setExpandedLesson] = useState(null);
  const [activeTab, setActiveTab] = useState('video'); // 'video' | 'notes'

  // Video data cache per lesson index
  const [videoCache, setVideoCache] = useState({});
  const [videoLoading, setVideoLoading] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [courseRes, progressRes] = await Promise.all([
          api.courses.getById(id),
          api.progress.get(id)
        ]);
        setCourse(courseRes.data);
        setProgress(progressRes.data);
      } catch (err) {
        setError(err.message || 'Failed to load classroom');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleLessonClick = useCallback(async (idx, lesson) => {
    if (expandedLesson === idx) {
      setExpandedLesson(null);
      setSelectedVideo(null);
      return;
    }
    setExpandedLesson(idx);
    setActiveTab('video');
    setSelectedVideo(null);

    if (videoCache[idx]) {
      setSelectedVideo(videoCache[idx][0] || null);
      return;
    }

    setVideoLoading(true);
    try {
      const query = `${lesson.title} ${course?.title || ''}`;
      const res = await api.videos.search(query);
      const videos = res.data || [];
      setVideoCache(prev => ({ ...prev, [idx]: videos }));
      setSelectedVideo(videos[0] || null);
    } catch (err) {
      console.error('Video fetch failed:', err);
    } finally {
      setVideoLoading(false);
    }
  }, [expandedLesson, videoCache, course]);

  const handleLessonToggle = async (lessonIndex, isCompleted) => {
    try {
      setActionLoading(true);
      const response = await api.progress.update(id, lessonIndex, isCompleted);
      setProgress(response.data);
    } catch (err) {
      alert('Failed to update progress. Try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDownloadCertificate = () => {
    const studentName = user?.username || 'Successful Graduate';
    const certCode = 'CERT-' + id.substring(0, 6).toUpperCase() + '-' + Math.floor(Math.random() * 9000 + 1000);
    const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    const pw = window.open('', '_blank', 'width=950,height=700');
    pw.document.write(`<html><head><title>Certificate - ${course.title}</title>
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800&family=Montserrat:wght@400;600&display=swap" rel="stylesheet">
    <style>
      body{margin:0;display:flex;align-items:center;justify-content:center;height:100vh;background:#fff;font-family:'Montserrat',sans-serif;-webkit-print-color-adjust:exact}
      .c{width:860px;height:600px;padding:40px;border:16px solid #0f172a;outline:4px double #d97706;outline-offset:-24px;background:#fafaf9;box-sizing:border-box;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center}
      .h{font-family:'Cinzel',serif;font-size:32px;font-weight:800;color:#0f172a;letter-spacing:2px;margin-top:10px}
      .sub{font-size:12px;color:#64748b;text-transform:uppercase;letter-spacing:4px}
      .pre{font-size:13px;font-style:italic;color:#475569}
      .name{font-family:'Cinzel',serif;font-size:40px;font-weight:800;color:#6366f1;border-bottom:2px solid #cbd5e1;padding-bottom:4px;min-width:480px}
      .reason{font-size:13px;color:#475569;max-width:580px;line-height:1.6}
      .course{font-size:18px;font-weight:700;color:#0f172a}
      .footer{display:flex;justify-content:space-between;width:100%;padding:0 50px;box-sizing:border-box;align-items:flex-end;margin-bottom:10px}
      .sig{display:flex;flex-direction:column;align-items:center;width:190px}
      .sigline{width:100%;border-top:1px solid #94a3b8;margin-top:4px;padding-top:4px;font-size:10px;color:#64748b;text-transform:uppercase;letter-spacing:1px}
      .signame{font-family:'Cinzel',serif;font-size:13px;font-weight:700;color:#0f172a;height:22px}
      .badge{width:75px;height:75px;border-radius:50%;background:radial-gradient(circle,#f59e0b,#d97706);border:3px double #fff;box-shadow:0 0 0 4px #d97706;display:flex;align-items:center;justify-content:center;color:#fff;font-family:'Cinzel',serif;font-weight:bold;font-size:11px;letter-spacing:1px}
      .ver{font-size:9px;color:#94a3b8;position:absolute;bottom:10px;left:38px}
    </style></head><body>
    <div class="c">
      <div><div class="h">AuraLearn Academy</div><div class="sub">Certificate of Completion</div></div>
      <div class="pre">This is proudly presented to</div>
      <div class="name">${studentName}</div>
      <div class="reason">for successfully completing all modules and verified checkpoints of<br/><br/><span class="course">${course.title}</span></div>
      <div class="footer">
        <div class="sig"><div class="signame">AuraLearn Admin</div><div class="sigline">Authorized Seal</div></div>
        <div class="badge">PASSED</div>
        <div class="sig"><div class="signame">${course.instructor}</div><div class="sigline">Course Instructor</div></div>
      </div>
      <div class="ver">Verification ID: ${certCode} &nbsp;|&nbsp; Issued: ${dateStr}</div>
    </div>
    <script>window.onload=function(){window.print();setTimeout(()=>window.close(),500)}</script>
    </body></html>`);
    pw.document.close();
  };

  if (loading) return <div className="main-content" style={{ textAlign: 'center', marginTop: '4rem' }}><p style={{ color: 'var(--text-secondary)' }}>Loading classroom...</p></div>;
  if (error || !course) return <div className="main-content"><div className="alert-banner error"><span>{error || 'Course not found'}</span></div></div>;

  const isCompleted = (i) => progress?.completedLessons?.includes(i) ?? false;
  const overallProgress = progress?.overallProgress ?? 0;
  const isFullyFinished = overallProgress === 100;

  return (
    <div className="main-content">
      <Link to={`/courses/${id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontWeight: '500' }}>
        <ArrowLeft size={16} /><span>Back to Course Info</span>
      </Link>

      <div style={{ marginBottom: '2rem' }}>
        <span className="badge badge-accent" style={{ fontSize: '0.8rem', marginBottom: '0.5rem' }}>STUDENT CLASSROOM</span>
        <h1 style={{ fontSize: '2rem' }}>{course.title}</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Instructor: {course.instructor} • Click any lesson to watch video and view notes</p>
      </div>

      <div className="detail-grid">
        {/* Left: Expandable Lesson Panels */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckSquare size={18} color="#6366f1" /><span>Syllabus</span>
            </h3>
            {actionLoading && <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Saving...</span>}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {course.lessons.map((lesson, idx) => {
              const checked = isCompleted(idx);
              const isOpen = expandedLesson === idx;
              const cachedVideos = videoCache[idx] || [];
              const notes = generateNotes(lesson.title, course.title);

              return (
                <div key={idx} className="glass-panel" style={{ padding: 0, overflow: 'hidden', borderColor: isOpen ? 'var(--accent-primary)' : 'transparent' }}>
                  {/* Lesson Header Row */}
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 1.25rem', cursor: 'pointer' }}
                    onClick={() => handleLessonClick(idx, lesson)}
                  >
                    {/* Checkbox - stop propagation to handle separately */}
                    <div
                      className={`lesson-checkbox ${checked ? 'checked' : ''}`}
                      style={{ flexShrink: 0 }}
                      onClick={(e) => { e.stopPropagation(); handleLessonToggle(idx, !checked); }}
                    >
                      {checked && <Check size={12} />}
                    </div>

                    <span style={{ flex: 1, fontWeight: '600', fontSize: '0.95rem', textDecoration: checked ? 'line-through' : 'none', color: checked ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                      <span style={{ color: 'var(--text-muted)', marginRight: '0.5rem', fontSize: '0.8rem' }}>#{idx + 1}</span>
                      {lesson.title}
                    </span>

                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginRight: '0.5rem' }}>{lesson.duration}</span>
                    {isOpen ? <ChevronUp size={16} color="var(--accent-primary)" /> : <ChevronDown size={16} color="var(--text-muted)" />}
                  </div>

                  {/* Expanded Panel */}
                  {isOpen && (
                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '1.25rem' }}>
                      {/* Tab Switcher */}
                      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
                        <button
                          className={`btn ${activeTab === 'video' ? 'btn-primary' : 'btn-secondary'}`}
                          style={{ padding: '0.4rem 0.9rem', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                          onClick={() => setActiveTab('video')}
                        >
                          <Youtube size={14} /> Video
                        </button>
                        <button
                          className={`btn ${activeTab === 'notes' ? 'btn-primary' : 'btn-secondary'}`}
                          style={{ padding: '0.4rem 0.9rem', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                          onClick={() => setActiveTab('notes')}
                        >
                          <FileText size={14} /> Notes
                        </button>
                      </div>

                      {/* VIDEO TAB */}
                      {activeTab === 'video' && (
                        <div>
                          {videoLoading ? (
                            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                              Searching YouTube for lesson videos...
                            </div>
                          ) : cachedVideos.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                              No videos found for this lesson.
                            </div>
                          ) : (
                            <div>
                              {/* Main Video Player */}
                              {selectedVideo && (
                                <div style={{ marginBottom: '1rem' }}>
                                  <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, borderRadius: '10px', overflow: 'hidden', background: '#000' }}>
                                    <iframe
                                      src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=0&rel=0`}
                                      title={selectedVideo.title}
                                      frameBorder="0"
                                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                      allowFullScreen
                                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                                    />
                                  </div>
                                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                                    {selectedVideo.title} — <span style={{ color: 'var(--accent-primary)' }}>{selectedVideo.channelTitle}</span>
                                  </p>
                                </div>
                              )}

                              {/* Video Thumbnails */}
                              {cachedVideos.length > 1 && (
                                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                  {cachedVideos.map((vid, vi) => (
                                    <div
                                      key={vi}
                                      onClick={() => setSelectedVideo(vid)}
                                      style={{ cursor: 'pointer', borderRadius: '8px', overflow: 'hidden', border: selectedVideo?.videoId === vid.videoId ? '2px solid var(--accent-primary)' : '2px solid transparent', width: '120px', flexShrink: 0 }}
                                    >
                                      <img src={vid.thumbnail} alt={vid.title} style={{ width: '100%', display: 'block' }} />
                                      <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', padding: '0.3rem', margin: 0, lineHeight: '1.2', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                                        {vid.title}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      {/* NOTES TAB */}
                      {activeTab === 'notes' && (
                        <div>
                          <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            📋 Key Learning Points
                          </h4>
                          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            {notes.map((note, ni) => (
                              <li key={ni} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>→</span>
                                <span>{note}</span>
                              </li>
                            ))}
                          </ul>
                          <div style={{ marginTop: '1.25rem', padding: '0.85rem', background: 'rgba(99,102,241,0.06)', borderRadius: '8px', borderLeft: '3px solid var(--accent-primary)' }}>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, lineHeight: '1.5' }}>
                              💡 <strong>Pro Tip:</strong> After watching the video, switch to Notes tab and try to recall each point without looking — active recall strengthens long-term memory retention.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Progress Card + Certificate */}
        <div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'sticky', top: '100px' }}>
            {/* Progress Card */}
            <div className="glass-panel" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Overall Completion</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                <span>Progress</span>
                <span className="gradient-text">{overallProgress}%</span>
              </div>
              <div className="progress-bar-container" style={{ height: '10px', marginBottom: '1rem' }}>
                <div className="progress-bar-fill" style={{ width: `${overallProgress}%` }}></div>
              </div>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                {progress?.completedLessons?.length ?? 0} of {course.lessons.length} lessons completed
              </p>
            </div>

            {/* Certificate Card */}
            {isFullyFinished ? (
              <div className="glass-panel" style={{ padding: '1.75rem', borderColor: '#f59e0b', background: 'radial-gradient(circle at top right, rgba(245,158,11,0.08), transparent)' }}>
                <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                  <Award size={48} color="#f59e0b" style={{ margin: '0 auto', display: 'block' }} />
                </div>
                <h4 style={{ textAlign: 'center', fontSize: '1.1rem', color: '#f59e0b', marginBottom: '0.5rem' }}>Certificate Unlocked! 🎉</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center', lineHeight: '1.5', marginBottom: '1.25rem' }}>
                  You've completed all modules of <strong>{course.title}</strong>. Your certificate is ready to download.
                </p>
                <button onClick={handleDownloadCertificate} className="btn btn-primary" style={{ width: '100%', marginBottom: '0.75rem', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', fontWeight: 'bold' }}>
                  ⬇ Download Certificate
                </button>
                <button onClick={() => alert(`Verification Code: CERT-${id.substring(0,6).toUpperCase()}`)} className="btn btn-secondary" style={{ width: '100%' }}>
                  Verify Code
                </button>
              </div>
            ) : (
              <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <Award size={32} color="var(--text-muted)" style={{ margin: '0 auto 0.5rem auto', display: 'block' }} />
                <h4 style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Certificate Locked</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                  Complete all {course.lessons.length} lessons to unlock your certificate.
                </p>
                <div style={{ marginTop: '1rem', fontSize: '0.78rem', color: 'var(--accent-primary)', fontWeight: '600' }}>
                  {course.lessons.length - (progress?.completedLessons?.length ?? 0)} lessons remaining
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracking;
