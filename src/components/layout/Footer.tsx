'use client';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '60px 24px 30px',
      background: 'rgba(10, 10, 15, 0.8)',
    }}>
      <div style={{
        maxWidth: 1400, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 40, marginBottom: 40,
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'linear-gradient(135deg, #6c5ce7, #fd79a8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, fontSize: 16, color: '#fff',
            }}>G</div>
            <span style={{ fontSize: 20, fontWeight: 700 }}>GigSphere</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.6 }}>
            AI-powered freelancer marketplace connecting talent with opportunity.
          </p>
        </div>
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: 'var(--text-primary)' }}>Platform</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link href="/gigs" style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Browse Gigs</Link>
            <Link href="/signup" style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Become a Freelancer</Link>
            <Link href="/gigs/new" style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Post a Gig</Link>
          </div>
        </div>
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: 'var(--text-primary)' }}>Company</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>About Us</span>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Careers</span>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Blog</span>
          </div>
        </div>
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: 'var(--text-primary)' }}>Legal</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Privacy Policy</span>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Terms of Service</span>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Cookie Policy</span>
          </div>
        </div>
      </div>
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        paddingTop: 24,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 16,
      }}>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          © 2024 GigSphere. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: 20 }}>
          {['Twitter', 'GitHub', 'LinkedIn'].map(s => (
            <span key={s} style={{ fontSize: 13, color: 'var(--text-muted)', cursor: 'pointer' }}>{s}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
