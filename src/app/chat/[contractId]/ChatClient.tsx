'use client';
import { useState, useEffect, useRef, use } from 'react';
import { motion } from 'framer-motion';
import { db } from '@/lib/db';
import { useAuth } from '@/lib/auth';
import Navbar from '@/components/layout/Navbar';
import type { Message, Contract, User } from '@/types';

export default function ChatClient({ params }: { params: Promise<{ contractId: string }> }) {
  const { contractId } = use(params);
  const { user, loadSession } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [contract, setContract] = useState<Contract | null>(null);
  const [otherUser, setOtherUser] = useState<User | null>(null);
  const [input, setInput] = useState('');
  const [delivering, setDelivering] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { loadSession(); }, [loadSession]);

  useEffect(() => {
    const c = db.contracts.getById(contractId);
    if (c) {
      setContract(c);
      const otherId = c.client_id === user?.id ? c.freelancer_id : c.client_id;
      setOtherUser(db.users.getById(otherId) || null);
    }
  }, [contractId, user]);

  useEffect(() => {
    setMessages(db.messages.getByContractId(contractId));
    const interval = setInterval(() => {
      setMessages(db.messages.getByContractId(contractId));
    }, 2000);
    return () => clearInterval(interval);
  }, [contractId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !user) return;
    db.messages.create({
      contract_id: contractId,
      sender_id: user.id,
      content: input.trim(),
    });
    setInput('');
    setMessages(db.messages.getByContractId(contractId));
  };

  const handleDeliver = () => {
    if (!contract) return;
    setDelivering(true);
    db.contracts.update(contract.id, { status: 'delivered' });
    db.messages.create({
      contract_id: contractId,
      sender_id: user!.id,
      content: '📦 Work has been delivered! Please review and approve.',
    });
    setTimeout(() => {
      setContract(db.contracts.getById(contractId) || null);
      setMessages(db.messages.getByContractId(contractId));
      setDelivering(false);
    }, 500);
  };

  const handleApprove = () => {
    if (!contract) return;
    db.contracts.update(contract.id, { status: 'completed' });
    db.messages.create({
      contract_id: contractId,
      sender_id: user!.id,
      content: '✅ Work approved! The contract is now complete. Thank you!',
    });
    setContract(db.contracts.getById(contractId) || null);
    setMessages(db.messages.getByContractId(contractId));
  };

  if (!user || !contract) return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="glass" style={{ padding: 48, textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>💬</div>
          <h2 style={{ fontSize: 24, fontWeight: 700 }}>Loading chat...</h2>
        </div>
      </div>
    </div>
  );

  const gig = db.gigs.getById(contract.gig_id);
  const isFreelancer = user.id === contract.freelancer_id;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* Chat Header */}
      <div style={{
        position: 'fixed', top: 72, left: 0, right: 0, zIndex: 100,
        background: 'rgba(10, 10, 15, 0.9)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--glass-border)', padding: '12px 24px',
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, fontWeight: 700, color: '#fff',
            }}>{otherUser?.full_name?.charAt(0)}</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{otherUser?.full_name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{gig?.title}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className={`badge ${contract.status === 'active' ? 'badge-success' : contract.status === 'completed' ? 'badge-primary' : 'badge-warning'}`}>
              {contract.status.toUpperCase()}
            </span>
            <span className="gradient-text" style={{ fontSize: 16, fontWeight: 700 }}>₹{contract.amount.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, paddingTop: 150, paddingBottom: 100,
        maxWidth: 900, margin: '0 auto', width: '100%', padding: '150px 24px 100px',
      }}>
        {messages.map((msg, i) => {
          const isMine = msg.sender_id === user.id;
          const sender = db.users.getById(msg.sender_id);
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
              style={{
                display: 'flex', justifyContent: isMine ? 'flex-end' : 'flex-start',
                marginBottom: 16,
              }}
            >
              <div style={{
                maxWidth: '70%', display: 'flex', gap: 10,
                flexDirection: isMine ? 'row-reverse' : 'row', alignItems: 'flex-end',
              }}>
                <div style={{
                  width: 30, height: 30, borderRadius: '50%', flexShrink: 0,
                  background: isMine
                    ? 'linear-gradient(135deg, #00cec9, #6c5ce7)'
                    : 'linear-gradient(135deg, #6c5ce7, #fd79a8)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 700, color: '#fff',
                }}>{sender?.full_name?.charAt(0)}</div>
                <div style={{
                  padding: '12px 16px',
                  background: isMine ? 'rgba(108, 92, 231, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                  border: `1px solid ${isMine ? 'rgba(108, 92, 231, 0.3)' : 'var(--glass-border)'}`,
                  borderRadius: isMine ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                }}>
                  <p style={{ fontSize: 14, lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{msg.content}</p>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 6, textAlign: isMine ? 'right' : 'left' }}>
                    {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: 'rgba(10, 10, 15, 0.9)', backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--glass-border)', padding: '16px 24px',
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {/* Action buttons */}
          {contract.status === 'active' && isFreelancer && (
            <div style={{ marginBottom: 12 }}>
              <button onClick={handleDeliver} className="btn-secondary" style={{ padding: '8px 16px', fontSize: 12 }} disabled={delivering}>
                📦 Mark as Delivered
              </button>
            </div>
          )}
          {contract.status === 'delivered' && !isFreelancer && (
            <div style={{ marginBottom: 12 }}>
              <button onClick={handleApprove} className="btn-primary" style={{ padding: '8px 16px', fontSize: 12 }}>
                ✅ Approve Delivery
              </button>
            </div>
          )}
          <form onSubmit={sendMessage} style={{ display: 'flex', gap: 12 }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="input-field"
              placeholder="Type a message..."
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn-primary" style={{ padding: '12px 24px' }}>
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
