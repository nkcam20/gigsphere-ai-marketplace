'use client';
import { useState, useEffect, use } from 'react';
import { motion } from 'framer-motion';
import { db } from '@/lib/db';
import { useAuth } from '@/lib/auth';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import type { User, Review } from '@/types';

export default function ProfileClient({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user: currentUser, loadSession } = useAuth();
  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ bio: '', hourly_rate: '', skills: '' });

  useEffect(() => { loadSession(); }, [loadSession]);

  useEffect(() => {
    const u = db.users.getById(id);
    if (u) {
      setProfileUser(u);
      setReviews(db.reviews.getByUserId(id));
      setEditForm({ bio: u.bio, hourly_rate: u.hourly_rate.toString(), skills: u.skills.join(', ') });
    }
  }, [id]);

  const handleSave = () => {
    if (!profileUser) return;
    const updated = db.users.update(profileUser.id, {
      bio: editForm.bio,
      hourly_rate: parseFloat(editForm.hourly_rate) || 0,
      skills: editForm.skills.split(',').map(s => s.trim()).filter(Boolean),
    });
    if (updated) setProfileUser(updated);
    setEditing(false);
  };

  if (!profileUser) return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="glass" style={{ padding: 48, textAlign: 'center' }}>
          <h2 style={{ fontSize: 24, fontWeight: 700 }}>User not found</h2>
        </div>
      </div>
    </div>
  );

  const isOwn = currentUser?.id === profileUser.id;
  const completedContracts = db.contracts.getByUserId(profileUser.id).filter(c => c.status === 'completed' || c.status === 'active');

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <div style={{ padding: '100px 24px 40px', maxWidth: 900, margin: '0 auto' }}>
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong"
          style={{ padding: 40, marginBottom: 24, position: 'relative', overflow: 'hidden' }}
        >
          <div style={{
            position: 'absolute', top: -80, right: -80, width: 200, height: 200,
            background: 'radial-gradient(circle, rgba(108,92,231,0.15), transparent)',
            borderRadius: '50%',
          }} />

          <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap', position: 'relative' }}>
            <div style={{
              width: 90, height: 90, borderRadius: 20,
              background: 'linear-gradient(135deg, #6c5ce7, #fd79a8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 36, fontWeight: 800, color: '#fff', flexShrink: 0,
            }}>{profileUser.full_name.charAt(0)}</div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: 28, fontWeight: 800 }}>{profileUser.full_name}</h1>
                <span className={`badge ${profileUser.role === 'client' ? 'badge-primary' : profileUser.role === 'freelancer' ? 'badge-success' : 'badge-warning'}`}>
                  {profileUser.role.toUpperCase()}
                </span>
              </div>

              <div style={{ display: 'flex', gap: 20, marginBottom: 12, flexWrap: 'wrap' }}>
                {profileUser.rating > 0 && (
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                    <span style={{ color: '#fdcb6e' }}>★</span> {profileUser.rating} ({profileUser.total_reviews} reviews)
                  </span>
                )}
                {profileUser.hourly_rate > 0 && (
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                    💰 ${profileUser.hourly_rate}/hr
                  </span>
                )}
                <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>
                  📧 {profileUser.email}
                </span>
              </div>

              {!editing ? (
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  {profileUser.bio || 'No bio yet'}
                </p>
              ) : (
                <textarea
                  value={editForm.bio}
                  onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                  className="input-field"
                  rows={3}
                  style={{ marginBottom: 12 }}
                />
              )}
            </div>

            {isOwn && (
              <div>
                {!editing ? (
                  <button onClick={() => setEditing(true)} className="btn-secondary" style={{ padding: '8px 20px', fontSize: 12 }}>
                    ✏️ Edit Profile
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={handleSave} className="btn-primary" style={{ padding: '8px 20px', fontSize: 12 }}>Save</button>
                    <button onClick={() => setEditing(false)} className="btn-secondary" style={{ padding: '8px 20px', fontSize: 12 }}>Cancel</button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Skills */}
          {!editing ? (
            profileUser.skills.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 20 }}>
                {profileUser.skills.map(s => (
                  <span key={s} style={{
                    padding: '6px 14px', borderRadius: 'var(--radius-full)',
                    background: 'rgba(108, 92, 231, 0.1)', fontSize: 12,
                    color: 'var(--accent-secondary)', border: '1px solid rgba(108, 92, 231, 0.2)',
                  }}>{s}</span>
                ))}
              </div>
            )
          ) : (
            <div style={{ marginTop: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>
                Skills (comma-separated)
              </label>
              <input
                value={editForm.skills}
                onChange={(e) => setEditForm({ ...editForm, skills: e.target.value })}
                className="input-field"
              />
              {profileUser.role === 'freelancer' && (
                <div style={{ marginTop: 12 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>
                    Hourly Rate ($)
                  </label>
                  <input
                    type="number"
                    value={editForm.hourly_rate}
                    onChange={(e) => setEditForm({ ...editForm, hourly_rate: e.target.value })}
                    className="input-field"
                    style={{ width: 150 }}
                  />
                </div>
              )}
            </div>
          )}
        </motion.div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 32 }}>
          {[
            { label: 'Contracts', value: completedContracts.length, icon: '📋' },
            { label: 'Rating', value: profileUser.rating || 'N/A', icon: '⭐' },
            { label: 'Reviews', value: profileUser.total_reviews, icon: '💬' },
            { label: 'Member Since', value: new Date(profileUser.created_at).getFullYear(), icon: '📅' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="glass"
              style={{ padding: 20, textAlign: 'center' }}
            >
              <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>{s.value}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Reviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Reviews</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {reviews.map(r => {
              const reviewer = db.users.getById(r.reviewer_id);
              return (
                <div key={r.id} className="glass" style={{ padding: 24 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: '50%',
                        background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 13, fontWeight: 700, color: '#fff',
                      }}>{reviewer?.full_name?.charAt(0)}</div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>{reviewer?.full_name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{new Date(r.created_at).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 2 }}>
                      {Array.from({ length: r.rating }).map((_, j) => (
                        <span key={j} style={{ color: '#fdcb6e', fontSize: 14 }}>★</span>
                      ))}
                    </div>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{r.comment}</p>
                </div>
              );
            })}
            {reviews.length === 0 && (
              <div className="glass" style={{ padding: 40, textAlign: 'center' }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>⭐</div>
                <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>No reviews yet</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
