export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      devices: {
        Row: {
          id: string
          name: string
          last_seen: string
        }
        Insert: {
          id?: string
          name: string
          last_seen?: string
        }
        Update: {
          id?: string
          name?: string
          last_seen?: string
        }
      }
      messages: {
        Row: {
          id: string
          device_id: string
          content: string
          type: string
          is_urgent: boolean
          created_at: string
        }
        Insert: {
          id?: string
          device_id: string
          content: string
          type: string
          is_urgent?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          device_id?: string
          content?: string
          type?: string
          is_urgent?: boolean
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
