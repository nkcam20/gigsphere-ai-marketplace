'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { db } from '@/lib/db';
import { useAuth } from '@/lib/auth';
import Navbar from '@/components/layout/Navbar';
import type { Proposal, Contract } from '@/types';

const DashboardScene = dynamic(() => import('@/components/3d/DashboardScene'), { ssr: false });

export default function FreelancerDashboard() {
  const router = useRouter();
  const { user, loadSession } = useAuth();
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [tab, setTab] = useState<'overview' | 'proposals' | 'contracts'>('overview');

  useEffect(() => { loadSession(); }, [loadSession]);

  useEffect(() => {
    if (!user) return;
    if (user.role !== 'freelancer') { router.push('/dashboard/client'); return; }
    setProposals(db.proposals.getByFreelancerId(user.id));
    setContracts(db.contracts.getByUserId(user.id));
  }, [user, router]);

  if (!user) return null;

  const totalEarned = contracts.reduce((sum, c) => sum + c.amount, 0);
  const activeContracts = contracts.filter(c => c.status === 'active').length;
  const pendingProposals = proposals.filter(p => p.status === 'pending').length;
  const avgScore = proposals.length > 0 ?
    Math.round(proposals.reduce((sum, p) => sum + (p.ai_score || 0), 0) / proposals.length) : 0;

  const metrics = [
    { label: 'Total Earned', value: `₹${totalEarned.toLocaleString('en-IN')}`, color: '#00cec9', icon: '💰' },
    { label: 'Active Jobs', value: activeContracts.toString(), color: '#6c5ce7', icon: '🔥' },
    { label: 'Pending', value: pendingProposals.toString(), color: '#fdcb6e', icon: '⏳' },
    { label: 'Avg AI Score', value: avgScore.toString(), color: '#fd79a8', icon: '🧠' },
  ];

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <div style={{ padding: '100px 24px 40px', maxWidth: 1400, margin: '0 auto', position: 'relative' }}>
        <DashboardScene />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: -0.5 }}>
              Welcome back, <span className="gradient-text">{user.full_name.split(' ')[0]}</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>Track your proposals, contracts, and earnings</p>
          </motion.div>

          {/* Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, marginBottom: 32 }}>
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass card-hover"
                style={{ padding: 24 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 8 }}>{m.label}</div>
                    <div style={{ fontSize: 28, fontWeight: 800, color: m.color }}>{m.value}</div>
                  </div>
                  <div style={{ fontSize: 28 }}>{m.icon}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass"
            style={{ padding: 20, marginBottom: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}
          >
            <Link href="/gigs" className="btn-primary" style={{ padding: '10px 20px', fontSize: 13 }}>🔍 Browse Gigs</Link>
            <Link href={`/profile/${user.id}`} className="btn-secondary" style={{ padding: '10px 20px', fontSize: 13 }}>✏️ Edit Profile</Link>
            <Link href="/chat" className="btn-secondary" style={{ padding: '10px 20px', fontSize: 13 }}>💬 Messages</Link>
          </motion.div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', padding: 4, width: 'fit-content' }}>
            {(['overview', 'proposals', 'contracts'] as const).map(t => (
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

          {/* Proposals */}
          {(tab === 'overview' || tab === 'proposals') && (
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Your Proposals</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {proposals.map((p, i) => {
                  const gig = db.gigs.getById(p.gig_id);
                  return (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link href={`/gigs/${p.gig_id}`}>
                        <div className="glass card-hover" style={{ padding: 24, cursor: 'pointer' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                            <div style={{ flex: 1, minWidth: 200 }}>
                              <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>{gig?.title || 'Unknown Gig'}</h3>
                              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                                <span className={`badge ${p.status === 'accepted' ? 'badge-success' : p.status === 'rejected' ? 'badge-danger' : 'badge-warning'}`} style={{ fontSize: 10 }}>
                                  {p.status.toUpperCase()}
                                </span>
                                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Bid: ₹{p.bid_amount.toLocaleString('en-IN')}</span>
                              </div>
                            </div>
                            {p.ai_score && (
                              <div style={{
                                padding: '6px 14px', borderRadius: 'var(--radius-md)',
                                background: p.ai_score >= 90 ? 'rgba(0, 184, 148, 0.15)' : 'rgba(253, 203, 110, 0.15)',
                                display: 'flex', alignItems: 'center', gap: 6,
                              }}>
                                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>AI</span>
                                <span style={{
                                  fontSize: 18, fontWeight: 800,
                                  color: p.ai_score >= 90 ? 'var(--success)' : 'var(--warning)',
                                }}>{p.ai_score}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
                {proposals.length === 0 && (
                  <div className="glass" style={{ padding: 48, textAlign: 'center' }}>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>📨</div>
                    <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>No proposals yet</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 20 }}>Browse gigs and submit your first proposal</p>
                    <Link href="/gigs" className="btn-primary" style={{ padding: '12px 28px' }}>Browse Gigs</Link>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Contracts */}
          {(tab === 'overview' || tab === 'contracts') && (
            <div style={{ marginTop: tab === 'overview' ? 32 : 0 }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Active Contracts</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {contracts.map((c, i) => {
                  const client = db.users.getById(c.client_id);
                  const gig = db.gigs.getById(c.gig_id);
                  return (
                    <motion.div
                      key={c.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link href={`/chat/${c.id}`}>
                        <div className="glass card-hover" style={{ padding: 24, cursor: 'pointer' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                              <div style={{
                                width: 40, height: 40, borderRadius: '50%',
                                background: 'linear-gradient(135deg, #6c5ce7, #fd79a8)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: 14, fontWeight: 700, color: '#fff',
                              }}>{client?.full_name?.charAt(0)}</div>
                              <div>
                                <div style={{ fontSize: 15, fontWeight: 600 }}>{gig?.title}</div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Client: {client?.full_name}</div>
                              </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                              <span className="badge badge-success">{c.status.toUpperCase()}</span>
                              <span className="gradient-text" style={{ fontSize: 18, fontWeight: 800 }}>₹{c.amount.toLocaleString('en-IN')}</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
                {contracts.length === 0 && (
                  <div className="glass" style={{ padding: 48, textAlign: 'center' }}>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>🤝</div>
                    <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>No active contracts</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Get hired to start working on contracts</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
