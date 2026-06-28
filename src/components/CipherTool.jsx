import { useState, useRef, useEffect, Fragment } from 'react';
import { encrypt, decrypt } from '../utils/polybiusCipher.js';

const LETTERS = ['A','B','C','D','E','F','G','H','I/J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];

export default function CipherTool({ onBack }) {
  const [mode, setMode] = useState('encrypt');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [hasOutput, setHasOutput] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleModeSwitch = (newMode) => {
    setMode(newMode);
    setInput('');
    setOutput('');
    setError('');
    setHasOutput(false);
  };

  const handleProcess = () => {
    setError('');
    const text = input.trim();
    if (!text) {
      setError(mode === 'encrypt' ? 'Please enter some text to encrypt.' : 'Please enter cipher codes to decrypt.');
      return;
    }
    try {
      const result = mode === 'encrypt' ? encrypt(text) : decrypt(text);
      setOutput(result);
      setHasOutput(true);
    } catch (e) {
      setError(e.message);
    }
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setError('');
    setHasOutput(false);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!hasOutput) return;
    navigator.clipboard.writeText(output).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleProcess();
    }
  };

  const handleRefCellClick = (letter, code) => {
    if (mode === 'encrypt') {
      const ch = letter === 'I/J' ? 'I' : letter;
      setInput(prev => prev + ch);
    } else {
      setInput(prev => (prev.length > 0 ? prev + ' ' : '') + code);
    }
    inputRef.current?.focus();
  };

  return (
    <section className="cipher-page active">
      <button className="back-btn" onClick={onBack}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        Back
      </button>

      <div className="cipher-header">
        <h1 className="cipher-page-title">Polybius Cipher</h1>
        <p className="cipher-page-sub">Transform your messages using ancient Greek cryptography</p>
      </div>

      <div className="cipher-tool">
        {/* Mode Toggle */}
        <div className="mode-toggle">
          <button
            className={`mode-btn${mode === 'encrypt' ? ' active' : ''}`}
            onClick={() => handleModeSwitch('encrypt')}
          >
            Encrypt
          </button>
          <button
            className={`mode-btn${mode === 'decrypt' ? ' active' : ''}`}
            onClick={() => handleModeSwitch('decrypt')}
          >
            Decrypt
          </button>
        </div>

        {/* I/J Info Note */}
        <div className="ij-note">
          <span className="ij-note-icon">ℹ</span>
          <span>
            Letter <strong>I</strong> encodes as <strong>24</strong> and letter <strong>J</strong> encodes as <strong>26</strong> (24 + 2).
            This way both letters are uniquely identified during encryption and decryption.
          </span>
        </div>

        {/* Input Card */}
        <div className="cipher-card">
          <div className="card-label">
            <div className="card-label-icon">✍</div>
            <span>{mode === 'encrypt' ? 'Plaintext Input' : 'Cipher Input'}</span>
          </div>
          <textarea
            ref={inputRef}
            className="cipher-textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={mode === 'encrypt' ? 'Enter your message here...' : 'Enter cipher codes (e.g. 23 15 31 31 34)...'}
          />
        </div>

        {/* Action Buttons */}
        <div className="cipher-actions">
          <button className={`btn-cipher ${mode === 'encrypt' ? 'btn-encrypt' : 'btn-decrypt'}`} onClick={handleProcess}>
            {mode === 'encrypt' ? 'Encrypt' : 'Decrypt'}
          </button>
          <button className="btn-clear" onClick={handleClear}>Clear All</button>
        </div>

        {/* Error */}
        {error && <div className="error-msg visible">⚠ {error}</div>}

        {/* Output Card */}
        <div className="cipher-card" style={{ position: 'relative' }}>
          <div className="card-label">
            <div className="card-label-icon">📜</div>
            <span>{mode === 'encrypt' ? 'Encrypted Output' : 'Decrypted Output'}</span>
          </div>
          <button className={`btn-copy${copied ? ' copied' : ''}`} onClick={handleCopy}>
            {copied ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy
              </>
            )}
          </button>
          <div className={`output-text${!hasOutput ? ' empty' : ''}`}>
            {hasOutput ? output : 'Your result will appear here...'}
          </div>
        </div>

        {/* Reference Grid */}
        <div className="cipher-reference">
          <div className="ref-title">Quick Reference — Polybius Square</div>
          <div className="ref-grid">
            <div className="ref-cell corner" />
            {[1,2,3,4,5].map(c => <div key={`h${c}`} className="ref-cell header">{c}</div>)}
            {[0,1,2,3,4].map(r => (
              <Fragment key={`row${r}`}>
                <div className="ref-cell header">{r + 1}</div>
                {[0,1,2,3,4].map(c => {
                  const idx = r * 5 + c;
                  const letter = LETTERS[idx];
                  const code = `${r + 1}${c + 1}`;
                  const isIJ = letter === 'I/J';
                  return (
                    <div
                      key={`c${r}${c}`}
                      className="ref-cell letter"
                      title={code}
                      style={isIJ ? { fontSize: '0.6rem', color: 'var(--color-gold)' } : undefined}
                      onClick={() => handleRefCellClick(letter, code)}
                    >
                      {letter}
                    </div>
                  );
                })}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
