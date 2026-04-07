'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { db } from '@/lib/db';
import { useAuth } from '@/lib/auth';
import Navbar from '@/components/layout/Navbar';
import type { Gig, Contract } from '@/types';

const DashboardScene = dynamic(() => import('@/components/3d/DashboardScene'), { ssr: false });

export default function ClientDashboard() {
  const router = useRouter();
  const { user, loadSession } = useAuth();
  const [gigs, setGigs] = useState<Gig[]>([]);
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [tab, setTab] = useState<'overview' | 'gigs' | 'contracts'>('overview');

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  useEffect(() => {
    if (!user) return;
    if (user.role !== 'client') { router.push('/dashboard/freelancer'); return; }
    setGigs(db.gigs.getByClientId(user.id));
    setContracts(db.contracts.getByUserId(user.id));
  }, [user, router]);

  if (!user) return null;

  const totalSpent = contracts.reduce((sum, c) => sum + c.amount, 0);
  const activeContracts = contracts.filter(c => c.status === 'active').length;
  const openGigs = gigs.filter(g => g.status === 'open').length;

  const metrics = [
    { label: 'Total Spent', value: `₹${totalSpent.toLocaleString('en-IN')}`, color: '#6c5ce7', icon: '💰' },
    { label: 'Active Contracts', value: activeContracts.toString(), color: '#00cec9', icon: '📋' },
    { label: 'Open Gigs', value: openGigs.toString(), color: '#fd79a8', icon: '🎯' },
    { label: 'Total Gigs', value: gigs.length.toString(), color: '#fdcb6e', icon: '📊' },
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
            <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>Manage your projects and find top talent</p>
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

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', padding: 4, width: 'fit-content' }}>
            {(['overview', 'gigs', 'contracts'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  padding: '10px 20px', borderRadius: 'var(--radius-sm)', fontSize: 13, fontWeight: 600,
                  background: tab === t ? 'rgba(108, 92, 231, 0.2)' : 'transparent',
                  color: tab === t ? 'var(--accent-secondary)' : 'var(--text-secondary)',
                  border: 'none', cursor: 'pointer', textTransform: 'capitalize',
                  transition: 'all 0.2s',
                }}
              >{t}</button>
            ))}
          </div>

          {/* Content */}
          {(tab === 'overview' || tab === 'gigs') && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h2 style={{ fontSize: 20, fontWeight: 700 }}>Your Gigs</h2>
                <Link href="/gigs/new" className="btn-primary" style={{ padding: '10px 20px', fontSize: 13 }}>+ Post New Gig</Link>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {gigs.map((gig, i) => (
                  <motion.div
                    key={gig.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link href={`/gigs/${gig.id}`}>
                      <div className="glass card-hover" style={{ padding: 24, cursor: 'pointer',  display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                        <div style={{ flex: 1, minWidth: 200 }}>
                          <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                            <span className="badge badge-primary" style={{ fontSize: 10 }}>{gig.category}</span>
                            <span className={`badge ${gig.status === 'open' ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: 10 }}>
                              {gig.status.toUpperCase()}
                            </span>
                          </div>
                          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{gig.title}</h3>
                          <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{gig.proposals_count} proposals</p>
                        </div>
                        <div className="gradient-text" style={{ fontSize: 20, fontWeight: 800 }}>
                          ₹{gig.budget.toLocaleString('en-IN')}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
                {gigs.length === 0 && (
                  <div className="glass" style={{ padding: 48, textAlign: 'center' }}>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>📝</div>
                    <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>No gigs yet</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 20 }}>Post your first gig to start receiving proposals</p>
                    <Link href="/gigs/new" className="btn-primary" style={{ padding: '12px 28px' }}>Post a Gig</Link>
                  </div>
                )}
              </div>
            </div>
          )}

          {(tab === 'overview' || tab === 'contracts') && (
            <div style={{ marginTop: tab === 'overview' ? 32 : 0 }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Active Contracts</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {contracts.map((c, i) => {
                  const freelancer = db.users.getById(c.freelancer_id);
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
                                background: 'linear-gradient(135deg, #00cec9, #6c5ce7)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: 14, fontWeight: 700, color: '#fff',
                              }}>{freelancer?.full_name?.charAt(0)}</div>
                              <div>
                                <div style={{ fontSize: 15, fontWeight: 600 }}>{gig?.title}</div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>with {freelancer?.full_name}</div>
                              </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                              <span className={`badge ${c.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                                {c.status.toUpperCase()}
                              </span>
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
                    <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>No contracts yet</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Hire a freelancer to create your first contract</p>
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
