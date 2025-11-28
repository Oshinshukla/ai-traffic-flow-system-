import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      traffic_sessions: {
        Row: {
          id: string;
          user_id: string;
          session_name: string;
          created_at: string;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          user_id: string;
          session_name?: string;
          created_at?: string;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          user_id?: string;
          session_name?: string;
          created_at?: string;
          is_active?: boolean;
        };
      };
      lane_predictions: {
        Row: {
          id: string;
          session_id: string;
          lane: string;
          duration: number;
          image_url: string | null;
          prediction_data: unknown | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          session_id: string;
          lane: string;
          duration: number;
          image_url?: string | null;
          prediction_data?: unknown | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          session_id?: string;
          lane?: string;
          duration?: number;
          image_url?: string | null;
          prediction_data?: unknown | null;
          created_at?: string;
        };
      };
    };
  };
};
