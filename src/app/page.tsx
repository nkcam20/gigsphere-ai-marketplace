'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const HeroScene = dynamic(() => import('@/components/3d/HeroScene'), { ssr: false });

const stats = [
  { label: 'Active Freelancers', value: '12,000+' },
  { label: 'Projects Completed', value: '45,000+' },
  { label: 'Client Satisfaction', value: '98.5%' },
  { label: 'Total Payouts', value: '₹200Cr+' },
];

const features = [
  {
    icon: '🧠',
    title: 'AI-Powered Matching',
    desc: 'Our Claude AI engine analyzes proposals, ranks candidates by skill match, experience, and quality to find your perfect freelancer.',
  },
  {
    icon: '⚡',
    title: 'Real-Time Collaboration',
    desc: 'Built-in chat with real-time messaging, file sharing, and project milestone tracking. Stay connected with your team.',
  },
  {
    icon: '🔒',
    title: 'Secure Payments',
    desc: 'Stripe-powered escrow payments protect both clients and freelancers. Pay only when satisfied with the deliverables.',
  },
  {
    icon: '🌍',
    title: 'Global Talent Pool',
    desc: 'Access thousands of verified professionals across development, design, AI/ML, blockchain, and more.',
  },
  {
    icon: '📊',
    title: 'Smart Analytics',
    desc: 'Track project progress, spending, and performance with intuitive dashboards and AI-generated insights.',
  },
  {
    icon: '🛡️',
    title: 'Trust & Safety',
    desc: 'Verified profiles, reviews, and dispute resolution ensure a safe and transparent marketplace for everyone.',
  },
];

const categories = [
  { name: 'Web Development', count: '2.4K gigs', color: '#6c5ce7' },
  { name: 'AI/ML Engineering', count: '1.2K gigs', color: '#00cec9' },
  { name: 'UI/UX Design', count: '1.8K gigs', color: '#fd79a8' },
  { name: 'Mobile Development', count: '1.5K gigs', color: '#fdcb6e' },
  { name: 'Blockchain', count: '800 gigs', color: '#e17055' },
  { name: 'DevOps & Cloud', count: '1.1K gigs', color: '#a29bfe' },
];

const testimonials = [
  {
    name: 'David Kim',
    role: 'CTO, NexaFlow',
    text: 'GigSphere\'s AI matching found us the perfect developer in 24 hours. The quality of talent here is unmatched.',
    rating: 5,
  },
  {
    name: 'Elena Rodriguez',
    role: 'Senior Designer',
    text: 'As a freelancer, GigSphere has been a game-changer. The platform is intuitive, payments are fast, and the AI scoring helps me stand out.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Founder, DataBridge',
    text: 'We\'ve hired 15 freelancers through GigSphere. The escrow system gives us confidence, and the results speak for themselves.',
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      {/* Hero */}
      <section style={{
        position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', overflow: 'hidden', padding: '120px 24px 80px',
      }}>
        <HeroScene />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 800 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 20px',
              borderRadius: 'var(--radius-full)', background: 'rgba(108, 92, 231, 0.15)',
              border: '1px solid rgba(108, 92, 231, 0.3)', marginBottom: 24,
              fontSize: 13, fontWeight: 600, color: 'var(--accent-secondary)',
            }}>
              ✨ AI-Powered Talent Matching
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{ fontSize: 'clamp(40px, 7vw, 72px)', fontWeight: 900, lineHeight: 1.1, marginBottom: 24, letterSpacing: -2 }}
          >
            Find Elite Talent<br />
            <span className="gradient-text">Powered by AI</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ fontSize: 18, color: 'var(--text-secondary)', marginBottom: 40, lineHeight: 1.7 }}
          >
            GigSphere uses advanced AI to match your project with the perfect freelancer.
            Post a gig, get ranked proposals, and hire with confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Link href="/signup" className="btn-primary" style={{ padding: '16px 36px', fontSize: 16 }}>
              Start Hiring — Free
            </Link>
            <Link href="/gigs" className="btn-secondary" style={{ padding: '16px 36px', fontSize: 16 }}>
              Browse Gigs
            </Link>
          </motion.div>
        </div>

        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 200,
          background: 'linear-gradient(to bottom, transparent, var(--bg-primary))',
        }} />
      </section>

      {/* Stats */}
      <section style={{ padding: '0 24px 80px' }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24,
        }}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass card-hover"
              style={{ padding: 32, textAlign: 'center' }}
            >
              <div className="gradient-text" style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <h2 className="section-title">
              Why Choose <span className="gradient-text">GigSphere</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '12px auto 0' }}>
              Everything you need to build great products with world-class freelancers
            </p>
          </motion.div>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24,
          }}>
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass card-hover"
                style={{ padding: 32 }}
              >
                <div style={{ fontSize: 40, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <h2 className="section-title">Popular Categories</h2>
            <p className="section-subtitle" style={{ margin: '12px auto 0' }}>
              Browse thousands of projects across top categories
            </p>
          </motion.div>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20,
          }}>
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.02, y: -4 }}
              >
                <Link href="/gigs" className="glass" style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '24px 28px', cursor: 'pointer', transition: 'all 0.3s',
                  borderColor: `${cat.color}22`,
                }}>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{cat.name}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{cat.count}</div>
                  </div>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: `${cat.color}20`, display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    color: cat.color, fontSize: 18,
                  }}>→</div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <h2 className="section-title">Loved by Thousands</h2>
            <p className="section-subtitle" style={{ margin: '12px auto 0' }}>
              See what our users have to say about GigSphere
            </p>
          </motion.div>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24,
          }}>
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass card-hover"
                style={{ padding: 32 }}
              >
                <div style={{ marginBottom: 16, display: 'flex', gap: 2 }}>
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} style={{ color: '#fdcb6e', fontSize: 16 }}>★</span>
                  ))}
                </div>
                <p style={{
                  fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7,
                  marginBottom: 24, fontStyle: 'italic',
                }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #6c5ce7, #fd79a8)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: 14, color: '#fff',
                  }}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong"
          style={{
            maxWidth: 900, margin: '0 auto', padding: '60px 40px',
            textAlign: 'center', position: 'relative', overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', top: -100, right: -100, width: 300, height: 300,
            background: 'radial-gradient(circle, rgba(108,92,231,0.2), transparent)',
            borderRadius: '50%',
          }} />
          <div style={{
            position: 'absolute', bottom: -100, left: -100, width: 300, height: 300,
            background: 'radial-gradient(circle, rgba(253,121,168,0.15), transparent)',
            borderRadius: '50%',
          }} />
          <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16, position: 'relative', letterSpacing: -0.5 }}>
            Ready to Build Something <span className="gradient-text">Amazing</span>?
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text-secondary)', marginBottom: 32, position: 'relative', lineHeight: 1.7 }}>
            Join thousands of clients and freelancers already using GigSphere to create exceptional products.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', position: 'relative', flexWrap: 'wrap' }}>
            <Link href="/signup" className="btn-primary" style={{ padding: '16px 36px', fontSize: 16 }}>
              Get Started Free
            </Link>
            <Link href="/gigs" className="btn-secondary" style={{ padding: '16px 36px', fontSize: 16 }}>
              Explore Marketplace
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
