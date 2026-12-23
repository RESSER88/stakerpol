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
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      contact_activities: {
        Row: {
          contact_id: string
          data: string
          id: string
          lead_id: string | null
          shared_list_id: string | null
          sku: string | null
          tresc: string | null
          typ: string
          utworzony: string
          utworzony_przez: string | null
          wynik: string | null
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          data?: string
          id?: string
          lead_id?: string | null
          shared_list_id?: string | null
          sku?: string | null
          tresc?: string | null
          typ: string
          utworzony?: string
          utworzony_przez?: string | null
          wynik?: string | null
        }
        Update: {
          contact_id?: string
          data?: string
          id?: string
          lead_id?: string | null
          shared_list_id?: string | null
          sku?: string | null
          tresc?: string | null
          typ?: string
          utworzony?: string
          utworzony_przez?: string | null
          wynik?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contact_activities_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_activities_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "v_followup_today"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_activities_shared_list_id_fkey"
            columns: ["shared_list_id"]
            isOneToOne: false
            referencedRelation: "shared_lists"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          data_sprzedazy: string | null
          email: string | null
          email_norm: string | null
          firma: string | null
          firma_norm: string | null
          id: string
          krok: string
          osoba: string | null
          sprawdz_duplikat: boolean
          telefon: string | null
          telefon_norm: string | null
          termin_followup: string | null
          termin_followup_note: string | null
          udzwig_kg: number | null
          ukryty: boolean
          utworzony: string
          utworzony_przez: string | null
          wysokosc_m: number | null
          zaktualizowany: string
          zaktualizowany_przez: string | null
          zrodlo: string
        }
        ComputedFields: never
        Insert: {
          data_sprzedazy?: string | null
          email?: string | null
          email_norm?: never
          firma?: string | null
          firma_norm?: never
          id?: string
          krok?: string
          osoba?: string | null
          sprawdz_duplikat?: boolean
          telefon?: string | null
          telefon_norm?: never
          termin_followup?: string | null
          termin_followup_note?: string | null
          udzwig_kg?: number | null
          ukryty?: boolean
          utworzony?: string
          utworzony_przez?: string | null
          wysokosc_m?: number | null
          zaktualizowany?: string
          zaktualizowany_przez?: string | null
          zrodlo?: string
        }
        Update: {
          data_sprzedazy?: string | null
          email?: string | null
          email_norm?: never
          firma?: string | null
          firma_norm?: never
          id?: string
          krok?: string
          osoba?: string | null
          sprawdz_duplikat?: boolean
          telefon?: string | null
          telefon_norm?: never
          termin_followup?: string | null
          termin_followup_note?: string | null
          udzwig_kg?: number | null
          ukryty?: boolean
          utworzony?: string
          utworzony_przez?: string | null
          wysokosc_m?: number | null
          zaktualizowany?: string
          zaktualizowany_przez?: string | null
          zrodlo?: string
        }
        Relationships: []
      }
      deepl_api_keys: {
        Row: {
          api_key_encrypted: string
          api_key_masked: string
          created_at: string
          id: string
          is_active: boolean
          is_primary: boolean
          last_sync_at: string | null
          last_test_at: string | null
          name: string
          quota_limit: number | null
          quota_remaining: number | null
          quota_reset_date: string | null
          quota_used: number | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          api_key_encrypted: string
          api_key_masked: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_primary?: boolean
          last_sync_at?: string | null
          last_test_at?: string | null
          name: string
          quota_limit?: number | null
          quota_remaining?: number | null
          quota_reset_date?: string | null
          quota_used?: number | null
          status?: string
          updated_at?: string
        }
        Update: {
          api_key_encrypted?: string
          api_key_masked?: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_primary?: boolean
          last_sync_at?: string | null
          last_test_at?: string | null
          name?: string
          quota_limit?: number | null
          quota_remaining?: number | null
          quota_reset_date?: string | null
          quota_used?: number | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      faqs: {
        Row: {
          answer: string
          category: string
          created_at: string
          display_locations: string[]
          display_order: number
          id: string
          inline_cta_action: string | null
          inline_cta_label: string | null
          is_active: boolean
          is_featured: boolean
          language: string
          linked_product_ids: string[]
          question: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          category: string
          created_at?: string
          display_locations?: string[]
          display_order?: number
          id?: string
          inline_cta_action?: string | null
          inline_cta_label?: string | null
          is_active?: boolean
          is_featured?: boolean
          language: string
          linked_product_ids?: string[]
          question: string
          updated_at?: string
        }
        Update: {
          answer?: string
          category?: string
          created_at?: string
          display_locations?: string[]
          display_order?: number
          id?: string
          inline_cta_action?: string | null
          inline_cta_label?: string | null
          is_active?: boolean
          is_featured?: boolean
          language?: string
          linked_product_ids?: string[]
          question?: string
          updated_at?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          created_at: string
          email: string | null
          handled_at: string | null
          id: string
          message: string | null
          name: string | null
          page_url: string | null
          phone: string | null
          product_id: string | null
          rodo_accepted: boolean
          sold_at: string | null
          source: string
          status: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          handled_at?: string | null
          id?: string
          message?: string | null
          name?: string | null
          page_url?: string | null
          phone?: string | null
          product_id?: string | null
          rodo_accepted?: boolean
          sold_at?: string | null
          source?: string
          status?: string
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          handled_at?: string | null
          id?: string
          message?: string | null
          name?: string | null
          page_url?: string | null
          phone?: string | null
          product_id?: string | null
          rodo_accepted?: boolean
          sold_at?: string | null
          source?: string
          status?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          created_at: string | null
          id: string
          order_id: string
          product_id: string | null
          product_model: string
          quantity: number
          total_price_net: number
          unit_price_net: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          order_id: string
          product_id?: string | null
          product_model: string
          quantity?: number
          total_price_net: number
          unit_price_net: number
        }
        Update: {
          created_at?: string | null
          id?: string
          order_id?: string
          product_id?: string | null
          product_model?: string
          quantity?: number
          total_price_net?: number
          unit_price_net?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          created_at: string | null
          customer_company: string | null
          customer_email: string
          customer_name: string
          customer_nip: string | null
          customer_phone: string | null
          id: string
          notes: string | null
          order_number: string
          shipping_address: string
          status: string | null
          total_gross: number
          total_net: number
          updated_at: string | null
          vat_amount: number
          vat_rate: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          customer_company?: string | null
          customer_email: string
          customer_name: string
          customer_nip?: string | null
          customer_phone?: string | null
          id?: string
          notes?: string | null
          order_number: string
          shipping_address: string
          status?: string | null
          total_gross: number
          total_net: number
          updated_at?: string | null
          vat_amount: number
          vat_rate?: number | null
        }
        Update: {
          created_at?: string | null
          customer_company?: string | null
          customer_email?: string
          customer_name?: string
          customer_nip?: string | null
          customer_phone?: string | null
          id?: string
          notes?: string | null
          order_number?: string
          shipping_address?: string
          status?: string | null
          total_gross?: number
          total_net?: number
          updated_at?: string | null
          vat_amount?: number
          vat_rate?: number | null
        }
        Relationships: []
      }
      price_inquiries: {
        Row: {
          created_at: string
          id: string
          language: string
          message: string | null
          page_url: string | null
          phone: string | null
          product_id: string | null
          product_model: string
          production_year: string | null
          serial_number: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          language: string
          message?: string | null
          page_url?: string | null
          phone?: string | null
          product_id?: string | null
          product_model: string
          production_year?: string | null
          serial_number?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          language?: string
          message?: string | null
          page_url?: string | null
          phone?: string | null
          product_id?: string | null
          product_model?: string
          production_year?: string | null
          serial_number?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      product_ai_drafts: {
        Row: {
          content: string
          created_at: string
          created_by: string | null
          id: string
          model: string | null
          product_id: string
          provider: string | null
          reviewed_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          created_by?: string | null
          id?: string
          model?: string | null
          product_id: string
          provider?: string | null
          reviewed_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string | null
          id?: string
          model?: string | null
          product_id?: string
          provider?: string | null
          reviewed_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_ai_drafts_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_benefits: {
        Row: {
          created_at: string
          description: string | null
          icon_name: string
          id: string
          product_id: string
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          icon_name?: string
          id?: string
          product_id: string
          sort_order?: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          icon_name?: string
          id?: string
          product_id?: string
          sort_order?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_benefits_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_images: {
        Row: {
          alt_text: string | null
          created_at: string
          display_order: number | null
          id: string
          image_url: string
          product_id: string
        }
        ComputedFields: never
        Insert: {
          alt_text?: string | null
          created_at?: string
          display_order?: number | null
          id?: string
          image_url: string
          product_id: string
        }
        Update: {
          alt_text?: string | null
          created_at?: string
          display_order?: number | null
          id?: string
          image_url?: string
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_seo_settings: {
        Row: {
          availability: string | null
          created_at: string | null
          delta_content: string | null
          delta_content_approved_at: string | null
          enable_schema: boolean | null
          gtin: string | null
          id: string
          item_condition: string | null
          mpn: string | null
          price: number | null
          price_currency: string | null
          price_valid_until: string | null
          product_id: string
          updated_at: string | null
          validation_errors: Json | null
          validation_status: string | null
        }
        ComputedFields: never
        Insert: {
          availability?: string | null
          created_at?: string | null
          delta_content?: string | null
          delta_content_approved_at?: string | null
          enable_schema?: boolean | null
          gtin?: string | null
          id?: string
          item_condition?: string | null
          mpn?: string | null
          price?: number | null
          price_currency?: string | null
          price_valid_until?: string | null
          product_id: string
          updated_at?: string | null
          validation_errors?: Json | null
          validation_status?: string | null
        }
        Update: {
          availability?: string | null
          created_at?: string | null
          delta_content?: string | null
          delta_content_approved_at?: string | null
          enable_schema?: boolean | null
          gtin?: string | null
          id?: string
          item_condition?: string | null
          mpn?: string | null
          price?: number | null
          price_currency?: string | null
          price_valid_until?: string | null
          product_id?: string
          updated_at?: string | null
          validation_errors?: Json | null
          validation_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_seo_settings_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: true
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_translations: {
        Row: {
          created_at: string
          field_name: string
          id: string
          language: string
          product_id: string
          translated_value: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          field_name: string
          id?: string
          language: string
          product_id: string
          translated_value: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          field_name?: string
          id?: string
          language?: string
          product_id?: string
          translated_value?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_product_translations_product_id"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          about_description: string | null
          additional_options: string | null
          availability_status: Database["public"]["Enums"]["availability_status"]
          battery: string | null
          condition: string | null
          condition_label: string | null
          created_at: string
          detailed_description: string | null
          dimensions: string | null
          drive_type: string | null
          faq_ids: string[] | null
          foldable_platform: string | null
          free_lift: number | null
          id: string
          image_url: string | null
          initial_lift: string | null
          is_featured: boolean
          leasing_monthly_from_pln: number | null
          lift_capacity_initial: number | null
          lift_capacity_mast: number | null
          lift_height: number | null
          main_image_alt: string | null
          mast: string | null
          min_height: number | null
          name: string
          net_price: number | null
          price_currency: string | null
          price_display_mode: string | null
          production_year: number | null
          serial_number: string
          short_description: string | null
          short_marketing_description: string | null
          slogan: string | null
          slug: string
          updated_at: string
          warranty_months: number
          wheels: string | null
          working_hours: number | null
        }
        ComputedFields: never
        Insert: {
          about_description?: string | null
          additional_options?: string | null
          availability_status?: Database["public"]["Enums"]["availability_status"]
          battery?: string | null
          condition?: string | null
          condition_label?: string | null
          created_at?: string
          detailed_description?: string | null
          dimensions?: string | null
          drive_type?: string | null
          faq_ids?: string[] | null
          foldable_platform?: string | null
          free_lift?: number | null
          id?: string
          image_url?: string | null
          initial_lift?: string | null
          is_featured?: boolean
          leasing_monthly_from_pln?: number | null
          lift_capacity_initial?: number | null
          lift_capacity_mast?: number | null
          lift_height?: number | null
          main_image_alt?: string | null
          mast?: string | null
          min_height?: number | null
          name: string
          net_price?: number | null
          price_currency?: string | null
          price_display_mode?: string | null
          production_year?: number | null
          serial_number: string
          short_description?: string | null
          short_marketing_description?: string | null
          slogan?: string | null
          slug: string
          updated_at?: string
          warranty_months?: number
          wheels?: string | null
          working_hours?: number | null
        }
        Update: {
          about_description?: string | null
          additional_options?: string | null
          availability_status?: Database["public"]["Enums"]["availability_status"]
          battery?: string | null
          condition?: string | null
          condition_label?: string | null
          created_at?: string
          detailed_description?: string | null
          dimensions?: string | null
          drive_type?: string | null
          faq_ids?: string[] | null
          foldable_platform?: string | null
          free_lift?: number | null
          id?: string
          image_url?: string | null
          initial_lift?: string | null
          is_featured?: boolean
          leasing_monthly_from_pln?: number | null
          lift_capacity_initial?: number | null
          lift_capacity_mast?: number | null
          lift_height?: number | null
          main_image_alt?: string | null
          mast?: string | null
          min_height?: number | null
          name?: string
          net_price?: number | null
          price_currency?: string | null
          price_display_mode?: string | null
          production_year?: number | null
          serial_number?: string
          short_description?: string | null
          short_marketing_description?: string | null
          slogan?: string | null
          slug?: string
          updated_at?: string
          warranty_months?: number
          wheels?: string | null
          working_hours?: number | null
        }
        Relationships: []
      }
      shared_list_views: {
        Row: {
          device: string | null
          id: string
          shared_list_id: string
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          device?: string | null
          id?: string
          shared_list_id: string
          viewed_at?: string
        }
        Update: {
          device?: string | null
          id?: string
          shared_list_id?: string
          viewed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shared_list_views_shared_list_id_fkey"
            columns: ["shared_list_id"]
            isOneToOne: false
            referencedRelation: "shared_lists"
            referencedColumns: ["id"]
          },
        ]
      }
      shared_lists: {
        Row: {
          archived_at: string | null
          channel: string | null
          channel_detail: string | null
          contact_id: string | null
          created_at: string
          created_by: string
          expires_at: string
          filters: NonNullable<Json>
          id: string
          label: string | null
          last_viewed_at: string | null
          note: string | null
          renewed_from: string | null
          revoked_at: string | null
          sent_at: string | null
          token: string
          updated_at: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          channel?: string | null
          channel_detail?: string | null
          contact_id?: string | null
          created_at?: string
          created_by: string
          expires_at: string
          filters?: NonNullable<Json>
          id?: string
          label?: string | null
          last_viewed_at?: string | null
          note?: string | null
          renewed_from?: string | null
          revoked_at?: string | null
          sent_at?: string | null
          token: string
          updated_at?: string
          view_count?: number
        }
        Update: {
          archived_at?: string | null
          channel?: string | null
          channel_detail?: string | null
          contact_id?: string | null
          created_at?: string
          created_by?: string
          expires_at?: string
          filters?: NonNullable<Json>
          id?: string
          label?: string | null
          last_viewed_at?: string | null
          note?: string | null
          renewed_from?: string | null
          revoked_at?: string | null
          sent_at?: string | null
          token?: string
          updated_at?: string
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "shared_lists_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shared_lists_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "v_followup_today"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shared_lists_renewed_from_fkey"
            columns: ["renewed_from"]
            isOneToOne: false
            referencedRelation: "shared_lists"
            referencedColumns: ["id"]
          },
        ]
      }
      social_media_posts: {
        Row: {
          created_at: string | null
          id: string
          platform: string
          post_id: string | null
          posted_at: string | null
          product_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          platform: string
          post_id?: string | null
          posted_at?: string | null
          product_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          platform?: string
          post_id?: string | null
          posted_at?: string | null
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_media_posts_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      translation_jobs: {
        Row: {
          characters_used: number | null
          content_id: string
          content_type: string
          created_at: string
          error_message: string | null
          id: string
          source_content: string
          source_language: string
          status: string
          target_language: string
          translated_content: string | null
          translation_mode: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          characters_used?: number | null
          content_id: string
          content_type: string
          created_at?: string
          error_message?: string | null
          id?: string
          source_content: string
          source_language?: string
          status?: string
          target_language: string
          translated_content?: string | null
          translation_mode?: string | null
          updated_at?: string
        }
        Update: {
          characters_used?: number | null
          content_id?: string
          content_type?: string
          created_at?: string
          error_message?: string | null
          id?: string
          source_content?: string
          source_language?: string
          status?: string
          target_language?: string
          translated_content?: string | null
          translation_mode?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      translation_logs: {
        Row: {
          api_key_used: string
          characters_used: number | null
          created_at: string
          error_details: string | null
          field_name: string
          id: string
          processing_time_ms: number | null
          product_id: string | null
          request_payload: Json | null
          response_payload: Json | null
          source_language: string
          status: string
          target_language: string
          translation_mode: string
        }
        ComputedFields: never
        Insert: {
          api_key_used: string
          characters_used?: number | null
          created_at?: string
          error_details?: string | null
          field_name: string
          id?: string
          processing_time_ms?: number | null
          product_id?: string | null
          request_payload?: Json | null
          response_payload?: Json | null
          source_language: string
          status: string
          target_language: string
          translation_mode: string
        }
        Update: {
          api_key_used?: string
          characters_used?: number | null
          created_at?: string
          error_details?: string | null
          field_name?: string
          id?: string
          processing_time_ms?: number | null
          product_id?: string | null
          request_payload?: Json | null
          response_payload?: Json | null
          source_language?: string
          status?: string
          target_language?: string
          translation_mode?: string
        }
        Relationships: []
      }
      translation_stats: {
        Row: {
          api_calls: number | null
          characters_limit: number | null
          characters_used: number | null
          created_at: string
          id: string
          month_year: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          api_calls?: number | null
          characters_limit?: number | null
          characters_used?: number | null
          created_at?: string
          id?: string
          month_year: string
          updated_at?: string
        }
        Update: {
          api_calls?: number | null
          characters_limit?: number | null
          characters_used?: number | null
          created_at?: string
          id?: string
          month_year?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      v_followup_today: {
        Row: {
          dni_do_terminu: number | null
          email: string | null
          firma: string | null
          id: string | null
          krok: string | null
          osoba: string | null
          po_terminie: boolean | null
          sprawdz_duplikat: boolean | null
          telefon: string | null
          telefon_norm: string | null
          termin_followup: string | null
          udzwig_kg: number | null
          wysokosc_m: number | null
          zrodlo: string | null
        }
        ComputedFields: never
        Insert: {
          dni_do_terminu?: never
          email?: string | null
          firma?: string | null
          id?: string | null
          krok?: string | null
          osoba?: string | null
          po_terminie?: never
          sprawdz_duplikat?: boolean | null
          telefon?: string | null
          telefon_norm?: string | null
          termin_followup?: string | null
          udzwig_kg?: number | null
          wysokosc_m?: number | null
          zrodlo?: string | null
        }
        Update: {
          dni_do_terminu?: never
          email?: string | null
          firma?: string | null
          id?: string | null
          krok?: string | null
          osoba?: string | null
          po_terminie?: never
          sprawdz_duplikat?: boolean | null
          telefon?: string | null
          telefon_norm?: string | null
          termin_followup?: string | null
          udzwig_kg?: number | null
          wysokosc_m?: number | null
          zrodlo?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      approve_product_ai_draft: { Args: { _draft_id: string }; Returns: Json }
      bytea_to_text: { Args: { data: string }; Returns: string }
      cleanup_expired_shared_lists: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      cleanup_old_handled_leads: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      create_offer: {
        Args: {
          _email?: string
          _filters: Json
          _firma?: string
          _kanal?: string
          _kanal_detail?: string
          _nazwa: string
          _notatka?: string
          _renewed_from?: string
          _telefon?: string
          _token: string
          _tygodnie?: number
        }
        Returns: {
          contact_id: string
          kontakt_nowy: boolean
          shared_list_id: string
          token: string
        }[]
      }
      generate_product_slug: {
        Args: { product_name: string; serial_number?: string }
        Returns: string
      }
      get_current_user_role: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["app_role"]
      }
      get_rotation_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      get_unposted_product:
        | { Args: { platform_name: string }; Returns: Json }
        | {
            Args: { auto_reset?: boolean; platform_name: string }
            Returns: Json
          }
      get_unposted_product_debug: {
        Args: { auto_reset?: boolean; platform_name: string }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      health_check: { Args: Record<PropertyKey, never>; Returns: Json }
      http: {
        Args: { request: Database["public"]["CompositeTypes"]["http_request"] }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "http_request"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_delete:
        | {
            Args: { uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: { content: string; content_type: string; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      http_get:
        | {
            Args: { uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: { data: Json; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      http_head: {
        Args: { uri: string }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "*"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_header: {
        Args: { field: string; value: string }
        Returns: Database["public"]["CompositeTypes"]["http_header"]
        SetofOptions: {
          from: "*"
          to: "http_header"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_list_curlopt: {
        Args: Record<PropertyKey, never>
        Returns: {
          curlopt: string
          value: string
        }[]
      }
      http_patch: {
        Args: { content: string; content_type: string; uri: string }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "*"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_post:
        | {
            Args: { content: string; content_type: string; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: { data: Json; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      http_put: {
        Args: { content: string; content_type: string; uri: string }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "*"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_reset_curlopt: { Args: Record<PropertyKey, never>; Returns: boolean }
      http_set_curlopt: {
        Args: { curlopt: string; value: string }
        Returns: boolean
      }
      import_lead_to_contact: {
        Args: { _lead_id: string }
        Returns: {
          contact_id: string
          kontakt_nowy: boolean
        }[]
      }
      log_contact_activity: {
        Args: {
          _contact_id: string
          _data_sprzedazy?: string
          _krok?: string
          _shared_list_id?: string
          _termin_followup?: string
          _termin_note?: string
          _tresc?: string
          _typ: string
          _udzwig_kg?: number
          _wyczysc_termin?: boolean
          _wynik?: string
          _wysokosc_m?: number
        }
        Returns: {
          activity_id: string
        }[]
      }
      log_social_post: {
        Args: {
          external_post_id?: string
          platform_name: string
          product_uuid: string
        }
        Returns: Json
      }
      norm_company: { Args: { _value: string }; Returns: string }
      norm_email: { Args: { _value: string }; Returns: string }
      norm_phone: { Args: { _value: string }; Returns: string }
      reset_platform_rotation: {
        Args: { platform_name: string }
        Returns: Json
      }
      security_audit: { Args: Record<PropertyKey, never>; Returns: Json }
      text_to_bytea: { Args: { data: string }; Returns: string }
      urlencode:
        | { Args: { data: Json }; Returns: string }
        | {
            Args: { string: string }
            Returns: {
              error: true
            } & "Could not choose the best candidate function between: public.urlencode(string => bytea), public.urlencode(string => varchar). Try renaming the parameters or the function itself in the database so function overloading can be resolved"
          }
        | {
            Args: { string: string }
            Returns: {
              error: true
            } & "Could not choose the best candidate function between: public.urlencode(string => bytea), public.urlencode(string => varchar). Try renaming the parameters or the function itself in the database so function overloading can be resolved"
          }
      withdraw_product_delta_content: {
        Args: { _product_id: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "user"
      availability_status: "available" | "reserved" | "sold"
    }
    CompositeTypes: {
      http_header: {
        field: string | null
        value: string | null
      }
      http_request: {
        method: unknown
        uri: string | null
        headers: Database["public"]["CompositeTypes"]["http_header"][] | null
        content_type: string | null
        content: string | null
      }
      http_response: {
        status: number | null
        content_type: string | null
        headers: Database["public"]["CompositeTypes"]["http_header"][] | null
        content: string | null
      }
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
      app_role: ["admin", "user"],
      availability_status: ["available", "reserved", "sold"],
    },
  },
} as const
