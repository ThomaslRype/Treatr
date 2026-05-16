import { createClient } from '@supabase/supabase-js'

/*
 * Supabase Schema:
 *
 * -- profiles table
 * create table profiles (
 *   id uuid references auth.users primary key,
 *   invite_code text unique not null,
 *   invited_by uuid references profiles(id),
 *   free_invites_remaining int default 3,
 *   tier text default 'standard',
 *   location text,
 *   created_at timestamp with time zone default now()
 * );
 *
 * -- invite_codes table
 * create table invite_codes (
 *   code text primary key,
 *   created_by uuid references profiles(id),
 *   used_by uuid references profiles(id),
 *   is_used boolean default false,
 *   created_at timestamp with time zone default now()
 * );
 *
 * -- orders table
 * create table orders (
 *   id uuid primary key default uuid_generate_v4(),
 *   user_id uuid references profiles(id),
 *   service_type text not null,
 *   service_name text not null,
 *   quantity int default 1,
 *   total_price decimal(10,2),
 *   status text default 'pending',
 *   estimated_arrival int,
 *   created_at timestamp with time zone default now()
 * );
 *
 * -- Row Level Security:
 * alter table profiles enable row level security;
 * alter table invite_codes enable row level security;
 * alter table orders enable row level security;
 *
 * create policy "Users can view own profile" on profiles
 *   for select using (auth.uid() = id);
 *
 * create policy "Anyone can read invite codes" on invite_codes
 *   for select using (true);
 *
 * create policy "Users can view own orders" on orders
 *   for select using (auth.uid() = user_id);
 */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function validateInviteCode(code: string): Promise<boolean> {
  // In demo mode (no real Supabase), accept any 8-char code
  if (
    !import.meta.env.VITE_SUPABASE_URL ||
    import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co'
  ) {
    return code.length === 8
  }

  const { data, error } = await supabase
    .from('invite_codes')
    .select('*')
    .eq('code', code.toUpperCase())
    .eq('is_used', false)
    .single()

  if (error || !data) return false
  return true
}

export async function markInviteCodeUsed(code: string, userId: string): Promise<void> {
  await supabase
    .from('invite_codes')
    .update({ is_used: true, used_by: userId })
    .eq('code', code.toUpperCase())
}
