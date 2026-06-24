import React from 'react';
import {
  Percent, FileEdit, FileText, HelpCircle,
  DollarSign, Sparkles, Calendar, BarChart3, TrendingUp, Scissors
} from 'lucide-react';
import type { GeminiInputs } from '../services/gemini';

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: string;
}

interface FeatureGridProps {
  activeFeatureId: string;
  setActiveFeatureId: (id: string) => void;
  inputs: GeminiInputs;
  updateInput: (key: keyof GeminiInputs, val: any) => void;
}

export const FeatureGrid: React.FC<FeatureGridProps> = ({
  activeFeatureId,
  setActiveFeatureId,
  inputs,
  updateInput,
}) => {
  const features: FeatureItem[] = [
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

  const handleCardClick = (id: string) => {
    setActiveFeatureId(id);
  };

  const activeFeature = features.find((f) => f.id === activeFeatureId);

  return (
    <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="section-title">Select Assistant Feature</div>
      
      <div className="features-grid">
        {features.map((feature) => (
          <div
            key={feature.id}
            className={`feature-card ${activeFeatureId === feature.id ? 'active' : ''}`}
            onClick={() => handleCardClick(feature.id)}
          >
            <span className="feature-badge">{feature.category}</span>
            <div className="feature-icon-wrapper">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Feature Configuration Panel Drawer */}
      {activeFeatureId && (
        <div className="feature-config-drawer animate-slide-up">
          <div className="config-header">
            {activeFeature?.icon}
            <h3>Configure: {activeFeature?.title}</h3>
          </div>

          <div className="config-fields">
            {/* Feature 5 conditional options */}
            {activeFeatureId === 'linkedin-outreach-message' && (
              <>
                <div className="form-group">
                  <label htmlFor="target-person">Target Person's Role / Title</label>
                  <input
                    id="target-person"
                    type="text"
                    className="input-field"
                    placeholder="e.g. Engineering Manager, Technical Recruiter"
                    value={inputs.targetPersonRole || ''}
                    onChange={(e) => updateInput('targetPersonRole', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="linkedin-goal">Networking Goal</label>
                  <select
                    id="linkedin-goal"
                    className="input-field"
                    value={inputs.linkedinGoal || 'learn about company'}
                    onChange={(e) => updateInput('linkedinGoal', e.target.value)}
                  >
                    <option value="learn about company">Learn about company & culture</option>
                    <option value="referral">Internal Job Referral</option>
                    <option value="career advice">General Career Advice</option>
                  </select>
                </div>
              </>
            )}

            {/* Feature 6 conditional options */}
            {activeFeatureId === 'salary-negotiation-email' && (
              <>
                <div className="form-group">
                  <label htmlFor="offer-amt">Offer Amount Received</label>
                  <input
                    id="offer-amt"
                    type="text"
                    className="input-field"
                    placeholder="e.g. $130,000 base + 10% bonus"
                    value={inputs.offerAmount || ''}
                    onChange={(e) => updateInput('offerAmount', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="target-amt">Target Salary Counter</label>
                  <input
                    id="target-amt"
                    type="text"
                    className="input-field"
                    placeholder="e.g. $145,000 base"
                    value={inputs.targetAmount || ''}
                    onChange={(e) => updateInput('targetAmount', e.target.value)}
                  />
                </div>
              </>
            )}

            {/* Feature 8 conditional options */}
            {activeFeatureId === '30-day-job-search-plan' && (
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="industry-sector">Target Industry Sector</label>
                <input
                  id="industry-sector"
                  type="text"
                  className="input-field"
                  placeholder="e.g. B2B SaaS, FinTech, Healthcare, Autonomous Vehicles"
                  value={inputs.industry || ''}
                  onChange={(e) => updateInput('industry', e.target.value)}
                />
              </div>
            )}

            {/* Standard feedback for simple features */}
            {!['linkedin-outreach-message', 'salary-negotiation-email', '30-day-job-search-plan'].includes(
              activeFeatureId
            ) && (
              <div style={{ gridColumn: '1 / -1', fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>
                No extra inputs required. Analysis will use your standard candidate details, resume text, and job description.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
