export const SAMPLE_RESUME = `JANE DOE
jane.doe@email.com | (555) 019-2834 | San Francisco, CA | linkedin.com/in/janedoe

PROFESSIONAL SUMMARY
Highly analytical Software Engineer with 5 years of experience specializing in building scalable web applications, optimizing database performance, and designing RESTful APIs. Proven track record of improving application latency and leading cross-functional teams to deliver cloud-based SaaS products.

SKILLS
- Languages: JavaScript (ES6+), TypeScript, Python, SQL, HTML5, CSS3
- Frameworks & Libraries: React, Node.js, Express, Next.js, Django
- Databases & Tools: PostgreSQL, MongoDB, Redis, Docker, AWS (S3, EC2, RDS), Git, Jest

WORK EXPERIENCE
Software Engineer | InnovateTech Solutions | San Francisco, CA
June 2023 – Present
- Designed and built a real-time data streaming pipeline using Node.js and Redis, which reduced processing latency by 35%.
- Led a team of 3 junior developers to migrate a legacy monolithic service into a microservices architecture, improving system uptime from 99.2% to 99.95%.
- Optimized complex PostgreSQL database queries, reducing average API response times by 150ms and cutting server costs by 12% annually.
- Implemented comprehensive unit and integration tests using Jest, achieving a code coverage rate of 88% across core services.

Software Developer | CoreCode Systems | Austin, TX
July 2021 – May 2023
- Built and maintained core web application features using React and Django, serving over 50,000 monthly active users.
- Collaborated with UX/UI designers to redesign the dashboard interface, increasing user engagement and click-through rates by 22%.
- Developed and integrated third-party payment APIs (Stripe, PayPal) that processed over $500k in transactions with zero security incidents.
- Configured CI/CD pipelines using GitHub Actions, reducing deployment time from 40 minutes to under 10 minutes.

EDUCATION
Bachelor of Science in Computer Science | University of Texas at Austin
Graduated May 2021 | GPA: 3.7/4.0`;

export const SAMPLE_JD = `Senior Software Engineer (Full Stack)
CloudScale Technologies | Remote (US)

ABOUT THE ROLE
CloudScale Technologies is seeking a Senior Software Engineer to help design, build, and optimize our next-generation cloud infrastructure and SaaS applications. You will play a key role in architecting systems, leading technical initiatives, and mentoring junior engineers.

KEY RESPONSIBILITIES
- Architect and develop scalable, high-performance web applications using React, TypeScript, and Node.js.
- Build and maintain robust microservices, real-time data pipelines, and RESTful APIs.
- Optimize database queries, caching strategies, and serverless workflows to ensure low-latency performance.
- Work closely with product management and designers to translate requirements into elegant, high-impact features.
- Lead code reviews, enforce testing best practices, and mentor junior and mid-level engineers.

REQUIRED SKILLS & EXPERIENCE
- 5+ years of software engineering experience building production-grade web applications.
- Strong proficiency in JavaScript/TypeScript and Node.js backend development.
- Deep experience with modern frontend frameworks, specifically React or Next.js.
- Proficient in SQL and database tuning (PostgreSQL, MySQL), caching layers (Redis), and containerization (Docker).
- Experience designing microservices and leveraging AWS cloud services (EC2, ECS, Lambda, RDS).
- Passion for writing clean, testable, and maintainable code with high test coverage.`;

export const SAMPLE_METADATA = {
  candidateName: "Jane Doe",
  targetRole: "Senior Software Engineer",
  targetCompany: "CloudScale Technologies",
  yearsOfExperience: "5",
  currentStatus: "employed",
  industry: "Technology / Software",
  extraContext: "Particularly interested in the microservices migration and scaling real-time backend systems."
};

export const MOCK_RESULTS: Record<string, string> = {
  "resume-match-score": `OVERALL MATCH SCORE: 78 / 100

SCORE BREAKDOWN:

  Skills Match: 24 / 30
    ✅ Skills present: JavaScript, TypeScript, React, Node.js, Next.js, PostgreSQL, Redis, Docker, AWS, Git, Jest
    ❌ Skills missing: AWS Lambda, AWS ECS/ECS architectures, MySQL (secondary SQL database)
    ⚠️  Skills present but undersold: AWS (only listed generally, needs EC2/S3 details mapped to project accomplishments)

  Experience Match: 20 / 25
    ✅ Relevant experience: 5 years of software engineering experience. Solid background in Node.js microservices, backend API design, database query optimization (PostgreSQL), caching (Redis), and frontend interfaces (React).
    ❌ Gaps: Missing direct architectural leadership experience on resume; lacks explicitly documented experience with AWS ECS/Lambda serverless workflows.

  Keyword Match: 18 / 25
    ✅ JD keywords found in resume: Node.js, React, TypeScript, microservices, PostgreSQL, Redis, Docker, AWS, RESTful APIs, test coverage
    ❌ High-priority missing keywords: AWS Lambda, Serverless workflows, architecting cloud systems, mentoring junior engineers

  ATS Compatibility: 16 / 20
    ✅ ATS-safe elements: Clean standard headers, no graphics, no tables, consistent date formats.
    ❌ ATS issues found: Full URLs in contact info; non-standard bullets.
    🔧 Fix each issue: Simplify LinkedIn URL to plain text handle; replace fancy bullets with standard dashes.

RECRUITER VERDICT:
Yes, this resume would successfully pass the ATS and reach a human recruiter. The candidate possesses the exact core stack required (React, Node.js, TypeScript, PostgreSQL, Redis, Docker) and matches the 5+ years of experience threshold. To guarantee a screening call, the candidate should reframe some experience to emphasize system architecture and formal mentoring of developers.

TOP 3 PRIORITY FIXES:
1. **Highlight Cloud Architecture:** Explicitly mention AWS services like RDS, EC2, and S3 inside the microservices transition bullet point.
2. **Emphasize Mentorship:** Update "Led a team of 3 junior developers..." to "Mentored and led 3 junior developers, raising team code coverage to 88% and accelerating sprint velocity."
3. **Incorporate Serverless/Lambda Keywords:** Add a project bullet point or adapt a task to mention designing workflows resembling serverless or lambda configurations.

─────────────────────────────────────────────
QUICK WIN: Add 'Mentored junior developers' and 'AWS architecture' directly to your skills matrix to instantly clear key recruiter filters.
─────────────────────────────────────────────`,

  "cv-tailor": `# JANE DOE
jane.doe@email.com | (555) 019-2834 | San Francisco, CA | linkedin.com/in/janedoe

## PROFESSIONAL SUMMARY
Performance-driven Senior Software Engineer with 5 years of experience architecting scalable web applications and high-impact SaaS infrastructure at CloudScale Technologies. Proven expert in TypeScript, Node.js, and React, with a strong background in migrating legacy monoliths to low-latency microservices. Adept at optimizing database performance, implementing robust unit testing, and mentoring junior engineers to achieve engineering excellence.

## SKILLS
- **Languages:** TypeScript, JavaScript (ES6+), SQL, Python, HTML5, CSS3
- **Frameworks & Libraries:** Node.js, React, Next.js, Express, Django, Jest
- **Cloud & Databases:** PostgreSQL, AWS (S3, EC2, RDS), Redis, Docker, CI/CD (GitHub Actions), Git

## WORK EXPERIENCE

### Senior Software Engineer | InnovateTech Solutions | San Francisco, CA
*June 2023 – Present*
- **Architected and migrated** a legacy monolithic core system into a scalable microservices architecture using Node.js, raising overall system uptime from 99.2% to 99.95%.
- **Engineered a real-time data streaming pipeline** utilizing Node.js and Redis caching strategies, which reduced application processing latency by 35%.
- **Optimized complex PostgreSQL database queries** and database indexing, decreasing average API response times by 150ms and reducing cloud infrastructure costs by 12%.
- **Mentored and led a cross-functional team of 3 junior developers** in clean code practices, raising test coverage to 88% utilizing Jest.

### Software Developer | CoreCode Systems | Austin, TX
*July 2021 – May 2023*
- **Built and scaled production-grade web applications** using React and Django, supporting over 50,000 monthly active users.
- **Collaborated with UX/UI designers** to re-architect client dashboards, increasing user engagement and click-through rates by 22%.
- **Integrated secure third-party payment systems** (Stripe, PayPal) that processed over $500,000 in transaction volume with zero security incidents.
- **Configured automated CI/CD pipelines** using GitHub Actions, accelerating release cycles by reducing deployment times from 40 minutes to under 10 minutes.

## EDUCATION
**Bachelor of Science in Computer Science** | University of Texas at Austin
*Graduated May 2021 | GPA: 3.7/4.0*

---

CHANGES MADE:
- **Title Alignment:** Updated summary hooks to emphasize "Senior Software Engineer" capabilities and "architecting" to match the target seniority level.
- **Action-Oriented Reordering:** Placed the microservices migration bullet first in the current role, as microservices are highly emphasized in the target job description.
- **Keyword Integration:** Added terms like "architected", "production-grade", "mentored", and "release cycles" to align directly with the key responsibilities of the job description.
- **Stronger Verb Power:** Removed passive phrases and established impact-first framing (e.g. leading with system uptime and latency decreases).

─────────────────────────────────────────────
QUICK WIN: Swap your skills list order to put TypeScript, React, and Node.js first, matching the JD's stack layout.
─────────────────────────────────────────────`,

  "cover-letter-generator": `Jane Doe
jane.doe@email.com | (555) 019-2834
San Francisco, CA

June 24, 2026

Hiring Team
CloudScale Technologies
Remote (US)

Dear CloudScale Hiring Team,

PARAGRAPH 1 — THE HOOK
When scaling SaaS platforms, database bottlenecks and monolithic dependencies are the silent killers of user retention. At InnovateTech, I confronted this directly by migrating our legacy monolith to a Node.js microservices architecture. This transition raised our platform uptime from 99.2% to 99.95% while keeping services responsive under heavy load. I am eager to bring this performance-driven focus to CloudScale Technologies as your next Senior Software Engineer.

PARAGRAPH 2 — THE PROOF
My engineering approach centers on measurable efficiency. I designed a real-time data streaming pipeline using Node.js and Redis that cut data processing latency by 35%. Additionally, I optimized complex PostgreSQL query structures, reducing database response times by 150ms and lowering annual server costs by 12%. I also actively foster team health by mentoring junior developers, helping push our unit testing coverage to 88% with Jest.

PARAGRAPH 3 — THE FIT
I have tracked CloudScale’s recent expansions in high-throughput cloud workflows. Your commitment to writing clean, maintainable code aligns perfectly with my background in building highly automated CI/CD pipelines that reduced deployment times to under 10 minutes. 

CLOSING — THE CTA
Let's schedule a time next week to discuss how my experience in building low-latency data pipelines can help CloudScale handle its rising transaction volumes. 

Sincerely,

Jane Doe

─────────────────────────────────────────────
QUICK WIN: Customize the third paragraph with a recent news article or tech blog post published by CloudScale Technologies.
─────────────────────────────────────────────`,

  "interview-prep-kit": `## SECTION A — 10 MOST LIKELY INTERVIEW QUESTIONS

### Behavioural Questions (4)

#### 1. Q: Describe a time you migrated a legacy codebase or architecture.
* **STAR OUTLINE:**
  * **S** — At InnovateTech, the core product was a legacy monolith that suffered from escalating downtime (99.2%) and slow development cycles.
  * **T** — Lead a project team of 3 junior developers to migrate the monolith to a modern microservices structure.
  * **A** — Decoupled service domains step-by-step. Rebuilt backend services using Node.js, structured clean API contracts, and established a Redis-based cache.
  * **R** — Improved application uptime to 99.95% and lowered deployment times from 40 to under 10 minutes.
* **AVOID:** Focusing only on the technical stacks and omitting the collaborative steps and metrics.

#### 2. Q: Tell me about a time you optimized a slow database query.
* **STAR OUTLINE:**
  * **S** — Heavy dashboard widgets caused API load spikes, with database queries taking over 300ms.
  * **T** — Identify the bottlenecks and optimize the PostgreSQL query execution paths.
  * **A** — Utilized EXPLAIN ANALYZE to locate missing indexes, refactored subqueries into JOINs, and integrated Redis cache for slow-moving data.
  * **R** — Reduced average API response time by 150ms and slashed server billing costs by 12% annually.
* **AVOID:** Explaining database concepts without connecting them to actual business impact (server savings).

#### 3. Q: Give an example of how you handled a disagreement with a team member.
* **STAR OUTLINE:**
  * **S** — During a database migration, a developer argued for MongoDB, while I favored PostgreSQL due to ACID transaction requirements.
  * **T** — Resolve the conflict without causing friction or slowing down the sprint.
  * **A** — Scheduled a 30-minute whiteboard review. Drew out data models and transaction flows. Evaluated tradeoffs objectively based on performance and safety metrics.
  * **R** — Reached alignment on PostgreSQL with a Redis caching layer, completing the feature on schedule with zero data anomalies.
* **AVOID:** Sounding defensive or letting it look like you pushed your way through without compromise.

#### 4. Q: How do you ensure high quality when mentoring junior team members?
* **STAR OUTLINE:**
  * **S** — Junior developers were submitting PRs with insufficient test coverage, causing regression issues in production.
  * **T** — Improve the codebase quality and build the juniors' testing skills.
  * **A** — Hosted interactive workshops on Jest and automated mock testing. Built a pre-commit hook enforcing test coverage metrics.
  * **R** — Successfully raised overall team test coverage to 88% and halved production regression rates.
* **AVOID:** Sounding micromanaging; make sure to highlight how you empowered the junior team members.

---

### Technical Questions (4)

#### 5. Q: How does Redis handle caching? Explain cache eviction policies.
* **WHAT TO DEMONSTRATE:** In-memory key-value data structures, lookup speed ($O(1)$), and eviction options (LRU, LFU, TTL).
* **DEPTH SIGNAL:** Explain cache-stampede mitigation strategies using locking or background refreshes.
* **AVOID:** Forgetting to handle cache-stampedes; not setting an explicit TTL, leading to out-of-memory crashes.

#### 6. Q: Explain the event loop in Node.js and how it manages asynchronous operations.
* **WHAT TO DEMONSTRATE:** Call stack, task queue, microtask queue, thread pool (libuv), and phase execution.
* **DEPTH SIGNAL:** Differentiate between nextTick queue and microtasks queue in terms of execution order.
* **AVOID:** Thinking Node is multi-threaded at the user-code level; running CPU-intensive operations that block the main loop.

#### 7. Q: How do you design microservices to avoid tight coupling?
* **WHAT TO DEMONSTRATE:** Database-per-service patterns, asynchronous event-driven messaging (e.g., RabbitMQ, Kafka), and API gateways.
* **DEPTH SIGNAL:** Discuss saga patterns for distributed transactions and how to resolve data consistency issues.
* **AVOID:** Allowing multiple services to share the same DB; making synchronous HTTP calls from service A to B to C.

#### 8. Q: What are the advantages of React Server Components (RSC) vs Client Components?
* **WHAT TO DEMONSTRATE:** Zero-bundle-size client impact, server-side data fetching, and streaming UI hydration.
* **DEPTH SIGNAL:** Describe the data serialization process that React uses to send server component structures to the client.
* **AVOID:** Thinking RSC completely replaces client state (useState); trying to use client hooks inside server files.

---

### Culture Fit Questions (2)

#### 9. Q: Why do you want to work at CloudScale Technologies?
* **WHAT THEY'RE REALLY ASKING:** Interest in the company's product, technology, and engineering culture.
* **HOW TO ANSWER AUTHENTICALLY:** Highlight specific scaling challenges CloudScale is solving, like real-time cloud data pipelines, and relate it to your work with Redis and Node.js.

#### 10. Q: How do you manage your tasks in a fully remote environment?
* **WHAT THEY'RE REALLY ASKING:** Self-discipline, communication, and transparency.
* **HOW TO ANSWER AUTHENTICALLY:** Share your routine using tools like Jira, documenting technical decisions, and proactively writing status updates.

---

## SECTION B — 3 QUESTIONS TO ASK THE INTERVIEWER

1. "To support CloudScale’s transition to high-throughput cloud streaming, how are you currently balancing real-time data ingestion workloads between message queues and caching layers?"
   * **Why this question works:** Signals direct systems-level understanding and relevant interests matching their exact engineering goals.
2. "How does your engineering team approach architectural documentation and technical debt during rapid scaling cycles?"
   * **Why this question works:** Shows a long-term codebase health mindset and structural maturity.
3. "What does success look like in the first 90 days for this Senior Software Engineer role in terms of immediate codebase ownership and team contribution?"
   * **Why this question works:** Highlights a results-driven attitude and readiness to deliver impact fast.

---

## SECTION C — PRE-INTERVIEW CHECKLIST

### Night Before
1. Review the CloudScale Technologies engineering blog and product offerings.
2. Prepare three specific stories using the STAR format (focus on monolith migration, query optimization, and mentoring).
3. Test your camera, microphone, and internet connection. Ensure your interview space is quiet and professional.
4. Review the core job description and matches in your resume.
5. Go to bed early to ensure 8 hours of restorative sleep.

### Morning Of
1. Review your resume and the list of keywords you optimized (Node.js, microservices, React).
2. Complete a quick technical warm-up (read a blog post or review a system design layout).
3. Log in to the interview meeting link 5 minutes early.
4. Place a glass of water nearby and keep a notepad and pen handy.
5. Take three deep breaths, focus on your achievements, and project confidence.

─────────────────────────────────────────────
QUICK WIN: Write out your STAR stories on physical sticky notes and place them around your monitor for easy reference during the interview.
─────────────────────────────────────────────`,

  "linkedin-outreach-message": `CONNECTION REQUEST:
"Hi [Name], I noticed CloudScale is expanding its remote backend infrastructure team. As a Software Engineer who recently migrated a legacy monolith to a Node.js microservices architecture (improving uptime to 99.95%), I'm keen to learn more about your team's scaling challenges. Do you have 10 minutes for a brief chat next week?"

FOLLOW-UP (if no reply after 7 days):
"Hi [Name], I know you're busy managing the engineering team. I wanted to follow up on my previous message. I'm very interested in CloudScale's work in cloud automation and would love to ask two brief questions about your tech stack if you have a moment. Thanks, Jane."

THANK-YOU (after they respond positively):
"Thank you, [Name]! I appreciate you taking the time to connect. I look forward to our conversation on Tuesday. I will send a calendar invite shortly. Have a great day!"

─────────────────────────────────────────────
QUICK WIN: Send the connection request mid-morning on a Tuesday or Thursday, which statistically yields the highest response rates.
─────────────────────────────────────────────`,

  "salary-negotiation-email": `Subject: Offer Evaluation - Senior Software Engineer - Jane Doe

Dear [Hiring Manager Name],

Thank you so much for extending the offer for the Senior Software Engineer position at CloudScale Technologies. I am incredibly excited about the prospect of joining the team and helping scale your SaaS infrastructure.

Given my five years of engineering experience, specialized track record in monolith-to-microservice migrations, and database optimization, I was hoping we could explore a base salary of $145,000, which aligns closer with current market rates for senior roles with this stack. 

I am confident that my experience with Node.js and low-latency systems will allow me to immediately contribute to CloudScale's core features. I look forward to finding a mutually beneficial agreement and starting this journey together.

Best regards,

Jane Doe
(555) 019-2834

─────────────────────────────────────────────
QUICK WIN: Check Glassdoor and levels.fyi for the exact target company salary bands before sending your negotiation email.
─────────────────────────────────────────────`,

  "rejection-recovery-reply": `Subject: Thank You - Senior Software Engineer Application - Jane Doe

Dear [Hiring Manager Name],

Thank you for letting me know about your decision. While I am disappointed I won't be joining the team at this stage, I sincerely appreciate the time you and the engineering panel spent discussing the Senior Software Engineer position with me.

I remain incredibly impressed by CloudScale's technology and culture. Could you please keep my profile on file for future opportunities that align with my backend architecture and microservices background? I would also be grateful for any quick feedback you might have on my interview performance.

Thank you again for the opportunity, and I wish CloudScale continued success.

Warm regards,

Jane Doe

─────────────────────────────────────────────
QUICK WIN: Add the recruiters and engineering panel members on LinkedIn with a personalized thank-you note to keep the network connection warm.
─────────────────────────────────────────────`,

  "30-day-job-search-plan": `WEEK 1 — FOUNDATIONS (Days 1–7)
  Goal: Optimize profiles and assets for Node.js/TypeScript backend roles.
  Daily Actions (5 specific, not vague):
  1. Add exact keywords (microservices, RESTful APIs, query tuning) to LinkedIn.
  2. Map 20 target companies in the B2B SaaS space.
  3. Customize cover letter hook paragraphs for target startups.
  4. Build a Kanban tracker using Notion.
  5. Connect with 3 tech recruiters on LinkedIn.
  Daily Outreach Target: 2 recruiters/EMs.
  Tracking Method: Notion Application Board.
  Energy Tip: Limit screen time to 4 hours, then step away.

WEEK 2 — OUTREACH (Days 8–14)
  Goal: Engage target connections and secure initial informational calls.
  Daily Actions (5 specific):
  1. Send 3 personalized connection requests to Engineering Managers.
  2. Send follow-up notes to any recruiter who viewed your profile.
  3. Write a short tech post on LinkedIn discussing Redis caching.
  4. Attend a virtual local tech meetup or webinar.
  5. Request feedback on your resume from a senior industry peer.
  Daily Outreach Target: 4 messages.
  Tracking Method: Google Sheets.
  Energy Tip: Take a 30-minute walk mid-afternoon to refresh.

WEEK 3 — APPLICATIONS (Days 15–21)
  Goal: Submit high-quality, tailored applications to active job postings.
  Daily Actions (5 specific):
  1. Submit tailored resumes and cover letters to 2 active job openings.
  2. Research the engineering structure for the companies applied to.
  3. Follow up with connections inside those target companies.
  4. Solve 2 medium system design challenges.
  5. Review core JavaScript event-loop concepts.
  Daily Outreach Target: 3 follow-ups.
  Tracking Method: Notion.
  Energy Tip: Block weekends entirely for rest and non-tech activities.

WEEK 4 — FOLLOW-UPS & INTERVIEWS (Days 22–30)
  Goal: Transition leads into active interviews and follow up on pending reviews.
  Daily Actions (5 specific):
  1. Follow up on applications sent in Week 3.
  2. Prepare answers for 10 core interview questions.
  3. Complete a mock system design interview.
  4. Set up your home office for video calls (test camera/mic).
  5. Follow up with EMs who did not reply to previous outreach.
  Daily Outreach Target: 4 messages.
  Tracking Method: Notion.
  Energy Tip: Focus on breathing exercises before calls to lower stress.

TRACKER TEMPLATE:
| Company | Role | Date Applied | Status | Follow-up Date | Notes |

3 SIGNS YOU'RE ON TRACK:
1. You receive profile views from recruiters at target companies within 48 hours of outreach.
2. You maintain your daily output target without feeling overwhelmed.
3. You progress to initial recruiter phone screens.

3 SIGNS YOU NEED TO PIVOT:
1. You submit 15+ applications and receive immediate automatic filters.
2. Your response rate on LinkedIn outreach is below 10%.
3. You experience screen fatigue and lack motivation.

─────────────────────────────────────────────
QUICK WIN: Set up your job tracking spreadsheet today and load your first three target companies.
─────────────────────────────────────────────`,

  "resume-analyzer": `TOP SKILLS IDENTIFIED:
- **Node.js & Backend Architecture** (Evidence: Engineered a real-time data streaming pipeline and migrated monolithic core services to microservices).
- **PostgreSQL Performance Tuning** (Evidence: Optimized database query indexing, lowering latency by 150ms and costs by 12%).
- **React & Frontend UI development** (Evidence: Scaled systems to 50k MAU, collaborated on dashboard redesigns raising CTR by 22%).
- **CI/CD Integration** (Evidence: Standardized GitHub Actions pipelines, reducing build times from 40 to under 10 minutes).

TOP EXPERIENCES IDENTIFIED:
- **Legacy Monolith Migration** (Evidence: Re-architected system structure, raising uptime from 99.2% to 99.95% at InnovateTech).
- **Real-time Pipeline Engineering** (Evidence: Integrated Redis caching to speed up data ingestion, reducing streaming latency by 35%).
- **Payment Gateways Scaling** (Evidence: Scaled billing transactions by integrating Stripe/PayPal, processing $500k+ in secure transaction volume).

ROLES THIS CANDIDATE SHOULD TARGET:
  Role Title: Senior Full Stack Engineer
  Why Strong Fit: Balanced React and Node.js expertise with 5 years of experience.
  Estimated Interview Callback Rate: High callback rate (75%+) due to strong stack.
  Seniority to Target: Senior
  Industries to Prioritise: B2B SaaS, FinTech

  Role Title: Senior Backend Engineer
  Why Strong Fit: High experience in PostgreSQL tuning, microservices, and streaming pipelines.
  Estimated Interview Callback Rate: High callback rate (80%+) matching core JD requirements.
  Seniority to Target: Senior
  Industries to Prioritise: Cloud Infrastructure, SaaS

RESUME STRENGTH SCORE: 82 / 100
  Summary:          17/20 — Summary is clear but should state target seniority more explicitly.
  Work Experience:  26/30 — Metrics are strong, including latency reductions and cost savings.
  Skills Section:   16/20 — Good stack grouping, but should put cloud infrastructure at the front.
  Education:        11/15 — Solid degree, but graduated dates are included.
  Formatting:       12/15 — Clear chronological structure, but margins are a bit tight.

TOP 5 IMPROVEMENTS TO MAKE RIGHT NOW:
1. Move TypeScript and Node.js to the front of your technical skills line.
2. Change the title "Software Engineer" to "Senior Software Engineer" in your summary to align with target role seniority.
3. Remove graduation year from the education section to save space and reduce age bias.
4. Elaborate on the "AWS cloud infrastructure" utilized during the microservices project.
5. Replace general phrases like "Collaborated with designers" with direct actions like "Co-designed client interfaces".

─────────────────────────────────────────────
QUICK WIN: Remove graduation year from your education section to keep the focus purely on your technical achievements.
─────────────────────────────────────────────`,

  "interview-likelihood-predictor": `INTERVIEW LIKELIHOOD: YES
CONFIDENCE LEVEL: HIGH
MATCH PERCENTAGE: 78%

IF YES:
  Top 3 reasons this resume gets shortlisted:
  1. Direct, measurable achievements matching the tech stack (Node.js, React, Redis, PostgreSQL).
  2. Experience with legacy monolith-to-microservice migration, which is highly sought after for senior scaling roles.
  3. Solid tenure (5 years) with progression in responsibilities and team leadership.
  Double down on: Emphasize the microservices transition and the metrics associated with it (99.95% uptime, 35% latency reduction).
  Proactively address in interview: Be prepared to answer questions about infrastructure automation (Terraform) since cloud roles expect IaC.

─────────────────────────────────────────────
QUICK WIN: Add a brief line about using CloudFormation or Terraform to your CI/CD bullet point to address any cloud infrastructure gaps.
─────────────────────────────────────────────`,

  "resume-cover-letter-builder-from-scratch": `RESUME OUTPUT:

  Professional Summary
  Results-driven Software Engineer with 5 years of experience specializing in backend architecture, real-time data pipelines, and responsive React interfaces. Expert in building low-latency microservices using Node.js and optimizing database configurations. Proven history of mentoring development teams, cutting cloud server costs, and accelerating delivery cycles.

  Skills Section
  - Technical Skills: JavaScript (ES6+), TypeScript, SQL, Node.js, Express, React, Python, Django
  - Soft Skills: Technical Mentorship, Team Collaboration, Agile Methodologies, Problem Solving
  - Tools & Platforms: PostgreSQL, Redis, Docker, AWS (S3, EC2, RDS), Git, Jest, GitHub Actions

  Work Experience
  - **Migrated legacy monolithic software** into a microservices architecture using Node.js, improving system uptime from 99.2% to 99.95%.
  - **Engineered a real-time data streaming pipeline** using Node.js and Redis, which reduced processing latency by 35%.
  - **Optimized PostgreSQL queries**, reducing average API response times by 150ms and lowering annual server costs by 12%.

  Education
  - Bachelor of Science in Computer Science | University of Texas at Austin (Graduated May 2021 | GPA: 3.7/4.0)

---

COVER LETTER OUTPUT:

Dear CloudScale Hiring Team,

PARAGRAPH 1 — THE HOOK
As SaaS systems scale, monolithic backend services often become the bottleneck for user experience. At InnovateTech, I resolved this by decoupling our core monolith into a Node.js microservices architecture, raising overall uptime from 99.2% to 99.95%. I am eager to apply this optimization mindset to the Senior Software Engineer role at CloudScale Technologies.

PARAGRAPH 2 — THE PROOF
At InnovateTech, I built a real-time data pipeline using Node.js and Redis that reduced processing latency by 35%. In addition, my refactoring of PostgreSQL indexes cut API response times by 150ms and reduced server costs by 12% annually. I also spearheaded testing initiatives, establishing Jest frameworks that raised team code coverage to 88%.

PARAGRAPH 3 — THE FIT
CloudScale’s emphasis on high-throughput backend architecture is a perfect match for my background. I have successfully automated pipelines using GitHub Actions to cut deployment times to under 10 minutes, ensuring fast and safe product iterations.

CLOSING — THE CTA
I look forward to discussing how my experience in backend microservices and database query optimization can help CloudScale scale its core SaaS applications.

Sincerely,

Jane Doe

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
QUICK WIN: Print this resume as a PDF and scan it through a free online ATS checker to verify keyword density matches the job description.
─────────────────────────────────────────────`
};
