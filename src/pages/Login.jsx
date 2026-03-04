import { useState, useEffect, useRef } from 'react';
import '../styles/auth.css';

export default function Login({ onLogin, onGoSignup }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState('');
  const canvasRef = useRef(null);

  // Animated particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.5 + 0.1,
    }));

    const blobs = [
      { x: W * 0.2, y: H * 0.3, r: 300, hue: 38, speed: 0.003 },
      { x: W * 0.8, y: H * 0.7, r: 250, hue: 20, speed: 0.004 },
      { x: W * 0.5, y: H * 0.1, r: 200, hue: 50, speed: 0.005 },
    ];

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#06060f';
      ctx.fillRect(0, 0, W, H);

      // Animated blobs
      blobs.forEach((b, i) => {
        const x = b.x + Math.sin(t * b.speed + i) * 80;
        const y = b.y + Math.cos(t * b.speed + i) * 60;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, b.r);
        grad.addColorStop(0, `hsla(${b.hue}, 80%, 50%, 0.12)`);
        grad.addColorStop(1, `hsla(${b.hue}, 80%, 50%, 0)`);
        ctx.beginPath();
        ctx.arc(x, y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      });

      // Particles
      particles.forEach(p => {
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > W) p.dx *= -1;
        if (p.y < 0 || p.y > H) p.dy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 162, 97, ${p.opacity})`;
        ctx.fill();
      });

      // Connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(244, 162, 97, ${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      t++;
      animId = requestAnimationFrame(draw);
    };

    draw();

    const onResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', onResize); };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const users = JSON.parse(localStorage.getItem('rf_users') || '[]');
      const match = users.find(u => u.email === email && u.password === password);
      if (match) { onLogin(match); }
      else { setError('Invalid email or password.'); }
    }, 1200);
  };

  return (
    <div className="auth-root">
      <canvas ref={canvasRef} className="auth-canvas" />

      <div className="auth-card login-card">
        {/* Logo */}
        <div className="auth-logo">
          <span className="auth-logo-icon">🍽</span>
          <span className="auth-logo-text">RecipeFinder</span>
        </div>

        <div className="auth-header">
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Sign in to your culinary universe</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Email */}
          <div className={`auth-field ${focused === 'email' ? 'focused' : ''} ${email ? 'has-value' : ''}`}>
            <label className="auth-label">Email Address</label>
            <div className="auth-input-wrap">
              <span className="auth-input-icon">✉</span>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused('')}
                className="auth-input"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
          </div>

          {/* Password */}
          <div className={`auth-field ${focused === 'password' ? 'focused' : ''} ${password ? 'has-value' : ''}`}>
            <label className="auth-label">Password</label>
            <div className="auth-input-wrap">
              <span className="auth-input-icon">🔒</span>
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                onFocus={() => setFocused('password')}
                onBlur={() => setFocused('')}
                className="auth-input"
                placeholder="••••••••"
                autoComplete="current-password"
              />
              <button type="button" className="auth-eye" onClick={() => setShowPass(s => !s)}>
                {showPass ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          {error && <div className="auth-error"><span>⚠</span> {error}</div>}

          <button type="submit" className={`auth-btn ${loading ? 'loading' : ''}`} disabled={loading}>
            {loading ? <span className="auth-spinner" /> : 'Sign In'}
          </button>
        </form>

        <div className="auth-divider"><span>or</span></div>

        <p className="auth-switch">
          Don't have an account?{' '}
          <button type="button" className="auth-link" onClick={onGoSignup}>
            Create one →
          </button>
        </p>
      </div>
    </div>
  );
}