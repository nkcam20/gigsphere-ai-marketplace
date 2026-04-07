'use client';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const { user, logout, loadSession } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const getDashboardLink = () => {
    if (!user) return '/login';
    if (user.role === 'admin') return '/admin';
    return user.role === 'client' ? '/dashboard/client' : '/dashboard/freelancer';
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '0 24px',
        height: 72,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(10, 10, 15, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'linear-gradient(135deg, #6c5ce7, #fd79a8)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, fontSize: 16, color: '#fff',
        }}>G</div>
        <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.5 }}>
          <span className="gradient-text">Gig</span>Sphere
        </span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="desktop-nav">
        <Link href="/gigs" style={{
          padding: '8px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500,
          color: 'var(--text-secondary)', transition: 'color 0.2s',
        }}>Browse Gigs</Link>

        {user ? (
          <>
            <Link href={getDashboardLink()} style={{
              padding: '8px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500,
              color: 'var(--text-secondary)',
            }}>Dashboard</Link>

            {user.role === 'client' && (
              <Link href="/gigs/new" style={{
                padding: '8px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500,
                color: 'var(--text-secondary)',
              }}>Post a Gig</Link>
            )}

            <Link href="/chat" style={{
              padding: '8px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500,
              color: 'var(--text-secondary)',
            }}>Chat</Link>

            <Link href={`/profile/${user.id}`} style={{
              padding: '8px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500,
              color: 'var(--text-secondary)',
            }}>Profile</Link>

            <button onClick={logout} className="btn-secondary" style={{ padding: '8px 20px', fontSize: 13 }}>
              Logout
            </button>

            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: 14, color: '#fff',
            }}>
              {user.full_name.charAt(0)}
            </div>
          </>
        ) : (
          <>
            <Link href="/login" className="btn-secondary" style={{ padding: '8px 20px', fontSize: 13 }}>
              Sign In
            </Link>
            <Link href="/signup" className="btn-primary" style={{ padding: '8px 20px', fontSize: 13 }}>
              Get Started
            </Link>
          </>
        )}
      </div>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="mobile-menu-btn"
        style={{
          display: 'none', background: 'transparent', color: 'var(--text-primary)',
          fontSize: 24, padding: 8,
        }}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mobile-menu"
            style={{
              position: 'absolute', top: 72, left: 0, right: 0,
              background: 'rgba(10, 10, 15, 0.95)', backdropFilter: 'blur(20px)',
              padding: 24, display: 'flex', flexDirection: 'column', gap: 16,
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <Link href="/gigs" onClick={() => setMenuOpen(false)} style={{ fontSize: 16, padding: '8px 0' }}>Browse Gigs</Link>
            {user ? (
              <>
                <Link href={getDashboardLink()} onClick={() => setMenuOpen(false)} style={{ fontSize: 16, padding: '8px 0' }}>Dashboard</Link>
                <Link href="/chat" onClick={() => setMenuOpen(false)} style={{ fontSize: 16, padding: '8px 0' }}>Chat</Link>
                <Link href={`/profile/${user.id}`} onClick={() => setMenuOpen(false)} style={{ fontSize: 16, padding: '8px 0' }}>Profile</Link>
                <button onClick={() => { logout(); setMenuOpen(false); }} className="btn-secondary" style={{ marginTop: 8 }}>Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMenuOpen(false)} className="btn-secondary" style={{ textAlign: 'center' }}>Sign In</Link>
                <Link href="/signup" onClick={() => setMenuOpen(false)} className="btn-primary" style={{ textAlign: 'center' }}>Get Started</Link>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </motion.nav>
  );
}
