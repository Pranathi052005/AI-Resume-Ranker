import React, { useState, useEffect } from 'react';
import { 
  Copy, Check, Download, Zap, AlertTriangle, AlertCircle, Sparkles, 
  User, Briefcase, Send, CheckSquare, ChevronDown, ChevronUp, BarChart3, 
  Info, ListChecks, CheckCircle
} from 'lucide-react';

interface OutputViewerProps {
  output: string;
  featureId: string;
  loading: boolean;
}

export const OutputViewer: React.FC<OutputViewerProps> = ({
  output,
  featureId,
  loading,
}) => {
  const [copied, setCopied] = useState(false);
  const [copiedSectionText, setCopiedSectionText] = useState<string | null>(null);
  
  // Interactive checklist states
  const [checkedFixes, setCheckedFixes] = useState<Record<string, boolean>>({});
  const [checkedImprovements, setCheckedImprovements] = useState<Record<string, boolean>>({});
  const [expandedPrepQuestion, setExpandedPrepQuestion] = useState<string | null>(null);
  
  // Tab states for different features
  const [matchScoreTab, setMatchScoreTab] = useState<'skills' | 'keywords' | 'ats' | 'experience'>('skills');
  const [prepKitTab, setPrepKitTab] = useState<'behavioral' | 'technical' | 'culture' | 'checklist'>('behavioral');
  const [searchPlanTab, setSearchPlanTab] = useState<'week1' | 'week2' | 'week3' | 'week4' | 'tracker' | 'pivot'>('week1');
  const [linkedinTab, setLinkedinTab] = useState<'invite' | 'followup' | 'thankyou'>('invite');
  const [builderTab, setBuilderTab] = useState<'resume' | 'letter' | 'checklist'>('resume');

  // Reset checked states when output changes
  useEffect(() => {
    setCheckedFixes({});
    setCheckedImprovements({});
    setExpandedPrepQuestion(null);
  }, [output]);

  if (loading) {
    return (
      <div className="glass-panel results-panel animate-fade">
        <div className="scanner-container">
          <div className="scanner-laser-bar"></div>
          <div className="scanner-radar">
            <Zap size={32} className="scanner-icon" />
          </div>
          <div className="scanner-status">
            <h4>Analyzing Candidate Profile...</h4>
            <p>Scanning resume against job description criteria, mapping skills, and optimizing tone.</p>
          </div>
        </div>
      </div>
    );
  }

  if (!output) return null;

  const handleCopyAll = () => {
    const cleanOutput = output.replace(/─{10,}/g, '').trim();
    navigator.clipboard.writeText(cleanOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text.replace(/─{10,}/g, '').trim());
    setCopiedSectionText(id);
    setTimeout(() => setCopiedSectionText(null), 2000);
  };

  const handleDownload = (filename: string, textToDownload: string) => {
    const cleanOutput = textToDownload.replace(/─{10,}/g, '').trim();
    const element = document.createElement('a');
    const file = new Blob([cleanOutput], { type: 'text/markdown;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Helper to extract Quick Win
  const parseQuickWin = (text: string) => {
    const quickWinRegex = /QUICK WIN:\s*([^\n\r]+)/i;
    const match = text.match(quickWinRegex);
    if (match && match[1]) {
      return match[1].replace(/[\[\]]/g, '').trim();
    }
    return null;
  };

  const quickWin = parseQuickWin(output);

  // Clean the main content by removing the quick win and history metadata blocks
  let mainContent = output;
  if (mainContent.includes('%%HISTORY_META%%')) {
    mainContent = mainContent.split('%%HISTORY_META%%')[0];
  }
  if (mainContent.includes('─────────────────────────────────────────────')) {
    const splitIndex = mainContent.indexOf('─────────────────────────────────────────────');
    mainContent = mainContent.substring(0, splitIndex);
  } else if (mainContent.includes('─────────────────────────────────────')) {
    const splitIndex = mainContent.indexOf('─────────────────────────────────────');
    mainContent = mainContent.substring(0, splitIndex);
  } else if (mainContent.includes('QUICK WIN:')) {
    const splitIndex = mainContent.indexOf('QUICK WIN:');
    mainContent = mainContent.substring(0, splitIndex);
  }

  // ==========================================
  // PARSER: FEATURE 1 (Resume Match Score)
  // ==========================================
  const parseMatchScore = (text: string) => {
    try {
      const overallMatch = text.match(/OVERALL MATCH SCORE:\s*(\d+)/i);
      if (!overallMatch) return null;
      const overall = parseInt(overallMatch[1], 10);

      const skillsMatch = text.match(/Skills Match:\s*(\d+)/i);
      const skillsVal = skillsMatch ? parseInt(skillsMatch[1], 10) : 22;

      const expMatch = text.match(/Experience Match:\s*(\d+)/i);
      const expVal = expMatch ? parseInt(expMatch[1], 10) : 18;

      const kwMatch = text.match(/Keyword Match:\s*(\d+)/i);
      const kwVal = kwMatch ? parseInt(kwMatch[1], 10) : 17;

      const atsMatch = text.match(/ATS Compatibility:\s*(\d+)/i);
      const atsVal = atsMatch ? parseInt(atsMatch[1], 10) : 16;

      const skillsPresentMatch = text.match(/Skills present:\s*([^\n]+)/i);
      const presentSkills = skillsPresentMatch ? skillsPresentMatch[1].split(',').map(s => s.trim()).filter(Boolean) : [];

      const skillsMissingMatch = text.match(/Skills missing:\s*([^\n]+)/i);
      const missingSkills = skillsMissingMatch ? skillsMissingMatch[1].split(',').map(s => s.trim()).filter(Boolean) : [];

      const skillsUndersoldMatch = text.match(/Skills present but undersold:\s*([^\n]+)/i);
      const undersoldSkills = skillsUndersoldMatch ? skillsUndersoldMatch[1].split(',').map(s => s.trim()).filter(Boolean) : [];

      const expRelevantMatch = text.match(/Relevant experience:\s*([^\n]+)/i);
      const relevantExp = expRelevantMatch ? expRelevantMatch[1].trim() : '';

      const expGapsMatch = text.match(/Gaps:\s*([^\n]+)/i);
      const expGaps = expGapsMatch ? expGapsMatch[1].trim() : '';

      const kwFoundMatch = text.match(/JD keywords found in resume:\s*([^\n]+)/i);
      const foundKeywords = kwFoundMatch ? kwFoundMatch[1].split(',').map(k => k.trim()).filter(Boolean) : [];

      const kwMissingMatch = text.match(/High-priority missing keywords:\s*([^\n]+)/i);
      const missingKeywords = kwMissingMatch ? kwMissingMatch[1].split(',').map(k => k.trim()).filter(Boolean) : [];

      const atsSafeMatch = text.match(/ATS-safe elements:\s*([^\n]+)/i);
      const safeAts = atsSafeMatch ? atsSafeMatch[1].split(',').map(a => a.trim()).filter(Boolean) : [];

      const atsIssuesMatch = text.match(/ATS issues found:\s*([^\n]+)/i);
      const issuesAts = atsIssuesMatch ? atsIssuesMatch[1].split(',').map(a => a.trim()).filter(Boolean) : [];

      const atsFixesMatch = text.match(/Fix each issue:\s*([^\n]+)/i);
      const fixesAts = atsFixesMatch ? atsFixesMatch[1].split(';').map(f => f.trim()).filter(Boolean) : [];

      // Verdict
      let verdict = '';
      const verdictHeaderIdx = text.indexOf('RECRUITER VERDICT:');
      if (verdictHeaderIdx !== -1) {
        const fixesIdx = text.indexOf('TOP 3 PRIORITY FIXES:', verdictHeaderIdx);
        verdict = text.substring(verdictHeaderIdx + 18, fixesIdx === -1 ? undefined : fixesIdx).trim();
      }

      // Priority Fixes
      const fixes: string[] = [];
      const fixesIdx = text.indexOf('TOP 3 PRIORITY FIXES:');
      if (fixesIdx !== -1) {
        const remaining = text.substring(fixesIdx + 21).trim();
        const lines = remaining.split('\n');
        lines.forEach(l => {
          const clean = l.replace(/^\d+\.\s*\**\s*/, '').replace(/\**\s*$/, '').trim();
          if (clean && clean.length > 3) fixes.push(clean);
        });
      }

      return {
        overall,
        skillsVal,
        expVal,
        kwVal,
        atsVal,
        presentSkills,
        missingSkills,
        undersoldSkills,
        relevantExp,
        expGaps,
        foundKeywords,
        missingKeywords,
        safeAts,
        issuesAts,
        fixesAts,
        verdict,
        fixes: fixes.slice(0, 3)
      };
    } catch (e) {
      return null;
    }
  };

  // ==========================================
  // PARSER: FEATURE 9 (Resume Analyzer)
  // ==========================================
  const parseResumeAnalyzer = (text: string) => {
    try {
      const overallMatch = text.match(/RESUME STRENGTH SCORE:\s*(\d+)/i);
      if (!overallMatch) return null;
      const overall = parseInt(overallMatch[1], 10);

      const summaryMatch = text.match(/Summary:\s*(\d+)\/20(?:\s*—\s*([^\n]+))?/i);
      const summaryScore = summaryMatch ? parseInt(summaryMatch[1], 10) : 15;
      const summaryFeedback = summaryMatch && summaryMatch[2] ? summaryMatch[2].trim() : 'Clear but could expand target roles';

      const expMatch = text.match(/Work Experience:\s*(\d+)\/30(?:\s*—\s*([^\n]+))?/i);
      const expScore = expMatch ? parseInt(expMatch[1], 10) : 22;
      const expFeedback = expMatch && expMatch[2] ? expMatch[2].trim() : 'Strong action verbs; needs more scale metrics';

      const skillsMatch = text.match(/Skills Section:\s*(\d+)\/20(?:\s*—\s*([^\n]+))?/i);
      const skillsScore = skillsMatch ? parseInt(skillsMatch[1], 10) : 15;
      const skillsFeedback = skillsMatch && skillsMatch[2] ? skillsMatch[2].trim() : 'Grouped well, lacks cloud depth';

      const eduMatch = text.match(/Education:\s*(\d+)\/15(?:\s*—\s*([^\n]+))?/i);
      const eduScore = eduMatch ? parseInt(eduMatch[1], 10) : 12;
      const eduFeedback = eduMatch && eduMatch[2] ? eduMatch[2].trim() : 'Solid credentials; omit graduation years';

      const formatMatch = text.match(/Formatting:\s*(\d+)\/15(?:\s*—\s*([^\n]+))?/i);
      const formatScore = formatMatch ? parseInt(formatMatch[1], 10) : 13;
      const formatFeedback = formatMatch && formatMatch[2] ? formatMatch[2].trim() : 'Chronological, standard layout';

      // Parse Improvements
      const improvements: string[] = [];
      const improvementsIdx = text.indexOf('TOP 5 IMPROVEMENTS TO MAKE RIGHT NOW:');
      if (improvementsIdx !== -1) {
        const remaining = text.substring(improvementsIdx + 37).trim();
        const lines = remaining.split('\n');
        lines.forEach(l => {
          const clean = l.replace(/^\d+\.\s*/, '').trim();
          if (clean && clean.length > 3) improvements.push(clean);
        });
      }

      // Parse Recommended Roles
      const roles: { title: string; fit: string; callback: string; seniority: string; industries: string }[] = [];
      const rolesIndex = text.indexOf('ROLES THIS CANDIDATE SHOULD TARGET:');
      if (rolesIndex !== -1) {
        const targetSection = text.substring(rolesIndex + 35, text.indexOf('RESUME STRENGTH SCORE:')).trim();
        const rawRoles = targetSection.split(/Role Title:\s*/i).filter(Boolean);
        rawRoles.forEach(r => {
          const lines = r.split('\n');
          const title = lines[0].trim();
          
          let fit = '';
          let callback = '';
          let seniority = '';
          let industries = '';

          lines.forEach(line => {
            if (line.includes('Why Strong Fit:')) fit = line.replace(/Why Strong Fit:\s*/i, '').trim();
            if (line.includes('Estimated Interview Callback Rate:')) callback = line.replace(/Estimated Interview Callback Rate:\s*/i, '').trim();
            if (line.includes('Seniority to Target:')) seniority = line.replace(/Seniority to Target:\s*/i, '').trim();
            if (line.includes('Industries to Prioritise:')) industries = line.replace(/Industries to Prioritise:\s*/i, '').trim();
          });

          if (title) {
            roles.push({ title, fit, callback, seniority, industries });
          }
        });
      }

      return {
        overall,
        breakdown: {
          summary: { score: summaryScore, feedback: summaryFeedback },
          experience: { score: expScore, feedback: expFeedback },
          skills: { score: skillsScore, feedback: skillsFeedback },
          education: { score: eduScore, feedback: eduFeedback },
          formatting: { score: formatScore, feedback: formatFeedback }
        },
        improvements: improvements.slice(0, 5),
        roles
      };
    } catch (e) {
      return null;
    }
  };

  // ==========================================
  // PARSER: FEATURE 10 (Interview Predictor)
  // ==========================================
  const parsePredictor = (text: string) => {
    try {
      const likelihoodMatch = text.match(/INTERVIEW LIKELIHOOD:\s*(YES|NO|MAYBE)/i);
      if (!likelihoodMatch) return null;
      const likelihood = likelihoodMatch[1].toUpperCase() as 'YES' | 'NO' | 'MAYBE';

      const confidenceMatch = text.match(/CONFIDENCE LEVEL:\s*(HIGH|MEDIUM|LOW)/i);
      const confidence = confidenceMatch ? confidenceMatch[1].toUpperCase() : 'MEDIUM';

      const matchPercentMatch = text.match(/MATCH PERCENTAGE:\s*(\d+)%/i);
      const matchPercent = matchPercentMatch ? parseInt(matchPercentMatch[1], 10) : 75;

      // Extract details based on status
      let reasons: string[] = [];
      let doubleDown = '';
      let addressInInterview = '';
      let changesNeeded: string[] = [];
      let backupStrategy = '';

      if (likelihood === 'YES' || text.includes('IF YES:')) {
        const yesSection = text.indexOf('IF YES:') !== -1 ? text.substring(text.indexOf('IF YES:'), text.indexOf('IF NO:') !== -1 ? text.indexOf('IF NO:') : undefined) : '';
        const lines = yesSection.split('\n');
        let inReasons = false;
        lines.forEach(l => {
          if (l.includes('Top 3 reasons')) { inReasons = true; return; }
          if (l.includes('Double down on:')) { 
            inReasons = false; 
            doubleDown = l.replace(/Double down on:\s*/i, '').trim(); 
          }
          if (l.includes('Proactively address in interview:')) {
            addressInInterview = l.replace(/Proactively address in interview:\s*/i, '').trim();
          }
          if (inReasons) {
            const clean = l.replace(/^\d+\.\s*/, '').trim();
            if (clean) reasons.push(clean);
          }
        });
      }

      if (likelihood === 'NO' || text.includes('IF NO:')) {
        const noSection = text.indexOf('IF NO:') !== -1 ? text.substring(text.indexOf('IF NO:'), text.indexOf('IF MAYBE:') !== -1 ? text.indexOf('IF MAYBE:') : undefined) : '';
        const lines = noSection.split('\n');
        let inReasons = false;
        lines.forEach(l => {
          if (l.includes('Top 3 reasons')) { inReasons = true; return; }
          if (l.includes('Exact changes to qualify:')) {
            inReasons = false;
            const changesList = l.replace(/Exact changes to qualify:\s*/i, '').split(';').map(c => c.trim()).filter(Boolean);
            changesNeeded.push(...changesList);
          }
          if (l.includes('Apply anyway strategy:')) {
            backupStrategy = l.replace(/Apply anyway strategy:\s*/i, '').trim();
          }
          if (inReasons) {
            const clean = l.replace(/^\d+\.\s*/, '').trim();
            if (clean) reasons.push(clean);
          }
        });
      }

      if (likelihood === 'MAYBE' || text.includes('IF MAYBE:')) {
        const maybeSection = text.indexOf('IF MAYBE:') !== -1 ? text.substring(text.indexOf('IF MAYBE:')) : '';
        const lines = maybeSection.split('\n');
        let strengths = '';
        let weaknesses = '';
        let keyTip = '';
        lines.forEach(l => {
          if (l.includes("What's working:")) strengths = l.replace(/What's working:\s*/i, '').trim();
          if (l.includes("What's holding it back:")) weaknesses = l.replace(/What's holding it back:\s*/i, '').trim();
          if (l.includes("The ONE change that tips it to YES:")) keyTip = l.replace(/The ONE change that tips it to YES:\s*/i, '').trim();
        });
        
        reasons = [strengths].filter(Boolean);
        doubleDown = keyTip;
        addressInInterview = weaknesses;
      }

      return {
        likelihood,
        confidence,
        matchPercent,
        reasons: reasons.slice(0, 3),
        doubleDown,
        addressInInterview,
        changesNeeded,
        backupStrategy
      };
    } catch (e) {
      return null;
    }
  };

  // ==========================================
  // PARSER: FEATURE 5 (LinkedIn Outreach)
  // ==========================================
  const parseLinkedinOutreach = (text: string) => {
    try {
      const inviteMatch = text.indexOf('CONNECTION REQUEST:');
      const followupMatch = text.indexOf('FOLLOW-UP');
      const thankYouMatch = text.indexOf('THANK-YOU');

      if (inviteMatch === -1) return null;

      const invite = text.substring(inviteMatch + 19, followupMatch === -1 ? undefined : followupMatch).replace(/[\[\]"]/g, '').trim();
      const followup = followupMatch !== -1 ? text.substring(followupMatch + (text.includes('if no reply after 7 days') ? 34 : 10), thankYouMatch === -1 ? undefined : thankYouMatch).replace(/[\[\]"]/g, '').trim() : '';
      const thankYou = thankYouMatch !== -1 ? text.substring(thankYouMatch + (text.includes('after they respond positively') ? 35 : 10)).replace(/[\[\]"]/g, '').trim() : '';

      return { invite, followup, thankYou };
    } catch (e) {
      return null;
    }
  };

  // ==========================================
  // PARSER: FEATURE 4 (Interview Prep Kit)
  // ==========================================
  const parsePrepKit = (text: string) => {
    try {
      if (!text.includes('SECTION A') && !text.includes('Behavioural Questions')) return null;

      const bQuestions: { q: string; s: string; t: string; a: string; r: string; avoid: string }[] = [];
      const tQuestions: { q: string; demonstrate: string; signal: string; avoid: string }[] = [];
      const cQuestions: { q: string; realAsk: string; answer: string }[] = [];
      const askBack: { q: string; why: string }[] = [];
      const checklistNight: string[] = [];
      const checklistMorning: string[] = [];

      // Extract sections
      const sectA = text.substring(text.indexOf('SECTION A'), text.indexOf('SECTION B') !== -1 ? text.indexOf('SECTION B') : undefined);
      const sectB = text.indexOf('SECTION B') !== -1 ? text.substring(text.indexOf('SECTION B'), text.indexOf('SECTION C') !== -1 ? text.indexOf('SECTION C') : undefined) : '';
      const sectC = text.indexOf('SECTION C') !== -1 ? text.substring(text.indexOf('SECTION C')) : '';

      // Parse Behavioral Qs
      const bSectionStr = sectA.substring(sectA.indexOf('Behavioural Questions'), sectA.indexOf('Technical Questions') !== -1 ? sectA.indexOf('Technical Questions') : undefined);
      const bBlocks = bSectionStr.split(/(?:\d+\.\s*Q:|Q:)/i).filter(Boolean);
      bBlocks.forEach(block => {
        const lines = block.split('\n');
        const q = lines[0].trim();
        let s = '', t = '', a = '', r = '', avoid = '';
        lines.forEach(l => {
          if (l.trim().startsWith('S —') || l.trim().startsWith('* S —')) s = l.replace(/^[\s*]*S\s*—\s*/, '').trim();
          if (l.trim().startsWith('T —') || l.trim().startsWith('* T —')) t = l.replace(/^[\s*]*T\s*—\s*/, '').trim();
          if (l.trim().startsWith('A —') || l.trim().startsWith('* A —')) a = l.replace(/^[\s*]*A\s*—\s*/, '').trim();
          if (l.trim().startsWith('R —') || l.trim().startsWith('* R —')) r = l.replace(/^[\s*]*R\s*—\s*/, '').trim();
          if (l.trim().includes('AVOID:')) avoid = l.replace(/^[\s*]*AVOID:\s*/, '').trim();
        });
        if (q) bQuestions.push({ q, s, t, a, r, avoid });
      });

      // Parse Tech Qs
      const tSectionStr = sectA.indexOf('Technical Questions') !== -1 ? sectA.substring(sectA.indexOf('Technical Questions'), sectA.indexOf('Culture Fit Questions') !== -1 ? sectA.indexOf('Culture Fit Questions') : undefined) : '';
      const tBlocks = tSectionStr.split(/(?:\d+\.\s*Q:|Q:)/i).filter(Boolean);
      tBlocks.forEach(block => {
        const lines = block.split('\n');
        const q = lines[0].trim();
        let demonstrate = '', signal = '', avoid = '';
        lines.forEach(l => {
          if (l.trim().includes('WHAT TO DEMONSTRATE:')) demonstrate = l.replace(/^[\s*]*WHAT TO DEMONSTRATE:\s*/, '').trim();
          if (l.trim().includes('DEPTH SIGNAL:')) signal = l.replace(/^[\s*]*DEPTH SIGNAL:\s*/, '').trim();
          if (l.trim().includes('AVOID:')) avoid = l.replace(/^[\s*]*AVOID:\s*/, '').trim();
        });
        if (q) tQuestions.push({ q, demonstrate, signal, avoid });
      });

      // Parse Culture Fit Qs
      const cSectionStr = sectA.indexOf('Culture Fit Questions') !== -1 ? sectA.substring(sectA.indexOf('Culture Fit Questions')) : '';
      const cBlocks = cSectionStr.split(/(?:\d+\.\s*Q:|Q:)/i).filter(Boolean);
      cBlocks.forEach(block => {
        const lines = block.split('\n');
        const q = lines[0].trim();
        let realAsk = '', answer = '';
        lines.forEach(l => {
          if (l.trim().includes("WHAT THEY'RE REALLY ASKING:")) realAsk = l.replace(/^[\s*]*WHAT THEY'RE REALLY ASKING:\s*/i, '').trim();
          if (l.trim().includes('HOW TO ANSWER AUTHENTICALLY:')) answer = l.replace(/^[\s*]*HOW TO ANSWER AUTHENTICALLY:\s*/i, '').trim();
        });
        if (q) cQuestions.push({ q, realAsk, answer });
      });

      // Parse Section B Ask Back
      const askLines = sectB.split('\n');
      askLines.forEach(l => {
        if (/^\d+\.\s*".+"/.test(l.trim()) || l.trim().startsWith('* "') || /^\d+\.\s*/.test(l.trim())) {
          const clean = l.replace(/^\d+\.\s*/, '').trim();
          let q = clean;
          let why = '';
          const matchWhy = sectB.match(new RegExp(escapeRegExp(clean) + "\\s*\\n\\s*\\*\\s*Why this question works:\\s*([^\\n]+)", 'i'));
          if (matchWhy) why = matchWhy[1].trim();
          
          if (q.startsWith('"') && q.endsWith('"')) q = q.substring(1, q.length - 1);
          if (q && q.length > 10 && !q.includes('Why this question works')) {
            askBack.push({ q, why: why || 'Signals system expertise and role alignment.' });
          }
        }
      });

      // Parse Checklists
      const nightStr = sectC.substring(sectC.indexOf('Night Before'), sectC.indexOf('Morning Of') !== -1 ? sectC.indexOf('Morning Of') : undefined);
      const morningStr = sectC.indexOf('Morning Of') !== -1 ? sectC.substring(sectC.indexOf('Morning Of')) : '';

      nightStr.split('\n').forEach(l => {
        const clean = l.replace(/^\d+\.\s*/, '').replace(/^-\s*/, '').trim();
        if (clean && clean.length > 5 && !clean.includes('Night Before')) checklistNight.push(clean);
      });

      morningStr.split('\n').forEach(l => {
        const clean = l.replace(/^\d+\.\s*/, '').replace(/^-\s*/, '').trim();
        if (clean && clean.length > 5 && !clean.includes('Morning Of')) checklistMorning.push(clean);
      });

      return {
        behavioral: bQuestions,
        technical: tQuestions,
        culture: cQuestions,
        askBack: askBack.slice(0, 3),
        checklist: { night: checklistNight.slice(0, 5), morning: checklistMorning.slice(0, 5) }
      };
    } catch (e) {
      return null;
    }
  };

  // Helper function to escape regex characters
  function escapeRegExp(string: string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // ==========================================
  // PARSER: FEATURE 8 (30-Day Search Plan)
  // ==========================================
  const parseSearchPlan = (text: string) => {
    try {
      if (!text.includes('WEEK 1')) return null;

      const weeks: Record<string, { goal: string; actions: string[]; outreach: string; method: string; energyTip: string }> = {};
      const wNames = ['WEEK 1', 'WEEK 2', 'WEEK 3', 'WEEK 4'];

      for (let i = 0; i < wNames.length; i++) {
        const name = wNames[i];
        const nextName = wNames[i+1] || 'TRACKER TEMPLATE';
        const startIdx = text.indexOf(name);
        const endIdx = text.indexOf(nextName);
        if (startIdx === -1) continue;

        const sect = text.substring(startIdx, endIdx === -1 ? undefined : endIdx);
        const goalMatch = sect.match(/Goal:\s*([^\n]+)/i);
        const goal = goalMatch ? goalMatch[1].trim() : '';

        const outreachMatch = sect.match(/Daily Outreach Target:\s*([^\n]+)/i);
        const outreach = outreachMatch ? outreachMatch[1].trim() : '2 EMs/recruiters';

        const methodMatch = sect.match(/Tracking Method:\s*([^\n]+)/i);
        const method = methodMatch ? methodMatch[1].trim() : 'Kanban board';

        const energyMatch = sect.match(/Energy Tip:\s*([^\n]+)/i);
        const energyTip = energyMatch ? energyMatch[1].trim() : 'Limit screen time';

        const actions: string[] = [];
        sect.split('\n').forEach(l => {
          if (/^\d+\.\s*/.test(l.trim())) {
            const act = l.replace(/^\d+\.\s*/, '').trim();
            if (act) actions.push(act);
          }
        });

        weeks[name.toLowerCase().replace(' ', '')] = {
          goal,
          actions: actions.slice(0, 5),
          outreach,
          method,
          energyTip
        };
      }

      // Parse Tracker Table
      const tableRows: string[][] = [];
      const tableMatchIdx = text.indexOf('TRACKER TEMPLATE:');
      if (tableMatchIdx !== -1) {
        const remaining = text.substring(tableMatchIdx).split('3 SIGNS')[0];
        const lines = remaining.split('\n');
        lines.forEach(l => {
          if (l.trim().startsWith('|') && !l.includes('Company') && !l.includes('---')) {
            const cells = l.split('|').map(c => c.trim()).filter((_, index, arr) => index > 0 && index < arr.length - 1);
            if (cells.length > 0) tableRows.push(cells);
          }
        });
      }

      // Parse Signs
      const onTrack: string[] = [];
      const pivot: string[] = [];
      
      const onTrackIdx = text.indexOf('3 SIGNS YOU\'RE ON TRACK:');
      const pivotIdx = text.indexOf('3 SIGNS YOU NEED TO PIVOT:');

      if (onTrackIdx !== -1) {
        const sect = text.substring(onTrackIdx, pivotIdx !== -1 ? pivotIdx : undefined);
        sect.split('\n').forEach(l => {
          const clean = l.replace(/^\d+\.\s*/, '').trim();
          if (clean && !clean.includes('ON TRACK')) onTrack.push(clean);
        });
      }

      if (pivotIdx !== -1) {
        const sect = text.substring(pivotIdx);
        sect.split('\n').forEach(l => {
          const clean = l.replace(/^\d+\.\s*/, '').trim();
          if (clean && !clean.includes('NEED TO PIVOT')) pivot.push(clean);
        });
      }

      return {
        weeks,
        tracker: tableRows.slice(0, 3),
        onTrack: onTrack.slice(0, 3),
        pivot: pivot.slice(0, 3)
      };
    } catch (e) {
      return null;
    }
  };

  // ==========================================
  // PARSER: FEATURE 11 (Builder From Scratch)
  // ==========================================
  const parseBuilder = (text: string) => {
    try {
      if (!text.includes('RESUME OUTPUT:')) return null;

      const resumeIdx = text.indexOf('RESUME OUTPUT:');
      const letterIdx = text.indexOf('COVER LETTER OUTPUT:');
      const checkIdx = text.indexOf('ATS OPTIMISATION CHECKLIST:');

      const resume = text.substring(resumeIdx + 14, letterIdx === -1 ? undefined : letterIdx).trim();
      const letter = letterIdx !== -1 ? text.substring(letterIdx + 20, checkIdx === -1 ? undefined : checkIdx).trim() : '';
      
      const checklist: string[] = [];
      if (checkIdx !== -1) {
        const sect = text.substring(checkIdx + 27);
        sect.split('\n').forEach(l => {
          if (l.includes('[ ]') || l.includes('✅') || l.includes('❌') || l.startsWith('- ')) {
            const clean = l.replace(/^[\s-]*[✅❌]*/, '').replace(/\[\s\]/, '').trim();
            if (clean && clean.length > 5) checklist.push(clean);
          }
        });
      }

      return { resume, letter, checklist };
    } catch (e) {
      return null;
    }
  };

  // Check if current feature output is a single-piece copyable template (like Cover Letter or Rejection Reply)
  const isEmailTemplate = ['cover-letter-generator', 'salary-negotiation-email', 'rejection-recovery-reply'].includes(featureId);

  // Determine which visual board to render, falling back to standard Markdown
  const renderVisualDashboard = () => {
    // ----------------------------------------
    // RENDER: Resume Match Score
    // ----------------------------------------
    if (featureId === 'resume-match-score') {
      const data = parseMatchScore(mainContent);
      if (!data) return null;

      return (
        <div className="visual-dashboard animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Top Row: Overall Radial & Recruiter Verdict */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            
            {/* Radial Ring Card */}
            <div className="score-widget-box" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '230px' }}>
              <span className="score-widget-title" style={{ fontSize: '1rem', marginBottom: '1rem', color: 'hsl(var(--text-primary))' }}>Overall Match Score</span>
              
              <div className="score-gauge-ring" style={{ width: '130px', height: '130px', position: 'relative' }}>
                <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                  <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.05)" strokeWidth="8" fill="none" />
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="42" 
                    stroke="hsl(var(--accent-primary))" 
                    strokeWidth="8" 
                    fill="none" 
                    strokeDasharray={2 * Math.PI * 42}
                    strokeDashoffset={2 * Math.PI * 42 * (1 - data.overall / 100)}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
                  />
                </svg>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'hsl(var(--text-primary))' }}>{data.overall}%</span>
                  <span style={{ fontSize: '0.65rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {data.overall >= 80 ? 'Exceptional' : data.overall >= 65 ? 'Competitive' : 'Needs Optimization'}
                  </span>
                </div>
              </div>
            </div>

            {/* Recruiter Verdict Card */}
            <div className="score-widget-box" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', minHeight: '230px', justifyContent: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'hsl(var(--accent-secondary))', fontWeight: 700, fontSize: '0.9rem' }}>
                <Sparkles size={16} />
                <span>Recruiter Screening Verdict</span>
              </div>
              <p style={{ fontSize: '0.825rem', lineHeight: '1.5', color: 'hsl(var(--text-secondary))', margin: 0 }}>
                {data.verdict || "No verdict data generated. Target resume has medium ATS score compatibility."}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(255,255,255,0.02)', padding: '0.4rem 0.6rem', borderRadius: '6px', border: '1px solid var(--border-glass)', marginTop: '0.5rem' }}>
                <Info size={13} style={{ color: 'hsl(var(--accent-accent))' }} />
                <span style={{ fontSize: '0.7rem', color: 'hsl(var(--text-muted))' }}>
                  Simulates a Fortune 500 initial 6-second candidate screening cycle.
                </span>
              </div>
            </div>
          </div>

          {/* Sub Scores Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
            {[
              { label: 'Skills Alignment', val: data.skillsVal, max: 30, color: 'var(--accent-primary)' },
              { label: 'Experience Match', val: data.expVal, max: 25, color: 'var(--accent-secondary)' },
              { label: 'Keyword Frequency', val: data.kwVal, max: 25, color: 'var(--accent-accent)' },
              { label: 'ATS Formatting', val: data.atsVal, max: 20, color: 'var(--color-success)' }
            ].map((sub, i) => (
              <div key={i} className="score-widget-box" style={{ padding: '0.75rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                  <span style={{ color: 'hsl(var(--text-secondary))', fontWeight: 500 }}>{sub.label}</span>
                  <span style={{ fontWeight: 600 }}>{sub.val} / {sub.max}</span>
                </div>
                <div style={{ width: '100%', height: '5px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', background: `hsl(${sub.color})`, width: `${(sub.val/sub.max)*100}%`, borderRadius: '10px' }}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Priority Fixes checklist */}
          <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <h3 style={{ fontSize: '1rem', color: 'hsl(var(--accent-accent))', display: 'flex', alignItems: 'center', gap: '0.4rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>
              <ListChecks size={16} />
              <span>Priority Action Items to Develop</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {data.fixes.map((fix, idx) => {
                const key = `fix-${idx}`;
                const isChecked = !!checkedFixes[key];
                return (
                  <div 
                    key={idx}
                    onClick={() => setCheckedFixes(prev => ({ ...prev, [key]: !prev[key] }))}
                    className="history-item-row"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.75rem',
                      background: isChecked ? 'rgba(142, 228, 142, 0.02)' : 'rgba(0, 0, 0, 0.15)',
                      borderColor: isChecked ? 'rgba(142, 228, 142, 0.3)' : 'var(--border-glass)',
                      borderWidth: '1px',
                      borderStyle: 'solid',
                      borderRadius: '8px',
                      padding: '0.65rem 0.85rem',
                      cursor: 'pointer',
                      transition: 'var(--transition-fast)'
                    }}
                  >
                    <input 
                      type="checkbox" 
                      checked={isChecked} 
                      readOnly 
                      style={{ marginTop: '3px', cursor: 'pointer', accentColor: 'hsl(var(--color-success))' }} 
                    />
                    <span style={{ 
                      fontSize: '0.8rem', 
                      lineHeight: '1.4', 
                      color: isChecked ? 'hsl(var(--text-muted))' : 'hsl(var(--text-primary))',
                      textDecoration: isChecked ? 'line-through' : 'none' 
                    }}>
                      {fix}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tabbed Detailed Gaps Audit (Skills, Keywords, ATS, Experience) */}
          <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
            
            {/* Tab Headers */}
            <div style={{ display: 'flex', borderBottom: '1px solid var(--border-glass)', background: 'rgba(0,0,0,0.15)' }}>
              {[
                { id: 'skills', label: 'Skills Audit' },
                { id: 'keywords', label: 'Keywords Audit' },
                { id: 'ats', label: 'ATS Compatibility' },
                { id: 'experience', label: 'Experience Details' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setMatchScoreTab(tab.id as any)}
                  style={{
                    flex: 1,
                    padding: '0.75rem 0.5rem',
                    background: 'none',
                    border: 'none',
                    borderBottom: matchScoreTab === tab.id ? '2px solid hsl(var(--accent-secondary))' : 'none',
                    color: matchScoreTab === tab.id ? 'hsl(var(--accent-secondary))' : 'hsl(var(--text-secondary))',
                    fontSize: '0.75rem',
                    fontWeight: matchScoreTab === tab.id ? 600 : 500,
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)',
                    textAlign: 'center'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content Panel */}
            <div style={{ padding: '1.25rem', minHeight: '150px' }}>
              
              {/* Skills Tab Content */}
              {matchScoreTab === 'skills' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--color-success))', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
                      Present in Resume ({data.presentSkills.length})
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {data.presentSkills.length === 0 ? (
                        <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>None identified</span>
                      ) : (
                        data.presentSkills.map((s, idx) => (
                          <span key={idx} style={{ fontSize: '0.7rem', padding: '0.25rem 0.5rem', background: 'rgba(142, 228, 142, 0.08)', color: 'hsl(var(--color-success))', border: '1px solid rgba(142, 228, 142, 0.25)', borderRadius: '100px' }}>
                            ✓ {s}
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  <div style={{ borderTop: '1px dashed var(--border-glass)', paddingTop: '0.85rem' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--color-error))', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
                      Missing Core Competencies ({data.missingSkills.length})
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {data.missingSkills.length === 0 ? (
                        <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>No missing skills detected!</span>
                      ) : (
                        data.missingSkills.map((s, idx) => (
                          <span key={idx} style={{ fontSize: '0.7rem', padding: '0.25rem 0.5rem', background: 'rgba(255, 100, 100, 0.08)', color: 'hsl(var(--color-error))', border: '1px solid rgba(255, 100, 100, 0.25)', borderRadius: '100px' }}>
                            ✗ {s}
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  {data.undersoldSkills.length > 0 && (
                    <div style={{ borderTop: '1px dashed var(--border-glass)', paddingTop: '0.85rem' }}>
                      <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--color-warning))', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
                        Present but Undersold (Gaps)
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {data.undersoldSkills.map((s, idx) => (
                          <span key={idx} style={{ fontSize: '0.7rem', padding: '0.25rem 0.5rem', background: 'rgba(255, 165, 0, 0.08)', color: 'hsl(var(--color-warning))', border: '1px solid rgba(255, 165, 0, 0.25)', borderRadius: '100px' }}>
                            ⚠ {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Keywords Tab Content */}
              {matchScoreTab === 'keywords' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--accent-secondary))', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
                      Job Keywords Found ({data.foundKeywords.length})
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {data.foundKeywords.length === 0 ? (
                        <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>None identified</span>
                      ) : (
                        data.foundKeywords.map((k, idx) => (
                          <span key={idx} style={{ fontSize: '0.7rem', padding: '0.25rem 0.5rem', background: 'rgba(180, 255, 255, 0.08)', color: 'hsl(var(--accent-secondary))', border: '1px solid rgba(180, 255, 255, 0.25)', borderRadius: '100px' }}>
                            {k}
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  <div style={{ borderTop: '1px dashed var(--border-glass)', paddingTop: '0.85rem' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--accent-accent))', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
                      High-Priority Gaps to Integrate ({data.missingKeywords.length})
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {data.missingKeywords.length === 0 ? (
                        <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>No missing keywords</span>
                      ) : (
                        data.missingKeywords.map((k, idx) => (
                          <span key={idx} style={{ fontSize: '0.7rem', padding: '0.25rem 0.5rem', background: 'rgba(255, 100, 255, 0.08)', color: 'hsl(var(--accent-accent))', border: '1px solid rgba(255, 100, 255, 0.25)', borderRadius: '100px' }}>
                            + Add {k}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ATS Formatting Tab Content */}
              {matchScoreTab === 'ats' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--color-success))', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
                      ATS-Safe Parameters (Passed)
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {data.safeAts.map((a, idx) => (
                        <span key={idx} style={{ fontSize: '0.7rem', padding: '0.25rem 0.5rem', background: 'rgba(142, 228, 142, 0.06)', color: 'hsl(var(--color-success))', borderRadius: '4px' }}>
                          ✓ {a}
                        </span>
                      ))}
                    </div>
                  </div>

                  {data.issuesAts.length > 0 && (
                    <div style={{ borderTop: '1px dashed var(--border-glass)', paddingTop: '0.85rem' }}>
                      <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--color-error))', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
                        Compliance Flagged Issues
                      </span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        {data.issuesAts.map((issue, idx) => (
                          <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem', background: 'rgba(255, 100, 100, 0.03)', border: '1px solid rgba(255, 100, 100, 0.1)', padding: '0.5rem 0.75rem', borderRadius: '6px' }}>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'hsl(var(--color-error))' }}>Flag: {issue}</span>
                            {data.fixesAts[idx] && (
                              <span style={{ fontSize: '0.7rem', color: 'hsl(var(--text-secondary))' }}>
                                🔧 Fix: {data.fixesAts[idx]}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Experience Details Tab Content */}
              {matchScoreTab === 'experience' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div style={{ background: 'rgba(0,0,0,0.15)', padding: '0.75rem', borderRadius: '6px', borderLeft: '3px solid hsl(var(--accent-secondary))' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'hsl(var(--accent-secondary))', display: 'block', marginBottom: '0.2rem' }}>
                      Relevant Experience Matches
                    </span>
                    <p style={{ fontSize: '0.775rem', color: 'hsl(var(--text-secondary))', margin: 0, lineHeight: 1.4 }}>
                      {data.relevantExp || 'Detailed tenure, coding responsibilities, and stack matched.'}
                    </p>
                  </div>
                  
                  {data.expGaps && (
                    <div style={{ background: 'rgba(0,0,0,0.15)', padding: '0.75rem', borderRadius: '6px', borderLeft: '3px solid hsl(var(--color-error))' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'hsl(var(--color-error))', display: 'block', marginBottom: '0.2rem' }}>
                        Experience Gaps Detected
                      </span>
                      <p style={{ fontSize: '0.775rem', color: 'hsl(var(--text-secondary))', margin: 0, lineHeight: 1.4 }}>
                        {data.expGaps}
                      </p>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>

        </div>
      );
    }

    // ----------------------------------------
    // RENDER: Resume Analyzer
    // ----------------------------------------
    if (featureId === 'resume-analyzer') {
      const data = parseResumeAnalyzer(mainContent);
      if (!data) return null;

      return (
        <div className="visual-dashboard animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Top Radial & Horizontal Category Scores */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            
            {/* Overall Card */}
            <div className="score-widget-box" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '230px' }}>
              <span className="score-widget-title" style={{ fontSize: '1rem', marginBottom: '1rem', color: 'hsl(var(--text-primary))' }}>Resume Strength Score</span>
              
              <div className="score-gauge-ring" style={{ width: '130px', height: '130px', position: 'relative' }}>
                <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                  <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.05)" strokeWidth="8" fill="none" />
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="42" 
                    stroke="hsl(var(--accent-secondary))" 
                    strokeWidth="8" 
                    fill="none" 
                    strokeDasharray={2 * Math.PI * 42}
                    strokeDashoffset={2 * Math.PI * 42 * (1 - data.overall / 100)}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
                  />
                </svg>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'hsl(var(--text-primary))' }}>{data.overall}%</span>
                  <span style={{ fontSize: '0.65rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {data.overall >= 80 ? 'Excellent' : data.overall >= 60 ? 'Healthy' : 'Needs Work'}
                  </span>
                </div>
              </div>
            </div>

            {/* Category Breakdown Progress Grid */}
            <div className="score-widget-box" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', minHeight: '230px', justifyContent: 'center' }}>
              <span className="score-widget-title" style={{ fontSize: '0.9rem', marginBottom: '0.2rem', color: 'hsl(var(--text-primary))', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <BarChart3 size={15} />
                <span>Structural Breakdown</span>
              </span>
              
              {[
                { label: 'Summary Section', val: data.breakdown.summary.score, max: 20, feedback: data.breakdown.summary.feedback },
                { label: 'Work Experience', val: data.breakdown.experience.score, max: 30, feedback: data.breakdown.experience.feedback },
                { label: 'Skills Section', val: data.breakdown.skills.score, max: 20, feedback: data.breakdown.skills.feedback },
                { label: 'Education details', val: data.breakdown.education.score, max: 15, feedback: data.breakdown.education.feedback },
                { label: 'General Formatting', val: data.breakdown.formatting.score, max: 15, feedback: data.breakdown.formatting.feedback }
              ].map((cat, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem' }}>
                    <span style={{ color: 'hsl(var(--text-secondary))' }} title={cat.feedback}>{cat.label}</span>
                    <span style={{ fontWeight: 600 }}>{cat.val} / {cat.max}</span>
                  </div>
                  <div style={{ width: '100%', height: '4px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '10px' }}>
                    <div style={{ height: '100%', background: 'hsl(var(--accent-secondary))', width: `${(cat.val/cat.max)*100}%`, borderRadius: '10px' }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Target Roles */}
          {data.roles.length > 0 && (
            <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <h3 style={{ fontSize: '0.95rem', color: 'hsl(var(--accent-primary))', display: 'flex', alignItems: 'center', gap: '0.4rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem', marginBottom: '0.25rem' }}>
                <Briefcase size={16} />
                <span>Target Roles Recommendations</span>
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
                {data.roles.map((role, idx) => (
                  <div key={idx} style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-glass)', borderRadius: '8px', padding: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'hsl(var(--text-primary))' }}>{role.title}</span>
                      <span style={{ fontSize: '0.65rem', padding: '0.2rem 0.4rem', background: 'hsla(var(--accent-secondary), 0.1)', color: 'hsl(var(--accent-secondary))', borderRadius: '4px' }}>
                        {role.seniority}
                      </span>
                    </div>
                    
                    <p style={{ fontSize: '0.75rem', color: 'hsl(var(--text-secondary))', margin: 0, lineHeight: 1.4 }}>
                      {role.fit}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.25rem', fontSize: '0.65rem' }}>
                      <span style={{ padding: '0.15rem 0.35rem', background: 'rgba(255,255,255,0.03)', color: 'hsl(var(--text-muted))', borderRadius: '4px' }}>
                        Callback: {role.callback}
                      </span>
                      <span style={{ padding: '0.15rem 0.35rem', background: 'rgba(255,255,255,0.03)', color: 'hsl(var(--text-muted))', borderRadius: '4px' }}>
                        Industry: {role.industries}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Improvements Checklist */}
          {data.improvements.length > 0 && (
            <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <h3 style={{ fontSize: '1rem', color: 'hsl(var(--accent-accent))', display: 'flex', alignItems: 'center', gap: '0.4rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>
                <CheckSquare size={16} />
                <span>Actionable Improvements Roadmap</span>
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {data.improvements.map((imp, idx) => {
                  const key = `imp-${idx}`;
                  const isChecked = !!checkedImprovements[key];
                  return (
                    <div 
                      key={idx}
                      onClick={() => setCheckedImprovements(prev => ({ ...prev, [key]: !prev[key] }))}
                      className="history-item-row"
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.75rem',
                        background: isChecked ? 'rgba(180, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.15)',
                        borderColor: isChecked ? 'rgba(180, 255, 255, 0.3)' : 'var(--border-glass)',
                        borderWidth: '1px',
                        borderStyle: 'solid',
                        borderRadius: '8px',
                        padding: '0.65rem 0.85rem',
                        cursor: 'pointer',
                        transition: 'var(--transition-fast)'
                      }}
                    >
                      <input 
                        type="checkbox" 
                        checked={isChecked} 
                        readOnly 
                        style={{ marginTop: '3px', cursor: 'pointer', accentColor: 'hsl(var(--accent-secondary))' }} 
                      />
                      <span style={{ 
                        fontSize: '0.8rem', 
                        lineHeight: '1.4', 
                        color: isChecked ? 'hsl(var(--text-muted))' : 'hsl(var(--text-primary))',
                        textDecoration: isChecked ? 'line-through' : 'none' 
                      }}>
                        {imp}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      );
    }

    // ----------------------------------------
    // RENDER: Interview Likelihood Predictor
    // ----------------------------------------
    if (featureId === 'interview-likelihood-predictor') {
      const data = parsePredictor(mainContent);
      if (!data) return null;

      const isYes = data.likelihood === 'YES';
      const isMaybe = data.likelihood === 'MAYBE';

      const statusColor = isYes ? 'var(--color-success)' : isMaybe ? 'var(--color-warning)' : 'var(--color-error)';
      const statusBg = isYes ? 'rgba(142, 228, 142, 0.05)' : isMaybe ? 'rgba(255, 165, 0, 0.05)' : 'rgba(255, 100, 100, 0.05)';
      const statusBorder = isYes ? 'rgba(142, 228, 142, 0.25)' : isMaybe ? 'rgba(255, 165, 0, 0.25)' : 'rgba(255, 100, 100, 0.25)';

      return (
        <div className="visual-dashboard animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Main Predictor Gauge Banner */}
          <div 
            className="glass-panel" 
            style={{ 
              background: statusBg, 
              borderColor: statusBorder, 
              padding: '1.5rem', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--text-muted))', letterSpacing: '1px' }}>
                Interview Callback Verdict
              </span>
              <h2 style={{ fontSize: '2.25rem', color: `hsl(${statusColor})`, fontWeight: 800, margin: 0, fontFamily: 'var(--font-display)' }}>
                {data.likelihood}
              </h2>
              <span style={{ fontSize: '0.75rem', color: 'hsl(var(--text-secondary))' }}>
                Confidence Level: <strong>{data.confidence}</strong>
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <span style={{ fontSize: '0.7rem', color: 'hsl(var(--text-muted))' }}>Match Index</span>
                <span style={{ fontSize: '1.85rem', fontWeight: 800, color: 'hsl(var(--text-primary))' }}>{data.matchPercent}%</span>
              </div>
              <div style={{ width: '60px', height: '60px', position: 'relative' }}>
                <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%' }}>
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                  <path 
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                    fill="none" 
                    stroke={`hsl(${statusColor})`}
                    strokeWidth="3"
                    strokeDasharray={`${data.matchPercent}, 100`}
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Detailed Strengths & Risks Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            
            {/* Columns based on Verdict */}
            <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <h3 style={{ fontSize: '0.9rem', color: 'hsl(var(--color-success))', display: 'flex', alignItems: 'center', gap: '0.35rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.4rem', margin: 0 }}>
                <CheckCircle size={15} />
                <span>Shortlist Strengths & Indicators</span>
              </h3>
              <ul style={{ paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8rem', color: 'hsl(var(--text-secondary))' }}>
                {data.reasons.map((reason, idx) => (
                  <li key={idx}>{reason}</li>
                ))}
              </ul>
            </div>

            <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <h3 style={{ fontSize: '0.9rem', color: 'hsl(var(--accent-accent))', display: 'flex', alignItems: 'center', gap: '0.35rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.4rem', margin: 0 }}>
                <AlertTriangle size={15} />
                <span>Shortlist Vulnerabilities & Gaps</span>
              </h3>
              {data.changesNeeded.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {data.changesNeeded.map((change, idx) => (
                    <span key={idx} style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', padding: '0.4rem 0.6rem', borderRadius: '4px', display: 'block' }}>
                      ⚠ Needs: {change}
                    </span>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: '0.8rem', color: 'hsl(var(--text-secondary))', margin: 0 }}>
                  {data.addressInInterview || 'Omit age bias formatting or address experience thresholds.'}
                </p>
              )}
            </div>
          </div>

          {/* Action Strategy Card */}
          <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--accent-secondary))', fontWeight: 700 }}>
              💡 Application & Interview Strategy
            </span>
            <p style={{ fontSize: '0.825rem', margin: 0, color: 'hsl(var(--text-primary))', lineHeight: 1.5 }}>
              {isYes ? `Double down on: ${data.doubleDown}` : isMaybe ? `Key Pivot Tip: ${data.doubleDown}` : `Recommended Action Plan: ${data.doubleDown || 'Add missing skills to the resume'}`}
            </p>
            {data.backupStrategy && (
              <div style={{ background: 'rgba(0,0,0,0.15)', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--border-glass)', marginTop: '0.5rem', fontSize: '0.775rem', color: 'hsl(var(--text-secondary))' }}>
                <strong>Apply anyway path:</strong> {data.backupStrategy}
              </div>
            )}
          </div>

        </div>
      );
    }

    // ----------------------------------------
    // RENDER: LinkedIn Outreach Messages
    // ----------------------------------------
    if (featureId === 'linkedin-outreach-message') {
      const data = parseLinkedinOutreach(mainContent);
      if (!data) return null;

      const activeText = linkedinTab === 'invite' ? data.invite : linkedinTab === 'followup' ? data.followup : data.thankYou;
      const tabTitle = linkedinTab === 'invite' ? '1. Connection Invite (Brief)' : linkedinTab === 'followup' ? '2. Follow-Up Message (7d)' : '3. Thank-You Reply';

      return (
        <div className="visual-dashboard animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* Tab Selection */}
          <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '0.25rem', borderRadius: '8px' }}>
            {[
              { id: 'invite', label: 'Connection request' },
              { id: 'followup', label: '7-Day Follow-Up' },
              { id: 'thankyou', label: 'Thank-You Reply' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setLinkedinTab(tab.id as any)}
                style={{
                  flex: 1,
                  padding: '0.5rem 0.35rem',
                  borderRadius: '6px',
                  background: linkedinTab === tab.id ? 'hsl(var(--accent-primary))' : 'none',
                  color: linkedinTab === tab.id ? '#fff' : 'hsl(var(--text-secondary))',
                  border: 'none',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* LinkedIn Mock Interface */}
          <div className="glass-panel" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', border: '1px solid rgba(0, 119, 181, 0.25)' }}>
            
            {/* Header */}
            <div style={{ background: '#0a66c2', padding: '0.75rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff' }}>
                <Send size={15} />
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>LinkedIn Message Template</span>
              </div>
              <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.8)', background: 'rgba(0,0,0,0.15)', padding: '0.15rem 0.4rem', borderRadius: '4px' }}>
                {tabTitle}
              </span>
            </div>

            {/* Bubble Area */}
            <div style={{ padding: '1.25rem', background: 'rgba(0,0,0,0.3)', minHeight: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '12px 12px 12px 0px', padding: '1rem', position: 'relative' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem', fontSize: '0.7rem', color: 'hsl(var(--accent-secondary))', fontWeight: 600 }}>
                  <User size={12} />
                  <span>Draft Message Body</span>
                </div>
                <p style={{ fontSize: '0.825rem', color: 'hsl(var(--text-primary))', margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'var(--font-sans)', lineHeight: 1.4 }}>
                  {activeText}
                </p>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem', fontSize: '0.65rem', color: 'hsl(var(--text-muted))' }}>
                  Character Count: {activeText.length} {activeText.length > 300 && linkedinTab === 'invite' ? ' (Warning: Over 300)' : ''}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '0.6rem 1.25rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', borderTop: '1px solid var(--border-glass)' }}>
              <button 
                type="button" 
                className="btn btn-secondary" 
                style={{ padding: '0.4rem 0.85rem', fontSize: '0.75rem', gap: '0.3rem' }}
                onClick={() => handleCopyText(activeText, linkedinTab)}
              >
                {copiedSectionText === linkedinTab ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedSectionText === linkedinTab ? 'Copied!' : 'Copy Message'}</span>
              </button>
            </div>
          </div>

        </div>
      );
    }

    // ----------------------------------------
    // RENDER: Email Composer (CL, Negotiation, Rejection)
    // ----------------------------------------
    if (isEmailTemplate) {
      // Parse subject line
      const subjectMatch = mainContent.match(/Subject:\s*([^\n]+)/i);
      const subject = subjectMatch ? subjectMatch[1].trim() : `${featureId === 'cover-letter-generator' ? 'Application Cover Letter' : 'Salary Negotiation Details'}`;
      
      let letterBody = mainContent;
      if (subjectMatch) {
        letterBody = letterBody.replace(/Subject:\s*[^\n]+/i, '').trim();
      }
      
      // Clean up headers like PARAGRAPH tags
      letterBody = letterBody
        .replace(/PARAGRAPH \d+ — THE HOOK/gi, '')
        .replace(/PARAGRAPH \d+ — THE PROOF/gi, '')
        .replace(/PARAGRAPH \d+ — THE FIT/gi, '')
        .replace(/CLOSING — THE CTA/gi, '')
        .replace(/Dear \[Hiring Manager Name\],/gi, 'Dear Hiring Manager,')
        .trim();

      const downloadFilename = `${featureId}-outreach.txt`;

      return (
        <div className="visual-dashboard animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* Email UI container */}
          <div className="glass-panel" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            
            {/* Header controls bar */}
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '0.65rem 1rem', borderBottom: '1px solid var(--border-glass)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }}></span>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }}></span>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }}></span>
              </div>
              <span style={{ fontSize: '0.7rem', color: 'hsl(var(--text-muted))', fontFamily: 'var(--font-mono)' }}>Email Draft Composer</span>
            </div>

            {/* Email Metadata */}
            <div style={{ background: 'rgba(0,0,0,0.1)', padding: '0.75rem 1.25rem', borderBottom: '1px solid var(--border-glass)', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ width: '60px', color: 'hsl(var(--text-muted))' }}>Subject:</span>
                <span style={{ color: 'hsl(var(--text-primary))', fontWeight: 600 }}>{subject}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '0.4rem' }}>
                <span style={{ width: '60px', color: 'hsl(var(--text-muted))' }}>To:</span>
                <span style={{ color: 'hsl(var(--text-secondary))' }}>Recruiter / Hiring Team</span>
              </div>
            </div>

            {/* Email Body Area styled as clean document paper */}
            <div style={{ padding: '2rem 1.5rem', background: '#ffffff', minHeight: '320px' }}>
              <div style={{ color: '#2d3748', fontSize: '0.85rem', fontFamily: 'var(--font-sans)', lineHeight: 1.6, whiteSpace: 'pre-wrap', maxWidth: '650px', margin: '0 auto' }}>
                {letterBody}
              </div>
            </div>

            {/* Bottom Actions Footer */}
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '0.65rem 1.25rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', borderTop: '1px solid var(--border-glass)' }}>
              <button 
                type="button" 
                className="btn btn-secondary" 
                style={{ padding: '0.45rem 1rem', fontSize: '0.75rem', gap: '0.3rem' }}
                onClick={() => handleDownload(downloadFilename, `Subject: ${subject}\n\n${letterBody}`)}
              >
                <Download size={14} />
                <span>Export File</span>
              </button>
              <button 
                type="button" 
                className="btn btn-primary" 
                style={{ padding: '0.45rem 1.25rem', fontSize: '0.75rem', gap: '0.3rem' }}
                onClick={() => handleCopyText(`Subject: ${subject}\n\n${letterBody}`, 'email-copy')}
              >
                {copiedSectionText === 'email-copy' ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedSectionText === 'email-copy' ? 'Copied!' : 'Copy Email'}</span>
              </button>
            </div>
          </div>

        </div>
      );
    }

    // ----------------------------------------
    // RENDER: Interview Prep Kit
    // ----------------------------------------
    if (featureId === 'interview-prep-kit') {
      const data = parsePrepKit(mainContent);
      if (!data) return null;

      return (
        <div className="visual-dashboard animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Prep Tab Headers */}
          <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '0.25rem', borderRadius: '8px' }}>
            {[
              { id: 'behavioral', label: 'STAR Behavioral' },
              { id: 'technical', label: 'Technical Depth' },
              { id: 'culture', label: 'Culture & Questions' },
              { id: 'checklist', label: 'Prep Checklist' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setPrepKitTab(tab.id as any)}
                style={{
                  flex: 1,
                  padding: '0.55rem 0.35rem',
                  borderRadius: '6px',
                  background: prepKitTab === tab.id ? 'hsl(var(--accent-secondary))' : 'none',
                  color: prepKitTab === tab.id ? '#000' : 'hsl(var(--text-secondary))',
                  border: 'none',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)',
                  textAlign: 'center'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Prep Kit Container */}
          <div className="glass-panel" style={{ padding: '1.25rem', minHeight: '260px' }}>
            
            {/* Behavioral Questions */}
            {prepKitTab === 'behavioral' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--accent-secondary))', fontWeight: 700, display: 'block', marginBottom: '0.2rem' }}>
                  Behavioral Interview blue-prints (STAR Method)
                </span>
                
                {data.behavioral.map((q, idx) => {
                  const qKey = `b-q-${idx}`;
                  const isOpen = expandedPrepQuestion === qKey;
                  return (
                    <div key={idx} style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--border-glass)', borderRadius: '8px', overflow: 'hidden' }}>
                      <div 
                        onClick={() => setExpandedPrepQuestion(isOpen ? null : qKey)}
                        style={{ padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', background: 'rgba(255,255,255,0.01)' }}
                      >
                        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'hsl(var(--text-primary))' }}>Q{idx+1}: {q.q}</span>
                        {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </div>
                      
                      {isOpen && (
                        <div style={{ padding: '1rem', borderTop: '1px solid var(--border-glass)', display: 'flex', flexDirection: 'column', gap: '0.65rem', background: 'rgba(0,0,0,0.1)' }}>
                          
                          {/* STAR outline columns */}
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.5rem' }}>
                            {[
                              { label: 'Situation (S)', content: q.s },
                              { label: 'Task (T)', content: q.t },
                              { label: 'Actions (A)', content: q.a },
                              { label: 'Result (R)', content: q.r }
                            ].map((step, i) => (
                              <div key={i} style={{ background: 'rgba(255,255,255,0.02)', padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--border-glass)' }}>
                                <strong style={{ fontSize: '0.65rem', display: 'block', color: 'hsl(var(--accent-secondary))', marginBottom: '0.15rem' }}>{step.label}</strong>
                                <p style={{ fontSize: '0.7rem', color: 'hsl(var(--text-secondary))', margin: 0, lineHeight: '1.3' }}>{step.content}</p>
                              </div>
                            ))}
                          </div>
                          
                          {q.avoid && (
                            <div style={{ display: 'flex', gap: '0.4rem', background: 'rgba(255, 100, 100, 0.04)', padding: '0.5rem', borderRadius: '4px', border: '1px solid rgba(255, 100, 100, 0.1)' }}>
                              <AlertCircle size={14} style={{ color: 'hsl(var(--color-error))', flexShrink: 0 }} />
                              <span style={{ fontSize: '0.7rem', color: 'hsl(var(--text-secondary))' }}>
                                <strong>Common Pitfall to Avoid:</strong> {q.avoid}
                              </span>
                            </div>
                          )}

                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Technical Questions */}
            {prepKitTab === 'technical' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--accent-primary))', fontWeight: 700, display: 'block', marginBottom: '0.2rem' }}>
                  Technical Architecture & Code Concepts
                </span>

                {data.technical.map((q, idx) => {
                  const qKey = `t-q-${idx}`;
                  const isOpen = expandedPrepQuestion === qKey;
                  return (
                    <div key={idx} style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--border-glass)', borderRadius: '8px', overflow: 'hidden' }}>
                      <div 
                        onClick={() => setExpandedPrepQuestion(isOpen ? null : qKey)}
                        style={{ padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', background: 'rgba(255,255,255,0.01)' }}
                      >
                        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'hsl(var(--text-primary))' }}>Q{idx+1}: {q.q}</span>
                        {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </div>

                      {isOpen && (
                        <div style={{ padding: '1rem', borderTop: '1px solid var(--border-glass)', display: 'flex', flexDirection: 'column', gap: '0.6rem', background: 'rgba(0,0,0,0.1)' }}>
                          <div>
                            <strong style={{ fontSize: '0.65rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase' }}>What to Demonstrate:</strong>
                            <p style={{ fontSize: '0.75rem', color: 'hsl(var(--text-secondary))', margin: 0, marginTop: '0.15rem' }}>{q.demonstrate}</p>
                          </div>
                          
                          <div style={{ borderLeft: '2px solid hsl(var(--color-success))', paddingLeft: '0.5rem', background: 'rgba(0,255,0,0.01)' }}>
                            <strong style={{ fontSize: '0.65rem', color: 'hsl(var(--color-success))', textTransform: 'uppercase' }}>Depth Signal (Stand Out):</strong>
                            <p style={{ fontSize: '0.75rem', color: 'hsl(var(--text-primary))', margin: 0, marginTop: '0.15rem' }}>{q.signal}</p>
                          </div>

                          {q.avoid && (
                            <div style={{ display: 'flex', gap: '0.4rem', background: 'rgba(255,100,100,0.04)', padding: '0.5rem', borderRadius: '4px' }}>
                              <AlertCircle size={14} style={{ color: 'hsl(var(--color-error))' }} />
                              <span style={{ fontSize: '0.7rem', color: 'hsl(var(--text-secondary))' }}>
                                <strong>Common Pitfall:</strong> {q.avoid}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Culture & Ask Back */}
            {prepKitTab === 'culture' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                
                {/* Culture Qs */}
                {data.culture.length > 0 && (
                  <div>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--accent-accent))', fontWeight: 700, display: 'block', marginBottom: '0.5rem' }}>
                      Cultural & Value Fit Alignment
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {data.culture.map((q, idx) => (
                        <div key={idx} style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--border-glass)', borderRadius: '6px', padding: '0.75rem' }}>
                          <span style={{ fontSize: '0.775rem', fontWeight: 600, display: 'block', color: 'hsl(var(--text-primary))' }}>Q: {q.q}</span>
                          <span style={{ fontSize: '0.65rem', color: 'hsl(var(--text-muted))', display: 'block', marginTop: '0.15rem' }}>
                            Underlying Intent: {q.realAsk}
                          </span>
                          <p style={{ fontSize: '0.75rem', color: 'hsl(var(--text-secondary))', margin: 0, marginTop: '0.3rem', lineHeight: 1.4 }}>
                            {q.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Ask Back Qs */}
                <div>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--accent-secondary))', fontWeight: 700, display: 'block', marginBottom: '0.5rem' }}>
                    Strategic Questions to Ask the Interviewer
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {data.askBack.map((item, idx) => (
                      <div key={idx} style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--border-glass)', borderRadius: '6px', padding: '0.75rem' }}>
                        <p style={{ fontSize: '0.775rem', color: 'hsl(var(--text-primary))', fontWeight: 500, margin: 0, fontStyle: 'italic' }}>
                          "{item.q}"
                        </p>
                        <span style={{ fontSize: '0.65rem', color: 'hsl(var(--accent-secondary))', display: 'block', marginTop: '0.2rem' }}>
                          Why this question works: {item.why}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Prep Checklist */}
            {prepKitTab === 'checklist' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                
                {/* Night Before */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--accent-primary))', fontWeight: 700, display: 'block', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.25rem' }}>
                    Night Before Checklist
                  </span>
                  {data.checklist.night.map((item, idx) => {
                    const key = `check-n-${idx}`;
                    const isChecked = !!checkedFixes[key];
                    return (
                      <div 
                        key={idx}
                        onClick={() => setCheckedFixes(prev => ({ ...prev, [key]: !prev[key] }))}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.01)', padding: '0.4rem 0.5rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem' }}
                      >
                        <input type="checkbox" checked={isChecked} readOnly style={{ accentColor: 'hsl(var(--accent-primary))' }} />
                        <span style={{ color: isChecked ? 'hsl(var(--text-muted))' : 'hsl(var(--text-secondary))', textDecoration: isChecked ? 'line-through' : 'none' }}>
                          {item}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Morning Of */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--accent-secondary))', fontWeight: 700, display: 'block', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.25rem' }}>
                    Morning Of Checklist
                  </span>
                  {data.checklist.morning.map((item, idx) => {
                    const key = `check-m-${idx}`;
                    const isChecked = !!checkedFixes[key];
                    return (
                      <div 
                        key={idx}
                        onClick={() => setCheckedFixes(prev => ({ ...prev, [key]: !prev[key] }))}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.01)', padding: '0.4rem 0.5rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem' }}
                      >
                        <input type="checkbox" checked={isChecked} readOnly style={{ accentColor: 'hsl(var(--accent-secondary))' }} />
                        <span style={{ color: isChecked ? 'hsl(var(--text-muted))' : 'hsl(var(--text-secondary))', textDecoration: isChecked ? 'line-through' : 'none' }}>
                          {item}
                        </span>
                      </div>
                    );
                  })}
                </div>

              </div>
            )}

          </div>

        </div>
      );
    }

    // ----------------------------------------
    // RENDER: 30-Day Job Search Plan
    // ----------------------------------------
    if (featureId === '30-day-job-search-plan') {
      const data = parseSearchPlan(mainContent);
      if (!data) return null;

      const weeksArr = [
        { id: 'week1', name: 'Week 1', key: 'week1foundations' },
        { id: 'week2', name: 'Week 2', key: 'week2outreach' },
        { id: 'week3', name: 'Week 3', key: 'week3applications' },
        { id: 'week4', name: 'Week 4', key: 'week4follow-ups&interviews' }
      ];

      const activeWeekKey = weeksArr.find(w => w.id === searchPlanTab)?.key || 'week1foundations';
      const activeWeek = data.weeks[activeWeekKey];

      return (
        <div className="visual-dashboard animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Calendar Planner Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '0.25rem', borderRadius: '8px', overflowX: 'auto' }}>
            {weeksArr.map(w => (
              <button
                key={w.id}
                onClick={() => setSearchPlanTab(w.id as any)}
                style={{
                  flex: 1,
                  padding: '0.55rem 0.35rem',
                  borderRadius: '6px',
                  background: searchPlanTab === w.id ? 'hsl(var(--accent-primary))' : 'none',
                  color: searchPlanTab === w.id ? '#fff' : 'hsl(var(--text-secondary))',
                  border: 'none',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  minWidth: '70px',
                  transition: 'var(--transition-fast)'
                }}
              >
                {w.name}
              </button>
            ))}
            <button
              onClick={() => setSearchPlanTab('tracker')}
              style={{
                padding: '0.55rem 0.75rem',
                borderRadius: '6px',
                background: searchPlanTab === 'tracker' ? 'hsl(var(--accent-secondary))' : 'none',
                color: searchPlanTab === 'tracker' ? '#000' : 'hsl(var(--text-secondary))',
                border: 'none',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'var(--transition-fast)'
              }}
            >
              Mock Tracker
            </button>
            <button
              onClick={() => setSearchPlanTab('pivot')}
              style={{
                padding: '0.55rem 0.75rem',
                borderRadius: '6px',
                background: searchPlanTab === 'pivot' ? 'hsl(var(--accent-accent))' : 'none',
                color: searchPlanTab === 'pivot' ? '#fff' : 'hsl(var(--text-secondary))',
                border: 'none',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'var(--transition-fast)'
              }}
            >
              Pivot Guide
            </button>
          </div>

          {/* Active Panel Content */}
          <div className="glass-panel" style={{ padding: '1.25rem', minHeight: '260px' }}>
            
            {/* Weekly calendar schedule */}
            {searchPlanTab.startsWith('week') && activeWeek && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                
                {/* Header */}
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '0.75rem', borderRadius: '6px', borderLeft: '4px solid hsl(var(--accent-primary))' }}>
                  <span style={{ fontSize: '0.7rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase', letterSpacing: '1px' }}>Weekly Focus Goal</span>
                  <h4 style={{ fontSize: '0.9rem', margin: 0, color: 'hsl(var(--text-primary))', marginTop: '0.15rem' }}>{activeWeek.goal}</h4>
                </div>

                {/* Main Action list */}
                <div>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--text-muted))', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
                    Daily Action Schedule (Checklist)
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {activeWeek.actions.map((act, idx) => {
                      const key = `search-act-${searchPlanTab}-${idx}`;
                      const isChecked = !!checkedFixes[key];
                      return (
                        <div 
                          key={idx}
                          onClick={() => setCheckedFixes(prev => ({ ...prev, [key]: !prev[key] }))}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem',
                            background: isChecked ? 'rgba(142,228,142,0.02)' : 'rgba(0,0,0,0.1)',
                            borderRadius: '4px',
                            border: '1px solid var(--border-glass)',
                            cursor: 'pointer',
                            fontSize: '0.775rem'
                          }}
                        >
                          <input type="checkbox" checked={isChecked} readOnly style={{ accentColor: 'hsl(var(--accent-primary))' }} />
                          <span style={{ color: isChecked ? 'hsl(var(--text-muted))' : 'hsl(var(--text-secondary))', textDecoration: isChecked ? 'line-through' : 'none' }}>
                            {act}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Sub Metadata footer */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.5rem', borderTop: '1px dashed var(--border-glass)', paddingTop: '0.75rem', marginTop: '0.25rem' }}>
                  <div>
                    <span style={{ fontSize: '0.65rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase' }}>Daily Outreach Target</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', color: 'hsl(var(--accent-secondary))' }}>{activeWeek.outreach}</span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.65rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase' }}>Method to Track</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', color: 'hsl(var(--text-primary))' }}>{activeWeek.method}</span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.65rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase' }}>Weekly Burnout Tip</span>
                    <span style={{ fontSize: '0.8rem', display: 'block', color: 'hsl(var(--color-warning))' }}>{activeWeek.energyTip}</span>
                  </div>
                </div>

              </div>
            )}

            {/* Notion-style Job Application Tracker Table */}
            {searchPlanTab === 'tracker' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--text-muted))', fontWeight: 700, display: 'block', marginBottom: '0.25rem' }}>
                  Mock Notion Job Application Board
                </span>
                <div style={{ overflowX: 'auto', width: '100%' }}>
                  <table style={{ minWidth: '500px', fontSize: '0.75rem' }}>
                    <thead>
                      <tr>
                        <th>Company</th>
                        <th>Role</th>
                        <th>Applied Date</th>
                        <th>Status</th>
                        <th>Follow-up</th>
                        <th>Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.tracker.length === 0 ? (
                        <tr>
                          <td>CloudScale Technologies</td>
                          <td>Senior Backend Engineer</td>
                          <td>Today</td>
                          <td><span style={{ padding: '0.15rem 0.35rem', background: 'rgba(255,165,0,0.15)', color: 'orange', borderRadius: '4px' }}>Planned</span></td>
                          <td>Next Week</td>
                          <td>Targeted profile</td>
                        </tr>
                      ) : (
                        data.tracker.map((row, idx) => (
                          <tr key={idx}>
                            {row.map((cell, i) => (
                              <td key={i}>
                                {i === 3 ? (
                                  <span style={{ padding: '0.15rem 0.35rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', color: 'hsl(var(--accent-secondary))' }}>{cell}</span>
                                ) : cell}
                              </td>
                            ))}
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Pivot Evaluation Guidelines */}
            {searchPlanTab === 'pivot' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                
                <div>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--color-success))', fontWeight: 700, display: 'block', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>
                    Signs You're On Track
                  </span>
                  <ul style={{ paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.775rem', color: 'hsl(var(--text-secondary))' }}>
                    {data.onTrack.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--color-error))', fontWeight: 700, display: 'block', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>
                    Signs You Need to Pivot
                  </span>
                  <ul style={{ paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.775rem', color: 'hsl(var(--text-secondary))' }}>
                    {data.pivot.map((item, idx) => (
                      <li key={idx} style={{ color: 'hsl(var(--text-primary))' }}>{item}</li>
                    ))}
                  </ul>
                </div>

              </div>
            )}

          </div>

        </div>
      );
    }

    // ----------------------------------------
    // RENDER: Builder From Scratch (Resume + CL)
    // ----------------------------------------
    if (featureId === 'resume-cover-letter-builder-from-scratch') {
      const data = parseBuilder(mainContent);
      if (!data) return null;

      return (
        <div className="visual-dashboard animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Builder Selection tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '0.25rem', borderRadius: '8px' }}>
            {[
              { id: 'resume', label: '1. Generated Resume' },
              { id: 'letter', label: '2. Tailored Cover Letter' },
              { id: 'checklist', label: 'ATS Checklist' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setBuilderTab(tab.id as any)}
                style={{
                  flex: 1,
                  padding: '0.55rem 0.35rem',
                  borderRadius: '6px',
                  background: builderTab === tab.id ? 'hsl(var(--accent-primary))' : 'none',
                  color: builderTab === tab.id ? '#fff' : 'hsl(var(--text-secondary))',
                  border: 'none',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Builder Output View */}
          <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
            
            {/* Tab Resume */}
            {builderTab === 'resume' && (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '0.5rem 1.25rem', borderBottom: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.01)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Formatted Plaintext Resume Blueprint</span>
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    style={{ padding: '0.3rem 0.6rem', fontSize: '0.7rem' }}
                    onClick={() => handleCopyText(data.resume, 'resume-copy')}
                  >
                    {copiedSectionText === 'resume-copy' ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedSectionText === 'resume-copy' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div style={{ padding: '2rem 1.5rem', background: '#fff', minHeight: '300px' }}>
                  <div style={{ color: '#2d3748', fontSize: '0.825rem', fontFamily: 'var(--font-sans)', lineHeight: 1.5, whiteSpace: 'pre-wrap', maxWidth: '650px', margin: '0 auto' }}>
                    {data.resume}
                  </div>
                </div>
              </div>
            )}

            {/* Tab Letter */}
            {builderTab === 'letter' && (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '0.5rem 1.25rem', borderBottom: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.01)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Tailored Cover Letter Draft</span>
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    style={{ padding: '0.3rem 0.6rem', fontSize: '0.7rem' }}
                    onClick={() => handleCopyText(data.letter, 'letter-copy')}
                  >
                    {copiedSectionText === 'letter-copy' ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedSectionText === 'letter-copy' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div style={{ padding: '2rem 1.5rem', background: '#fff', minHeight: '300px' }}>
                  <div style={{ color: '#2d3748', fontSize: '0.825rem', fontFamily: 'var(--font-sans)', lineHeight: 1.5, whiteSpace: 'pre-wrap', maxWidth: '650px', margin: '0 auto' }}>
                    {data.letter
                      .replace(/PARAGRAPH \d+ — THE HOOK/gi, '')
                      .replace(/PARAGRAPH \d+ — THE PROOF/gi, '')
                      .replace(/PARAGRAPH \d+ — THE FIT/gi, '')
                      .replace(/CLOSING — THE CTA/gi, '')}
                  </div>
                </div>
              </div>
            )}

            {/* Tab Checklist */}
            {builderTab === 'checklist' && (
              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--accent-secondary))', fontWeight: 700, display: 'block', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.3rem' }}>
                  ATS Optimisation Checklist
                </span>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {(data.checklist.length > 0 ? data.checklist : [
                    'Standard section headers used',
                    'No tables or columns',
                    'Keywords from JD embedded naturally',
                    'Dates in consistent format',
                    'Contact info in body (not header/footer)',
                    'No special characters or Unicode bullets',
                    'File saved as .docx or .pdf'
                  ]).map((item, idx) => {
                    const key = `check-b-${idx}`;
                    const isChecked = !!checkedFixes[key];
                    return (
                      <div 
                        key={idx}
                        onClick={() => setCheckedFixes(prev => ({ ...prev, [key]: !prev[key] }))}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.775rem', background: 'rgba(255,255,255,0.01)' }}
                      >
                        <input type="checkbox" checked={isChecked} readOnly style={{ accentColor: 'hsl(var(--accent-secondary))' }} />
                        <span style={{ color: isChecked ? 'hsl(var(--text-muted))' : 'hsl(var(--text-secondary))', textDecoration: isChecked ? 'line-through' : 'none' }}>
                          {item}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

        </div>
      );
    }

    return null;
  };

  // Check if we can parse the visual dashboard successfully
  const parsedDashboard = renderVisualDashboard();

  // Renders the standard parsed markdown content if parsing fails or for other features
  const renderMarkdownContent = (text: string) => {
    const lines = text.split('\n');
    const elements: React.ReactNode[] = [];
    let listItems: React.ReactNode[] = [];
    let tableHeaders: string[] = [];
    let tableRows: string[][] = [];

    const flushList = (key: string | number) => {
      if (listItems.length > 0) {
        elements.push(<ul key={`list-${key}`}>{...listItems}</ul>);
        listItems = [];
      }
    };

    const flushTable = (key: string | number) => {
      if (tableRows.length > 0 || tableHeaders.length > 0) {
        elements.push(
          <div key={`table-${key}`} style={{ overflowX: 'auto', width: '100%' }}>
            <table>
              {tableHeaders.length > 0 && (
                <thead>
                  <tr>
                    {tableHeaders.map((h, i) => <th key={i}>{h}</th>)}
                  </tr>
                </thead>
              )}
              <tbody>
                {tableRows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableHeaders = [];
        tableRows = [];
      }
    };

    for (let i = 0; i < lines.length; i++) {
      let line = lines[i].trim();
      if (!line) {
        flushList(i);
        flushTable(i);
        continue;
      }

      // Check table row
      if (line.startsWith('|')) {
        flushList(i);
        const cells = line.split('|').map(c => c.trim()).filter((_, index, arr) => index > 0 && index < arr.length - 1);
        
        // Skip separator line | :--- | :--- |
        if (cells.every(c => /^:?-+:?$/.test(c))) {
          continue;
        }

        if (tableHeaders.length === 0 && tableRows.length === 0) {
          tableHeaders = cells;
        } else {
          tableRows.push(cells);
        }
        continue;
      } else {
        flushTable(i);
      }

      // Headings
      if (line.startsWith('# ')) {
        flushList(i);
        elements.push(<h2 key={i} style={{ fontSize: '1.45rem', marginTop: '1.5rem', color: 'hsl(var(--accent-secondary))' }}>{line.replace('# ', '')}</h2>);
      } else if (line.startsWith('## ')) {
        flushList(i);
        elements.push(<h3 key={i} style={{ fontSize: '1.2rem', marginTop: '1.25rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.25rem' }}>{line.replace('## ', '')}</h3>);
      } else if (line.startsWith('### ')) {
        flushList(i);
        elements.push(<h4 key={i} style={{ fontSize: '1.05rem', marginTop: '1rem', color: 'hsl(var(--accent-primary))' }}>{line.replace('### ', '')}</h4>);
      } else if (line.startsWith('#### ')) {
        flushList(i);
        elements.push(<h5 key={i} style={{ fontSize: '0.95rem', marginTop: '0.75rem', fontWeight: 'bold' }}>{line.replace('#### ', '')}</h5>);
      }
      // List items
      else if (line.startsWith('- ') || line.startsWith('* ') || line.startsWith('→ ')) {
        let content = line.replace(/^[-*→]\s+/, '');
        
        // Format bold tags: **text**
        const formattedParts: React.ReactNode[] = [];
        let boldMatches = content.split('**');
        for (let idx = 0; idx < boldMatches.length; idx++) {
          if (idx % 2 === 1) {
            formattedParts.push(<strong key={idx}>{boldMatches[idx]}</strong>);
          } else {
            formattedParts.push(boldMatches[idx]);
          }
        }

        listItems.push(<li key={`li-${i}`}>{formattedParts.length > 0 ? formattedParts : content}</li>);
      } 
      // Section dividers
      else if (line.startsWith('---')) {
        flushList(i);
        elements.push(<hr key={i} style={{ border: 'none', borderBottom: '1px solid var(--border-glass)', margin: '1.5rem 0' }} />);
      }
      // Check blockquotes
      else if (line.startsWith('> ')) {
        flushList(i);
        elements.push(<blockquote key={i}>{line.replace('> ', '')}</blockquote>);
      }
      // Standard Paragraph
      else {
        flushList(i);
        
        // Format inline bolding: **text**
        const formattedParts: React.ReactNode[] = [];
        let boldMatches = line.split('**');
        for (let idx = 0; idx < boldMatches.length; idx++) {
          if (idx % 2 === 1) {
            formattedParts.push(<strong key={idx}>{boldMatches[idx]}</strong>);
          } else {
            formattedParts.push(boldMatches[idx]);
          }
        }

        elements.push(<p key={i} style={{ margin: '0.5rem 0' }}>{formattedParts.length > 0 ? formattedParts : line}</p>);
      }
    }

    // Final clean ups
    flushList('final');
    flushTable('final');

    return elements;
  };

  return (
    <div className="glass-panel results-panel animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="panel-header" style={{ marginBottom: 0 }}>
        <h2>
          <Zap size={18} style={{ color: 'hsl(var(--accent-secondary))' }} />
          <span>Analysis Results</span>
        </h2>
        <div className="results-header-actions">
          <button className="btn btn-secondary" onClick={() => handleDownload(`${featureId}-analysis.md`, output)} title="Download Markdown">
            <Download size={14} />
            <span style={{ display: 'inline' }}>Export</span>
          </button>
          <button className="btn btn-primary" onClick={handleCopyAll} title="Copy results text">
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Copied' : 'Copy All'}</span>
          </button>
        </div>
      </div>

      {/* Render the Visual dashboard if parsed successfully; otherwise fall back to clean Markdown */}
      {parsedDashboard ? (
        parsedDashboard
      ) : (
        <div className="markdown-rendered-view animate-slide-up">
          {renderMarkdownContent(mainContent)}
        </div>
      )}

      {/* Quick Win Core Rule Banner */}
      {quickWin && (
        <div className="quick-win-banner animate-slide-up">
          <div className="quick-win-icon-wrapper">
            <Zap size={18} />
          </div>
          <div className="quick-win-content">
            <span className="quick-win-title">⚡ Quick Win (24H Action)</span>
            <span className="quick-win-text">{quickWin}</span>
          </div>
        </div>
      )}
    </div>
  );
};
