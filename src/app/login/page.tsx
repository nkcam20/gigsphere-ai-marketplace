'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/lib/auth';
import Navbar from '@/components/layout/Navbar';

export default function LoginPage() {
  const router = useRouter();
  const { login, loginAsDemo } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (result.success) {
      const user = useAuth.getState().user;
      if (user?.role === 'admin') router.push('/admin');
      else if (user?.role === 'client') router.push('/dashboard/client');
      else router.push('/dashboard/freelancer');
    } else {
      setError(result.error || 'Invalid credentials. Try a demo account below.');
    }
  };

  const handleDemoLogin = (role: 'client' | 'freelancer' | 'admin') => {
    loginAsDemo(role);
    if (role === 'admin') router.push('/admin');
    else if (role === 'client') router.push('/dashboard/client');
    else router.push('/dashboard/freelancer');
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        minHeight: '100vh', padding: '100px 24px 40px',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong"
          style={{ width: '100%', maxWidth: 440, padding: 40 }}
        >
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Welcome Back</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Sign in to your GigSphere account</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: 'block', color: 'var(--text-secondary)' }}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: 'block', color: 'var(--text-secondary)' }}>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div style={{
                padding: 12, borderRadius: 'var(--radius-sm)',
                background: 'rgba(225, 112, 85, 0.1)',
                border: '1px solid rgba(225, 112, 85, 0.3)',
                color: 'var(--danger)', fontSize: 13,
              }}>{error}</div>
            )}

            <button type="submit" className="btn-primary" style={{ width: '100%', padding: 14 }} disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div style={{ margin: '24px 0', textAlign: 'center', position: 'relative' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1, background: 'var(--glass-border)' }} />
            <span style={{ background: 'var(--bg-tertiary)', padding: '0 16px', position: 'relative', fontSize: 12, color: 'var(--text-muted)' }}>
              Or try a demo account
            </span>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            {[
              { role: 'client' as const, label: '👔 Client', color: '#6c5ce7' },
              { role: 'freelancer' as const, label: '💻 Freelancer', color: '#00cec9' },
              { role: 'admin' as const, label: '🛡️ Admin', color: '#fd79a8' },
            ].map(d => (
              <button
                key={d.role}
                onClick={() => handleDemoLogin(d.role)}
                style={{
                  flex: 1, padding: '12px 8px', borderRadius: 'var(--radius-md)',
                  background: `${d.color}15`, border: `1px solid ${d.color}30`,
                  color: d.color, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {d.label}
              </button>
            ))}
          </div>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text-secondary)' }}>
            Don&apos;t have an account?{' '}
            <Link href="/signup" style={{ color: 'var(--accent-secondary)', fontWeight: 600 }}>Sign up</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
