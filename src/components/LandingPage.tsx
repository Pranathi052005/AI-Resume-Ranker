import React, { useState, useEffect } from 'react';
import { Sparkles, Terminal, FileText, CheckCircle2, Shield, BrainCircuit, Rocket } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (route: 'landing' | 'auth' | 'dashboard' | 'feature') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const [hologramRot, setHologramRot] = useState({ rx: 25, ry: -20, rz: 10 });
  const [terminalLines, setTerminalLines] = useState<string[]>([
    '[SYSTEM] AI Resume Ranker v3.0 initialized...',
    '[INFO] Sandbox database loaded client-side.'
  ]);

  // Handle active log simulation to animate the console panel
  useEffect(() => {
    const logs = [
      '[SCANNER] Laser emitter calibrated successfully.',
      '[INFO] ATS checklist verification: ACTIVE.',
      '[MODEL] Gemini analysis framework ready.',
      '[SUCCESS] Ingested candidate_resume.docx.',
      '[ATS] Format checklist check: PASSED.',
      '[VERDICT] Callback likelihood predicted at 88%.',
      '[READY] Ready for new candidate profile upload.'
    ];
    let idx = 0;
    const interval = setInterval(() => {
      setTerminalLines(prev => {
        const next = [...prev.slice(1), logs[idx]];
        idx = (idx + 1) % logs.length;
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // 3D Card Hover Effect Helper
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within the element.
    const y = e.clientY - rect.top;  // y position within the element.
    
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    
    // Degrees rotation limits
    const angleX = (yc - y) / 10; // Up to 10deg
    const angleY = (x - xc) / 10; // Up to 10deg
    
    card.style.setProperty('--rx', `${angleX}deg`);
    card.style.setProperty('--ry', `${angleY}deg`);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  };

  // Hologram 3D mouse tilt tracking
  const handleHologramMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    
    // Base rotational tilts: rx(25), ry(-20), rz(10)
    const rx = 25 + (yc - y) / 10;
    const ry = -20 + (x - xc) / 10;
    const rz = 10 + (x - xc) / 20;
    
    setHologramRot({ rx, ry, rz });
  };

  const handleHologramMouseLeave = () => {
    setHologramRot({ rx: 25, ry: -20, rz: 10 });
  };

  return (
    <div className="landing-container animate-fade" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      
      {/* Dynamic Grid Background Overlay */}
      <div className="landing-grid-bg"></div>

      {/* Landing Navbar */}
      <header className="app-header" style={{ margin: '1.5rem', zIndex: 10 }}>
        <div className="logo-group">
          <Sparkles className="logo-icon" size={26} />
          <div className="logo-text">
            <h1>AI Resume Ranker</h1>
            <div className="logo-tagline">Recruiter-Grade Systems</div>
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => onNavigate('auth')}>
          <span>Enter Platform</span>
          <Rocket size={14} />
        </button>
      </header>

      {/* Main Hero Showcase */}
      <main className="landing-hero-grid" style={{ zIndex: 5 }}>
        
        {/* Left Side: Call to Action Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', textAlign: 'left', maxWidth: '620px' }}>
          <div className="landing-badge animate-slide-up" style={{ margin: '0' }}>
            <BrainCircuit size={13} style={{ color: 'hsl(var(--accent-secondary))' }} />
            <span>AI-Driven Candidate Optimization</span>
          </div>

          <h2 style={{
            fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            background: 'linear-gradient(135deg, hsl(var(--text-primary)) 30%, hsla(var(--text-primary), 0.6) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: '0.5rem 0'
          }}>
            Forge Resumes That <span style={{ color: 'hsl(var(--accent-secondary))', textShadow: 'var(--glow-secondary)' }}>Get Shortlisted</span>
          </h2>

          <p style={{ 
            fontSize: 'clamp(1.1rem, 2vw, 1.3rem)', 
            color: 'hsl(var(--accent-accent))', 
            margin: '0', 
            lineHeight: 1.3, 
            fontStyle: 'italic', 
            fontWeight: 600,
            textShadow: '0 0 10px hsla(var(--accent-accent), 0.2)'
          }}>
            "Building fast in your own way."
          </p>

          <p style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)', color: 'hsl(var(--text-secondary))', margin: '0', lineHeight: 1.6 }}>
            Built by senior recruiters and ATS architects. Audit, rank, tailor, and optimize your application materials in a secure client-side sandbox. 
          </p>

          <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
            <button className="btn btn-primary" style={{ padding: '0.85rem 2rem', fontSize: '1rem' }} onClick={() => onNavigate('auth')}>
              <span>Get Started Free</span>
              <Rocket size={16} />
            </button>
          </div>
        </div>

        {/* Right Side: Interactive 3D Scanner Hologram Console */}
        <div className="hologram-container animate-slide-up" onMouseMove={handleHologramMouseMove} onMouseLeave={handleHologramMouseLeave}>
          
          {/* Radial Laser Glow behind sheet */}
          <div className="hologram-glow"></div>

          {/* Interactive Document Sheet in 3D */}
          <div 
            className="hologram-sheet" 
            style={{
              transform: `perspective(1200px) rotateX(${hologramRot.rx}deg) rotateY(${hologramRot.ry}deg) rotateZ(${hologramRot.rz}deg)`
            }}
          >
            {/* Slicing Laser Bar */}
            <div className="laser-scanner"></div>

            {/* Resume Mockup Structure */}
            <div className="skeleton-line header" style={{ transform: 'translateZ(10px)' }}></div>
            <div className="skeleton-line sub" style={{ transform: 'translateZ(5px)' }}></div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.75rem', transform: 'translateZ(2px)' }}>
              <div className="skeleton-line" style={{ width: '90%' }}></div>
              <div className="skeleton-line" style={{ width: '85%' }}></div>
              <div className="skeleton-line" style={{ width: '50%' }}></div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.75rem', transform: 'translateZ(2px)' }}>
              <div className="skeleton-line" style={{ width: '95%' }}></div>
              <div className="skeleton-line" style={{ width: '70%' }}></div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.75rem', transform: 'translateZ(2px)' }}>
              <div className="skeleton-line" style={{ width: '40%' }}></div>
            </div>
          </div>

          {/* Floating Parallax Badges */}
          <div 
            className="hotspot-pill green"
            style={{
              top: '80px',
              left: '40px',
              transform: `perspective(1200px) rotateX(${hologramRot.rx}deg) rotateY(${hologramRot.ry}deg) rotateZ(${hologramRot.rz}deg) translateZ(40px)`
            }}
          >
            <CheckCircle2 size={12} />
            <span>Score: 92%</span>
          </div>

          <div 
            className="hotspot-pill teal"
            style={{
              top: '190px',
              right: '20px',
              transform: `perspective(1200px) rotateX(${hologramRot.rx}deg) rotateY(${hologramRot.ry}deg) rotateZ(${hologramRot.rz}deg) translateZ(55px)`
            }}
          >
            <BrainCircuit size={12} />
            <span>+12 Keywords</span>
          </div>

          <div 
            className="hotspot-pill pink"
            style={{
              bottom: '100px',
              left: '60px',
              transform: `perspective(1200px) rotateX(${hologramRot.rx}deg) rotateY(${hologramRot.ry}deg) rotateZ(${hologramRot.rz}deg) translateZ(30px)`
            }}
          >
            <Rocket size={12} />
            <span>ATS Approved</span>
          </div>

          {/* Mini active terminal logger */}
          <div className="terminal-scroll-panel">
            {terminalLines.map((line, lIdx) => (
              <div key={lIdx} style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {line}
              </div>
            ))}
          </div>

        </div>

      </main>

      {/* 3D Glass Cards Section */}
      <div className="landing-3d-grid animate-slide-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', width: '100%', maxWidth: '1100px', margin: '0 auto 3rem auto', zIndex: 5 }}>
        
        <div 
          className="landing-3d-card glass-panel" 
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            '--rx': '0deg',
            '--ry': '0deg',
            transform: 'perspective(1000px) rotateX(var(--rx)) rotateY(var(--ry))',
            transition: 'transform 0.1s ease-out, box-shadow var(--transition-fast)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            cursor: 'pointer'
          } as React.CSSProperties}
        >
          <div className="feature-icon-wrapper" style={{ width: '48px', height: '48px', color: 'hsl(var(--accent-primary))', background: 'hsla(var(--accent-primary), 0.1)', borderColor: 'hsla(var(--accent-primary), 0.2)' }}>
            <FileText size={22} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>ATS Decryption</h3>
          <p style={{ fontSize: '0.875rem', color: 'hsl(var(--text-muted))', lineHeight: 1.5 }}>
            Scan your resume against strict parser checks. Identify hidden format anomalies, check keyword weights, and get a precise callback prediction score.
          </p>
        </div>

        <div 
          className="landing-3d-card glass-panel"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            '--rx': '0deg',
            '--ry': '0deg',
            transform: 'perspective(1000px) rotateX(var(--rx)) rotateY(var(--ry))',
            transition: 'transform 0.1s ease-out, box-shadow var(--transition-fast)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            cursor: 'pointer'
          } as React.CSSProperties}
        >
          <div className="feature-icon-wrapper" style={{ width: '48px', height: '48px', color: 'hsl(var(--accent-secondary))', background: 'hsla(var(--accent-secondary), 0.1)', borderColor: 'hsla(var(--accent-secondary), 0.2)' }}>
            <Terminal size={22} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>CV Re-Tailoring</h3>
          <p style={{ fontSize: '0.875rem', color: 'hsl(var(--text-muted))', lineHeight: 1.5 }}>
            Decouple monolithic job lists. Align experience bullet points, rewrite summaries, and embed high-frequency keywords using impact-first recruiter verbs.
          </p>
        </div>

        <div 
          className="landing-3d-card glass-panel"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            '--rx': '0deg',
            '--ry': '0deg',
            transform: 'perspective(1000px) rotateX(var(--rx)) rotateY(var(--ry))',
            transition: 'transform 0.1s ease-out, box-shadow var(--transition-fast)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            cursor: 'pointer'
          } as React.CSSProperties}
        >
          <div className="feature-icon-wrapper" style={{ width: '48px', height: '48px', color: 'hsl(var(--accent-accent))', background: 'hsla(var(--accent-accent), 0.1)', borderColor: 'hsla(var(--accent-accent), 0.2)' }}>
            <Shield size={22} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Client-Side Security</h3>
          <p style={{ fontSize: '0.875rem', color: 'hsl(var(--text-muted))', lineHeight: 1.5 }}>
            Your private data is never sent to third-party database logs. Resumes, credentials, and settings remain entirely saved in your local browser sandbox.
          </p>
        </div>

      </div>

      {/* Landing Footer */}
      <footer style={{ borderTop: '1px solid var(--border-glass)', padding: '1.5rem', textAlign: 'center', zIndex: 10 }}>
        <p style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}>
          <CheckCircle2 size={13} style={{ color: 'hsl(var(--accent-secondary))' }} />
          AI Resume Ranker Platform • 100% Client-Side Sandbox.
        </p>
      </footer>

    </div>
  );
};
