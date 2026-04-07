'use client';
import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { db } from '@/lib/db';
import { useAuth } from '@/lib/auth';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import type { Gig, Proposal, User } from '@/types';

export default function GigDetailClient({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { user, loadSession } = useAuth();
  const [gig, setGig] = useState<Gig | null>(null);
  const [client, setClient] = useState<User | null>(null);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [showProposalForm, setShowProposalForm] = useState(false);
  const [proposalForm, setProposalForm] = useState({ cover_letter: '', bid_amount: '', estimated_days: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => { loadSession(); }, [loadSession]);

  useEffect(() => {
    const g = db.gigs.getById(id);
    if (g) {
      setGig(g);
      setClient(db.users.getById(g.client_id) || null);
      const props = db.proposals.getByGigId(id).sort((a, b) => (b.ai_score || 0) - (a.ai_score || 0));
      setProposals(props);
    }
  }, [id]);

  const handleSubmitProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !gig) return;
    setSubmitting(true);
    setTimeout(() => {
      db.proposals.create({
        gig_id: gig.id,
        freelancer_id: user.id,
        cover_letter: proposalForm.cover_letter,
        bid_amount: parseFloat(proposalForm.bid_amount),
        estimated_days: parseInt(proposalForm.estimated_days),
      });
      setSubmitting(false);
      setSubmitted(true);
      setShowProposalForm(false);
      setProposals(db.proposals.getByGigId(id).sort((a, b) => (b.ai_score || 0) - (a.ai_score || 0)));
    }, 1500);
  };

  const handleHire = (proposal: Proposal) => {
    if (!user || !gig) return;
    db.proposals.update(proposal.id, { status: 'accepted' });
    db.gigs.update(gig.id, { status: 'in_progress' });
    const contract = db.contracts.create({
      gig_id: gig.id,
      client_id: gig.client_id,
      freelancer_id: proposal.freelancer_id,
      amount: proposal.bid_amount,
      deliverables: gig.description,
    });
    db.payments.create({
      contract_id: contract.id,
      stripe_payment_id: `pi_${Date.now()}`,
      amount: proposal.bid_amount,
      status: 'paid',
    });
    router.push(`/chat/${contract.id}`);
  };

  if (!gig) return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="glass" style={{ padding: 60, textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Gig not found</h2>
          <p style={{ color: 'var(--text-secondary)' }}>This gig may have been removed</p>
        </div>
      </div>
    </div>
  );

  const formatBudget = (n: number) => `₹${n.toLocaleString('en-IN')}`;
  const isOwner = user?.id === gig.client_id;
  const isFreelancer = user?.role === 'freelancer';
  const alreadyApplied = proposals.some(p => p.freelancer_id === user?.id);

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <div style={{ padding: '100px 24px 40px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 32, alignItems: 'start' }}>
          {/* Main Content */}
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
                <span className="badge badge-primary">{gig.category}</span>
                <span className={`badge ${gig.status === 'open' ? 'badge-success' : 'badge-warning'}`}>
                  {gig.status.replace('_', ' ').toUpperCase()}
                </span>
              </div>
              <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 16, lineHeight: 1.3, letterSpacing: -0.5 }}>
                {gig.title}
              </h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, fontWeight: 700, color: '#fff',
                }}>{client?.full_name?.charAt(0)}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{client?.full_name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    ★ {client?.rating} · {client?.total_reviews} reviews
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass"
              style={{ padding: 32, marginBottom: 24 }}
            >
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Project Description</h2>
              <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
                {gig.description}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass"
              style={{ padding: 32, marginBottom: 24 }}
            >
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Required Skills</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {gig.skills_required.map(s => (
                  <span key={s} style={{
                    padding: '6px 14px', borderRadius: 'var(--radius-full)',
                    background: 'rgba(108, 92, 231, 0.1)', fontSize: 13,
                    color: 'var(--accent-secondary)', border: '1px solid rgba(108, 92, 231, 0.2)',
                  }}>{s}</span>
                ))}
              </div>
            </motion.div>

            {/* Proposals Section */}
            {(isOwner || user?.role === 'admin') && proposals.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>
                  Proposals <span style={{ color: 'var(--text-muted)', fontSize: 16 }}>({proposals.length})</span>
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {proposals.map((p, i) => {
                    const freelancer = db.users.getById(p.freelancer_id);
                    return (
                      <div key={p.id} className="glass card-hover" style={{ padding: 24 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{
                              width: 44, height: 44, borderRadius: '50%',
                              background: `linear-gradient(135deg, ${i === 0 ? '#fdcb6e' : '#6c5ce7'}, ${i === 0 ? '#e17055' : '#a29bfe'})`,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: 16, fontWeight: 700, color: '#fff',
                            }}>{freelancer?.full_name?.charAt(0)}</div>
                            <div>
                              <div style={{ fontSize: 15, fontWeight: 600 }}>{freelancer?.full_name}</div>
                              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                                ★ {freelancer?.rating} · ₹{freelancer?.hourly_rate}/hr · {freelancer?.total_reviews} reviews
                              </div>
                            </div>
                          </div>
                          {p.ai_score && (
                            <div style={{
                              padding: '8px 16px', borderRadius: 'var(--radius-md)',
                              background: p.ai_score >= 90 ? 'rgba(0, 184, 148, 0.15)' : p.ai_score >= 75 ? 'rgba(253, 203, 110, 0.15)' : 'rgba(225, 112, 85, 0.15)',
                              border: `1px solid ${p.ai_score >= 90 ? 'rgba(0, 184, 148, 0.3)' : p.ai_score >= 75 ? 'rgba(253, 203, 110, 0.3)' : 'rgba(225, 112, 85, 0.3)'}`,
                              textAlign: 'center',
                            }}>
                              <div style={{
                                fontSize: 20, fontWeight: 800,
                                color: p.ai_score >= 90 ? 'var(--success)' : p.ai_score >= 75 ? 'var(--warning)' : 'var(--danger)',
                              }}>{p.ai_score}</div>
                              <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600 }}>AI SCORE</div>
                            </div>
                          )}
                        </div>

                        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 16 }}>
                          {p.cover_letter}
                        </p>

                        {p.ai_strengths.length > 0 && (
                          <div style={{ marginBottom: 12 }}>
                            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--success)', marginBottom: 6 }}>✓ Strengths</div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                              {p.ai_strengths.map((s, j) => (
                                <span key={j} style={{
                                  padding: '3px 10px', borderRadius: 'var(--radius-full)',
                                  background: 'rgba(0, 184, 148, 0.1)', fontSize: 11, color: 'var(--success)',
                                }}>{s}</span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div style={{
                          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                          paddingTop: 16, borderTop: '1px solid var(--glass-border)',
                        }}>
                          <div>
                            <span className="gradient-text" style={{ fontSize: 20, fontWeight: 800 }}>
                              {formatBudget(p.bid_amount)}
                            </span>
                            <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 8 }}>
                              · {p.estimated_days} days
                            </span>
                          </div>
                          {isOwner && p.status === 'pending' && gig.status === 'open' && (
                            <button onClick={() => handleHire(p)} className="btn-primary" style={{ padding: '10px 24px', fontSize: 13 }}>
                              Hire & Pay
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div style={{ position: 'sticky', top: 96 }}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-strong"
              style={{ padding: 28, marginBottom: 20 }}
            >
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 4 }}>BUDGET</div>
                <div className="gradient-text" style={{ fontSize: 36, fontWeight: 800 }}>{formatBudget(gig.budget)}</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>Proposals</div>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>{gig.proposals_count}</div>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>Status</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: gig.status === 'open' ? 'var(--success)' : 'var(--warning)' }}>
                    {gig.status.replace('_', ' ')}
                  </div>
                </div>
              </div>

              {isFreelancer && gig.status === 'open' && !alreadyApplied && !submitted && (
                <button onClick={() => setShowProposalForm(!showProposalForm)} className="btn-primary" style={{ width: '100%', padding: 14 }}>
                  Submit Proposal
                </button>
              )}
              {alreadyApplied && (
                <div className="badge badge-success" style={{ width: '100%', justifyContent: 'center', padding: 12 }}>
                  ✓ Proposal Submitted
                </div>
              )}
              {submitted && (
                <div className="badge badge-success" style={{ width: '100%', justifyContent: 'center', padding: 12 }}>
                  ✓ Proposal Submitted & AI Ranked!
                </div>
              )}
              {!user && (
                <a href="/login" className="btn-primary" style={{ width: '100%', padding: 14, display: 'block', textAlign: 'center' }}>
                  Sign In to Apply
                </a>
              )}
            </motion.div>

            {/* Proposal Form */}
            {showProposalForm && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-strong"
                style={{ padding: 28 }}
              >
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Your Proposal</h3>
                <form onSubmit={handleSubmitProposal} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' }}>Cover Letter</label>
                    <textarea
                      value={proposalForm.cover_letter}
                      onChange={(e) => setProposalForm({ ...proposalForm, cover_letter: e.target.value })}
                      className="input-field"
                      rows={5}
                      placeholder="Explain why you're the best fit..."
                      required
                      style={{ resize: 'vertical' }}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' }}>Bid Amount (₹)</label>
                      <input
                        type="number"
                        value={proposalForm.bid_amount}
                        onChange={(e) => setProposalForm({ ...proposalForm, bid_amount: e.target.value })}
                        className="input-field"
                        placeholder="50000"
                        required
                        min={1}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' }}>Est. Days</label>
                      <input
                        type="number"
                        value={proposalForm.estimated_days}
                        onChange={(e) => setProposalForm({ ...proposalForm, estimated_days: e.target.value })}
                        className="input-field"
                        placeholder="30"
                        required
                        min={1}
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn-primary" style={{ padding: 14 }} disabled={submitting}>
                    {submitting ? '🧠 AI Analyzing...' : 'Submit & AI Rank'}
                  </button>
                </form>
              </motion.div>
            )}
          </div>
        </div>
      </div>
      <Footer />

      <style jsx>{`
        @media (max-width: 860px) {
          div[style*="grid-template-columns: 1fr 380px"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
