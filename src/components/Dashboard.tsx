import React, { useState, useEffect } from 'react';
import {
  Sparkles, Settings, LogOut, FileText, Plus, Trash2, Edit3, Save, Check, AlertCircle,
  Percent, Scissors, HelpCircle, DollarSign, Calendar, BarChart3, TrendingUp, FileEdit, X
} from 'lucide-react';
import { getResumes, saveResume, deleteResume } from '../services/db';
import type { User, DbResume } from '../services/db';

interface DashboardProps {
  user: User;
  apiKey: string;
  onOpenSettings: () => void;
  onLogout: () => void;
  onSelectFeature: (featureId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  apiKey,
  onOpenSettings,
  onLogout,
  onSelectFeature,
}) => {
  const [resumes, setResumes] = useState<DbResume[]>([]);
  
  // Resume editing states
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    loadResumes();
  }, [user]);

  const loadResumes = () => {
    const list = getResumes(user.username);
    setResumes(list);
  };

  const handleCreateNew = () => {
    setIsEditing(true);
    setEditId('');
    setEditTitle('New Resume Draft');
    setEditContent('');
  };

  const handleEditResume = (r: DbResume) => {
    setIsEditing(true);
    setEditId(r.id);
    setEditTitle(r.title);
    setEditContent(r.content);
  };

  const handleSaveResume = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTitle.trim()) return;

    try {
      saveResume(user.username, editId, editTitle, editContent);
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
        setIsEditing(false);
        loadResumes();
      }, 1000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteResume = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this resume? This cannot be undone.')) {
      deleteResume(user.username, id);
      loadResumes();
      if (editId === id) {
        setIsEditing(false);
      }
    }
  };

  // Inline SVG LinkedIn Icon Helper
  const LinkedinIcon = () => (
    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );

  const features = [
    {
      id: 'resume-match-score',
      title: 'Resume Match Score',
      description: 'Analyze resume against job description details to compute match indicators and ATS issues.',
      icon: <Percent size={20} />,
      category: 'ATS & Analysis',
    },
    {
      id: 'cv-tailor',
      title: 'CV Tailor',
      description: 'Rewrite resume bullet points, summaries, and lists to match the job description naturally.',
      icon: <Scissors size={20} />,
      category: 'Resume Writing',
    },
    {
      id: 'cover-letter-generator',
      title: 'Cover Letter Gen',
      description: 'Create a highly tailored, results-driven cover letter under 250 words with a custom hook.',
      icon: <FileText size={20} />,
      category: 'Applications',
    },
    {
      id: 'interview-prep-kit',
      title: 'Interview Prep Kit',
      description: 'Generate 10 interview questions (STAR behavioral, tech, culture) and questions to ask back.',
      icon: <HelpCircle size={20} />,
      category: 'Interviewing',
    },
    {
      id: 'linkedin-outreach-message',
      title: 'LinkedIn Outreach',
      description: 'Draft outreach messages, follow-up strategies, and templates for recruiter networking.',
      icon: <LinkedinIcon />,
      category: 'Networking',
    },
    {
      id: 'salary-negotiation-email',
      title: 'Salary Negotiation',
      description: 'Compose confident negotiation letters to align compensation targets with industry value.',
      icon: <DollarSign size={20} />,
      category: 'Offers',
    },
    {
      id: 'rejection-recovery-reply',
      title: 'Rejection Recovery',
      description: 'Maintain relations with recruiter loops after a rejection using memorable templates.',
      icon: <Sparkles size={20} />,
      category: 'Networking',
    },
    {
      id: '30-day-job-search-plan',
      title: '30-Day Search Plan',
      description: 'Create daily tasks, outreach plans, and structured tracking routines for job hunts.',
      icon: <Calendar size={20} />,
      category: 'Strategy',
    },
    {
      id: 'resume-analyzer',
      title: 'Resume Analyzer',
      description: 'Perform a comprehensive analysis of layout formatting, metrics, summaries, and skills.',
      icon: <BarChart3 size={20} />,
      category: 'ATS & Analysis',
    },
    {
      id: 'interview-likelihood-predictor',
      title: 'Callback Predictor',
      description: 'Estimate interview invitation likelihood (Yes/No/Maybe) with confidence indicators.',
      icon: <TrendingUp size={20} />,
      category: 'ATS & Analysis',
    },
    {
      id: 'resume-cover-letter-builder-from-scratch',
      title: 'Builder From Scratch',
      description: 'Generate a resume blueprint and matching cover letter based on high-level achievements.',
      icon: <FileEdit size={20} />,
      category: 'Resume Writing',
    },
  ];

  return (
    <div className="app-container">
      {/* Top Navbar */}
      <header className="app-header">
        <div className="logo-group">
          <Sparkles className="logo-icon" size={26} />
          <div className="logo-text">
            <h1>AI Resume Ranker</h1>
            <div className="logo-tagline">Recruiter Intelligence Portal</div>
          </div>
        </div>

        <div className="header-actions">
          <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-secondary))', marginRight: '0.5rem' }}>
            Hello, <strong>{user.username}</strong>
          </span>

          {apiKey ? (
            <span style={{ fontSize: '0.75rem', color: 'hsl(var(--color-success))', background: 'hsla(var(--color-success), 0.1)', border: '1px solid hsla(var(--color-success), 0.3)', padding: '0.3rem 0.6rem', borderRadius: '6px' }}>
              Live Mode
            </span>
          ) : (
            <span style={{ fontSize: '0.75rem', color: 'hsl(var(--color-warning))', background: 'hsla(var(--color-warning), 0.1)', border: '1px solid hsla(var(--color-warning), 0.3)', padding: '0.3rem 0.6rem', borderRadius: '6px' }}>
              Demo Mode
            </span>
          )}

          <button className="btn btn-secondary btn-icon-only" onClick={onOpenSettings} title="Settings">
            <Settings size={15} />
          </button>
          
          <button className="btn btn-secondary" onClick={onLogout} style={{ gap: '0.35rem' }}>
            <LogOut size={14} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Grid: Saved Resumes Sidebar & Features Grid */}
      <div className="dashboard-grid animate-fade">
        
        {/* Left Side: Resumes Library */}
        <div className="sidebar">
          
          <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="panel-header" style={{ marginBottom: 0 }}>
              <h2 style={{ fontSize: '1rem' }}>
                <FileText size={16} className="logo-icon" />
                <span>Saved Resumes</span>
              </h2>
              <button 
                type="button" 
                className="btn btn-primary" 
                style={{ padding: '0.35rem 0.65rem', fontSize: '0.7rem', gap: '0.25rem' }} 
                onClick={handleCreateNew}
              >
                <Plus size={12} />
                <span>New</span>
              </button>
            </div>

            {/* List Resumes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '350px', overflowY: 'auto' }}>
              {resumes.length === 0 ? (
                <div style={{ padding: '1rem', textAlign: 'center', color: 'hsl(var(--text-muted))', fontSize: '0.8rem' }}>
                  No saved resumes yet. Click New to add one.
                </div>
              ) : (
                resumes.map((r) => (
                  <div
                    key={r.id}
                    onClick={() => handleEditResume(r)}
                    className="history-item-row"
                    style={{
                      background: r.id === editId && isEditing ? 'hsla(var(--accent-primary), 0.15)' : 'rgba(0, 0, 0, 0.25)',
                      borderColor: r.id === editId && isEditing ? 'hsl(var(--accent-primary))' : 'var(--border-glass)',
                      borderWidth: '1px',
                      borderStyle: 'solid',
                      borderRadius: '8px',
                      padding: '0.6rem 0.8rem',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      transition: 'var(--transition-fast)'
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem', overflow: 'hidden' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'hsl(var(--text-primary))', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {r.title}
                      </span>
                      <span style={{ fontSize: '0.65rem', color: 'hsl(var(--text-muted))' }}>
                        Updated: {new Date(r.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteResume(r.id, e)}
                      style={{
                        padding: '0.2rem',
                        color: 'hsl(var(--color-error))',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        opacity: 0.8
                      }}
                      title="Delete resume"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))
              )}
            </div>

          </div>

          {/* Resume Editing Drawer (Toggled) */}
          {isEditing && (
            <form onSubmit={handleSaveResume} className="glass-panel animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-header" style={{ marginBottom: 0, paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-glass)' }}>
                <h3 style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'hsl(var(--accent-secondary))' }}>
                  <Edit3 size={14} />
                  <span>{editId ? 'Edit Resume' : 'New Resume'}</span>
                </h3>
                <button type="button" className="modal-close-btn" onClick={() => setIsEditing(false)}>
                  <X size={14} />
                </button>
              </div>

              <div className="form-group">
                <label htmlFor="edit-res-title">Resume Name</label>
                <input
                  id="edit-res-title"
                  type="text"
                  className="input-field"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  placeholder="e.g. Senior Backend Dev CV"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-res-content">Resume Plaintext</label>
                <textarea
                  id="edit-res-content"
                  className="textarea-field"
                  style={{ minHeight: '200px', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  placeholder="Paste your full resume text here..."
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }} onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
                <button type="submit" className={`btn ${saveSuccess ? 'btn-accent' : 'btn-primary'}`} style={{ padding: '0.5rem 1.25rem', fontSize: '0.8rem', minWidth: '90px' }} disabled={saveSuccess}>
                  {saveSuccess ? (
                    <>
                      <Check size={14} /> Saved
                    </>
                  ) : (
                    <>
                      <Save size={14} /> Save
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

        </div>

        {/* Right Side: Features Dashboard */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="section-title">Select Intelligence Module</div>
          
          <div className="features-grid">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="feature-card"
                onClick={() => onSelectFeature(feature.id)}
              >
                <span className="feature-badge">{feature.category}</span>
                <div className="feature-icon-wrapper">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>

          {resumes.length === 0 && (
            <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderColor: 'hsla(var(--color-warning), 0.3)', background: 'hsla(var(--color-warning), 0.05)', color: 'hsl(var(--color-warning))', fontSize: '0.85rem' }}>
              <AlertCircle size={16} />
              <div>
                <strong>Onboarding tip:</strong> Please create or upload a resume in the left panel to execute features smoothly.
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
