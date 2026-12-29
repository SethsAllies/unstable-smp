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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      changelog_entries: {
        Row: {
          created_at: string
          description: string
          id: string
          published_at: string
          tag: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id?: string
          published_at?: string
          tag?: string
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          published_at?: string
          tag?: string
          title?: string
        }
        Relationships: []
      }
      fan_art: {
        Row: {
          created_at: string
          description: string | null
          id: string
          image_url: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          image_url: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      fan_art_votes: {
        Row: {
          created_at: string
          fan_art_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fan_art_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          fan_art_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fan_art_votes_fan_art_id_fkey"
            columns: ["fan_art_id"]
            isOneToOne: false
            referencedRelation: "fan_art"
            referencedColumns: ["id"]
          },
        ]
      }
      hero_slides: {
        Row: {
          accent: string
          created_at: string
          description: string
          id: string
          image_url: string
          is_active: boolean
          sort_order: number
          source_revision: string | null
          source_url: string | null
          subtitle: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent?: string
          created_at?: string
          description: string
          id?: string
          image_url: string
          is_active?: boolean
          sort_order?: number
          source_revision?: string | null
          source_url?: string | null
          subtitle: string
          title: string
          updated_at?: string
        }
        Update: {
          accent?: string
          created_at?: string
          description?: string
          id?: string
          image_url?: string
          is_active?: boolean
          sort_order?: number
          source_revision?: string | null
          source_url?: string | null
          subtitle?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      lore_events: {
        Row: {
          category: string
          created_at: string
          description: string
          event_date: string
          id: string
          image_url: string | null
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description: string
          event_date: string
          id?: string
          image_url?: string | null
          sort_order?: number
          title: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          event_date?: string
          id?: string
          image_url?: string | null
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      news_articles: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          is_published: boolean
          published_at: string
          summary: string | null
          thumbnail_url: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          content: string
          created_at?: string
          id?: string
          is_published?: boolean
          published_at?: string
          summary?: string | null
          thumbnail_url?: string | null
          title: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          is_published?: boolean
          published_at?: string
          summary?: string | null
          thumbnail_url?: string | null
          title?: string
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          email: string
          id: string
          subscribed_at: string
          unsubscribed_at: string | null
        }
        ComputedFields: never
        Insert: {
          email: string
          id?: string
          subscribed_at?: string
          unsubscribed_at?: string | null
        }
        Update: {
          email?: string
          id?: string
          subscribed_at?: string
          unsubscribed_at?: string | null
        }
        Relationships: []
      }
      players: {
        Row: {
          bio: string | null
          created_at: string
          deaths: number | null
          display_name: string
          event_score: number | null
          id: string
          instagram_url: string | null
          is_creator: boolean | null
          is_dashboard_creator: boolean | null
          is_online: boolean | null
          kills: number | null
          lore_points: number | null
          losses: number | null
          player_id: string
          profile_image: string | null
          pvp_score: number | null
          role: string | null
          subscriber_count: string | null
          team: string | null
          tier: string | null
          twitch_url: string | null
          twitter_url: string | null
          updated_at: string
          username: string
          wins: number | null
          youtube_channel_id: string | null
          youtube_url: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string
          deaths?: number | null
          display_name: string
          event_score?: number | null
          id?: string
          instagram_url?: string | null
          is_creator?: boolean | null
          is_dashboard_creator?: boolean | null
          is_online?: boolean | null
          kills?: number | null
          lore_points?: number | null
          losses?: number | null
          player_id: string
          profile_image?: string | null
          pvp_score?: number | null
          role?: string | null
          subscriber_count?: string | null
          team?: string | null
          tier?: string | null
          twitch_url?: string | null
          twitter_url?: string | null
          updated_at?: string
          username: string
          wins?: number | null
          youtube_channel_id?: string | null
          youtube_url?: string | null
        }
        Update: {
          bio?: string | null
          created_at?: string
          deaths?: number | null
          display_name?: string
          event_score?: number | null
          id?: string
          instagram_url?: string | null
          is_creator?: boolean | null
          is_dashboard_creator?: boolean | null
          is_online?: boolean | null
          kills?: number | null
          lore_points?: number | null
          losses?: number | null
          player_id?: string
          profile_image?: string | null
          pvp_score?: number | null
          role?: string | null
          subscriber_count?: string | null
          team?: string | null
          tier?: string | null
          twitch_url?: string | null
          twitter_url?: string | null
          updated_at?: string
          username?: string
          wins?: number | null
          youtube_channel_id?: string | null
          youtube_url?: string | null
        }
        Relationships: []
      }
      poll_options: {
        Row: {
          id: string
          image_url: string | null
          label: string
          poll_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          image_url?: string | null
          label: string
          poll_id: string
          sort_order?: number
        }
        Update: {
          id?: string
          image_url?: string | null
          label?: string
          poll_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "poll_options_poll_id_fkey"
            columns: ["poll_id"]
            isOneToOne: false
            referencedRelation: "polls"
            referencedColumns: ["id"]
          },
        ]
      }
      poll_votes: {
        Row: {
          created_at: string
          id: string
          option_id: string
          poll_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          option_id: string
          poll_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          option_id?: string
          poll_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "poll_votes_option_id_fkey"
            columns: ["option_id"]
            isOneToOne: false
            referencedRelation: "poll_options"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "poll_votes_poll_id_fkey"
            columns: ["poll_id"]
            isOneToOne: false
            referencedRelation: "polls"
            referencedColumns: ["id"]
          },
        ]
      }
      polls: {
        Row: {
          created_at: string
          description: string | null
          ends_at: string | null
          id: string
          is_active: boolean
          poll_type: string
          question: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          ends_at?: string | null
          id?: string
          is_active?: boolean
          poll_type?: string
          question: string
        }
        Update: {
          created_at?: string
          description?: string | null
          ends_at?: string | null
          id?: string
          is_active?: boolean
          poll_type?: string
          question?: string
        }
        Relationships: []
      }
      site_content: {
        Row: {
          key: string
          source_revision: string | null
          source_url: string | null
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          source_revision?: string | null
          source_url?: string | null
          updated_at?: string
          value: NonNullable<Json>
        }
        Update: {
          key?: string
          source_revision?: string | null
          source_url?: string | null
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      wiki_articles: {
        Row: {
          category: string
          created_at: string
          id: string
          last_updated: string
          summary: string
          thumbnail: string | null
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          id?: string
          last_updated?: string
          summary: string
          thumbnail?: string | null
          title: string
          url: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          last_updated?: string
          summary?: string
          thumbnail?: string | null
          title?: string
          url?: string
        }
        Relationships: []
      }
      x_bookmarks: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "x_bookmarks_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "x_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      x_follows: {
        Row: {
          created_at: string
          follower_id: string
          following_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          follower_id: string
          following_id: string
          id?: string
        }
        Update: {
          created_at?: string
          follower_id?: string
          following_id?: string
          id?: string
        }
        Relationships: []
      }
      x_likes: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "x_likes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "x_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      x_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          is_read: boolean
          receiver_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_read?: boolean
          receiver_id: string
          sender_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_read?: boolean
          receiver_id?: string
          sender_id?: string
        }
        Relationships: []
      }
      x_notifications: {
        Row: {
          created_at: string
          from_user_id: string
          id: string
          is_read: boolean
          post_id: string | null
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_user_id: string
          id?: string
          is_read?: boolean
          post_id?: string | null
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          from_user_id?: string
          id?: string
          is_read?: boolean
          post_id?: string | null
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "x_notifications_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "x_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      x_posts: {
        Row: {
          author_id: string
          content: string
          created_at: string
          id: string
          image_url: string | null
          like_count: number
          parent_post_id: string | null
          reply_count: number
          repost_count: number
        }
        ComputedFields: never
        Insert: {
          author_id: string
          content: string
          created_at?: string
          id?: string
          image_url?: string | null
          like_count?: number
          parent_post_id?: string | null
          reply_count?: number
          repost_count?: number
        }
        Update: {
          author_id?: string
          content?: string
          created_at?: string
          id?: string
          image_url?: string | null
          like_count?: number
          parent_post_id?: string | null
          reply_count?: number
          repost_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "x_posts_parent_post_id_fkey"
            columns: ["parent_post_id"]
            isOneToOne: false
            referencedRelation: "x_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      x_profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          display_name: string
          follower_count: number
          following_count: number
          header_url: string | null
          id: string
          location: string | null
          post_count: number
          updated_at: string
          user_id: string
          username: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name: string
          follower_count?: number
          following_count?: number
          header_url?: string | null
          id?: string
          location?: string | null
          post_count?: number
          updated_at?: string
          user_id: string
          username: string
          website?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string
          follower_count?: number
          following_count?: number
          header_url?: string | null
          id?: string
          location?: string | null
          post_count?: number
          updated_at?: string
          user_id?: string
          username?: string
          website?: string | null
        }
        Relationships: []
      }
      x_reposts: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "x_reposts_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "x_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      x_verifications: {
        Row: {
          created_at: string
          id: string
          org_logo_url: string | null
          org_name: string | null
          org_profile_id: string | null
          status: string
          type: string
          user_id: string
          verified_since: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          org_logo_url?: string | null
          org_name?: string | null
          org_profile_id?: string | null
          status?: string
          type: string
          user_id: string
          verified_since?: string
        }
        Update: {
          created_at?: string
          id?: string
          org_logo_url?: string | null
          org_name?: string | null
          org_profile_id?: string | null
          status?: string
          type?: string
          user_id?: string
          verified_since?: string
        }
        Relationships: [
          {
            foreignKeyName: "x_verifications_org_profile_id_fkey"
            columns: ["org_profile_id"]
            isOneToOne: false
            referencedRelation: "x_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
