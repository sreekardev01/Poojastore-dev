import { createBrowserClient } from '@supabase/ssr';
import type { Database } from '@/types/supabase';

let supabaseClient: ReturnType<typeof createBrowserClient> | null = null;

export function getSupabaseClient() {
  if (!supabaseClient) {
    supabaseClient = createBrowserClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
  }
  return supabaseClient;
}

export interface SignInCredentials {
  email: string;
  password: string;
}

export interface SignUpCredentials extends SignInCredentials {
  name: string;
  phone?: string;
  language?: 'en' | 'te' | 'hi';
}

export async function signIn(credentials: SignInCredentials) {
  const client = getSupabaseClient();
  const { data, error } = await client.auth.signInWithPassword(credentials);
  return { data, error };
}

export async function signUp(credentials: SignUpCredentials) {
  const client = getSupabaseClient();
  const { data, error } = await client.auth.signUp({
    email: credentials.email,
    password: credentials.password,
    options: {
      data: {
        name: credentials.name,
        phone: credentials.phone || '',
        language: credentials.language || 'en',
      },
    },
  });
  return { data, error };
}

export async function signOut() {
  const client = getSupabaseClient();
  const { error } = await client.auth.signOut();
  return { error };
}

export async function getSession() {
  const client = getSupabaseClient();
  const { data, error } = await client.auth.getSession();
  return { data, error };
}

export async function getUser() {
  const client = getSupabaseClient();
  const { data, error } = await client.auth.getUser();
  return { data, error };
}
