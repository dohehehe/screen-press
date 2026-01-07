export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      board: {
        Row: {
          created_at: string
          id: string
          public: boolean | null
        }
        Insert: {
          created_at?: string
          id?: string
          public?: boolean | null
        }
        Update: {
          created_at?: string
          id?: string
          public?: boolean | null
        }
        Relationships: []
      }
      board_translation: {
        Row: {
          board_id: string | null
          content: Json | null
          created_at: string
          id: string
          locale: string | null
        }
        Insert: {
          board_id?: string | null
          content?: Json | null
          created_at?: string
          id?: string
          locale?: string | null
        }
        Update: {
          board_id?: string | null
          content?: Json | null
          created_at?: string
          id?: string
          locale?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "board_translation_board_id_fkey"
            columns: ["board_id"]
            isOneToOne: false
            referencedRelation: "board"
            referencedColumns: ["id"]
          },
        ]
      }
      content: {
        Row: {
          created_at: string
          id: string
          order: string | null
          public: boolean | null
          publishing_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          order?: string | null
          public?: boolean | null
          publishing_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          order?: string | null
          public?: boolean | null
          publishing_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "publishing_content_publishing_id_fkey"
            columns: ["publishing_id"]
            isOneToOne: false
            referencedRelation: "publishing"
            referencedColumns: ["id"]
          },
        ]
      }
      content_translation: {
        Row: {
          content: Json | null
          content_id: string
          created_at: string
          id: string
          locale: string
          title: string
        }
        Insert: {
          content?: Json | null
          content_id?: string
          created_at?: string
          id?: string
          locale: string
          title: string
        }
        Update: {
          content?: Json | null
          content_id?: string
          created_at?: string
          id?: string
          locale?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "publishing_content_translation_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "content"
            referencedColumns: ["id"]
          },
        ]
      }
      home: {
        Row: {
          created_at: string
          id: string
          public: boolean | null
        }
        Insert: {
          created_at?: string
          id?: string
          public?: boolean | null
        }
        Update: {
          created_at?: string
          id?: string
          public?: boolean | null
        }
        Relationships: []
      }
      home_translation: {
        Row: {
          content: Json | null
          created_at: string
          home_id: string | null
          id: string
          locale: string | null
        }
        Insert: {
          content?: Json | null
          created_at?: string
          home_id?: string | null
          id?: string
          locale?: string | null
        }
        Update: {
          content?: Json | null
          created_at?: string
          home_id?: string | null
          id?: string
          locale?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "home_translation_home_id_fkey"
            columns: ["home_id"]
            isOneToOne: false
            referencedRelation: "home"
            referencedColumns: ["id"]
          },
        ]
      }
      info: {
        Row: {
          contact: string | null
          created_at: string
          en_introduction: string | null
          id: string
          ko_introduction: string | null
        }
        Insert: {
          contact?: string | null
          created_at?: string
          en_introduction?: string | null
          id?: string
          ko_introduction?: string | null
        }
        Update: {
          contact?: string | null
          created_at?: string
          en_introduction?: string | null
          id?: string
          ko_introduction?: string | null
        }
        Relationships: []
      }
      info_subscription: {
        Row: {
          created_at: string
          en_title: string | null
          id: string
          ko_title: string | null
          url: string | null
        }
        Insert: {
          created_at?: string
          en_title?: string | null
          id?: string
          ko_title?: string | null
          url?: string | null
        }
        Update: {
          created_at?: string
          en_title?: string | null
          id?: string
          ko_title?: string | null
          url?: string | null
        }
        Relationships: []
      }
      notice: {
        Row: {
          created_at: string
          id: string
          important: boolean | null
          public: boolean | null
        }
        Insert: {
          created_at?: string
          id?: string
          important?: boolean | null
          public?: boolean | null
        }
        Update: {
          created_at?: string
          id?: string
          important?: boolean | null
          public?: boolean | null
        }
        Relationships: []
      }
      notice_translation: {
        Row: {
          created_at: string
          description: Json | null
          id: string
          locale: string | null
          notice_id: string | null
          title: string | null
        }
        Insert: {
          created_at?: string
          description?: Json | null
          id?: string
          locale?: string | null
          notice_id?: string | null
          title?: string | null
        }
        Update: {
          created_at?: string
          description?: Json | null
          id?: string
          locale?: string | null
          notice_id?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notice_translation_notice_id_fkey"
            columns: ["notice_id"]
            isOneToOne: false
            referencedRelation: "notice"
            referencedColumns: ["id"]
          },
        ]
      }
      publishing: {
        Row: {
          color: string | null
          created_at: string
          en_credit: Json | null
          en_title: string | null
          end_at: string | null
          id: string
          ko_credit: Json | null
          ko_title: string
          poster: string | null
          public: boolean | null
          start_at: string | null
          year: string | null
        }
        Insert: {
          color?: string | null
          created_at?: string
          en_credit?: Json | null
          en_title?: string | null
          end_at?: string | null
          id?: string
          ko_credit?: Json | null
          ko_title: string
          poster?: string | null
          public?: boolean | null
          start_at?: string | null
          year?: string | null
        }
        Update: {
          color?: string | null
          created_at?: string
          en_credit?: Json | null
          en_title?: string | null
          end_at?: string | null
          id?: string
          ko_credit?: Json | null
          ko_title?: string
          poster?: string | null
          public?: boolean | null
          start_at?: string | null
          year?: string | null
        }
        Relationships: []
      }
      publishing_cover: {
        Row: {
          cover_url: string
          created_at: string
          en_caption: string | null
          id: string
          ko_caption: string | null
          order: string | null
          publishing_id: string
        }
        Insert: {
          cover_url: string
          created_at?: string
          en_caption?: string | null
          id?: string
          ko_caption?: string | null
          order?: string | null
          publishing_id?: string
        }
        Update: {
          cover_url?: string
          created_at?: string
          en_caption?: string | null
          id?: string
          ko_caption?: string | null
          order?: string | null
          publishing_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "publishing_img_publishing_id_fkey"
            columns: ["publishing_id"]
            isOneToOne: false
            referencedRelation: "publishing"
            referencedColumns: ["id"]
          },
        ]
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
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
