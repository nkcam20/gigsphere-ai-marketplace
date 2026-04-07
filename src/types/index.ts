export type UserRole = 'client' | 'freelancer' | 'admin';
export type GigStatus = 'open' | 'in_progress' | 'completed' | 'cancelled';
export type ProposalStatus = 'pending' | 'accepted' | 'rejected';
export type ContractStatus = 'active' | 'delivered' | 'approved' | 'disputed' | 'completed';
export type PaymentStatus = 'pending' | 'paid' | 'refunded';

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url: string;
  bio: string;
  skills: string[];
  hourly_rate: number;
  rating: number;
  total_reviews: number;
  created_at: string;
}

export interface Gig {
  id: string;
  client_id: string;
  client?: User;
  title: string;
  description: string;
  budget: number;
  category: string;
  skills_required: string[];
  status: GigStatus;
  proposals_count: number;
  created_at: string;
}

export interface Proposal {
  id: string;
  gig_id: string;
  gig?: Gig;
  freelancer_id: string;
  freelancer?: User;
  cover_letter: string;
  bid_amount: number;
  estimated_days: number;
  status: ProposalStatus;
  ai_score: number | null;
  ai_reasoning: string | null;
  ai_strengths: string[];
  ai_weaknesses: string[];
  created_at: string;
}

export interface Contract {
  id: string;
  gig_id: string;
  gig?: Gig;
  client_id: string;
  client?: User;
  freelancer_id: string;
  freelancer?: User;
  amount: number;
  status: ContractStatus;
  deliverables: string;
  created_at: string;
}

export interface Message {
  id: string;
  contract_id: string;
  sender_id: string;
  sender?: User;
  content: string;
  read: boolean;
  created_at: string;
}

export interface Payment {
  id: string;
  contract_id: string;
  contract?: Contract;
  stripe_payment_id: string;
  amount: number;
  status: PaymentStatus;
  created_at: string;
}

export interface Review {
  id: string;
  contract_id: string;
  reviewer_id: string;
  reviewer?: User;
  reviewee_id: string;
  reviewee?: User;
  rating: number;
  comment: string;
  created_at: string;
}

export interface AIRanking {
  score: number;
  skill_match: number;
  experience_match: number;
  reasoning: string;
  strengths: string[];
  weaknesses: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: string | null;
}
