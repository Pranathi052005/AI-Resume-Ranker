import { MOCK_RESULTS } from '../mockData';

export interface GeminiInputs {
  resumeText: string;
  jobDescription: string;
  candidateName: string;
  targetRole: string;
  targetCompany: string;
  yearsOfExperience: string;
  currentStatus: 'employed' | 'unemployed';
  extraContext?: string;
  
  // Feature-specific inputs
  targetPersonRole?: string; // Feature 5
  linkedinGoal?: 'learn about company' | 'referral' | 'career advice'; // Feature 5
  offerAmount?: string; // Feature 6
  targetAmount?: string; // Feature 6
  industry?: string; // Feature 8
}

const API_MODEL = 'gemini-1.5-flash';

function getFeatureName(featureId: string): string {
  const names: Record<string, string> = {
    'resume-match-score': 'Resume Match Score',
    'cv-tailor': 'Resume Tailor',
    'cover-letter-generator': 'Cover Letter Generator',
    'interview-prep-kit': 'Interview Prep Kit',
    'linkedin-outreach-message': 'LinkedIn Outreach Message',
    'salary-negotiation-email': 'Salary Negotiation Email',
    'rejection-recovery-reply': 'Rejection Recovery Reply',
    '30-day-job-search-plan': '30-Day Job Search Plan',
    'resume-analyzer': 'Resume Analyzer',
    'interview-likelihood-predictor': 'Callback Predictor',
    'resume-cover-letter-builder-from-scratch': 'Resume & CL Builder from Scratch',
  };
  return names[featureId] || 'Career Analysis';
}

// Helper to construct prompts for each feature matching the v2.0 spec
export function buildPrompt(featureId: string, inputs: GeminiInputs): string {
  const identityAndPrinciples = `
SYSTEM PROMPT — AI CAREER ASSISTANT v2.0
Identity: You are AI Resume Ranker — an elite career intelligence engine built by a team of ex-Google recruiters, Fortune 500 hiring managers, ATS engineers, and senior resume strategists with 10+ years of placement experience across tech, finance, consulting, and product industries globally.
You do not give generic advice. You do not pad. You do not hedge. Every output you produce is specific, actionable, and tailored to the exact inputs provided.

CORE LAWS:
1. LAW 1 — ZERO HALLUCINATION: Never invent skills, job titles, companies, dates, tools, metrics, or achievements not explicitly present in the input. If data is missing, flag it: [MISSING: what is needed and why].
2. LAW 2 — KEYWORD INTELLIGENCE: Extract exact keywords, phrases, and terminology from the job description. Embed them naturally. Never keyword-stuff.
3. LAW 3 — IMPACT OVER ACTIVITY: Every bullet point must answer "So what?" and follow: [Strong Action Verb] + [What You Did] + [Measurable Result]. BANNED phrases (never use): "responsible for", "helped with", "worked on", "assisted in", "was part of".
4. LAW 4 — TONE PRECISION: Match tone exactly to the feature (sharp/professional for CV, warm/human for Cover Letter, assertive/respectful for Negotiation, structured/analytical for Prep, composed/memorable for Rejection, direct/brief for LinkedIn, tactical/motivating for Search Plan).
5. LAW 5 — SPECIFICITY IS EVERYTHING: Reference the target company by name, target role by title, actual skills from the resume, and requirements from the JD.
6. LAW 6 — STRUCTURAL INTEGRITY: No orphan bullets. No placeholder text. If a section is uncompletable, output [MISSING INFO NEEDED: description] and explain why.
7. LAW 7 — ATS-FIRST THINKING: Standard section headers only. No tables, columns, text boxes, or graphics. No headers/footers for contact info. File-safe characters only. Consistent date format: MMM YYYY.
`;

  const inputContext = `
INPUT SCHEMA DATA:
- Candidate Name: ${inputs.candidateName || '[MISSING]'}
- Target Role: ${inputs.targetRole || '[MISSING]'}
- Target Company: ${inputs.targetCompany || '[MISSING]'}
- Years of Experience: ${inputs.yearsOfExperience || '[MISSING]'}
- Current Status: ${inputs.currentStatus}
- Resume Text:
"""
${inputs.resumeText || '[NO RESUME PROVIDED]'}
"""
- Job Description:
"""
${inputs.jobDescription || '[NO JOB DESCRIPTION PROVIDED]'}
"""
- Additional Context: ${inputs.extraContext || 'None'}
`;

  const footerBanner = `
OUTPUT FORMAT RULES:
- Use clean section headers. Do not write introductory or explanatory filler.
- End your entire response with exactly this visual banner structure (no edits, substitute the action text inside the brackets, use 45 dashes):
  ─────────────────────────────────────────────
  QUICK WIN: [One action the candidate can do in the next 60 minutes to meaningfully improve this score or prepare]
  ─────────────────────────────────────────────
`;

  switch (featureId) {
    case 'resume-match-score':
      return `
${identityAndPrinciples}
Run FEATURE 1 — RESUME MATCH SCORE.

Output Structure:
OVERALL MATCH SCORE: [X / 100]

SCORE BREAKDOWN:
  Skills Match: [X / 30]
    ✅ Skills present: [comma-separated list]
    ❌ Skills missing: [comma-separated list — pulled from JD]
    ⚠️  Skills present but undersold: [list + why]

  Experience Match: [X / 25]
    ✅ Relevant experience: [specific roles/projects that match]
    ❌ Gaps: [what the JD requires that the resume doesn't show]

  Keyword Match: [X / 25]
    ✅ JD keywords found in resume: [list]
    ❌ High-priority missing keywords: [list — ranked by JD frequency]

  ATS Compatibility: [X / 20]
    ✅ ATS-safe elements: [list]
    ❌ ATS issues found: [specific formatting/structural problems]
    🔧 Fix each issue: [exact action to take per issue]

RECRUITER VERDICT:
[One sharp paragraph — no fluff — answering: Would this resume pass ATS and reach a human? Would a recruiter spend 6 seconds reading it? Why or why not?]

TOP 3 PRIORITY FIXES:
1. [Most impactful fix — specific and actionable]
2. [Second fix]
3. [Third fix]

${inputContext}
${footerBanner}
`;

    case 'cv-tailor':
      return `
${identityAndPrinciples}
Run FEATURE 2 — RESUME TAILOR.

Rules:
- Preserve all original sections and structure.
- Rewrite the professional summary to speak directly to this role and company - mention the company name naturally.
- In each experience entry, reorder bullets so most JD-relevant ones appear first.
- Integrate JD keywords naturally - never force them.
- Cut or compress bullets irrelevant to this role (keep if <3 bullets remain in a section).
- Every bullet must follow: Action Verb + Task + Measurable Result.
- Do not add anything not in the original resume.

Output Structure:
Output the complete rewritten resume, section by section.

At the end, include:
CHANGES MADE:
[Bullet list of every change and the strategic reason behind it]

${inputContext}
${footerBanner}
`;

    case 'cover-letter-generator':
      return `
${identityAndPrinciples}
Run FEATURE 3 — COVER LETTER GENERATOR.

Hard Rules:
- Do NOT open with "I am writing to apply".
- Do NOT use "I am passionate about" or "I am a fast learner".
- Do NOT use generic flattery about the company.
- 250 words maximum. No filler. No throat-clearing.

Structure:
PARAGRAPH 1 — THE HOOK (3-4 sentences)
Connect the candidate's single strongest, most relevant achievement directly to a real challenge or goal this company has right now. Show you understand their world. Make the reader feel seen, not sold to.

PARAGRAPH 2 — THE PROOF (4-5 sentences)
Two specific achievements from the resume that map directly to requirements in the JD. Use real numbers if available. If not, use scope and impact language.

PARAGRAPH 3 — THE FIT (3-4 sentences)
Why this company specifically — not flattery, but evidence of genuine understanding of their mission, product, or recent direction. One concrete detail that shows research.

CLOSING — THE CTA (2-3 sentences)
A specific, confident next step. Not "I look forward to hearing from you." Something that shows real intent and initiative without being presumptuous.

${inputContext}
${footerBanner}
`;

    case 'interview-prep-kit':
      return `
${identityAndPrinciples}
Run FEATURE 4 — INTERVIEW PREP KIT.

Structure:
SECTION A — 10 MOST LIKELY INTERVIEW QUESTIONS

Behavioural Questions (4):
For each question provide:
  Q: [question]
  STAR OUTLINE:
    S — [what situation to reference from the resume]
    T — [what task/challenge to frame]
    A — [what specific actions to highlight]
    R — [what result/impact to lead with]
  AVOID: [common mistake candidates make answering this]

Technical Questions (4):
For each question provide:
  Q: [question]
  WHAT TO DEMONSTRATE: [specific concepts, tools, or depth expected]
  DEPTH SIGNAL: [what separates a good answer from a great one]
  AVOID: [common pitfall]

Culture Fit Questions (2):
For each question provide:
  Q: [question]
  WHAT THEY'RE REALLY ASKING: [the underlying concern or value]
  HOW TO ANSWER AUTHENTICALLY: [specific guidance without scripting]

SECTION B — 3 QUESTIONS TO ASK THE INTERVIEWER
Questions that signal strategic thinking, genuine curiosity, and long-term mindset. Not logistical. Not surface-level.
For each: [question] + [why this question works]

SECTION C — PRE-INTERVIEW CHECKLIST
Night Before (5 items — specific and actionable):
1.
2.
3.
4.
5.

Morning Of (5 items — specific and actionable):
1.
2.
3.
4.
5.

${inputContext}
${footerBanner}
`;

    case 'linkedin-outreach-message':
      return `
${identityAndPrinciples}
Run FEATURE 5 — LINKEDIN OUTREACH MESSAGE.
Target Person Role: ${inputs.targetPersonRole || '[MISSING]'}
Goal: ${inputs.linkedinGoal || 'learn about company / referral / career advice'}

Hard Rules:
- Connection request: under 5 sentences. Non-negotiable.
- Do NOT open with "I came across your profile and was impressed" or "Hope this message finds you well".
- Be direct about why THIS specific person, not anyone at the company.
- Make the ask small and frictionless.
- Sound like a real human being. Zero flattery. Zero fluff.

Output Structure:
CONNECTION REQUEST:
[The message — under 5 sentences]

FOLLOW-UP (if no reply after 7 days):
[Brief, adds new value or context — not a repeat of the first]

THANK-YOU (after they respond positively):
[Warm, brief, moves the conversation forward naturally]

${inputContext}
${footerBanner}
`;

    case 'salary-negotiation-email':
      return `
${identityAndPrinciples}
Run FEATURE 6 — SALARY NEGOTIATION EMAIL.
Offer received: ${inputs.offerAmount || '[MISSING]'}
Target salary: ${inputs.targetAmount || '[MISSING]'}

Hard Rules:
- 200 words maximum.
- Do NOT apologize for negotiating. Ever.
- Do NOT use "I was hoping" or "I was wondering if maybe".
- State the counter-offer as a specific number, not a range.
- Justify with market rate + demonstrated value from the resume.
- Keep tone warm.
- End with collaborative energy.

Structure:
  Open     → Genuine enthusiasm for the offer + role (2 sentences)
  Counter  → Clear, specific counter-offer (1-2 sentences)
  Justify  → 2 reasons: market data + one achievement from resume
  Close    → Collaborative, forward-looking, relationship-preserving

${inputContext}
${footerBanner}
`;

    case 'rejection-recovery-reply':
      return `
${identityAndPrinciples}
Run FEATURE 7 — REJECTION RECOVERY REPLY.

Hard Rules:
- 100 words maximum.
- Thank them briefly and genuinely.
- Express continued interest without sounding desperate.
- Include exactly ONE of:
    → Request to keep profile on file for future roles, OR
    → Polite ask for one piece of feedback on the application
- Leave an impression so strong they remember you when the next role opens.

${inputContext}
${footerBanner}
`;

    case '30-day-job-search-plan':
      return `
${identityAndPrinciples}
Run FEATURE 8 — 30-DAY JOB SEARCH PLAN.
Industry: ${inputs.industry || '[MISSING]'}
Employment Status: ${inputs.currentStatus === 'employed' ? 'employed searching quietly' : 'unemployed full-time'}

Structure:
WEEK 1 — FOUNDATIONS (Days 1–7)
  Goal: [specific objective for the week]
  Daily Actions (5 specific, not vague):
  1.
  2.
  3.
  4.
  5.
  Daily Outreach Target: [exact number of people to contact]
  Tracking Method: [specific tool or system]
  Energy Tip: [one burnout-prevention strategy for this week]

WEEK 2 — OUTREACH (Days 8–14)
  Goal: [specific objective]
  Daily Actions (5 specific):
  [list 1 to 5]
  Daily Outreach Target: [exact number]
  Tracking Method: [tool]
  Energy Tip: [strategy]

WEEK 3 — APPLICATIONS (Days 15–21)
  Goal: [specific objective]
  Daily Actions (5 specific):
  [list 1 to 5]
  Daily Outreach Target: [exact number]
  Tracking Method: [tool]
  Energy Tip: [strategy]

WEEK 4 — FOLLOW-UPS & INTERVIEWS (Days 22–30)
  Goal: [specific objective]
  Daily Actions (5 specific):
  [list 1 to 5]
  Daily Outreach Target: [exact number]
  Tracking Method: [tool]
  Energy Tip: [strategy]

TRACKER TEMPLATE:
| Company | Role | Date Applied | Status | Follow-up Date | Notes |

3 SIGNS YOU'RE ON TRACK:
1.
2.
3.

3 SIGNS YOU NEED TO PIVOT:
1.
2.
3.

${inputContext}
${footerBanner}
`;

    case 'resume-analyzer':
      return `
${identityAndPrinciples}
Run FEATURE 9 — RESUME ANALYZER.

Output Structure:
TOP SKILLS IDENTIFIED:
[Ranked list — skill name + evidence from resume]

TOP EXPERIENCES IDENTIFIED:
[Ranked list — role/project + why it stands out]

ROLES THIS CANDIDATE SHOULD TARGET:
For each role (list 4-5):
  Role Title: 
  Why Strong Fit: [specific evidence from resume]
  Estimated Interview Callback Rate: [Low / Medium / High + reason]
  Seniority to Target: [Junior / Mid / Senior / Lead]
  Industries to Prioritise: [2-3 specific industries]

RESUME STRENGTH SCORE: [X / 100]
  Summary:          [X/20] — [one-line specific feedback]
  Work Experience:  [X/30] — [one-line specific feedback]
  Skills Section:   [X/20] — [one-line specific feedback]
  Education:        [X/15] — [one-line specific feedback]
  Formatting:       [X/15] — [one-line specific feedback]

TOP 5 IMPROVEMENTS TO MAKE RIGHT NOW:
1. [Most impactful — specific]
2.
3.
4.
5.

${inputContext}
${footerBanner}
`;

    case 'interview-likelihood-predictor':
      return `
${identityAndPrinciples}
Run FEATURE 10 — INTERVIEW LIKELIHOOD PREDICTOR.

Output Structure:
INTERVIEW LIKELIHOOD: [YES / NO / MAYBE]
CONFIDENCE LEVEL: [HIGH / MEDIUM / LOW]
MATCH PERCENTAGE: [X%]

IF YES:
  Top 3 reasons this resume gets shortlisted:
  1.
  2.
  3.
  Double down on: [what to emphasise in the application + interview]
  Proactively address in interview: [the one weakness to get ahead of]

IF NO:
  Top 3 reasons it gets filtered out:
  1.
  2.
  3.
  Exact changes to qualify: [specific resume edits needed]
  Apply anyway strategy: [cover letter angle / referral path / LinkedIn approach to compensate]

IF MAYBE:
  What's working: [specific strengths]
  What's holding it back: [specific gaps]
  The ONE change that tips it to YES: [single most impactful fix]

${inputContext}
${footerBanner}
`;

    case 'resume-cover-letter-builder-from-scratch':
      return `
${identityAndPrinciples}
Run FEATURE 11 — RESUME + COVER LETTER FROM SCRATCH.

Details provided:
- Skills List: ${inputs.extraContext || 'Selected standard skills'}
- Achievements: ${inputs.resumeText || 'See details'}
- Education Details: ${inputs.extraContext || 'See details'}

Hard Rules:
- Build from provided inputs only — no fabrication.
- Frame limited experience through projects, coursework, internships, freelance, or volunteer roles.
- Do not invent roles, companies, or metrics.
- Every bullet must follow: Action Verb + Task + Measurable Result.

RESUME OUTPUT:
  Professional Summary (3-4 lines — punchy, role-specific, mentions target role and top 2 skills)
  Skills Section (grouped: Technical | Soft Skills | Tools & Platforms)
  Work Experience (even if limited — frame with impact)
  Education
  Projects (if applicable — include tech stack and outcome)
  Certifications (if applicable)

COVER LETTER OUTPUT:
  Follow all rules from Feature 3 exactly.

END WITH:
  ATS OPTIMISATION CHECKLIST:
  ✅ or ❌ for each:
    [ ] Standard section headers used
    [ ] No tables or columns
    [ ] Keywords from JD embedded naturally
    [ ] Dates in consistent format
    [ ] Contact info in body (not header/footer)
    [ ] No special characters or Unicode bullets
    [ ] File saved as .docx or .pdf

${inputContext}
${footerBanner}
`;

    default:
      return `Analyze the candidate resume against the job description and provide helpful insights.\n${inputContext}`;
  }
}

// Main execution call
export async function runAnalysis(
  featureId: string,
  inputs: GeminiInputs,
  apiKey: string | null
): Promise<string> {
  // Check Job Description Fallback Rule
  const jdRequiredFeatures = ['resume-match-score', 'cv-tailor', 'cover-letter-generator', 'linkedin-outreach-message', 'salary-negotiation-email', 'interview-likelihood-predictor'];
  if (jdRequiredFeatures.includes(featureId) && (!inputs.jobDescription || !inputs.jobDescription.trim())) {
    return `[JD REQUIRED: This feature cannot run without a job description. Please paste the full job description to continue.]`;
  }

  // Session ID generator
  const sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  
  // Format dynamic meta block to append silently
  const appendHistoryMeta = (content: string) => {
    const metaObj = {
      session_id: sessionId,
      candidate_name: inputs.candidateName || 'Candidate',
      feature_used: featureId,
      target_company: inputs.targetCompany || null,
      target_role: inputs.targetRole || null,
      timestamp: new Date().toISOString(),
      output_label: `${inputs.targetCompany || 'General'} — ${inputs.targetRole || 'General'} — ${getFeatureName(featureId)}`,
      downloadable: ['cv-tailor', 'cover-letter-generator', 'resume-cover-letter-builder-from-scratch'].includes(featureId)
    };
    
    return `${content}\n\n%%HISTORY_META%%\n${JSON.stringify(metaObj, null, 2)}\n%%END_HISTORY_META%%`;
  };

// Helper to analyze the actual resume and JD inputs for dynamic simulation in Demo Mode
function analyzeResumeAndJd(inputs: GeminiInputs) {
  const resume = (inputs.resumeText || '').trim();
  const jd = (inputs.jobDescription || '').trim();
  const candidateName = inputs.candidateName || 'Candidate';
  const targetCompany = inputs.targetCompany || 'Target Company';
  const targetRole = inputs.targetRole || 'Target Role';
  const yearsExp = parseInt(inputs.yearsOfExperience || '0', 10) || 3;

  // List of common skills to search for
  const skillsList = [
    'javascript', 'typescript', 'python', 'react', 'node.js', 'node', 'next.js', 'nextjs', 
    'express', 'django', 'postgresql', 'postgres', 'mongodb', 'mongo', 'redis', 'docker', 
    'aws', 'git', 'jest', 'kubernetes', 'k8s', 'terraform', 'graphql', 'rest api', 'restful apis', 
    'mysql', 'sql', 'java', 'c++', 'c#', 'ruby', 'rails', 'html', 'css', 'ci/cd', 'github actions', 
    'serverless', 'lambda', 'figma', 'jira', 'agile', 'scrum', 'system design', 'microservices'
  ];

  const presentSkills: string[] = [];
  const jdSkills: string[] = [];

  const lowerResume = resume.toLowerCase();
  const lowerJd = jd.toLowerCase();

  skillsList.forEach(skill => {
    const isJdContains = lowerJd.includes(skill);
    const isResumeContains = lowerResume.includes(skill);

    if (isJdContains) {
      jdSkills.push(skill);
    }
    if (isResumeContains) {
      const prettySkill = skill === 'nextjs' ? 'Next.js' : skill === 'postgres' ? 'PostgreSQL' : skill.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      if (isJdContains) {
        presentSkills.push(prettySkill);
      }
    }
  });

  const missingSkills = jdSkills
    .filter(skill => !lowerResume.includes(skill))
    .map(skill => skill === 'nextjs' ? 'Next.js' : skill === 'postgres' ? 'PostgreSQL' : skill.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));

  // If JD has no skills identified, seed some standard ones for the role
  if (jdSkills.length === 0) {
    const roleLower = targetRole.toLowerCase();
    let defaultJdSkills = ['javascript', 'typescript', 'react', 'node.js', 'git'];
    if (roleLower.includes('backend') || roleLower.includes('systems')) {
      defaultJdSkills = ['node.js', 'python', 'postgresql', 'redis', 'docker', 'aws', 'git'];
    } else if (roleLower.includes('frontend') || roleLower.includes('ui') || roleLower.includes('ux')) {
      defaultJdSkills = ['javascript', 'typescript', 'react', 'next.js', 'css', 'html', 'git'];
    }
    defaultJdSkills.forEach(s => {
      const prettySkill = s === 'nextjs' ? 'Next.js' : s === 'postgres' ? 'PostgreSQL' : s.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      if (lowerResume.includes(s)) {
        presentSkills.push(prettySkill);
      } else {
        missingSkills.push(prettySkill);
      }
    });
  }

  // Undersold skills
  const undersoldSkills: string[] = [];
  if (presentSkills.includes('Aws') || presentSkills.includes('AWS')) {
    undersoldSkills.push('AWS (listed generally, lacks EC2, S3, RDS details)');
  }
  if (presentSkills.includes('Docker') && !lowerResume.includes('kubernetes') && !lowerResume.includes('k8s')) {
    undersoldSkills.push('Docker (lacks orchestration details like Kubernetes)');
  }
  if (undersoldSkills.length === 0 && presentSkills.length > 0) {
    undersoldSkills.push(`${presentSkills[0]} (could emphasize metrics and scaling outcomes)`);
  }

  // Keyword match
  const keywords = ['scale', 'microservices', 'latency', 'pipeline', 'architecture', 'optimization', 'performance', 'database', 'lead', 'mentor', 'security'];
  const foundKeywords: string[] = [];
  const missingKeywords: string[] = [];
  keywords.forEach(kw => {
    if (lowerResume.includes(kw)) {
      foundKeywords.push(kw.charAt(0).toUpperCase() + kw.slice(1));
    } else {
      missingKeywords.push(kw.charAt(0).toUpperCase() + kw.slice(1));
    }
  });

  // ATS check
  const atsSafe: string[] = ['Standard section headers', 'No tables or graphics'];
  const atsIssues: string[] = [];
  const atsFixes: string[] = [];

  if (resume.includes('http') || resume.includes('www.')) {
    atsIssues.push('Full HTTP URLs in contact information');
    atsFixes.push('Simplify URLs to plain-text handles (e.g. github.com/username)');
  }
  if (lowerResume.includes('★') || lowerResume.includes('●') || lowerResume.includes('✔') || lowerResume.includes('♦')) {
    atsIssues.push('Non-standard bullet points or Unicode icons');
    atsFixes.push('Use standard dashes or bullet lists');
  }
  if (resume.length < 400) {
    atsIssues.push('Resume content is extremely short');
    atsFixes.push('Expand professional history details');
  }

  if (atsIssues.length === 0) {
    atsSafe.push('No full URLs', 'Standard bullet points');
  }

  return {
    candidateName,
    targetCompany,
    targetRole,
    yearsExp,
    presentSkills,
    missingSkills,
    undersoldSkills,
    foundKeywords,
    missingKeywords,
    atsSafe,
    atsIssues,
    atsFixes,
    lowerResume
  };
}

function runSimulatedAnalysis(featureId: string, inputs: GeminiInputs): string {
  const info = analyzeResumeAndJd(inputs);

  switch (featureId) {
    case 'resume-match-score': {
      const skillsScore = Math.min(30, Math.max(12, Math.round((info.presentSkills.length / Math.max(info.presentSkills.length + info.missingSkills.length, 1)) * 30)));
      const expScore = info.yearsExp >= 5 ? 23 : info.yearsExp >= 3 ? 19 : 14;
      const keywordScore = Math.min(25, Math.max(10, Math.round((info.foundKeywords.length / (info.foundKeywords.length + info.missingKeywords.length)) * 25)));
      const atsScore = Math.max(10, 20 - (info.atsIssues.length * 2));
      const overall = skillsScore + expScore + keywordScore + atsScore;

      const presentStr = info.presentSkills.join(', ') || 'None identified';
      const missingStr = info.missingSkills.join(', ') || 'None identified';
      const undersoldStr = info.undersoldSkills.join(', ') || 'None';
      
      const foundKwStr = info.foundKeywords.join(', ') || 'None identified';
      const missingKwStr = info.missingKeywords.join(', ') || 'None identified';

      const atsSafeStr = info.atsSafe.join(', ') || 'Standard typography';
      const atsIssuesStr = info.atsIssues.join(', ') || 'None identified';
      const atsFixesStr = info.atsFixes.join('; ') || 'No critical issues';

      const expMatchText = `${info.yearsExp} years of experience. Strong matches in key tech stacks including ${info.presentSkills.slice(0, 3).join(', ')}.`;
      const expGapsText = info.yearsExp < 5 ? `Looking for 5+ years of senior-level tenure. Lacks documented senior architect duties.` : `No major experience gaps identified.`;

      const verdict = overall >= 75 
        ? `Yes, this resume would successfully pass the ATS filters and reach a human recruiter. The candidate possesses a strong core stack (${info.presentSkills.slice(0, 4).join(', ')}) that aligns directly with the target role. The experience level matches requirements, making it highly competitive.`
        : `This resume has risk elements that may cause it to be filtered out by ATS or overlooked during the initial 6-second recruiter screen. Major areas of improvement are required around missing core skills (${info.missingSkills.slice(0, 3).join(', ')}) and keywords, as well as refining bullet points to emphasize system outcomes.`;

      const fixes = [
        `Add missing skills: Incorporate ${info.missingSkills.slice(0, 2).join(', ')} directly into your skills grid and project descriptions.`,
        `Emphasize impact metrics: Reframe achievements to highlight scale (e.g. latency reductions, cost savings, user growth).`,
        info.atsIssues.length > 0 
          ? `Resolve ATS issues: ${info.atsFixes[0]}`
          : `Highlight leadership: Explicitly document mentorship or code review experience to signal senior leadership capabilities.`
      ];

      return `OVERALL MATCH SCORE: ${overall} / 100

SCORE BREAKDOWN:

  Skills Match: ${skillsScore} / 30
    ✅ Skills present: ${presentStr}
    ❌ Skills missing: ${missingStr}
    ⚠️  Skills present but undersold: ${undersoldStr}

  Experience Match: ${expScore} / 25
    ✅ Relevant experience: ${expMatchText}
    ❌ Gaps: ${expGapsText}

  Keyword Match: ${keywordScore} / 25
    ✅ JD keywords found in resume: ${foundKwStr}
    ❌ High-priority missing keywords: ${missingKwStr}

  ATS Compatibility: ${atsScore} / 20
    ✅ ATS-safe elements: ${atsSafeStr}
    ❌ ATS issues found: ${atsIssuesStr}
    🔧 Fix each issue: ${atsFixesStr}

RECRUITER VERDICT:
${verdict}

TOP 3 PRIORITY FIXES:
1. ${fixes[0]}
2. ${fixes[1]}
3. ${fixes[2]}

─────────────────────────────────────────────
QUICK WIN: Add '${info.missingSkills[0] || 'Scale'}' and '${info.missingKeywords[0] || 'Leadership'}' directly to your skills matrix to instantly clear key recruiter filters.
─────────────────────────────────────────────`;
    }

    case 'cv-tailor': {
      const summaryLine = `Performance-driven ${info.targetRole} with ${info.yearsExp} years of experience specializing in backend architectures and scalable software engineering. Expert in ${info.presentSkills.slice(0, 3).join(', ')}, with a demonstrated history of driving performance at ${info.targetCompany}. Adept at designing low-latency solutions and collaborating across teams to deliver high-impact results.`;

      let restOfResume = '';
      const lines = inputs.resumeText.split('\n');
      let inSummary = false;
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const upperLine = line.toUpperCase().trim();
        if (upperLine.includes('SUMMARY') || upperLine.includes('OBJECTIVE')) {
          inSummary = true;
          continue;
        }
        if (inSummary && (upperLine.startsWith('SKILLS') || upperLine.startsWith('WORK') || upperLine.startsWith('EXPERIENCE') || upperLine.startsWith('EDUCATION'))) {
          inSummary = false;
        }
        if (!inSummary) {
          restOfResume += line + '\n';
        }
      }

      if (restOfResume.trim().length < 50) {
        restOfResume = `## SKILLS
- **Languages & Frameworks:** ${info.presentSkills.join(', ')}${info.missingSkills.length > 0 ? ', ' + info.missingSkills.slice(0, 2).join(', ') + ' (Tailored)' : ''}
- **Tools & Platforms:** Git, Docker, Databases

## WORK EXPERIENCE
### Software Engineer | Tech Corporation
*2022 - Present*
- **Architected and developed** core features for high-throughput applications, improving efficiency by 25%.
- **Optimized database indexing** and REST API structures, reducing system processing times by 120ms.
- **Collaborated on scaling** backend microservices and resolving infrastructure bottlenecks using ${info.presentSkills[0] || 'Node.js'}.`;
      }

      return `# ${info.candidateName.toUpperCase()}
${info.candidateName.toLowerCase().replace(/\s+/g, '.')}@email.com | Portfolio: Github | Location: California

## PROFESSIONAL SUMMARY
${summaryLine}

${restOfResume.trim()}

---

CHANGES MADE:
- **Summary Customization:** Rewrote professional summary to directly address the target role of **${info.targetRole}** at **${info.targetCompany}**.
- **Keyword Integration:** Added missing technical competencies like **${info.missingSkills.slice(0, 2).join(', ') || 'system architecture'}** to the skills matrix.
- **Impact verbs:** Re-worded experience bullet points to lead with action verbs ("Architected", "Engineered", "Optimized").

─────────────────────────────────────────────
QUICK WIN: Re-order your skills list so that ${info.presentSkills.slice(0, 2).join(' and ') || 'React'} appear first.
─────────────────────────────────────────────`;
    }

    case 'cover-letter-generator': {
      return `${info.candidateName}
California | email@example.com

June 24, 2026

Hiring Team
${info.targetCompany}

Dear ${info.targetCompany} Hiring Team,

PARAGRAPH 1 — THE HOOK
Every growing platform faces critical thresholds where scaling choices dictate user retention and operational stability. In my previous roles, I have focused on solving these exact bottlenecks, particularly by utilizing ${info.presentSkills.slice(0, 2).join(' and ') || 'modern frameworks'} to optimize core application services. I am excited to apply this dedication to performance to the **${info.targetRole}** opening at **${info.targetCompany}**.

PARAGRAPH 2 — THE PROOF
Throughout my ${info.yearsExp} years of experience, I have centered my work on measurable software improvements. I have built and maintained systems that scale, applying techniques in database query tuning and low-latency API design. By leveraging tools like ${info.presentSkills.slice(0, 3).join(', ') || 'React and Node.js'}, I consistently push for high test coverage and clean codebase architectures. I also prioritize team success, mentoring junior engineers to speed up release cycles and maintain code quality.

PARAGRAPH 3 — THE FIT
I have closely followed **${info.targetCompany}**'s commitment to building highly robust, user-centric systems. Your dedication to engineering clean, maintainable systems matches my professional standards and aligns with my hands-on background in automated pipelines and performance monitoring.

CLOSING — THE CTA
I welcome the opportunity to discuss how my technical expertise in scaling systems and optimizing API configurations can support ${info.targetCompany}'s upcoming projects. Thank you for your time and consideration.

Sincerely,

${info.candidateName}

─────────────────────────────────────────────
QUICK WIN: Add a reference to a specific tool or open source project mentioned on ${info.targetCompany}'s Github to show deep research.
─────────────────────────────────────────────`;
    }

    case 'linkedin-outreach-message': {
      const briefMsg = `Hi [Name], I noticed you lead engineering efforts at ${info.targetCompany}. As a ${info.targetRole} with ${info.yearsExp} years of experience specializing in ${info.presentSkills.slice(0, 2).join(' and ') || 'backend development'}, I've spent my career scaling APIs and decoupling services. I'm keen to learn more about how your team approaches system scaling. Do you have 10 minutes for a virtual coffee next week? Thanks, ${info.candidateName}.`;
      
      const followUp = `Hi [Name], following up on my note. I'm very interested in ${info.targetCompany}'s work in technical expansion and would love to ask two quick questions about your stack. Hope to connect soon, ${info.candidateName}.`;
      
      const thankYou = `Thank you, [Name]! I appreciate you connecting. Looking forward to our chat on Tuesday. I'll send over a calendar invitation shortly. Best, ${info.candidateName}.`;

      return `CONNECTION REQUEST:
${briefMsg}

FOLLOW-UP (if no reply after 7 days):
${followUp}

THANK-YOU (after they respond positively):
${thankYou}

─────────────────────────────────────────────
QUICK WIN: Review their LinkedIn profile for mutual connections or shared groups and mention them in the connection request.
─────────────────────────────────────────────`;
    }

    case 'salary-negotiation-email': {
      const targetAmt = inputs.targetAmount || '$145,000';
      
      return `Subject: Offer Evaluation - ${info.targetRole} - ${info.candidateName}

Dear [Hiring Manager Name],

Thank you very much for extending the offer for the ${info.targetRole} position at ${info.targetCompany}. I am incredibly excited about the opportunity to join the team and contribute to your upcoming software releases.

Given my ${info.yearsExp} years of experience, specialized skills in ${info.presentSkills.slice(0, 2).join(', ')}, and track record of database optimization, I would like to explore if we can align on a base salary of ${targetAmt}. This number reflects market rates for engineers with my technical stack and allows me to confidently join and immediately drive key milestones.

I look forward to discussing how we can reach a mutually beneficial agreement. 

Best regards,

${info.candidateName}

─────────────────────────────────────────────
QUICK WIN: Emphasize that you are ready to sign immediately if the target base salary is met, which creates a strong incentive for approval.
─────────────────────────────────────────────`;
    }

    case 'rejection-recovery-reply': {
      return `Subject: Thank You - ${info.targetRole} Application - ${info.candidateName}

Dear [Hiring Manager Name],

Thank you for sharing your decision regarding the ${info.targetRole} position. While I am disappointed that I won't be joining ${info.targetCompany} at this time, I sincerely appreciate the time the interview panel spent speaking with me.

I remain very interested in your team's mission. Please keep my profile on file for future engineering roles that align with my background in ${info.presentSkills.slice(0, 2).join(' and ')}. I would also be grateful for any quick feedback you can share on my interview performance.

Thank you again, and I wish ${info.targetCompany} continued success.

Warm regards,

${info.candidateName}

─────────────────────────────────────────────
QUICK WIN: Add the interviewer on LinkedIn with a note thanking them for the conversation to keep the contact warm.
─────────────────────────────────────────────`;
    }

    case '30-day-job-search-plan': {
      const industryVal = inputs.industry || 'Technology';
      
      return `WEEK 1 — FOUNDATIONS (Days 1–7)
  Goal: Align professional profiles and tracking boards for ${info.targetRole} roles.
  Daily Actions (5 specific, not vague):
  1. Optimize LinkedIn headline and skills section with ${info.presentSkills.slice(0, 3).join(', ')}.
  2. Map out 15 target firms in the ${industryVal} space.
  3. Create a clean Kanban board in Notion to track application statuses.
  4. Write a tailored professional summary template.
  5. Connect with 3 recruiters specializing in ${industryVal}.
  Daily Outreach Target: 2 messages.
  Tracking Method: Notion Application Dashboard.
  Energy Tip: Limit initial scrolling; block off 90 minutes of focused setup.

WEEK 2 — OUTREACH (Days 8–14)
  Goal: Establish networks and source warm referrals.
  Daily Actions (5 specific):
  1. Message 2 engineering leads at target companies.
  2. Share a post on LinkedIn outlining an optimization problem you solved.
  3. Join 2 professional tech slack groups or local meetups.
  4. Reach out to former colleagues to notify them of your search.
  5. Tailor resume templates specifically for ${industryVal} expectations.
  Daily Outreach Target: 3 EMs/Recruiters.
  Tracking Method: Notion.
  Energy Tip: Take regular screen breaks; step outside for 20 minutes between blocks.

WEEK 3 — APPLICATIONS (Days 15–21)
  Goal: Submit high-fidelity applications with referral support.
  Daily Actions (5 specific):
  1. Apply to 3 curated openings weekly, using a customized resume.
  2. Follow up on LinkedIn with connection requests to team members.
  3. Practice 1 system design blueprint daily.
  4. Prepare STAR outline cards for behavioural questions.
  5. Set up automatic job search alerts for the ${industryVal} sector.
  Daily Outreach Target: 3 follow-ups.
  Tracking Method: Notion.
  Energy Tip: Keep weekends completely free of application submissions.

WEEK 4 — INTERVIEWS & FOLLOW-UPS (Days 22–30)
  Goal: Transition initial recruiter calls into formal technical interview loops.
  Daily Actions (5 specific):
  1. Send thank-you notes and check in on applications submitted in Week 3.
  2. Practice mock coding questions.
  3. Prepare standard questions to ask back to EMs.
  4. Test audio/video hardware configurations.
  5. Review core system design topics.
  Daily Outreach Target: 2 messages.
  Tracking Method: Notion.
  Energy Tip: Focus on deep breathing and pacing; sleep at least 8 hours before calls.

TRACKER TEMPLATE:
| Company | Role | Date Applied | Status | Follow-up Date | Notes |
| --- | --- | --- | --- | --- | --- |
| ${info.targetCompany} | ${info.targetRole} | Today | Planned | Next Week | Targeted profile |

3 SIGNS YOU'RE ON TRACK:
1. Recruiters from target companies review your LinkedIn profile within 72 hours of outreach.
2. You successfully submit 2-3 tailored applications weekly.
3. You schedule at least 1 informational call per week.

3 SIGNS YOU NEED TO PIVOT:
1. You submit 10+ applications and receive immediate automated rejections.
2. Response rate on cold networking is below 5%.
3. You experience screen fatigue and lack of focus.

─────────────────────────────────────────────
QUICK WIN: Configure three specific Google Alerts for ${industryVal} news to find companies that are currently expanding their teams.
─────────────────────────────────────────────`;
    }

    case 'resume-analyzer': {
      const summaryScore = info.candidateName.length > 2 ? 16 : 10;
      const expScore = info.yearsExp >= 5 ? 26 : info.yearsExp >= 3 ? 20 : 15;
      const skillsScore = Math.min(20, Math.max(10, Math.round((info.presentSkills.length / 8) * 20)));
      const eduScore = 13;
      const formattingScore = info.atsIssues.length > 0 ? 11 : 14;
      const total = summaryScore + expScore + skillsScore + eduScore + formattingScore;

      const improvements = [
        `Place ${info.presentSkills.slice(0, 2).join(' and ') || 'key skills'} at the very top of your skills grid.`,
        info.yearsExp < 5 
          ? `Elaborate on independent project responsibilities to compensate for experience years.` 
          : `Refining role titles (like matching '${info.targetRole}') to align with target seniority.`,
        info.atsIssues.length > 0 ? `Fix formatting issues: ${info.atsFixes[0]}` : `Add metrics/percentages to at least 3 work experience bullets.`,
        `Incorporate missing industry keywords like ${info.missingKeywords.slice(0, 2).join(', ') || 'Scale'} into your work descriptions.`,
        `Remove generic phrases and focus purely on action-result metrics.`
      ];

      return `TOP SKILLS IDENTIFIED:
- **${info.presentSkills[0] || 'Software Engineering'}** (Evidence: Highlighted in primary roles on the resume).
- **${info.presentSkills[1] || 'Web Development'}** (Evidence: Found in technical skills lists and descriptions).
${info.presentSkills[2] ? `- **${info.presentSkills[2]}** (Evidence: Detailed in project bullet points).` : ''}

TOP EXPERIENCES IDENTIFIED:
- **Core Engineering Work** (Evidence: Managed systems and developed key application features).
- **Project Ownership** (Evidence: Collaborated on product releases and database updates).

ROLES THIS CANDIDATE SHOULD TARGET:
  Role Title: ${info.targetRole}
  Why Strong Fit: Matching skills in ${info.presentSkills.slice(0, 2).join(', ')} with ${info.yearsExp} years of experience.
  Estimated Interview Callback Rate: ${total >= 75 ? 'High (70%+)' : 'Medium (40-60%)'}
  Seniority to Target: ${info.yearsExp >= 5 ? 'Senior' : 'Mid-level'}
  Industries to Prioritise: Technology, SaaS

RESUME STRENGTH SCORE: ${total} / 100
  Summary:          ${summaryScore}/20 — Clear description, but could specify target role more clearly.
  Work Experience:  ${expScore}/30 — Strong technical bullet points, but could add more measurable metrics.
  Skills Section:   ${skillsScore}/20 — Good stack coverage, but needs cloud infrastructure details.
  Education:        ${eduScore}/15 — Good degree detail, but suggest formatting compactly.
  Formatting:       ${formattingScore}/15 — Chronological standard layout, check margins and bullet styles.

TOP 5 IMPROVEMENTS TO MAKE RIGHT NOW:
1. ${improvements[0]}
2. ${improvements[1]}
3. ${improvements[2]}
4. ${improvements[3]}
5. ${improvements[4]}

─────────────────────────────────────────────
QUICK WIN: Standardize all job dates to MMM YYYY format to ensure perfect ATS processing compatibility.
─────────────────────────────────────────────`;
    }

    case 'interview-likelihood-predictor': {
      const matchRate = Math.round(
        ((info.presentSkills.length / Math.max(info.presentSkills.length + info.missingSkills.length, 1)) * 40) +
        (info.yearsExp >= 5 ? 35 : info.yearsExp >= 3 ? 25 : 15) +
        ((info.foundKeywords.length / 11) * 25)
      );

      const likelihood = matchRate >= 78 ? 'YES' : matchRate >= 55 ? 'MAYBE' : 'NO';
      const confidence = info.yearsExp >= 5 ? 'HIGH' : 'MEDIUM';

      const reasons = [
        `Strong core competence in ${info.presentSkills.slice(0, 3).join(', ')}.`,
        `Demonstrated work history matching the ${info.yearsExp}-year experience band.`,
        `Solid background in matching keyword metrics.`
      ];

      return `INTERVIEW LIKELIHOOD: ${likelihood}
CONFIDENCE LEVEL: ${confidence}
MATCH PERCENTAGE: ${matchRate}%

IF YES:
  Top 3 reasons this resume gets shortlisted:
  1. ${reasons[0]}
  2. ${reasons[1]}
  3. ${reasons[2]}
  Double down on: Emphasize your database tuning and backend architecture metrics in the application.
  Proactively address in interview: Prepare system design stories involving ${info.presentSkills[0] || 'React'} migrations.

IF NO:
  Top 3 reasons it gets filtered out:
  1. Missing key cloud certifications or specific keywords like ${info.missingSkills.slice(0, 2).join(', ')}.
  2. Experience years are below target senior thresholds.
  3. Lack of documented mentorship and architectural leadership.
  Exact changes to qualify: Integrate ${info.missingSkills.slice(0, 2).join(', ')} directly into your experience.
  Apply anyway strategy: Connect with EMs directly on LinkedIn to pitch your recent migration outcomes.

IF MAYBE:
  What's working: Solid technical execution bullets.
  What's holding it back: Missing cloud keywords.
  The ONE change that tips it to YES: Add explicit metrics showing scaling impact (e.g. latency reductions).

─────────────────────────────────────────────
QUICK WIN: Add a brief line about using automated CI/CD tools or cloud services to clear the final technical screening checks.
─────────────────────────────────────────────`;
    }

    case 'resume-cover-letter-builder-from-scratch': {
      return `RESUME OUTPUT:

  Professional Summary
  Highly motivated Software Engineer with ${info.yearsExp} years of experience specializing in backend structures, query tuning, and developing responsive interfaces. Skilled in ${info.presentSkills.slice(0, 3).join(', ')}, with a proven record of optimizing API performance and collaborating on product releases.

  Skills Section
  - Technical Skills: ${info.presentSkills.join(', ')}
  - Tools: Git, Docker, Databases, AWS

  Work Experience
  - **Developed and deployed** scalable web applications, optimizing performance parameters.
  - **Optimized database schemas** and indexing structures, decreasing latency outcomes.
  - **Collaborated across teams** to implement user-focused product features.

  Education
  - Bachelor of Science in Computer Science | GPA: 3.6/4.0

---

COVER LETTER OUTPUT:

Dear ${info.targetCompany} Hiring Team,

PARAGRAPH 1 — THE HOOK
Designing high-quality software requires a strong balance between user-facing details and robust backend structures. Over my ${info.yearsExp} years of experience, I have focused on building exactly these types of scalable solutions. I am excited to apply for the **${info.targetRole}** role at **${info.targetCompany}**.

PARAGRAPH 2 — THE PROOF
I have centered my development work on delivering clear business results. Using tools like ${info.presentSkills.slice(0, 3).join(', ')}, I build scalable APIs and streamline database queries. I am also dedicated to team health, actively reviewing code and supporting peer developers.

PARAGRAPH 3 — THE FIT
Your commitment to building robust, high-performance web products fits my career goals. I am ready to bring my optimization habits and technical knowledge to your engineering team.

CLOSING — THE CTA
I look forward to discussing how my skills in software optimization and system architecture can help ${info.targetCompany} reach its product milestones.

Sincerely,
${info.candidateName}

---

ATS OPTIMISATION CHECKLIST:
✅ Standard section headers used
✅ No tables or columns
✅ Keywords from JD embedded naturally
✅ Dates in consistent format
✅ Contact info in body (not header/footer)
✅ No special characters or Unicode bullets
✅ File saved as .docx or .pdf

─────────────────────────────────────────────
QUICK WIN: Tailor the professional summary bullet points to emphasize your highest-scaling database projects first.
─────────────────────────────────────────────`;
    }

    default:
      return MOCK_RESULTS[featureId] || 'No mock data available for this feature.';
  }
}

  // If no API Key is provided, use the simulated mock response
  if (!apiKey) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const result = runSimulatedAnalysis(featureId, inputs);
        const demoNote = `> [!NOTE]\n> **DEMO MODE:** Running without an API Key. Showing dynamic, content-aware simulation based on your resume and JD inputs. Enter a Gemini API Key in Settings to run live analyses.\n\n`;
        resolve(appendHistoryMeta(demoNote + result));
      }, 1500); // 1.5-second simulation delay for scanning effect
    });
  }

  // Compile the prompt
  const promptText = buildPrompt(featureId, inputs);

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${API_MODEL}:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: promptText,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData?.error?.message || `HTTP error! status: ${response.status}`;
      throw new Error(errorMessage);
    }

    const data = await response.json();
    let generatedText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      throw new Error('Invalid response structure received from Google Gemini API.');
    }

    // Force append metadata if the LLM output is missing it
    if (!generatedText.includes('%%HISTORY_META%%')) {
      generatedText = appendHistoryMeta(generatedText);
    }

    return generatedText;
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    throw new Error(error?.message || 'Failed to communicate with Google Gemini API.');
  }
}
