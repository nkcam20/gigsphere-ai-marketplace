'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { db } from '@/lib/db';
import { useAuth } from '@/lib/auth';
import Navbar from '@/components/layout/Navbar';
import type { Contract } from '@/types';

export default function ChatListPage() {
  const { user, loadSession } = useAuth();
  const [contracts, setContracts] = useState<Contract[]>([]);

  useEffect(() => { loadSession(); }, [loadSession]);

  useEffect(() => {
    if (!user) return;
    setContracts(db.contracts.getByUserId(user.id));
  }, [user]);

  if (!user) return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="glass" style={{ padding: 48, textAlign: 'center' }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Sign in to view messages</h2>
          <Link href="/login" className="btn-primary" style={{ padding: '12px 28px' }}>Sign In</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <div style={{ padding: '100px 24px 40px', maxWidth: 800, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: -0.5 }}>
            <span className="gradient-text">Messages</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 32 }}>
            Your project conversations
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {contracts.map((c, i) => {
            const other = db.users.getById(c.client_id === user.id ? c.freelancer_id : c.client_id);
            const gig = db.gigs.getById(c.gig_id);
            const messages = db.messages.getByContractId(c.id);
            const lastMsg = messages[messages.length - 1];
            const unread = messages.filter(m => !m.read && m.sender_id !== user.id).length;

            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={`/chat/${c.id}`}>
                  <div className="glass card-hover" style={{ padding: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ position: 'relative' }}>
                      <div style={{
                        width: 48, height: 48, borderRadius: '50%',
                        background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 18, fontWeight: 700, color: '#fff',
                      }}>{other?.full_name?.charAt(0)}</div>
                      {unread > 0 && (
                        <div style={{
                          position: 'absolute', top: -2, right: -2,
                          width: 20, height: 20, borderRadius: '50%',
                          background: 'var(--accent-tertiary)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 10, fontWeight: 700, color: '#fff',
                        }}>{unread}</div>
                      )}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontSize: 15, fontWeight: 600 }}>{other?.full_name}</span>
                        {lastMsg && <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                          {new Date(lastMsg.created_at).toLocaleDateString()}
                        </span>}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>{gig?.title}</div>
                      {lastMsg && (
                        <p style={{
                          fontSize: 13, color: 'var(--text-secondary)',
                          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                        }}>
                          {lastMsg.sender_id === user.id ? 'You: ' : ''}{lastMsg.content}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
          {contracts.length === 0 && (
            <div className="glass" style={{ padding: 60, textAlign: 'center' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>💬</div>
              <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>No conversations yet</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Messages will appear here after you start a contract</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
