'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { db } from '@/lib/db';
import { useAuth } from '@/lib/auth';
import Navbar from '@/components/layout/Navbar';

export default function PostGigPage() {
  const router = useRouter();
  const { user, loadSession } = useAuth();
  const [form, setForm] = useState({
    title: '', description: '', budget: '', category: '', skills_required: [] as string[],
  });
  const [skillInput, setSkillInput] = useState('');
  const [loading, setLoading] = useState(false);
  const categories = db.getCategories();
  const allSkills = db.getAllSkills();
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => { loadSession(); }, [loadSession]);

  useEffect(() => {
    if (skillInput.length > 0) {
      setSuggestions(allSkills.filter(s =>
        s.toLowerCase().includes(skillInput.toLowerCase()) && !form.skills_required.includes(s)
      ).slice(0, 6));
    } else {
      setSuggestions([]);
    }
  }, [skillInput, form.skills_required, allSkills]);

  const addSkill = (skill: string) => {
    if (!form.skills_required.includes(skill)) {
      setForm({ ...form, skills_required: [...form.skills_required, skill] });
    }
    setSkillInput('');
    setSuggestions([]);
  };

  const removeSkill = (skill: string) => {
    setForm({ ...form, skills_required: form.skills_required.filter(s => s !== skill) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { router.push('/login'); return; }
    setLoading(true);
    setTimeout(() => {
      const gig = db.gigs.create({
        client_id: user.id,
        title: form.title,
        description: form.description,
        budget: parseFloat(form.budget),
        category: form.category,
        skills_required: form.skills_required,
      });
      router.push(`/gigs/${gig.id}`);
    }, 800);
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <div style={{ padding: '100px 24px 40px', maxWidth: 700, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: -0.5 }}>
            Post a <span className="gradient-text">New Gig</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 32 }}>
            Describe your project and let AI match you with the best talent
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="glass-strong"
          style={{ padding: 36, display: 'flex', flexDirection: 'column', gap: 24 }}
        >
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, display: 'block' }}>Project Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="input-field"
              placeholder="e.g., Build AI-Powered Analytics Dashboard"
              required
            />
          </div>

          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, display: 'block' }}>Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field"
              rows={8}
              placeholder="Describe your project in detail. Include requirements, deliverables, and timeline expectations..."
              required
              style={{ resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, display: 'block' }}>Budget (USD)</label>
              <input
                type="number"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="input-field"
                placeholder="10000"
                required
                min={100}
              />
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, display: 'block' }}>Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="input-field"
                required
                style={{ cursor: 'pointer' }}
              >
                <option value="">Select category</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, display: 'block' }}>Required Skills</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') { e.preventDefault(); if (skillInput.trim()) addSkill(skillInput.trim()); }
                }}
                className="input-field"
                placeholder="Type a skill and press Enter..."
              />
              {suggestions.length > 0 && (
                <div style={{
                  position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 10,
                  background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)',
                  borderRadius: 'var(--radius-md)', marginTop: 4, overflow: 'hidden',
                }}>
                  {suggestions.map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => addSkill(s)}
                      style={{
                        display: 'block', width: '100%', padding: '10px 16px', textAlign: 'left',
                        background: 'transparent', color: 'var(--text-primary)', fontSize: 13,
                        borderBottom: '1px solid var(--glass-border)', cursor: 'pointer',
                      }}
                    >{s}</button>
                  ))}
                </div>
              )}
            </div>
            {form.skills_required.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                {form.skills_required.map(s => (
                  <span key={s} style={{
                    padding: '6px 12px', borderRadius: 'var(--radius-full)',
                    background: 'rgba(108, 92, 231, 0.15)', fontSize: 12,
                    color: 'var(--accent-secondary)', display: 'flex', alignItems: 'center', gap: 6,
                    border: '1px solid rgba(108, 92, 231, 0.25)',
                  }}>
                    {s}
                    <button type="button" onClick={() => removeSkill(s)} style={{
                      background: 'transparent', color: 'var(--accent-secondary)',
                      fontSize: 14, lineHeight: 1, cursor: 'pointer',
                    }}>×</button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <button type="submit" className="btn-primary" style={{ padding: 16, fontSize: 15, marginTop: 8 }} disabled={loading}>
            {loading ? 'Publishing...' : '🚀 Publish Gig'}
          </button>
        </motion.form>
      </div>
    </div>
  );
}
