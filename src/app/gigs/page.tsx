'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { db } from '@/lib/db';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import type { Gig } from '@/types';

export default function GigsPage() {
  const [gigs, setGigs] = useState<Gig[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'budget_high' | 'budget_low'>('newest');
  const categories = db.getCategories();

  useEffect(() => {
    let filtered = db.gigs.getAll({ search, category: category || undefined, status: 'open' });
    if (sortBy === 'budget_high') filtered.sort((a, b) => b.budget - a.budget);
    if (sortBy === 'budget_low') filtered.sort((a, b) => a.budget - b.budget);
    setGigs(filtered);
  }, [search, category, sortBy]);

  const formatBudget = (n: number) => n >= 1000 ? `₹${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}L` : `₹${n}`;
  const timeAgo = (d: string) => {
    const diff = Date.now() - new Date(d).getTime();
    const days = Math.floor(diff / 86400000);
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 30) return `${days}d ago`;
    return `${Math.floor(days / 30)}mo ago`;
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <div style={{ padding: '100px 24px 40px', maxWidth: 1400, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 8, letterSpacing: -0.5 }}>
            Browse <span className="gradient-text">Gigs</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 32 }}>
            Find your next project from top clients worldwide
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass"
          style={{
            padding: 20, marginBottom: 32,
            display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center',
          }}
        >
          <div style={{ flex: '1 1 300px' }}>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field"
              placeholder="🔍 Search gigs by title or keyword..."
              style={{ background: 'rgba(255,255,255,0.02)' }}
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-field"
            style={{ flex: '0 1 200px', cursor: 'pointer' }}
          >
            <option value="">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="input-field"
            style={{ flex: '0 1 180px', cursor: 'pointer' }}
          >
            <option value="newest">Newest First</option>
            <option value="budget_high">Budget: High → Low</option>
            <option value="budget_low">Budget: Low → High</option>
          </select>
        </motion.div>

        {/* Results Count */}
        <div style={{ marginBottom: 20, fontSize: 14, color: 'var(--text-muted)' }}>
          {gigs.length} gig{gigs.length !== 1 ? 's' : ''} found
        </div>

        {/* Gig Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: 20 }}>
          {gigs.map((gig, i) => {
            const client = db.users.getById(gig.client_id);
            return (
              <motion.div
                key={gig.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={`/gigs/${gig.id}`}>
                  <div className="glass card-hover" style={{ padding: 28, height: '100%', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                      <span className="badge badge-primary" style={{ fontSize: 11 }}>{gig.category}</span>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{timeAgo(gig.created_at)}</span>
                    </div>

                    <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10, lineHeight: 1.4 }}>{gig.title}</h3>
                    <p style={{
                      fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6,
                      marginBottom: 16, display: '-webkit-box', WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical', overflow: 'hidden',
                    }}>
                      {gig.description}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                      {gig.skills_required.slice(0, 4).map(s => (
                        <span key={s} style={{
                          padding: '4px 10px', borderRadius: 'var(--radius-full)',
                          background: 'rgba(108, 92, 231, 0.08)', fontSize: 11,
                          color: 'var(--accent-secondary)', border: '1px solid rgba(108, 92, 231, 0.15)',
                        }}>{s}</span>
                      ))}
                      {gig.skills_required.length > 4 && (
                        <span style={{ fontSize: 11, color: 'var(--text-muted)', padding: '4px 0' }}>
                          +{gig.skills_required.length - 4} more
                        </span>
                      )}
                    </div>

                    <div style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      paddingTop: 16, borderTop: '1px solid var(--glass-border)',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                          width: 28, height: 28, borderRadius: '50%',
                          background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 11, fontWeight: 700, color: '#fff',
                        }}>{client?.full_name?.charAt(0) || '?'}</div>
                        <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{client?.full_name}</span>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div className="gradient-text" style={{ fontSize: 18, fontWeight: 800 }}>{formatBudget(gig.budget)}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{gig.proposals_count} proposals</div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {gigs.length === 0 && (
          <div className="glass" style={{ padding: 60, textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>No gigs found</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
