import React from 'react';
import { Briefcase, User, Calendar, Database, Eye } from 'lucide-react';
import { SAMPLE_RESUME, SAMPLE_JD, SAMPLE_METADATA } from '../mockData';

interface InputPanelProps {
  resumeText: string;
  setResumeText: (val: string) => void;
  jobDescription: string;
  setJobDescription: (val: string) => void;
  candidateName: string;
  setCandidateName: (val: string) => void;
  targetRole: string;
  setTargetRole: (val: string) => void;
  targetCompany: string;
  setTargetCompany: (val: string) => void;
  yearsOfExperience: string;
  setYearsOfExperience: (val: string) => void;
  currentStatus: 'employed' | 'unemployed';
  setCurrentStatus: (val: 'employed' | 'unemployed') => void;
  extraContext: string;
  setExtraContext: (val: string) => void;
}

export const InputPanel: React.FC<InputPanelProps> = ({
  resumeText,
  setResumeText,
  jobDescription,
  setJobDescription,
  candidateName,
  setCandidateName,
  targetRole,
  setTargetRole,
  targetCompany,
  setTargetCompany,
  yearsOfExperience,
  setYearsOfExperience,
  currentStatus,
  setCurrentStatus,
  extraContext,
  setExtraContext,
}) => {
  const loadDemoData = () => {
    setResumeText(SAMPLE_RESUME);
    setJobDescription(SAMPLE_JD);
    setCandidateName(SAMPLE_METADATA.candidateName);
    setTargetRole(SAMPLE_METADATA.targetRole);
    setTargetCompany(SAMPLE_METADATA.targetCompany);
    setYearsOfExperience(SAMPLE_METADATA.yearsOfExperience);
    setCurrentStatus(SAMPLE_METADATA.currentStatus as 'employed' | 'unemployed');
    setExtraContext(SAMPLE_METADATA.extraContext);
  };

  return (
    <div className="glass-panel animate-fade">
      <div className="panel-header">
        <h2>
          <Database size={18} className="logo-icon" />
          <span>Profile Inputs</span>
        </h2>
        <button
          type="button"
          className="btn btn-secondary btn-accent"
          style={{ fontSize: '0.75rem', padding: '0.4rem 0.75rem' }}
          onClick={loadDemoData}
          title="Fills form with a sample resume, job description, and profile details."
        >
          <Eye size={14} />
          <span>Load Demo</span>
        </button>
      </div>

      <div className="section-title">Candidate Details</div>

      <div className="form-group">
        <label htmlFor="cand-name">Candidate Name</label>
        <div style={{ position: 'relative' }}>
          <input
            id="cand-name"
            type="text"
            className="input-field"
            style={{ paddingLeft: '2.25rem' }}
            placeholder="Jane Doe"
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
          />
          <User size={14} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))' }} />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="cand-experience">Years of Experience</label>
        <div style={{ position: 'relative' }}>
          <input
            id="cand-experience"
            type="number"
            min="0"
            className="input-field"
            style={{ paddingLeft: '2.25rem' }}
            placeholder="5"
            value={yearsOfExperience}
            onChange={(e) => setYearsOfExperience(e.target.value)}
          />
          <Calendar size={14} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))' }} />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="cand-status">Current Status</label>
        <select
          id="cand-status"
          className="input-field"
          value={currentStatus}
          onChange={(e) => setCurrentStatus(e.target.value as 'employed' | 'unemployed')}
        >
          <option value="employed">Employed (searching quietly)</option>
          <option value="unemployed">Unemployed (searching full-time)</option>
        </select>
      </div>

      <div className="section-title">Target Role Info</div>

      <div className="form-group">
        <label htmlFor="cand-role">Target Role</label>
        <div style={{ position: 'relative' }}>
          <input
            id="cand-role"
            type="text"
            className="input-field"
            style={{ paddingLeft: '2.25rem' }}
            placeholder="Senior Software Engineer"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
          />
          <Briefcase size={14} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))' }} />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="cand-company">Target Company</label>
        <input
          id="cand-company"
          type="text"
          className="input-field"
          placeholder="CloudScale Technologies"
          value={targetCompany}
          onChange={(e) => setTargetCompany(e.target.value)}
        />
      </div>

      <div className="section-title">Documents</div>

      <div className="form-group">
        <label htmlFor="cand-resume">Candidate Resume</label>
        <div style={{ position: 'relative' }}>
          <textarea
            id="cand-resume"
            className="textarea-field"
            style={{ paddingLeft: '0.85rem', minHeight: '140px' }}
            placeholder="Paste raw resume text here..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="cand-jd">Job Description</label>
        <textarea
          id="cand-jd"
          className="textarea-field"
          style={{ minHeight: '140px' }}
          placeholder="Paste targeted job description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="cand-context">Extra Context / Notes</label>
        <textarea
          id="cand-context"
          className="textarea-field"
          style={{ minHeight: '80px' }}
          placeholder="Any specific instructions, industry details, or constraints..."
          value={extraContext}
          onChange={(e) => setExtraContext(e.target.value)}
        />
      </div>
    </div>
  );
};
