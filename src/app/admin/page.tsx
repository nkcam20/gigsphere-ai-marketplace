'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { db } from '@/lib/db';
import { useAuth } from '@/lib/auth';
import Navbar from '@/components/layout/Navbar';
import type { User, Gig, Contract, Payment } from '@/types';

const DashboardScene = dynamic(() => import('@/components/3d/DashboardScene'), { ssr: false });

export default function AdminDashboard() {
  const router = useRouter();
  const { user, loadSession } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [gigs, setGigs] = useState<Gig[]>([]);
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [tab, setTab] = useState<'overview' | 'users' | 'gigs' | 'payments'>('overview');

  useEffect(() => { loadSession(); }, [loadSession]);

  useEffect(() => {
    if (user && user.role !== 'admin') { router.push('/'); return; }
    setUsers(db.users.getAll());
    setGigs(db.gigs.getAll());
    setContracts(db.contracts.getAll());
    setPayments(db.payments.getAll());
  }, [user, router]);

  if (!user || user.role !== 'admin') return null;

  const totalRevenue = payments.reduce((s, p) => s + p.amount, 0);
  const platformFee = totalRevenue * 0.1;
  const freelancers = users.filter(u => u.role === 'freelancer');
  const clients = users.filter(u => u.role === 'client');

  const metrics = [
    { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString('en-IN')}`, color: '#00cec9', icon: '💰', sub: `Platform fee: ₹${platformFee.toLocaleString('en-IN')}` },
    { label: 'Total Users', value: users.length.toString(), color: '#6c5ce7', icon: '👥', sub: `${clients.length} clients · ${freelancers.length} freelancers` },
    { label: 'Active Gigs', value: gigs.filter(g => g.status === 'open').length.toString(), color: '#fd79a8', icon: '🎯', sub: `${gigs.length} total gigs` },
    { label: 'Contracts', value: contracts.length.toString(), color: '#fdcb6e', icon: '📋', sub: `${contracts.filter(c => c.status === 'active').length} active` },
  ];

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <div style={{ padding: '100px 24px 40px', maxWidth: 1400, margin: '0 auto', position: 'relative' }}>
        <DashboardScene />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: -0.5 }}>
              Admin <span className="gradient-text">Dashboard</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>Platform overview and management</p>
          </motion.div>

          {/* Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginBottom: 32 }}>
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass card-hover"
                style={{ padding: 28 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 8 }}>{m.label}</div>
                    <div style={{ fontSize: 32, fontWeight: 800, color: m.color, marginBottom: 4 }}>{m.value}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{m.sub}</div>
                  </div>
                  <div style={{ fontSize: 32 }}>{m.icon}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', padding: 4, width: 'fit-content' }}>
            {(['overview', 'users', 'gigs', 'payments'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  padding: '10px 20px', borderRadius: 'var(--radius-sm)', fontSize: 13, fontWeight: 600,
                  background: tab === t ? 'rgba(108, 92, 231, 0.2)' : 'transparent',
                  color: tab === t ? 'var(--accent-secondary)' : 'var(--text-secondary)',
                  border: 'none', cursor: 'pointer', textTransform: 'capitalize', transition: 'all 0.2s',
                }}
              >{t}</button>
            ))}
          </div>

          {/* Users Table */}
          {(tab === 'overview' || tab === 'users') && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: 24, marginBottom: 32, overflow: 'auto' }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Users ({users.length})</h2>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                    {['User', 'Email', 'Role', 'Rating', 'Reviews', 'Joined'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600, fontSize: 11, letterSpacing: 1 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{
                            width: 32, height: 32, borderRadius: '50%',
                            background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 12, fontWeight: 700, color: '#fff',
                          }}>{u.full_name.charAt(0)}</div>
                          <span style={{ fontWeight: 600 }}>{u.full_name}</span>
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{u.email}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <span className={`badge ${u.role === 'admin' ? 'badge-warning' : u.role === 'client' ? 'badge-primary' : 'badge-success'}`} style={{ fontSize: 10 }}>
                          {u.role.toUpperCase()}
                        </span>
                      </td>
                      <td style={{ padding: '12px 16px', color: '#fdcb6e' }}>{u.rating > 0 ? `★ ${u.rating}` : '—'}</td>
                      <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{u.total_reviews}</td>
                      <td style={{ padding: '12px 16px', color: 'var(--text-muted)' }}>{new Date(u.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}

          {/* Gigs Table */}
          {(tab === 'overview' || tab === 'gigs') && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: 24, marginBottom: 32, overflow: 'auto' }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Gigs ({gigs.length})</h2>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                    {['Title', 'Category', 'Budget', 'Status', 'Proposals', 'Created'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600, fontSize: 11, letterSpacing: 1 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {gigs.map(g => (
                    <tr key={g.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                      <td style={{ padding: '12px 16px', fontWeight: 600, maxWidth: 250, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{g.title}</td>
                      <td style={{ padding: '12px 16px' }}><span className="badge badge-primary" style={{ fontSize: 10 }}>{g.category}</span></td>
                      <td style={{ padding: '12px 16px' }}><span className="gradient-text" style={{ fontWeight: 700 }}>₹{g.budget.toLocaleString('en-IN')}</span></td>
                      <td style={{ padding: '12px 16px' }}>
                        <span className={`badge ${g.status === 'open' ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: 10 }}>
                          {g.status.toUpperCase()}
                        </span>
                      </td>
                      <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{g.proposals_count}</td>
                      <td style={{ padding: '12px 16px', color: 'var(--text-muted)' }}>{new Date(g.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}

          {/* Payments */}
          {(tab === 'overview' || tab === 'payments') && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: 24, overflow: 'auto' }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Payments ({payments.length})</h2>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                    {['Payment ID', 'Contract', 'Amount', 'Platform Fee', 'Status', 'Date'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600, fontSize: 11, letterSpacing: 1 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {payments.map(p => (
                    <tr key={p.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                      <td style={{ padding: '12px 16px', fontFamily: 'monospace', fontSize: 11, color: 'var(--text-muted)' }}>{p.stripe_payment_id}</td>
                      <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{p.contract_id.slice(0, 8)}...</td>
                      <td style={{ padding: '12px 16px' }}><span className="gradient-text" style={{ fontWeight: 700 }}>₹{p.amount.toLocaleString('en-IN')}</span></td>
                      <td style={{ padding: '12px 16px', color: 'var(--success)' }}>₹{(p.amount * 0.1).toLocaleString('en-IN')}</td>
                      <td style={{ padding: '12px 16px' }}><span className="badge badge-success" style={{ fontSize: 10 }}>{p.status.toUpperCase()}</span></td>
                      <td style={{ padding: '12px 16px', color: 'var(--text-muted)' }}>{new Date(p.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
