export interface User {
  id: string;
  email?: string;
  invite_code: string;
  invited_by?: string;
  free_invites_remaining: number;
  tier: 'standard' | 'vip' | 'elite';
  location?: string;
  created_at: string;
}

export interface InviteCode {
  code: string;
  created_by: string;
  used_by?: string;
  is_used: boolean;
  created_at: string;
}

export interface Service {
  id: string;
  name: string;
  nameKey: string;
  category: string;
  icon: string;
  price?: number;
  currency?: string;
  available: boolean;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  nameKey: string;
  icon: string;
  services: Service[];
}

export interface Experience {
  id: string;
  name: string;
  subtitle: string;
  imageUrl: string;
  location: string;
  category: 'sport' | 'gambling' | 'extreme' | 'leisure';
  items: ExperienceItem[];
}

export interface ExperienceItem {
  id: string;
  name: string;
  capacity: number;
  priceFrom: number;
  currency: string;
  description?: string;
}

export interface Order {
  id: string;
  user_id: string;
  service_type: string;
  service_name: string;
  quantity: number;
  total_price: number;
  status: 'pending' | 'active' | 'completed' | 'cancelled';
  estimated_arrival?: number;
  created_at: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
