import React, { useState, useEffect } from 'react';
import { ArrowLeft, Database, AlertCircle, History, Trash2, Zap } from 'lucide-react';
import { OutputViewer } from './OutputViewer';
import { runAnalysis } from '../services/gemini';
import type { GeminiInputs } from '../services/gemini';
import { getResumes, getHistory, saveHistoryItem, deleteHistoryItem, clearHistory } from '../services/db';
import type { User, DbResume, DbHistoryItem } from '../services/db';
import { SAMPLE_JD, SAMPLE_METADATA } from '../mockData';

interface FeaturePageProps {
  user: User;
  apiKey: string;
  featureId: string;
  onBackToDashboard: () => void;
}

export const FeaturePage: React.FC<FeaturePageProps> = ({
  user,
  apiKey,
  featureId,
  onBackToDashboard,
}) => {
  // Database datasets
  const [resumes, setResumes] = useState<DbResume[]>([]);
  const [historyItems, setHistoryItems] = useState<DbHistoryItem[]>([]);

  // Selected Resume ID
  const [selectedResumeId, setSelectedResumeId] = useState('');

  // Input states
  const [jobDescription, setJobDescription] = useState(SAMPLE_JD);
  const [candidateName, setCandidateName] = useState(
    user.username && !user.username.includes('@') 
      ? user.username 
      : (user.username.split('@')[0] ? user.username.split('@')[0].split('.').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ') : 'Jane Doe')
  );
  const [targetRole, setTargetRole] = useState(SAMPLE_METADATA.targetRole);
  const [targetCompany, setTargetCompany] = useState(SAMPLE_METADATA.targetCompany);
  const [yearsOfExperience, setYearsOfExperience] = useState(SAMPLE_METADATA.yearsOfExperience);
  const [currentStatus, setCurrentStatus] = useState<'employed' | 'unemployed'>(SAMPLE_METADATA.currentStatus as any);
  const [extraContext, setExtraContext] = useState(SAMPLE_METADATA.extraContext);

  // Feature specific states
  const [targetPersonRole, setTargetPersonRole] = useState('Engineering Manager');
  const [linkedinGoal, setLinkedinGoal] = useState<'learn about company' | 'referral' | 'career advice'>('learn about company');
  const [offerAmount, setOfferAmount] = useState('$130,000 base');
  const [targetAmount, setTargetAmount] = useState('$145,000 base');
  const [industry, setIndustry] = useState(SAMPLE_METADATA.industry);

  // Running states
  const [outputText, setOutputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadResumesAndHistory();
  }, [user, featureId]);

  const loadResumesAndHistory = () => {
    const resumeList = getResumes(user.username);
    setResumes(resumeList);
    if (resumeList.length > 0) {
      setSelectedResumeId(resumeList[0].id);
    }

    const logs = getHistory(user.username, featureId);
    setHistoryItems(logs);
  };

  const handleLoadHistoryItem = (item: DbHistoryItem) => {
    setOutputText(item.output);
    setCandidateName(item.candidateName);
    if (item.targetCompany) setTargetCompany(item.targetCompany);
    if (item.targetRole) setTargetRole(item.targetRole);
    setError(null);
  };

  const handleDeleteHistory = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteHistoryItem(user.username, id);
    setHistoryItems(getHistory(user.username, featureId));
  };

  const handleClearAllHistory = () => {
    if (window.confirm('Clear all session history for this feature?')) {
      clearHistory(user.username);
      setHistoryItems([]);
    }
  };

  const handleLoadDemoData = () => {
    setJobDescription(SAMPLE_JD);
    setCandidateName(
      user.username && !user.username.includes('@') 
        ? user.username 
        : (user.username.split('@')[0] ? user.username.split('@')[0].split('.').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ') : 'Jane Doe')
    );
    setTargetRole(SAMPLE_METADATA.targetRole);
    setTargetCompany(SAMPLE_METADATA.targetCompany);
    setYearsOfExperience(SAMPLE_METADATA.yearsOfExperience);
    setCurrentStatus(SAMPLE_METADATA.currentStatus as any);
    setExtraContext(SAMPLE_METADATA.extraContext);
    
    if (featureId === 'linkedin-outreach-message') {
      setTargetPersonRole('Engineering Manager');
      setLinkedinGoal('learn about company');
    } else if (featureId === 'salary-negotiation-email') {
      setOfferAmount('$130,000 base');
      setTargetAmount('$145,000 base');
    } else if (featureId === '30-day-job-search-plan') {
      setIndustry(SAMPLE_METADATA.industry);
    }
    setError(null);
  };

  const handleRun = async () => {
    setError(null);
    setOutputText('');

    // Fetch the active resume content
    const activeResume = resumes.find(r => r.id === selectedResumeId);
    
    // Validations
    if (featureId !== 'resume-cover-letter-builder-from-scratch') {
      if (!activeResume || !activeResume.content.trim()) {
        setError('Missing inputs: Please select a saved Resume from the dropdown (or create one on the Dashboard first).');
        return;
      }
      
      const jdRequired = ['resume-match-score', 'cv-tailor', 'cover-letter-generator', 'linkedin-outreach-message', 'salary-negotiation-email', 'interview-likelihood-predictor'];
      if (jdRequired.includes(featureId) && !jobDescription.trim()) {
        setError('Missing inputs: Please paste the target Job Description to execute this feature.');
        return;
      }
    } else {
      if (!targetRole.trim()) {
        setError('Missing inputs: Please enter a Target Role to execute builder.');
        return;
      }
    }

    setLoading(true);

    const inputs: GeminiInputs = {
      resumeText: activeResume ? activeResume.content : '',
      jobDescription,
      candidateName,
      targetRole,
      targetCompany,
      yearsOfExperience,
      currentStatus,
      extraContext,
      targetPersonRole,
      linkedinGoal,
      offerAmount,
      targetAmount,
      industry,
    };

    try {
      const response = await runAnalysis(featureId, inputs, apiKey ? apiKey : null);
      
      let cleanResponse = response;
      let historyMeta = null;

      // Extract metadata tag
      if (response.includes('%%HISTORY_META%%')) {
        try {
          const parts = response.split('%%HISTORY_META%%');
          cleanResponse = parts[0].trim();
          const metaJsonStr = parts[1].split('%%END_HISTORY_META%%')[0].trim();
          historyMeta = JSON.parse(metaJsonStr);
        } catch (e) {
          console.error('Failed to parse history meta', e);
        }
      }

      setOutputText(cleanResponse);

      // Save session item to db
      if (historyMeta) {
        saveHistoryItem(user.username, {
          id: historyMeta.session_id || 'session_' + Date.now(),
          candidateName: historyMeta.candidate_name || inputs.candidateName || 'Candidate',
          featureId: historyMeta.feature_used || featureId,
          targetCompany: historyMeta.target_company || inputs.targetCompany || null,
          targetRole: historyMeta.target_role || inputs.targetRole || null,
          timestamp: historyMeta.timestamp || new Date().toISOString(),
          outputLabel: historyMeta.output_label || 'Analysis Report',
          output: cleanResponse,
          downloadable: historyMeta.downloadable !== undefined ? historyMeta.downloadable : false
        });

        // Refresh log items list
        setHistoryItems(getHistory(user.username, featureId));
      }

    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Something went wrong during generation.');
    } finally {
      setLoading(false);
    }
  };

  const getFeatureHeading = () => {
    const headings: Record<string, { title: string; desc: string }> = {
      'resume-match-score': { title: 'Resume Match Score', desc: 'Detailed assessment of your qualifications against core parameters.' },
      'cv-tailor': { title: 'CV Tailor', desc: 'Optimize summaries, project details, and keywords matching requirements.' },
      'cover-letter-generator': { title: 'Cover Letter Generator', desc: 'Draft results-driven, personalized cover letters under 250 words.' },
      'interview-prep-kit': { title: 'Interview Prep Kit', desc: 'Compile STAR behavioral blueprints, technical scopes, and check lists.' },
      'linkedin-outreach-message': { title: 'LinkedIn Outreach', desc: 'Compose brief cold connection proposals and follow-ups.' },
      'salary-negotiation-email': { title: 'Salary Negotiation Email', desc: 'Draft Counter offers backed by market value and resume indicators.' },
      'rejection-recovery-reply': { title: 'Rejection Recovery Reply', desc: 'Preserve relations and request application reviews after a rejection.' },
      '30-day-job-search-plan': { title: '30-Day Job Search Plan', desc: 'Draft weekly outlines of actions, outreach numbers, and track sheets.' },
      'resume-analyzer': { title: 'Resume Analyzer', desc: 'Comprehensive rating of text structure, skills, and summary blocks.' },
      'interview-likelihood-predictor': { title: 'Interview Likelihood Predictor', desc: 'Calculates shortlist chances with confidence feedback.' },
      'resume-cover-letter-builder-from-scratch': { title: 'Builder from Scratch', desc: 'Assemble full documents using simple candidate inputs.' },
    };
    return headings[featureId] || { title: 'Career Assistant', desc: 'Recruiter intelligence suite.' };
  };

  const info = getFeatureHeading();

  return (
    <div className="app-container">
      {/* Navbar Header */}
      <header className="app-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button className="btn btn-secondary btn-icon-only" onClick={onBackToDashboard} title="Back to Dashboard">
            <ArrowLeft size={16} />
          </button>
          <div>
            <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>{info.title}</span>
            </h2>
            <span style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))' }}>{info.desc}</span>
          </div>
        </div>

        <div className="header-actions">
          {apiKey ? (
            <span style={{ fontSize: '0.75rem', color: 'hsl(var(--color-success))', background: 'hsla(var(--color-success), 0.1)', border: '1px solid hsla(var(--color-success), 0.3)', padding: '0.3rem 0.6rem', borderRadius: '6px' }}>
              Live Connected
            </span>
          ) : (
            <span style={{ fontSize: '0.75rem', color: 'hsl(var(--color-warning))', background: 'hsla(var(--color-warning), 0.1)', border: '1px solid hsla(var(--color-warning), 0.3)', padding: '0.3rem 0.6rem', borderRadius: '6px' }}>
              Demo Running
            </span>
          )}
        </div>
      </header>

      {/* Main Workspace Layout split */}
      <div className="dashboard-grid animate-fade">
        
        {/* Left Sidebar Inputs */}
        <div className="sidebar">
          
          <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="panel-header" style={{ marginBottom: 0 }}>
              <h2>
                <Database size={16} className="logo-icon" />
                <span>Feature Inputs</span>
              </h2>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ fontSize: '0.7rem', padding: '0.25rem 0.5rem', background: 'hsla(var(--accent-secondary), 0.15)', border: '1px solid hsla(var(--accent-secondary), 0.3)', color: 'hsl(var(--accent-secondary))' }}
                onClick={handleLoadDemoData}
                title="Fill form with sample job description and target profile details."
              >
                Load Demo Data
              </button>
            </div>

            {/* Resume Selector */}
            {featureId !== 'resume-cover-letter-builder-from-scratch' && (
              <div className="form-group">
                <label htmlFor="select-resume">Select Candidate Resume</label>
                <select
                  id="select-resume"
                  className="input-field"
                  value={selectedResumeId}
                  onChange={(e) => setSelectedResumeId(e.target.value)}
                >
                  {resumes.length === 0 ? (
                    <option value="">No resumes found — create one first!</option>
                  ) : (
                    resumes.map(r => <option key={r.id} value={r.id}>{r.title}</option>)
                  )}
                </select>
                {selectedResumeId && (
                  <span style={{ fontSize: '0.65rem', color: 'hsl(var(--text-muted))', marginTop: '2px' }}>
                    Content Size: {resumes.find(r => r.id === selectedResumeId)?.content.length || 0} characters.
                  </span>
                )}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="cand-name">Candidate Name</label>
              <input
                id="cand-name"
                type="text"
                className="input-field"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
              />
            </div>

            {/* Conditional JD Input */}
            {['resume-match-score', 'cv-tailor', 'cover-letter-generator', 'interview-prep-kit', 'linkedin-outreach-message', 'salary-negotiation-email', 'interview-likelihood-predictor'].includes(featureId) && (
              <div className="form-group">
                <label htmlFor="jd-content">Target Job Description</label>
                <textarea
                  id="jd-content"
                  className="textarea-field"
                  style={{ minHeight: '140px' }}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the full job description here..."
                />
              </div>
            )}

            {/* Target Role & Company */}
            <div className="form-group">
              <label htmlFor="cand-role">Target Role Title</label>
              <input
                id="cand-role"
                type="text"
                className="input-field"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Senior Backend Developer"
              />
            </div>

            <div className="form-group">
              <label htmlFor="cand-company">Target Company Name</label>
              <input
                id="cand-company"
                type="text"
                className="input-field"
                value={targetCompany}
                onChange={(e) => setTargetCompany(e.target.value)}
                placeholder="e.g. Google, Stripe"
              />
            </div>

            {/* Feature Specific Toggles */}
            {featureId === 'linkedin-outreach-message' && (
              <>
                <div className="form-group">
                  <label htmlFor="person-role">Target Recruiter Title</label>
                  <input
                    id="person-role"
                    type="text"
                    className="input-field"
                    value={targetPersonRole}
                    onChange={(e) => setTargetPersonRole(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="link-goal">Outreach Objective</label>
                  <select
                    id="link-goal"
                    className="input-field"
                    value={linkedinGoal}
                    onChange={(e) => setLinkedinGoal(e.target.value as any)}
                  >
                    <option value="learn about company">Learn About Company</option>
                    <option value="referral">Job Referral</option>
                    <option value="career advice">Career Advice</option>
                  </select>
                </div>
              </>
            )}

            {featureId === 'salary-negotiation-email' && (
              <>
                <div className="form-group">
                  <label htmlFor="offer-amt">Offer Amount Received</label>
                  <input
                    id="offer-amt"
                    type="text"
                    className="input-field"
                    placeholder="e.g. $130,000 base"
                    value={offerAmount}
                    onChange={(e) => setOfferAmount(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="target-amt">Target Counter Salary</label>
                  <input
                    id="target-amt"
                    type="text"
                    className="input-field"
                    placeholder="e.g. $145,000 base"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                  />
                </div>
              </>
            )}

            {featureId === '30-day-job-search-plan' && (
              <div className="form-group">
                <label htmlFor="search-industry">Target Industry Sector</label>
                <input
                  id="search-industry"
                  type="text"
                  className="input-field"
                  placeholder="e.g. SaaS, FinTech"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="cand-experience">Years of Experience</label>
              <input
                id="cand-experience"
                type="number"
                min="0"
                className="input-field"
                placeholder="e.g. 5"
                value={yearsOfExperience}
                onChange={(e) => setYearsOfExperience(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="cand-status">Current Employment Status</label>
              <select
                id="cand-status"
                className="input-field"
                value={currentStatus}
                onChange={(e) => setCurrentStatus(e.target.value as any)}
              >
                <option value="employed">Employed (searching quietly)</option>
                <option value="unemployed">Unemployed (searching actively)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="cand-context">Extra Context / Notes</label>
              <textarea
                id="cand-context"
                className="textarea-field"
                style={{ minHeight: '80px' }}
                value={extraContext}
                onChange={(e) => setExtraContext(e.target.value)}
                placeholder="Include custom requirements or parameters..."
              />
            </div>

            {/* Run Action */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
              <button className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }} onClick={handleRun} disabled={loading}>
                {loading ? 'Running Scan...' : 'Analyze & Optimize'}
              </button>
            </div>

          </div>

          {/* Feature History Logs panel */}
          <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="panel-header" style={{ marginBottom: 0, paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-glass)' }}>
              <h2>
                <History size={16} className="logo-icon" />
                <span>Feature History</span>
              </h2>
              {historyItems.length > 0 && (
                <button type="button" className="btn btn-secondary" style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem' }} onClick={handleClearAllHistory}>
                  Clear
                </button>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '200px', overflowY: 'auto' }}>
              {historyItems.length === 0 ? (
                <div style={{ padding: '0.75rem', textAlign: 'center', color: 'hsl(var(--text-muted))', fontSize: '0.75rem' }}>
                  No past runs saved for this module.
                </div>
              ) : (
                historyItems.map(item => (
                  <div
                    key={item.id}
                    className="history-item-row"
                    onClick={() => handleLoadHistoryItem(item)}
                    style={{
                      background: 'rgba(0, 0, 0, 0.25)',
                      border: '1px solid var(--border-glass)',
                      borderRadius: '8px',
                      padding: '0.5rem 0.75rem',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                      transition: 'var(--transition-fast)'
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem', overflow: 'hidden', flexGrow: 1 }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'hsl(var(--text-primary))', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.outputLabel}
                      </span>
                      <span style={{ fontSize: '0.65rem', color: 'hsl(var(--text-muted))' }}>
                        {new Date(item.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteHistory(item.id, e)}
                      style={{
                        padding: '0.2rem',
                        color: 'hsl(var(--color-error))',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      title="Delete record"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Right workspace: Scan loader OR output rendering panels */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {error && (
            <div className="glass-panel" style={{ display: 'flex', gap: '0.75rem', color: 'hsl(var(--color-error))', borderColor: 'hsla(var(--color-error), 0.3)', background: 'hsla(var(--color-error), 0.05)', fontSize: '0.9rem' }}>
              <AlertCircle size={18} style={{ flexShrink: 0 }} />
              <div>
                <strong>Scan Blocked:</strong> {error}
              </div>
            </div>
          )}

          {!outputText && !loading && !error && (
            <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', textAlign: 'center', gap: '1rem', borderStyle: 'dashed' }}>
              <div className="feature-icon-wrapper" style={{ width: '56px', height: '56px', background: 'rgba(255, 255, 255, 0.02)', color: 'hsl(var(--text-muted))' }}>
                <Zap size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.25rem' }}>Workspace Ready</h3>
                <p style={{ fontSize: '0.825rem', color: 'hsl(var(--text-muted))', maxWidth: '400px' }}>
                  Provide your inputs on the left side, select your saved resume, and click **Analyze & Optimize** to generate outputs.
                </p>
              </div>
            </div>
          )}

          <OutputViewer
            output={outputText}
            featureId={featureId}
            loading={loading}
          />

        </div>

      </div>

    </div>
  );
};
