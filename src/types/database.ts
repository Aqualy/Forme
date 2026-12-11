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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      collection_items: {
        Row: {
          collection_id: string
          created_at: string
          design_id: string
          position: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          collection_id: string
          created_at?: string
          design_id: string
          position: number
          user_id?: string
        }
        Update: {
          collection_id?: string
          created_at?: string
          design_id?: string
          position?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "collection_items_design_id_fkey"
            columns: ["design_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "collection_items_user_id_collection_id_fkey"
            columns: ["user_id", "collection_id"]
            isOneToOne: false
            referencedRelation: "collections"
            referencedColumns: ["user_id", "id"]
          },
        ]
      }
      collections: {
        Row: {
          created_at: string
          description: string | null
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          title: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      creators: {
        Row: {
          authority: string | null
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          authority?: string | null
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          authority?: string | null
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      design_aliases: {
        Row: {
          created_at: string
          design_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          design_id: string
          id: string
        }
        Update: {
          created_at?: string
          design_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "design_aliases_design_id_fkey"
            columns: ["design_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
        ]
      }
      design_creators: {
        Row: {
          created_at: string
          creator_id: string
          design_id: string
          id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id: string
          design_id: string
          id?: string
          role: string
        }
        Update: {
          created_at?: string
          creator_id?: string
          design_id?: string
          id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "design_creators_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "creators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "design_creators_design_id_fkey"
            columns: ["design_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
        ]
      }
      design_media: {
        Row: {
          alt_text: string
          created_at: string
          credit: string
          design_id: string
          height: number | null
          id: string
          image_url: string
          rights: string
          rights_url: string
          source_record_id: string
          source_url: string
          thumbnail_url: string | null
          width: number | null
        }
        ComputedFields: never
        Insert: {
          alt_text: string
          created_at?: string
          credit: string
          design_id: string
          height?: number | null
          id?: string
          image_url: string
          rights: string
          rights_url: string
          source_record_id: string
          source_url: string
          thumbnail_url?: string | null
          width?: number | null
        }
        Update: {
          alt_text?: string
          created_at?: string
          credit?: string
          design_id?: string
          height?: number | null
          id?: string
          image_url?: string
          rights?: string
          rights_url?: string
          source_record_id?: string
          source_url?: string
          thumbnail_url?: string | null
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "design_media_design_id_fkey"
            columns: ["design_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "design_media_source_record_id_fkey"
            columns: ["source_record_id"]
            isOneToOne: false
            referencedRelation: "source_records"
            referencedColumns: ["id"]
          },
        ]
      }
      design_relations: {
        Row: {
          created_at: string
          first_id: string
          id: string
          kind: string
          published: boolean
          reason: string
          second_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          first_id: string
          id?: string
          kind?: string
          published?: boolean
          reason: string
          second_id: string
        }
        Update: {
          created_at?: string
          first_id?: string
          id?: string
          kind?: string
          published?: boolean
          reason?: string
          second_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "design_relations_first_id_fkey"
            columns: ["first_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "design_relations_second_id_fkey"
            columns: ["second_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
        ]
      }
      designs: {
        Row: {
          created_at: string
          date_label: string | null
          discipline: string
          document: NonNullable<Json>
          id: string
          materials: string[]
          names_folded: string[]
          published: boolean
          qualities: string[]
          search_text: string
          search_vector: unknown
          title: string
          title_folded: string
          updated_at: string
          year_from: number | null
          year_to: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_label?: string | null
          discipline: string
          document: NonNullable<Json>
          id?: string
          materials?: string[]
          names_folded: string[]
          published?: boolean
          qualities?: string[]
          search_text: string
          search_vector?: never
          title: string
          title_folded: string
          updated_at?: string
          year_from?: number | null
          year_to?: number | null
        }
        Update: {
          created_at?: string
          date_label?: string | null
          discipline?: string
          document?: NonNullable<Json>
          id?: string
          materials?: string[]
          names_folded?: string[]
          published?: boolean
          qualities?: string[]
          search_text?: string
          search_vector?: never
          title?: string
          title_folded?: string
          updated_at?: string
          year_from?: number | null
          year_to?: number | null
        }
        Relationships: []
      }
      encounters: {
        Row: {
          created_at: string
          design_id: string
          encounter_type: string
          encountered_on: string
          id: string
          observation: string | null
          qualities: string[]
          rating: number | null
          time_zone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          design_id: string
          encounter_type?: string
          encountered_on?: string
          id?: string
          observation?: string | null
          qualities?: string[]
          rating?: number | null
          time_zone?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          design_id?: string
          encounter_type?: string
          encountered_on?: string
          id?: string
          observation?: string | null
          qualities?: string[]
          rating?: number | null
          time_zone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "encounters_design_id_fkey"
            columns: ["design_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
        ]
      }
      favourites: {
        Row: {
          created_at: string
          design_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          design_id: string
          user_id?: string
        }
        Update: {
          created_at?: string
          design_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favourites_design_id_fkey"
            columns: ["design_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
        ]
      }
      issue_pairs: {
        Row: {
          commentary: string
          created_at: string
          first_id: string
          id: string
          issue_id: string
          position: number
          question: string
          second_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          commentary: string
          created_at?: string
          first_id: string
          id?: string
          issue_id: string
          position: number
          question: string
          second_id: string
          title: string
        }
        Update: {
          commentary?: string
          created_at?: string
          first_id?: string
          id?: string
          issue_id?: string
          position?: number
          question?: string
          second_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "issue_pairs_first_id_fkey"
            columns: ["first_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "issue_pairs_issue_id_fkey"
            columns: ["issue_id"]
            isOneToOne: false
            referencedRelation: "issues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "issue_pairs_second_id_fkey"
            columns: ["second_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
        ]
      }
      issue_progress: {
        Row: {
          completed: number[]
          issue_id: string
          position: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: number[]
          issue_id: string
          position?: number
          updated_at?: string
          user_id?: string
        }
        Update: {
          completed?: number[]
          issue_id?: string
          position?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "issue_progress_issue_id_fkey"
            columns: ["issue_id"]
            isOneToOne: false
            referencedRelation: "issues"
            referencedColumns: ["id"]
          },
        ]
      }
      issues: {
        Row: {
          created_at: string
          id: string
          number: number
          published: boolean
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          number: number
          published?: boolean
          title: string
        }
        Update: {
          created_at?: string
          id?: string
          number?: number
          published?: boolean
          title?: string
        }
        Relationships: []
      }
      source_records: {
        Row: {
          accession_number: string | null
          contributors: string[]
          created_at: string
          design_id: string
          external_id: string
          id: string
          original_date: string | null
          original_title: string
          retrieved_at: string
          source: string
          source_url: string
        }
        ComputedFields: never
        Insert: {
          accession_number?: string | null
          contributors: string[]
          created_at?: string
          design_id: string
          external_id: string
          id?: string
          original_date?: string | null
          original_title: string
          retrieved_at: string
          source: string
          source_url: string
        }
        Update: {
          accession_number?: string | null
          contributors?: string[]
          created_at?: string
          design_id?: string
          external_id?: string
          id?: string
          original_date?: string | null
          original_title?: string
          retrieved_at?: string
          source?: string
          source_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "source_records_design_id_fkey"
            columns: ["design_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
        ]
      }
      user_pairings: {
        Row: {
          connection: string
          created_at: string
          first_id: string
          id: string
          second_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          connection: string
          created_at?: string
          first_id: string
          id?: string
          second_id: string
          user_id?: string
        }
        Update: {
          connection?: string
          created_at?: string
          first_id?: string
          id?: string
          second_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_pairings_first_id_fkey"
            columns: ["first_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_pairings_second_id_fkey"
            columns: ["second_id"]
            isOneToOne: false
            referencedRelation: "designs"
            referencedColumns: ["id"]
          },
        ]
      }
      user_settings: {
        Row: {
          grid: boolean
          haptics: boolean
          last_tab: string
          theme: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          grid?: boolean
          haptics?: boolean
          last_tab?: string
          theme?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          grid?: boolean
          haptics?: boolean
          last_tab?: string
          theme?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      advance_issue: {
        Args: { current_pair: number; finished?: number; target: string }
        Returns: undefined
      }
      clear_activity: { Args: Record<PropertyKey, never>; Returns: undefined }
      facets: {
        Args: Record<PropertyKey, never>
        Returns: {
          discipline: string
          source: string
        }[]
      }
      ingest_design: { Args: { item: Json }; Returns: string }
      related_designs: {
        Args: { target: string }
        Returns: {
          document: Json
          reason: string
          score: number
        }[]
      }
      save_collection: {
        Args: {
          details: string
          list_id: string
          list_title: string
          ordered: string[]
        }
        Returns: string
      }
      save_encounter: {
        Args: {
          encounter_day: string
          entry_id?: string
          favourite: boolean
          list_id?: string
          mode: string
          new_list?: string
          note: string
          stars: number
          target: string
          traits: string[]
          zone: string
        }
        Returns: string
      }
      search_designs: {
        Args: {
          after_id?: string
          after_rank?: number
          category?: string
          from_year?: number
          maker?: string
          museum?: string
          term?: string
          to_year?: number
        }
        Returns: {
          document: Json
          score: number
        }[]
      }
      taste: {
        Args: Record<PropertyKey, never>
        Returns: {
          category: string
          label: string
          total: number
        }[]
      }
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
    Enums: {},
  },
} as const
