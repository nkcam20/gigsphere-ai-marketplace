import { v4 as uuidv4 } from 'uuid';
import type { User, Gig, Proposal, Contract, Message, Review, Payment } from '@/types';

// ==================== CONFIGURATION ====================
export const CURRENCY_SYMBOL = '₹';
export const formatMoney = (amount: number) => `${CURRENCY_SYMBOL}${amount.toLocaleString('en-IN')}`;

const DEMO_USERS: User[] = [
  {
    id: 'u1',
    email: 'sarah@gigsphere.ai',
    full_name: 'Sarah Chen',
    role: 'client',
    avatar_url: '',
    bio: 'CEO of TechVenture Labs. Building the future of AI-driven products. Looking for talented developers and designers.',
    skills: ['Product Management', 'Strategy', 'AI/ML'],
    hourly_rate: 0,
    rating: 4.9,
    total_reviews: 23,
    created_at: '2024-01-15T10:00:00Z',
  },
  {
    id: 'u2',
    email: 'alex@gigsphere.ai',
    full_name: 'Alex Rivera',
    role: 'freelancer',
    avatar_url: '',
    bio: 'Full-stack developer with 8 years of experience. Specialized in React, Node.js, and cloud architecture. Built 50+ production apps.',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'PostgreSQL', 'GraphQL'],
    hourly_rate: 4500,
    rating: 4.8,
    total_reviews: 47,
    created_at: '2024-02-01T10:00:00Z',
  },
  {
    id: 'u3',
    email: 'maya@gigsphere.ai',
    full_name: 'Maya Patel',
    role: 'freelancer',
    avatar_url: '',
    bio: 'UI/UX Designer & Brand Strategist. Passionate about creating beautiful, intuitive interfaces. Figma expert.',
    skills: ['UI/UX Design', 'Figma', 'Branding', 'Motion Design', 'Design Systems'],
    hourly_rate: 3500,
    rating: 4.9,
    total_reviews: 62,
    created_at: '2024-01-20T10:00:00Z',
  },
  {
    id: 'u4',
    email: 'james@gigsphere.ai',
    full_name: 'James O\'Connor',
    role: 'freelancer',
    avatar_url: '',
    bio: 'Machine Learning Engineer specializing in NLP and computer vision. PhD in AI from MIT.',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'NLP', 'Computer Vision', 'MLOps'],
    hourly_rate: 8000,
    rating: 5.0,
    total_reviews: 18,
    created_at: '2024-03-01T10:00:00Z',
  },
  {
    id: 'u5',
    email: 'admin@gigsphere.ai',
    full_name: 'Admin User',
    role: 'admin',
    avatar_url: '',
    bio: 'Platform administrator',
    skills: [],
    hourly_rate: 0,
    rating: 0,
    total_reviews: 0,
    created_at: '2024-01-01T10:00:00Z',
  },
  {
    id: 'u6',
    email: 'lisa@gigsphere.ai',
    full_name: 'Lisa Wang',
    role: 'client',
    avatar_url: '',
    bio: 'Startup founder building a revolutionary fintech platform. Need skilled engineers to bring vision to life.',
    skills: ['Finance', 'Product', 'Growth'],
    hourly_rate: 0,
    rating: 4.7,
    total_reviews: 12,
    created_at: '2024-02-10T10:00:00Z',
  },
];

const DEMO_GIGS: Gig[] = [
  {
    id: 'g1',
    client_id: 'u1',
    title: 'Build AI-Powered SaaS Dashboard',
    description: 'Looking for a senior full-stack developer to build a comprehensive analytics dashboard with AI-driven insights. The platform should include real-time data visualization, predictive analytics, and automated reporting. Must have experience with React, Node.js, and integrating ML models.\n\nKey Requirements:\n- Real-time data streaming\n- Interactive D3.js charts\n- AI prediction engine integration\n- Multi-tenant architecture\n- Role-based access control',
    budget: 450000,
    category: 'Web Development',
    skills_required: ['React', 'Node.js', 'TypeScript', 'D3.js', 'PostgreSQL'],
    status: 'open',
    proposals_count: 5,
    created_at: '2024-03-15T10:00:00Z',
  },
  {
    id: 'g2',
    client_id: 'u1',
    title: 'Mobile App UI/UX Redesign',
    description: 'Complete redesign of our mobile application (iOS & Android). We need a modern, intuitive experience that delights users. The app has 100K+ active users and we want to reduce churn through better UX.\n\nScope:\n- User research & personas\n- Complete UI kit in Figma\n- Design system creation\n- Prototype for user testing\n- Developer handoff documentation',
    budget: 250000,
    category: 'Design',
    skills_required: ['UI/UX Design', 'Figma', 'Mobile Design', 'Design Systems'],
    status: 'open',
    proposals_count: 8,
    created_at: '2024-03-18T10:00:00Z',
  },
  {
    id: 'g3',
    client_id: 'u6',
    title: 'NLP Model for Financial Document Analysis',
    description: 'Develop a custom NLP model to analyze financial documents, extract key metrics, and generate summary reports. The model should handle SEC filings, annual reports, and earnings transcripts.\n\nDeliverables:\n- Custom fine-tuned transformer model\n- REST API for inference\n- Evaluation metrics dashboard\n- Documentation & training guide',
    budget: 1250000,
    category: 'AI/ML',
    skills_required: ['Python', 'NLP', 'TensorFlow', 'PyTorch', 'Finance'],
    status: 'open',
    proposals_count: 3,
    created_at: '2024-03-20T10:00:00Z',
  },
];

const DEMO_PROPOSALS: Proposal[] = [
  {
    id: 'p1',
    gig_id: 'g1',
    freelancer_id: 'u2',
    cover_letter: 'I\'m a senior full-stack developer with extensive experience building analytics dashboards. I\'ve worked with Fortune 500 companies on similar projects, integrating ML pipelines with real-time data visualization. My tech stack aligns perfectly with your requirements - React, Node.js, TypeScript, and D3.js are my daily tools. I can deliver a production-ready MVP in 6 weeks.',
    bid_amount: 420000,
    estimated_days: 42,
    status: 'pending',
    ai_score: 92,
    ai_reasoning: 'Excellent skill match with strong portfolio evidence. Experience with similar enterprise dashboards.',
    ai_strengths: ['Perfect tech stack alignment', 'Enterprise dashboard experience', 'Strong portfolio'],
    ai_weaknesses: ['Slightly under budget which may affect scope'],
    created_at: '2024-03-16T10:00:00Z',
  },
];

const DEMO_CONTRACTS: Contract[] = [
  {
    id: 'c1',
    gig_id: 'g4',
    client_id: 'u6',
    freelancer_id: 'u2',
    amount: 1500000,
    status: 'active',
    deliverables: 'Smart contract suite for decentralized lending platform including ERC-20 token, lending pool, governance, full test coverage, and security audit.',
    created_at: '2024-03-12T10:00:00Z',
  },
];

const DEMO_MESSAGES: Message[] = [
  {
    id: 'm1',
    contract_id: 'c1',
    sender_id: 'u6',
    content: 'Hey Alex! Welcome aboard. Let\'s kick off the project. Can you share your proposed timeline?',
    read: true,
    created_at: '2024-03-12T11:00:00Z',
  },
  {
    id: 'm2',
    contract_id: 'c1',
    sender_id: 'u2',
    content: 'Thanks Lisa! I\'m excited to work on this. Here\'s my proposed timeline:\n\nWeek 1-2: Architecture & ERC-20 token\nWeek 3-4: Lending pool contracts.\n\nDoes this work for you?',
    read: true,
    created_at: '2024-03-12T11:30:00Z',
  },
];

const DEMO_REVIEWS: Review[] = [
  {
    id: 'r1',
    contract_id: 'c1',
    reviewer_id: 'u1',
    reviewee_id: 'u2',
    rating: 5,
    comment: 'Alex is an exceptional developer. Delivered ahead of schedule with outstanding code quality. Communication was excellent throughout. Highly recommend!',
    created_at: '2024-02-20T10:00:00Z',
  },
];

const DEMO_PAYMENTS: Payment[] = [
  {
    id: 'pay1',
    contract_id: 'c1',
    stripe_payment_id: 'pi_demo_123',
    amount: 1500000,
    status: 'paid',
    created_at: '2024-03-12T10:00:00Z',
  },
];

const CATEGORIES = [
  'Web Development',
  'Mobile Development',
  'Design',
  'AI/ML',
  'Blockchain',
  'DevOps',
  'Data Science',
  'Cybersecurity',
  'Cloud Architecture',
  'Game Development',
];

const ALL_SKILLS = [
  'React', 'Next.js', 'Vue.js', 'Angular', 'Node.js', 'Python', 'TypeScript',
  'JavaScript', 'Go', 'Rust', 'Java', 'C++', 'Swift', 'Kotlin',
  'AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'Terraform',
  'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL', 'REST API',
  'Figma', 'UI/UX Design', 'Branding', 'Motion Design', 'Design Systems',
  'TensorFlow', 'PyTorch', 'NLP', 'Computer Vision', 'MLOps',
  'Solidity', 'Ethereum', 'Smart Contracts', 'Web3',
  'CI/CD', 'Linux', 'Nginx', 'Security',
  'D3.js', 'Three.js', 'WebGL', 'Stripe',
  'React Native', 'Flutter', 'iOS', 'Android',
];

function getStore<T>(key: string, fallback: T[]): T[] {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(`gigsphere_${key}`);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setStore<T>(key: string, data: T[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(`gigsphere_${key}`, JSON.stringify(data));
}

// AI Bot Reply Logic
const getBotReply = (content: string) => {
  const c = content.toLowerCase();
  if (c.includes('hello') || c.includes('hi')) return 'Hello! How can I assist you with the project today?';
  if (c.includes('status')) return 'The project is currently proceeding as per the agreed milestones. Is there anything specific you\'d like to check?';
  if (c.includes('payment') || c.includes('money') || c.includes('rupees')) return 'All payments are handled securely via our escrow system in Rupees (₹).';
  if (c.includes('deadline') || c.includes('time')) return 'We are on track to meet our next deadline. I will update you if there are any changes.';
  return 'That sounds great! I\'m on it. Let me know if you need anything else.';
};

export const db = {
  users: {
    getAll: (): User[] => getStore('users', DEMO_USERS),
    getById: (id: string): User | undefined => getStore('users', DEMO_USERS).find(u => u.id === id),
    getByEmail: (email: string): User | undefined => getStore('users', DEMO_USERS).find(u => u.email === email),
    create: (user: Omit<User, 'id' | 'created_at' | 'rating' | 'total_reviews'>): User => {
      const users = getStore('users', DEMO_USERS);
      const newUser: User = {
        ...user,
        id: uuidv4(),
        rating: 0,
        total_reviews: 0,
        created_at: new Date().toISOString(),
      };
      users.push(newUser);
      setStore('users', users);
      return newUser;
    },
    update: (id: string, data: Partial<User>): User | undefined => {
      const users = getStore('users', DEMO_USERS);
      const idx = users.findIndex(u => u.id === id);
      if (idx === -1) return undefined;
      users[idx] = { ...users[idx], ...data };
      setStore('users', users);
      return users[idx];
    },
  },

  gigs: {
    getAll: (filters?: { category?: string; status?: string; search?: string }): Gig[] => {
      let gigs = getStore('gigs', DEMO_GIGS);
      if (filters?.category) gigs = gigs.filter(g => g.category === filters.category);
      if (filters?.status) gigs = gigs.filter(g => g.status === filters.status);
      if (filters?.search) {
        const s = filters.search.toLowerCase();
        gigs = gigs.filter(g => g.title.toLowerCase().includes(s) || g.description.toLowerCase().includes(s));
      }
      return gigs.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    },
    getById: (id: string): Gig | undefined => getStore('gigs', DEMO_GIGS).find(g => g.id === id),
    getByClientId: (clientId: string): Gig[] => getStore('gigs', DEMO_GIGS).filter(g => g.client_id === clientId),
    create: (gig: Omit<Gig, 'id' | 'created_at' | 'proposals_count' | 'status'>): Gig => {
      const gigs = getStore('gigs', DEMO_GIGS);
      const newGig: Gig = {
        ...gig,
        id: uuidv4(),
        status: 'open',
        proposals_count: 0,
        created_at: new Date().toISOString(),
      };
      gigs.push(newGig);
      setStore('gigs', gigs);
      return newGig;
    },
    update: (id: string, data: Partial<Gig>): Gig | undefined => {
      const gigs = getStore('gigs', DEMO_GIGS);
      const idx = gigs.findIndex(g => g.id === id);
      if (idx === -1) return undefined;
      gigs[idx] = { ...gigs[idx], ...data };
      setStore('gigs', gigs);
      return gigs[idx];
    },
  },

  proposals: {
    getAll: (): Proposal[] => getStore('proposals', DEMO_PROPOSALS),
    getByGigId: (gigId: string): Proposal[] => getStore('proposals', DEMO_PROPOSALS).filter(p => p.gig_id === gigId),
    getByFreelancerId: (freelancerId: string): Proposal[] => getStore('proposals', DEMO_PROPOSALS).filter(p => p.freelancer_id === freelancerId),
    create: (proposal: Omit<Proposal, 'id' | 'created_at' | 'status' | 'ai_score' | 'ai_reasoning' | 'ai_strengths' | 'ai_weaknesses'>): Proposal => {
      const proposals = getStore('proposals', DEMO_PROPOSALS);
      const gigs = getStore('gigs', DEMO_GIGS);
      const gig = gigs.find(g => g.id === proposal.gig_id);
      const freelancer = getStore('users', DEMO_USERS).find(u => u.id === proposal.freelancer_id);

      let ai_score = Math.floor(Math.random() * 30) + 70;
      let ai_strengths: string[] = [];
      let ai_weaknesses: string[] = [];
      let ai_reasoning = '';

      if (gig && freelancer) {
        const skillOverlap = gig.skills_required.filter(s =>
          freelancer.skills.some(fs => fs.toLowerCase().includes(s.toLowerCase()) || s.toLowerCase().includes(fs.toLowerCase()))
        );
        const matchPct = gig.skills_required.length > 0 ? skillOverlap.length / gig.skills_required.length : 0;
        ai_score = Math.floor(matchPct * 40 + 50 + Math.random() * 10);
        ai_strengths = skillOverlap.length > 0 ? [`Matches ${skillOverlap.length}/${gig.skills_required.length} required skills`] : [];
        if (freelancer.rating >= 4.8) ai_strengths.push('Exceptional rating');
        if (freelancer.total_reviews > 20) ai_strengths.push('Extensive track record');
        if (proposal.bid_amount <= gig.budget) ai_strengths.push('Within budget');
        if (skillOverlap.length < gig.skills_required.length) ai_weaknesses.push(`Missing skills: ${gig.skills_required.filter(s => !skillOverlap.includes(s)).join(', ')}`);
        if (proposal.bid_amount > gig.budget) ai_weaknesses.push('Over budget');
        ai_reasoning = `Skill match: ${Math.round(matchPct * 100)}%. ${ai_strengths.length > 0 ? ai_strengths[0] + '.' : ''} Overall strong candidate.`;
      }

      const newProposal: Proposal = {
        ...proposal,
        id: uuidv4(),
        status: 'pending',
        ai_score,
        ai_reasoning,
        ai_strengths,
        ai_weaknesses,
        created_at: new Date().toISOString(),
      };
      proposals.push(newProposal);
      setStore('proposals', proposals);

      if (gig) {
        const gigIdx = gigs.findIndex(g => g.id === proposal.gig_id);
        if (gigIdx !== -1) {
          gigs[gigIdx].proposals_count += 1;
          setStore('gigs', gigs);
        }
      }

      return newProposal;
    },
    update: (id: string, data: Partial<Proposal>): Proposal | undefined => {
      const proposals = getStore('proposals', DEMO_PROPOSALS);
      const idx = proposals.findIndex(p => p.id === id);
      if (idx === -1) return undefined;
      proposals[idx] = { ...proposals[idx], ...data };
      setStore('proposals', proposals);
      return proposals[idx];
    },
  },

  contracts: {
    getAll: (): Contract[] => getStore('contracts', DEMO_CONTRACTS),
    getById: (id: string): Contract | undefined => getStore('contracts', DEMO_CONTRACTS).find(c => c.id === id),
    getByUserId: (userId: string): Contract[] => getStore('contracts', DEMO_CONTRACTS).filter(c => c.client_id === userId || c.freelancer_id === userId),
    create: (contract: Omit<Contract, 'id' | 'created_at' | 'status'>): Contract => {
      const contracts = getStore('contracts', DEMO_CONTRACTS);
      const newContract: Contract = {
        ...contract,
        id: uuidv4(),
        status: 'active',
        created_at: new Date().toISOString(),
      };
      contracts.push(newContract);
      setStore('contracts', contracts);
      return newContract;
    },
    update: (id: string, data: Partial<Contract>): Contract | undefined => {
      const contracts = getStore('contracts', DEMO_CONTRACTS);
      const idx = contracts.findIndex(c => c.id === id);
      if (idx === -1) return undefined;
      contracts[idx] = { ...contracts[idx], ...data };
      setStore('contracts', contracts);
      return contracts[idx];
    },
  },

  messages: {
    getByContractId: (contractId: string): Message[] =>
      getStore('messages', DEMO_MESSAGES)
        .filter(m => m.contract_id === contractId)
        .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()),
    create: (message: Omit<Message, 'id' | 'created_at' | 'read'>): Message => {
      const messages = getStore('messages', DEMO_MESSAGES);
      const newMessage: Message = {
        ...message,
        id: uuidv4(),
        read: false,
        created_at: new Date().toISOString(),
      };
      messages.push(newMessage);

      // Auto-Bot Reply Integration
      const contract = getStore('contracts', DEMO_CONTRACTS).find(c => c.id === message.contract_id);
      if (contract) {
        const otherId = contract.client_id === message.sender_id ? contract.freelancer_id : contract.client_id;
        setTimeout(() => {
          const botMsgs = getStore('messages', DEMO_MESSAGES);
          botMsgs.push({
            id: uuidv4(),
            contract_id: message.contract_id,
            sender_id: otherId,
            content: getBotReply(message.content),
            read: false,
            created_at: new Date().toISOString(),
          });
          setStore('messages', botMsgs);
        }, 1000);
      }

      setStore('messages', messages);
      return newMessage;
    },
  },

  reviews: {
    getAll: (): Review[] => getStore('reviews', DEMO_REVIEWS),
    getByUserId: (userId: string): Review[] => getStore('reviews', DEMO_REVIEWS).filter(r => r.reviewee_id === userId),
    create: (review: Omit<Review, 'id' | 'created_at'>): Review => {
      const reviews = getStore('reviews', DEMO_REVIEWS);
      const newReview: Review = {
        ...review,
        id: uuidv4(),
        created_at: new Date().toISOString(),
      };
      reviews.push(newReview);
      setStore('reviews', reviews);
      return newReview;
    },
  },

  payments: {
    getAll: (): Payment[] => getStore('payments', DEMO_PAYMENTS),
    getByContractId: (contractId: string): Payment[] => getStore('payments', DEMO_PAYMENTS).filter(p => p.contract_id === contractId),
    create: (payment: Omit<Payment, 'id' | 'created_at'>): Payment => {
      const payments = getStore('payments', DEMO_PAYMENTS);
      const newPayment: Payment = {
        ...payment,
        id: uuidv4(),
        created_at: new Date().toISOString(),
      };
      payments.push(newPayment);
      setStore('payments', payments);
      return newPayment;
    },
  },

  getCategories: () => CATEGORIES,
  getAllSkills: () => ALL_SKILLS,
};
