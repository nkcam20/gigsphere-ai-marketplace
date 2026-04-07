'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/lib/auth';
import Navbar from '@/components/layout/Navbar';

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [form, setForm] = useState({ email: '', password: '', full_name: '', role: 'freelancer' as 'client' | 'freelancer' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    const result = await signup(form);
    setLoading(false);
    if (result.success) {
      router.push(form.role === 'client' ? '/dashboard/client' : '/dashboard/freelancer');
    } else {
      setError(result.error || 'Signup failed');
    }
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
            <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Create Account</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Join the AI-powered freelancer marketplace</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: 'block', color: 'var(--text-secondary)' }}>Full Name</label>
              <input
                type="text"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                className="input-field"
                placeholder="John Doe"
                required
              />
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: 'block', color: 'var(--text-secondary)' }}>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: 'block', color: 'var(--text-secondary)' }}>Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="input-field"
                placeholder="Min 6 characters"
                required
                minLength={6}
              />
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 10, display: 'block', color: 'var(--text-secondary)' }}>I want to...</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { value: 'client' as const, label: 'Hire Talent', icon: '👔', desc: 'Post gigs & hire freelancers' },
                  { value: 'freelancer' as const, label: 'Find Work', icon: '💻', desc: 'Browse gigs & submit proposals' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setForm({ ...form, role: opt.value })}
                    style={{
                      padding: 16, borderRadius: 'var(--radius-md)', textAlign: 'center',
                      background: form.role === opt.value ? 'rgba(108, 92, 231, 0.15)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${form.role === opt.value ? 'rgba(108, 92, 231, 0.5)' : 'var(--glass-border)'}`,
                      color: 'var(--text-primary)', cursor: 'pointer', transition: 'all 0.2s',
                    }}
                  >
                    <div style={{ fontSize: 24, marginBottom: 8 }}>{opt.icon}</div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{opt.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{opt.desc}</div>
                  </button>
                ))}
              </div>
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
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text-secondary)' }}>
            Already have an account?{' '}
            <Link href="/login" style={{ color: 'var(--accent-secondary)', fontWeight: 600 }}>Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
