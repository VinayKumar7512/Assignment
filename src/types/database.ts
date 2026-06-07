// manually defined types matching our supabase schema
// you can auto-generate these with:
// npx supabase gen types typescript --project-id <id> > src/types/database.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      courses: {
        Row: {
          id: string;
          title: string;
          progress: number;
          icon_name: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          progress?: number;
          icon_name: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          progress?: number;
          icon_name?: string;
          created_at?: string;
        };
      };
      students: {
        Row: {
          id: string;
          name: string;
          email: string;
          avatar_url: string | null;
          streak_days: number;
          total_xp: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          avatar_url?: string | null;
          streak_days?: number;
          total_xp?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          avatar_url?: string | null;
          streak_days?: number;
          total_xp?: number;
          created_at?: string;
        };
      };
      achievements: {
        Row: {
          id: string;
          title: string;
          description: string;
          icon_name: string;
          xp_reward: number;
          unlocked: boolean;
          unlocked_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          icon_name: string;
          xp_reward?: number;
          unlocked?: boolean;
          unlocked_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          icon_name?: string;
          xp_reward?: number;
          unlocked?: boolean;
          unlocked_at?: string | null;
          created_at?: string;
        };
      };
      activity_logs: {
        Row: {
          id: string;
          activity_date: string;
          minutes_spent: number;
          courses_touched: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          activity_date: string;
          minutes_spent?: number;
          courses_touched?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          activity_date?: string;
          minutes_spent?: number;
          courses_touched?: number;
          created_at?: string;
        };
      };
      student_settings: {
        Row: {
          id: string;
          student_name: string;
          email: string;
          notifications_enabled: boolean;
          email_digest: string;
          theme: string;
          language: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          student_name?: string;
          email?: string;
          notifications_enabled?: boolean;
          email_digest?: string;
          theme?: string;
          language?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          student_name?: string;
          email?: string;
          notifications_enabled?: boolean;
          email_digest?: string;
          theme?: string;
          language?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

export type Course = Database["public"]["Tables"]["courses"]["Row"];
export type Student = Database["public"]["Tables"]["students"]["Row"];
export type Achievement = Database["public"]["Tables"]["achievements"]["Row"];
export type ActivityLog = Database["public"]["Tables"]["activity_logs"]["Row"];
export type StudentSettings = Database["public"]["Tables"]["student_settings"]["Row"];
