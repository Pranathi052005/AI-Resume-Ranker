import React, { useState } from 'react';
import { Key, X, Eye, EyeOff, Shield, Check, Info } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiKey: string;
  onSaveKey: (key: string) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  apiKey,
  onSaveKey,
}) => {
  const [tempKey, setTempKey] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveKey(tempKey.trim());
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onClose();
    }, 1200);
  };

  const handleClear = () => {
    setTempKey('');
    onSaveKey('');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>
            <Key size={20} className="logo-icon" />
            <span>API Settings</span>
          </h3>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close settings">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSave}>
          <div className="modal-body">
            <p>
              To enable live analysis using Google Gemini models, provide your Google AI Studio API key.
              Otherwise, the application will run in <strong>Demo Mode</strong> using pre-generated high-fidelity data.
            </p>

            <div className="form-group" style={{ position: 'relative' }}>
              <label htmlFor="modal-api-key">Google Gemini API Key</label>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <div style={{ position: 'relative', flexGrow: 1 }}>
                  <input
                    id="modal-api-key"
                    type={showKey ? 'text' : 'password'}
                    className="input-field"
                    style={{ paddingRight: '2.5rem' }}
                    placeholder="Enter your API Key (AIzaSy...)"
                    value={tempKey}
                    onChange={(e) => setTempKey(e.target.value)}
                  />
                  <button
                    type="button"
                    style={{
                      position: 'absolute',
                      right: '0.75rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'hsl(var(--text-muted))',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                    onClick={() => setShowKey(!showKey)}
                    title={showKey ? "Hide key" : "Show key"}
                  >
                    {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {tempKey && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ padding: '0.625rem' }}
                    onClick={handleClear}
                    title="Clear key"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                gap: '0.5rem',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--border-glass)',
                padding: '0.75rem',
                borderRadius: '8px',
                fontSize: '0.8rem',
                color: 'hsl(var(--text-secondary))',
              }}
            >
              <Shield size={16} style={{ color: 'hsl(var(--accent-secondary))', flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Privacy Protected:</strong> Your API key is stored directly in your browser's local storage and is sent only to the official Google Gemini endpoint. No third-party servers are used.
              </div>
            </div>

            <div style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <Info size={14} style={{ color: 'hsl(var(--accent-secondary))' }} />
              <span>
                Don't have a key? Get one for free at{' '}
                <a
                  href="https://aistudio.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="api-key-link"
                >
                  Google AI Studio
                </a>
              </span>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className={`btn ${saveSuccess ? 'btn-accent' : 'btn-primary'}`}
              style={{ minWidth: '100px' }}
              disabled={saveSuccess}
            >
              {saveSuccess ? (
                <>
                  <Check size={16} /> Saved!
                </>
              ) : (
                'Save Key'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
