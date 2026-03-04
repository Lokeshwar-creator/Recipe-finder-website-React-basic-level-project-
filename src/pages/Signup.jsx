import { useState, useEffect, useRef } from 'react';
import '../styles/auth.css';

const requirements = [
  { test: v => v.length >= 8, label: 'At least 8 characters' },
  { test: v => /[A-Z]/.test(v), label: 'One uppercase letter' },
  { test: v => /[0-9]/.test(v), label: 'One number' },
  { test: v => /[^A-Za-z0-9]/.test(v), label: 'One special character' },
];

export default function Signup({ onSignup, onGoLogin }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState('');
  const [step, setStep] = useState(1);
  const canvasRef = useRef(null);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const strength = requirements.filter(r => r.test(form.password)).length;
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength];
  const strengthColor = ['', '#e63946', '#F4A261', '#e9c46a', '#57CC99'][strength];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    // Floating food emojis
    const emojis = ['🍕', '🍜', '🥗', '🍣', '🥘', '🍰', '🥑', '🍔', '🍛', '🌮'].map(e => ({
      emoji: e,
      x: Math.random() * W,
      y: Math.random() * H,
      size: Math.random() * 18 + 12,
      dx: (Math.random() - 0.5) * 0.3,
      dy: -Math.random() * 0.5 - 0.2,
      opacity: Math.random() * 0.15 + 0.05,
      rot: Math.random() * Math.PI * 2,
      drot: (Math.random() - 0.5) * 0.01,
    }));

    const rings = Array.from({ length: 5 }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 80 + i * 60,
      opacity: 0.03 + i * 0.01,
      speed: 0.002 + i * 0.001,
      phase: Math.random() * Math.PI * 2,
    }));

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // Deep dark bg
      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, '#06060f');
      bgGrad.addColorStop(0.5, '#0a0a18');
      bgGrad.addColorStop(1, '#06060f');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Glowing rings
      rings.forEach(ring => {
        const pulse = Math.sin(t * ring.speed + ring.phase) * 20;
        const grad = ctx.createRadialGradient(ring.x, ring.y, ring.r + pulse - 2, ring.x, ring.y, ring.r + pulse + 2);
        grad.addColorStop(0, `rgba(244,162,97,0)`);
        grad.addColorStop(0.5, `rgba(244,162,97,${ring.opacity})`);
        grad.addColorStop(1, `rgba(244,162,97,0)`);
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r + pulse, 0, Math.PI * 2);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 4;
        ctx.stroke();
      });

      // Gradient orbs
      const orbs = [
        { x: W * 0.15, y: H * 0.2, r: 280, c: '38,70%,55%' },
        { x: W * 0.85, y: H * 0.8, r: 320, c: '20,75%,50%' },
        { x: W * 0.7, y: H * 0.15, r: 200, c: '48,80%,60%' },
      ];
      orbs.forEach((o, i) => {
        const ox = o.x + Math.sin(t * 0.003 + i) * 50;
        const oy = o.y + Math.cos(t * 0.004 + i) * 40;
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, o.r);
        g.addColorStop(0, `hsla(${o.c},0.14)`);
        g.addColorStop(1, `hsla(${o.c},0)`);
        ctx.beginPath(); ctx.arc(ox, oy, o.r, 0, Math.PI * 2);
        ctx.fillStyle = g; ctx.fill();
      });

      // Floating emojis
      emojis.forEach(e => {
        e.x += e.dx; e.y += e.dy; e.rot += e.drot;
        if (e.x < -50) e.x = W + 50;
        if (e.x > W + 50) e.x = -50;
        if (e.y < -50) e.y = H + 50;
        ctx.save();
        ctx.globalAlpha = e.opacity;
        ctx.translate(e.x, e.y);
        ctx.rotate(e.rot);
        ctx.font = `${e.size}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(e.emoji, 0, 0);
        ctx.restore();
      });

      t++;
      animId = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', onResize); };
  }, []);

  const nextStep = (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim()) { setError('Please enter your name.'); return; }
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) { setError('Please enter a valid email.'); return; }
    setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (strength < 2) { setError('Please choose a stronger password.'); return; }
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const users = JSON.parse(localStorage.getItem('rf_users') || '[]');
      if (users.find(u => u.email === form.email)) { setError('Email already registered.'); return; }
      const newUser = { name: form.name, email: form.email, password: form.password };
      localStorage.setItem('rf_users', JSON.stringify([...users, newUser]));
      onSignup(newUser);
    }, 1400);
  };

  return (
    <div className="auth-root">
      <canvas ref={canvasRef} className="auth-canvas" />

      <div className="auth-card signup-card">
        <div className="auth-logo">
          <span className="auth-logo-icon">🍽</span>
          <span className="auth-logo-text">RecipeFinder</span>
        </div>

        {/* Step indicator */}
        <div className="auth-steps">
          <div className={`auth-step ${step >= 1 ? 'active' : ''}`}>
            <div className="auth-step-dot">{step > 1 ? '✓' : '1'}</div>
            <span>Your Info</span>
          </div>
          <div className="auth-step-line" />
          <div className={`auth-step ${step >= 2 ? 'active' : ''}`}>
            <div className="auth-step-dot">2</div>
            <span>Security</span>
          </div>
        </div>

        <div className="auth-header">
          <h1 className="auth-title">{step === 1 ? 'Create account' : 'Set your password'}</h1>
          <p className="auth-subtitle">
            {step === 1 ? 'Join thousands of food lovers' : `Welcome, ${form.name.split(' ')[0]}! Almost there.`}
          </p>
        </div>

        {step === 1 ? (
          <form onSubmit={nextStep} className="auth-form">
            <div className={`auth-field ${focused === 'name' ? 'focused' : ''}`}>
              <label className="auth-label">Full Name</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">👤</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => set('name', e.target.value)}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused('')}
                  className="auth-input"
                  placeholder="Gordon Ramsay"
                />
              </div>
            </div>

            <div className={`auth-field ${focused === 'email' ? 'focused' : ''}`}>
              <label className="auth-label">Email Address</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">✉</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => set('email', e.target.value)}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused('')}
                  className="auth-input"
                  placeholder="chef@example.com"
                />
              </div>
            </div>

            {error && <div className="auth-error"><span>⚠</span> {error}</div>}

            <button type="submit" className="auth-btn">Continue →</button>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form">
            <div className={`auth-field ${focused === 'password' ? 'focused' : ''}`}>
              <label className="auth-label">Password</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">🔒</span>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => set('password', e.target.value)}
                  onFocus={() => setFocused('password')}
                  onBlur={() => setFocused('')}
                  className="auth-input"
                  placeholder="••••••••"
                />
                <button type="button" className="auth-eye" onClick={() => setShowPass(s => !s)}>
                  {showPass ? '🙈' : '👁'}
                </button>
              </div>

              {form.password && (
                <div className="auth-strength">
                  <div className="auth-strength-bar">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="auth-strength-seg"
                        style={{ background: i <= strength ? strengthColor : '#2a2a3e' }} />
                    ))}
                  </div>
                  <span style={{ color: strengthColor, fontSize: '12px', fontWeight: 600 }}>{strengthLabel}</span>
                </div>
              )}

              {form.password && (
                <ul className="auth-requirements">
                  {requirements.map((r, i) => (
                    <li key={i} style={{ color: r.test(form.password) ? '#57CC99' : '#555' }}>
                      <span>{r.test(form.password) ? '✓' : '○'}</span> {r.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className={`auth-field ${focused === 'confirm' ? 'focused' : ''}`}>
              <label className="auth-label">Confirm Password</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">🔑</span>
                <input
                  type="password"
                  value={form.confirm}
                  onChange={e => set('confirm', e.target.value)}
                  onFocus={() => setFocused('confirm')}
                  onBlur={() => setFocused('')}
                  className="auth-input"
                  placeholder="••••••••"
                />
                {form.confirm && (
                  <span className="auth-match-icon">
                    {form.password === form.confirm ? '✅' : '❌'}
                  </span>
                )}
              </div>
            </div>

            {error && <div className="auth-error"><span>⚠</span> {error}</div>}

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="button" className="auth-btn auth-btn-ghost" onClick={() => setStep(1)}>← Back</button>
              <button type="submit" className={`auth-btn ${loading ? 'loading' : ''}`} disabled={loading} style={{ flex: 1 }}>
                {loading ? <span className="auth-spinner" /> : 'Create Account 🎉'}
              </button>
            </div>
          </form>
        )}

        <div className="auth-divider"><span>or</span></div>

        <p className="auth-switch">
          Already have an account?{' '}
          <button type="button" className="auth-link" onClick={onGoLogin}>Sign in →</button>
        </p>
      </div>
    </div>
  );
}