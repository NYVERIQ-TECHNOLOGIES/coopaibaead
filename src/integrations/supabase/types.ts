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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      admin_access_logs: {
        Row: {
          accessed_at: string
          id: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accessed_at?: string
          id?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          accessed_at?: string
          id?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      app_user_connections: {
        Row: {
          account_email: string | null
          connection_key_ciphertext: string
          connector_id: string
          created_at: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_email?: string | null
          connection_key_ciphertext: string
          connector_id: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          account_email?: string | null
          connection_key_ciphertext?: string
          connector_id?: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      archived_course_completions: {
        Row: {
          archived_at: string
          archived_by: string | null
          completed_at: string | null
          course_duration: string | null
          course_title: string
          created_at: string
          enrolled_at: string | null
          id: string
          original_course_id: string
          progress: number
          status: string
          student_name: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string
          archived_by?: string | null
          completed_at?: string | null
          course_duration?: string | null
          course_title: string
          created_at?: string
          enrolled_at?: string | null
          id?: string
          original_course_id: string
          progress?: number
          status?: string
          student_name?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          archived_at?: string
          archived_by?: string | null
          completed_at?: string | null
          course_duration?: string | null
          course_title?: string
          created_at?: string
          enrolled_at?: string | null
          id?: string
          original_course_id?: string
          progress?: number
          status?: string
          student_name?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      attendance: {
        Row: {
          course_id: string
          created_at: string
          date: string
          duration_minutes: number
          id: string
          status: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          date?: string
          duration_minutes?: number
          id?: string
          status?: string
          type?: string
          user_id: string
        }
        Update: {
          course_id?: string
          created_at?: string
          date?: string
          duration_minutes?: number
          id?: string
          status?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      bulk_import_audit: {
        Row: {
          created_at: string
          created_count: number
          error_count: number
          id: string
          performed_by: string
          skipped_count: number
          summary: Json | null
          total_rows: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_count?: number
          error_count?: number
          id?: string
          performed_by: string
          skipped_count?: number
          summary?: Json | null
          total_rows?: number
        }
        Update: {
          created_at?: string
          created_count?: number
          error_count?: number
          id?: string
          performed_by?: string
          skipped_count?: number
          summary?: Json | null
          total_rows?: number
        }
        Relationships: []
      }
      certificate_audit_log: {
        Row: {
          action: string
          actor_name: string | null
          actor_user_id: string | null
          certificate_id: string
          created_at: string
          details: NonNullable<Json>
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_name?: string | null
          actor_user_id?: string | null
          certificate_id: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
        }
        Update: {
          action?: string
          actor_name?: string | null
          actor_user_id?: string | null
          certificate_id?: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
        }
        Relationships: []
      }
      certificate_templates: {
        Row: {
          active: boolean
          created_at: string
          file_url: string
          id: string
          name: string
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          file_url: string
          id?: string
          name: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          active?: boolean
          created_at?: string
          file_url?: string
          id?: string
          name?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      certificates: {
        Row: {
          available_at: string | null
          cancellation_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          code: string
          completed_at: string | null
          cooperativa_snapshot: string | null
          course_duration_snapshot: string | null
          course_id: string | null
          course_started_at_snapshot: string | null
          course_title_snapshot: string | null
          created_at: string
          delivery_mode: string
          enrollment_number_snapshot: string | null
          error_message: string | null
          id: string
          issued_at: string | null
          issued_by: string | null
          issued_by_name: string | null
          last_reissued_at: string | null
          last_reissued_by: string | null
          pdf_path: string | null
          pickup_attendant_name: string | null
          pickup_document_presented: string | null
          pickup_observations: string | null
          pickup_registered_at: string | null
          pickup_registered_by: string | null
          pickup_signature_url: string | null
          reissue_count: number
          reissued_from: string | null
          status: string
          student_cpf_snapshot: string | null
          student_name_snapshot: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          available_at?: string | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          code?: string
          completed_at?: string | null
          cooperativa_snapshot?: string | null
          course_duration_snapshot?: string | null
          course_id?: string | null
          course_started_at_snapshot?: string | null
          course_title_snapshot?: string | null
          created_at?: string
          delivery_mode?: string
          enrollment_number_snapshot?: string | null
          error_message?: string | null
          id?: string
          issued_at?: string | null
          issued_by?: string | null
          issued_by_name?: string | null
          last_reissued_at?: string | null
          last_reissued_by?: string | null
          pdf_path?: string | null
          pickup_attendant_name?: string | null
          pickup_document_presented?: string | null
          pickup_observations?: string | null
          pickup_registered_at?: string | null
          pickup_registered_by?: string | null
          pickup_signature_url?: string | null
          reissue_count?: number
          reissued_from?: string | null
          status?: string
          student_cpf_snapshot?: string | null
          student_name_snapshot?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          available_at?: string | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          code?: string
          completed_at?: string | null
          cooperativa_snapshot?: string | null
          course_duration_snapshot?: string | null
          course_id?: string | null
          course_started_at_snapshot?: string | null
          course_title_snapshot?: string | null
          created_at?: string
          delivery_mode?: string
          enrollment_number_snapshot?: string | null
          error_message?: string | null
          id?: string
          issued_at?: string | null
          issued_by?: string | null
          issued_by_name?: string | null
          last_reissued_at?: string | null
          last_reissued_by?: string | null
          pdf_path?: string | null
          pickup_attendant_name?: string | null
          pickup_document_presented?: string | null
          pickup_observations?: string | null
          pickup_registered_at?: string | null
          pickup_registered_by?: string | null
          pickup_signature_url?: string | null
          reissue_count?: number
          reissued_from?: string | null
          status?: string
          student_cpf_snapshot?: string | null
          student_name_snapshot?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificates_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificates_reissued_from_fkey"
            columns: ["reissued_from"]
            isOneToOne: false
            referencedRelation: "certificates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificates_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "certificates_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "certificates_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      cooperado_pending_registrations: {
        Row: {
          cooperativa: string | null
          cpf: string
          created_at: string
          email: string | null
          full_name: string
          id: string
          phone: string | null
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cooperativa?: string | null
          cpf: string
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          phone?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          cooperativa?: string | null
          cpf?: string
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          phone?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      cooperados_eventuais_campanhas: {
        Row: {
          aprovacao_automatica: boolean
          created_at: string
          created_by: string | null
          data_fim: string
          data_inicio: string
          descricao: string | null
          id: string
          limite_vagas: number
          manter_acesso_cursos: boolean
          nome: string
          status: string
          updated_at: string
          vagas_ocupadas: number
        }
        ComputedFields: never
        Insert: {
          aprovacao_automatica?: boolean
          created_at?: string
          created_by?: string | null
          data_fim: string
          data_inicio?: string
          descricao?: string | null
          id?: string
          limite_vagas: number
          manter_acesso_cursos?: boolean
          nome: string
          status?: string
          updated_at?: string
          vagas_ocupadas?: number
        }
        Update: {
          aprovacao_automatica?: boolean
          created_at?: string
          created_by?: string | null
          data_fim?: string
          data_inicio?: string
          descricao?: string | null
          id?: string
          limite_vagas?: number
          manter_acesso_cursos?: boolean
          nome?: string
          status?: string
          updated_at?: string
          vagas_ocupadas?: number
        }
        Relationships: []
      }
      cooperados_eventuais_cursos: {
        Row: {
          campanha_id: string
          created_at: string
          curso_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          campanha_id: string
          created_at?: string
          curso_id: string
          id?: string
        }
        Update: {
          campanha_id?: string
          created_at?: string
          curso_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cooperados_eventuais_cursos_campanha_id_fkey"
            columns: ["campanha_id"]
            isOneToOne: false
            referencedRelation: "cooperados_eventuais_campanhas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cooperados_eventuais_cursos_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      cooperados_eventuais_inscricoes: {
        Row: {
          aprovado_por: string | null
          campanha_id: string
          cancelado_em: string | null
          cancelado_por: string | null
          cidade: string | null
          cpf: string
          created_at: string
          data_aprovacao: string | null
          data_inscricao: string
          email: string
          endereco: string | null
          estado: string | null
          id: string
          motivo_cancelamento: string | null
          nome_completo: string
          protocolo: string
          rg: string | null
          status: string
          telefone: string
          updated_at: string
          usuario_id: string | null
        }
        ComputedFields: never
        Insert: {
          aprovado_por?: string | null
          campanha_id: string
          cancelado_em?: string | null
          cancelado_por?: string | null
          cidade?: string | null
          cpf: string
          created_at?: string
          data_aprovacao?: string | null
          data_inscricao?: string
          email: string
          endereco?: string | null
          estado?: string | null
          id?: string
          motivo_cancelamento?: string | null
          nome_completo: string
          protocolo: string
          rg?: string | null
          status?: string
          telefone: string
          updated_at?: string
          usuario_id?: string | null
        }
        Update: {
          aprovado_por?: string | null
          campanha_id?: string
          cancelado_em?: string | null
          cancelado_por?: string | null
          cidade?: string | null
          cpf?: string
          created_at?: string
          data_aprovacao?: string | null
          data_inscricao?: string
          email?: string
          endereco?: string | null
          estado?: string | null
          id?: string
          motivo_cancelamento?: string | null
          nome_completo?: string
          protocolo?: string
          rg?: string | null
          status?: string
          telefone?: string
          updated_at?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cooperados_eventuais_inscricoes_campanha_id_fkey"
            columns: ["campanha_id"]
            isOneToOne: false
            referencedRelation: "cooperados_eventuais_campanhas"
            referencedColumns: ["id"]
          },
        ]
      }
      cooperativas: {
        Row: {
          active: boolean
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      course_audit_log: {
        Row: {
          action: string
          actor_name: string | null
          actor_user_id: string | null
          course_id: string
          course_title: string
          created_at: string
          details: NonNullable<Json>
          id: string
          preserved_history: boolean | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_name?: string | null
          actor_user_id?: string | null
          course_id: string
          course_title: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          preserved_history?: boolean | null
        }
        Update: {
          action?: string
          actor_name?: string | null
          actor_user_id?: string | null
          course_id?: string
          course_title?: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          preserved_history?: boolean | null
        }
        Relationships: []
      }
      course_books: {
        Row: {
          cooperado_only: boolean
          course_id: string
          created_at: string
          file_url: string | null
          id: string
          size: string | null
          title: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cooperado_only?: boolean
          course_id: string
          created_at?: string
          file_url?: string | null
          id?: string
          size?: string | null
          title: string
          type?: string
          updated_at?: string
        }
        Update: {
          cooperado_only?: boolean
          course_id?: string
          created_at?: string
          file_url?: string | null
          id?: string
          size?: string | null
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_books_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_chat_messages: {
        Row: {
          content: string
          course_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          course_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          content?: string
          course_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      course_evaluations: {
        Row: {
          course_id: string
          created_at: string
          duration: number
          id: string
          lesson_id: string | null
          module_id: string | null
          questions: number
          status: string
          title: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          duration?: number
          id?: string
          lesson_id?: string | null
          module_id?: string | null
          questions?: number
          status?: string
          title: string
          type?: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          duration?: number
          id?: string
          lesson_id?: string | null
          module_id?: string | null
          questions?: number
          status?: string
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_evaluations_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_evaluations_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      course_lessons: {
        Row: {
          completed: boolean
          content_text: string | null
          content_url: string | null
          created_at: string
          duration: string | null
          id: string
          module_id: string
          sort_order: number
          title: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          content_text?: string | null
          content_url?: string | null
          created_at?: string
          duration?: string | null
          id?: string
          module_id: string
          sort_order?: number
          title: string
          type?: string
          updated_at?: string
        }
        Update: {
          completed?: boolean
          content_text?: string | null
          content_url?: string | null
          created_at?: string
          duration?: string | null
          id?: string
          module_id?: string
          sort_order?: number
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      course_modules: {
        Row: {
          course_id: string
          created_at: string
          id: string
          locked: boolean
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          locked?: boolean
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          locked?: boolean
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_modules_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_survey_responses: {
        Row: {
          answers: NonNullable<Json>
          course_id: string
          id: string
          submitted_at: string
          survey_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          course_id: string
          id?: string
          submitted_at?: string
          survey_id: string
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          course_id?: string
          id?: string
          submitted_at?: string
          survey_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_survey_responses_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_survey_responses_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "course_surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      course_surveys: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          questions: NonNullable<Json>
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          questions?: NonNullable<Json>
          title?: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          questions?: NonNullable<Json>
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_surveys_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: true
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          cooperado_only: boolean
          created_at: string
          created_by: string | null
          description: string | null
          duration: string | null
          eventual: boolean
          id: string
          image: string | null
          intro_video_url: string | null
          is_active: boolean
          is_open: boolean
          is_paid: boolean
          premium_enabled: boolean
          price: number | null
          progressive_unlock: boolean
          promotional_price: number | null
          standalone_access_days: number | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cooperado_only?: boolean
          created_at?: string
          created_by?: string | null
          description?: string | null
          duration?: string | null
          eventual?: boolean
          id?: string
          image?: string | null
          intro_video_url?: string | null
          is_active?: boolean
          is_open?: boolean
          is_paid?: boolean
          premium_enabled?: boolean
          price?: number | null
          progressive_unlock?: boolean
          promotional_price?: number | null
          standalone_access_days?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          cooperado_only?: boolean
          created_at?: string
          created_by?: string | null
          description?: string | null
          duration?: string | null
          eventual?: boolean
          id?: string
          image?: string | null
          intro_video_url?: string | null
          is_active?: boolean
          is_open?: boolean
          is_paid?: boolean
          premium_enabled?: boolean
          price?: number | null
          progressive_unlock?: boolean
          promotional_price?: number | null
          standalone_access_days?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      deleted_courses: {
        Row: {
          certificate_ids: string[]
          course_id: string
          course_title: string
          created_at: string
          deleted_at: string
          deleted_by: string | null
          id: string
          preserved_history: boolean
          restored_at: string | null
          restored_by: string | null
          snapshot: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          certificate_ids?: string[]
          course_id: string
          course_title: string
          created_at?: string
          deleted_at?: string
          deleted_by?: string | null
          id?: string
          preserved_history?: boolean
          restored_at?: string | null
          restored_by?: string | null
          snapshot: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          certificate_ids?: string[]
          course_id?: string
          course_title?: string
          created_at?: string
          deleted_at?: string
          deleted_by?: string | null
          id?: string
          preserved_history?: boolean
          restored_at?: string | null
          restored_by?: string | null
          snapshot?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      edge_function_rate_limits: {
        Row: {
          function_name: string
          id: string
          identifier: string
          request_count: number
          updated_at: string
          window_started_at: string
        }
        ComputedFields: never
        Insert: {
          function_name: string
          id?: string
          identifier: string
          request_count?: number
          updated_at?: string
          window_started_at?: string
        }
        Update: {
          function_name?: string
          id?: string
          identifier?: string
          request_count?: number
          updated_at?: string
          window_started_at?: string
        }
        Relationships: []
      }
      enrollments: {
        Row: {
          course_id: string
          enrolled_at: string
          id: string
          last_accessed_at: string | null
          last_accessed_lesson_id: string | null
          progress: number
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          enrolled_at?: string
          id?: string
          last_accessed_at?: string | null
          last_accessed_lesson_id?: string | null
          progress?: number
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          course_id?: string
          enrolled_at?: string
          id?: string
          last_accessed_at?: string | null
          last_accessed_lesson_id?: string | null
          progress?: number
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      evaluation_lessons: {
        Row: {
          created_at: string
          evaluation_id: string
          id: string
          lesson_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evaluation_id: string
          id?: string
          lesson_id: string
        }
        Update: {
          created_at?: string
          evaluation_id?: string
          id?: string
          lesson_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "evaluation_lessons_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "course_evaluations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluation_lessons_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "course_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      evaluation_questions: {
        Row: {
          correct_option: string
          created_at: string
          evaluation_id: string
          id: string
          option_a: string
          option_b: string
          option_c: string
          option_d: string
          question_text: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          correct_option?: string
          created_at?: string
          evaluation_id: string
          id?: string
          option_a: string
          option_b: string
          option_c?: string
          option_d?: string
          question_text: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          correct_option?: string
          created_at?: string
          evaluation_id?: string
          id?: string
          option_a?: string
          option_b?: string
          option_c?: string
          option_d?: string
          question_text?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "evaluation_questions_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "course_evaluations"
            referencedColumns: ["id"]
          },
        ]
      }
      exam_attempts: {
        Row: {
          answers: NonNullable<Json>
          correct_count: number
          evaluation_id: string
          id: string
          score: number
          submitted_at: string
          total_questions: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          correct_count?: number
          evaluation_id: string
          id?: string
          score?: number
          submitted_at?: string
          total_questions?: number
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          correct_count?: number
          evaluation_id?: string
          id?: string
          score?: number
          submitted_at?: string
          total_questions?: number
          user_id?: string
        }
        Relationships: []
      }
      forum_replies: {
        Row: {
          content: string
          created_at: string
          id: string
          topic_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          topic_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          topic_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_replies_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "forum_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_topics: {
        Row: {
          category: string
          closed: boolean
          content: string
          course_id: string | null
          created_at: string
          id: string
          pinned: boolean
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          closed?: boolean
          content: string
          course_id?: string | null
          created_at?: string
          id?: string
          pinned?: boolean
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string
          closed?: boolean
          content?: string
          course_id?: string | null
          created_at?: string
          id?: string
          pinned?: boolean
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_topics_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_completions: {
        Row: {
          completed_at: string
          id: string
          lesson_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          id?: string
          lesson_id: string
          user_id: string
        }
        Update: {
          completed_at?: string
          id?: string
          lesson_id?: string
          user_id?: string
        }
        Relationships: []
      }
      lesson_notes: {
        Row: {
          content: string
          course_id: string
          created_at: string
          id: string
          lesson_id: string
          updated_at: string
          user_id: string
          video_timestamp_seconds: number | null
        }
        ComputedFields: never
        Insert: {
          content: string
          course_id: string
          created_at?: string
          id?: string
          lesson_id: string
          updated_at?: string
          user_id: string
          video_timestamp_seconds?: number | null
        }
        Update: {
          content?: string
          course_id?: string
          created_at?: string
          id?: string
          lesson_id?: string
          updated_at?: string
          user_id?: string
          video_timestamp_seconds?: number | null
        }
        Relationships: []
      }
      live_attendance: {
        Row: {
          created_at: string
          duration_seconds: number | null
          id: string
          joined_at: string
          left_at: string | null
          live_class_id: string
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_seconds?: number | null
          id?: string
          joined_at?: string
          left_at?: string | null
          live_class_id: string
          student_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          duration_seconds?: number | null
          id?: string
          joined_at?: string
          left_at?: string | null
          live_class_id?: string
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_attendance_live_class_id_fkey"
            columns: ["live_class_id"]
            isOneToOne: false
            referencedRelation: "live_classes"
            referencedColumns: ["id"]
          },
        ]
      }
      live_chat_messages: {
        Row: {
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          id: string
          live_class_id: string
          message: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          id?: string
          live_class_id: string
          message: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          id?: string
          live_class_id?: string
          message?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_chat_messages_live_class_id_fkey"
            columns: ["live_class_id"]
            isOneToOne: false
            referencedRelation: "live_classes"
            referencedColumns: ["id"]
          },
        ]
      }
      live_chat_mutes: {
        Row: {
          created_at: string
          id: string
          live_class_id: string
          muted_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          live_class_id: string
          muted_by?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          live_class_id?: string
          muted_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_chat_mutes_live_class_id_fkey"
            columns: ["live_class_id"]
            isOneToOne: false
            referencedRelation: "live_classes"
            referencedColumns: ["id"]
          },
        ]
      }
      live_class_sessions: {
        Row: {
          created_at: string
          id: string
          joined_at: string
          last_seen_at: string
          left_at: string | null
          live_class_id: string
          role: string
          status: string
          total_seconds: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          joined_at?: string
          last_seen_at?: string
          left_at?: string | null
          live_class_id: string
          role?: string
          status?: string
          total_seconds?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          joined_at?: string
          last_seen_at?: string
          left_at?: string | null
          live_class_id?: string
          role?: string
          status?: string
          total_seconds?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_class_sessions_live_class_id_fkey"
            columns: ["live_class_id"]
            isOneToOne: false
            referencedRelation: "live_classes"
            referencedColumns: ["id"]
          },
        ]
      }
      live_classes: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          duration_minutes: number
          ended_at: string | null
          error_message: string | null
          google_account_email: string | null
          id: string
          meet_conference_id: string | null
          meet_event_id: string | null
          meet_url: string | null
          module_id: string | null
          open_minutes_before: number
          provider: string
          recording_enabled: boolean
          recording_status: string
          scheduled_at: string
          started_at: string | null
          status: string
          teacher_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          duration_minutes?: number
          ended_at?: string | null
          error_message?: string | null
          google_account_email?: string | null
          id?: string
          meet_conference_id?: string | null
          meet_event_id?: string | null
          meet_url?: string | null
          module_id?: string | null
          open_minutes_before?: number
          provider?: string
          recording_enabled?: boolean
          recording_status?: string
          scheduled_at: string
          started_at?: string | null
          status?: string
          teacher_id: string
          title: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          duration_minutes?: number
          ended_at?: string | null
          error_message?: string | null
          google_account_email?: string | null
          id?: string
          meet_conference_id?: string | null
          meet_event_id?: string | null
          meet_url?: string | null
          module_id?: string | null
          open_minutes_before?: number
          provider?: string
          recording_enabled?: boolean
          recording_status?: string
          scheduled_at?: string
          started_at?: string | null
          status?: string
          teacher_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_classes_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_classes_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      live_recordings: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          duration_seconds: number | null
          error_message: string | null
          file_size: number | null
          id: string
          live_class_id: string
          module_id: string | null
          published_at: string | null
          published_lesson_id: string | null
          source: string
          status: string
          storage_path: string | null
          thumbnail_url: string | null
          title: string
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          error_message?: string | null
          file_size?: number | null
          id?: string
          live_class_id: string
          module_id?: string | null
          published_at?: string | null
          published_lesson_id?: string | null
          source?: string
          status?: string
          storage_path?: string | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          error_message?: string | null
          file_size?: number | null
          id?: string
          live_class_id?: string
          module_id?: string | null
          published_at?: string | null
          published_lesson_id?: string | null
          source?: string
          status?: string
          storage_path?: string | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "live_recordings_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_recordings_live_class_id_fkey"
            columns: ["live_class_id"]
            isOneToOne: false
            referencedRelation: "live_classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_recordings_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_recordings_published_lesson_id_fkey"
            columns: ["published_lesson_id"]
            isOneToOne: false
            referencedRelation: "course_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      media_files: {
        Row: {
          cooperado_only: boolean
          course_id: string | null
          created_at: string
          description: string | null
          file_size: string | null
          file_type: string
          file_url: string
          id: string
          module_name: string | null
          thumbnail_url: string | null
          title: string
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          cooperado_only?: boolean
          course_id?: string | null
          created_at?: string
          description?: string | null
          file_size?: string | null
          file_type: string
          file_url: string
          id?: string
          module_name?: string | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          cooperado_only?: boolean
          course_id?: string | null
          created_at?: string
          description?: string | null
          file_size?: string | null
          file_type?: string
          file_url?: string
          id?: string
          module_name?: string | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      meeting_access_requests: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          id: string
          meeting_id: string
          requested_at: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          id?: string
          meeting_id: string
          requested_at?: string
          status?: string
          user_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          id?: string
          meeting_id?: string
          requested_at?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_access_requests_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_audit: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          id: string
          meeting_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          meeting_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          meeting_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_audit_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_bans: {
        Row: {
          banned_by: string
          created_at: string
          meeting_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          banned_by: string
          created_at?: string
          meeting_id: string
          user_id: string
        }
        Update: {
          banned_by?: string
          created_at?: string
          meeting_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_bans_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_chat: {
        Row: {
          created_at: string
          id: string
          meeting_id: string
          message: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          meeting_id: string
          message: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          meeting_id?: string
          message?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_chat_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_google_links: {
        Row: {
          google_account_email: string | null
          meet_conference_id: string | null
          meet_event_id: string | null
          meet_url: string
          meeting_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          google_account_email?: string | null
          meet_conference_id?: string | null
          meet_event_id?: string | null
          meet_url: string
          meeting_id: string
          updated_at?: string
        }
        Update: {
          google_account_email?: string | null
          meet_conference_id?: string | null
          meet_event_id?: string | null
          meet_url?: string
          meeting_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_google_links_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: true
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_participants: {
        Row: {
          created_at: string
          id: string
          invited_by: string
          meeting_id: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          invited_by: string
          meeting_id: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          invited_by?: string
          meeting_id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_participants_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_recordings: {
        Row: {
          created_at: string
          created_by: string
          duration_seconds: number
          file_name: string
          file_size: number
          file_url: string | null
          id: string
          meeting_id: string
          storage_type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          duration_seconds?: number
          file_name: string
          file_size?: number
          file_url?: string | null
          id?: string
          meeting_id: string
          storage_type?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          duration_seconds?: number
          file_name?: string
          file_size?: number
          file_url?: string | null
          id?: string
          meeting_id?: string
          storage_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_recordings_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_responsibles: {
        Row: {
          added_at: string
          meeting_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          meeting_id: string
          user_id: string
        }
        Update: {
          added_at?: string
          meeting_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_responsibles_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_sessions: {
        Row: {
          duration_seconds: number
          id: string
          joined_at: string
          last_seen_at: string
          left_at: string | null
          meeting_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          duration_seconds?: number
          id?: string
          joined_at?: string
          last_seen_at?: string
          left_at?: string | null
          meeting_id: string
          user_id: string
        }
        Update: {
          duration_seconds?: number
          id?: string
          joined_at?: string
          last_seen_at?: string
          left_at?: string | null
          meeting_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_sessions_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_signals: {
        Row: {
          created_at: string
          id: string
          kind: string
          meeting_id: string
          payload: NonNullable<Json>
          recipient_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          meeting_id: string
          payload: NonNullable<Json>
          recipient_id: string
          sender_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          meeting_id?: string
          payload?: NonNullable<Json>
          recipient_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_signals_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      meetings: {
        Row: {
          access_type: string
          allow_recording: boolean
          allow_responsible_add_students: boolean
          allow_screen_share: boolean
          course_id: string | null
          created_at: string
          created_by: string
          description: string | null
          end_at: string
          id: string
          meeting_token: string
          provider: string
          recording_active: boolean
          recording_started_at: string | null
          recording_started_by: string | null
          reminders: NonNullable<Json>
          room_locked: boolean
          scope: string
          start_at: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_type?: string
          allow_recording?: boolean
          allow_responsible_add_students?: boolean
          allow_screen_share?: boolean
          course_id?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          end_at: string
          id?: string
          meeting_token?: string
          provider?: string
          recording_active?: boolean
          recording_started_at?: string | null
          recording_started_by?: string | null
          reminders?: NonNullable<Json>
          room_locked?: boolean
          scope?: string
          start_at: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          access_type?: string
          allow_recording?: boolean
          allow_responsible_add_students?: boolean
          allow_screen_share?: boolean
          course_id?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          end_at?: string
          id?: string
          meeting_token?: string
          provider?: string
          recording_active?: boolean
          recording_started_at?: string | null
          recording_started_by?: string | null
          reminders?: NonNullable<Json>
          room_locked?: boolean
          scope?: string
          start_at?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "meetings_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          link: string | null
          message: string
          read_at: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          link?: string | null
          message: string
          read_at?: string | null
          title: string
          type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          link?: string | null
          message?: string
          read_at?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      password_reset_logs: {
        Row: {
          admin_user_id: string
          id: string
          performed_at: string
          target_email: string | null
          target_user_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          admin_user_id: string
          id?: string
          performed_at?: string
          target_email?: string | null
          target_user_id: string
          user_agent?: string | null
        }
        Update: {
          admin_user_id?: string
          id?: string
          performed_at?: string
          target_email?: string | null
          target_user_id?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      password_security_baselines: {
        Row: {
          baseline_digest: string
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          baseline_digest: string
          created_at?: string
          user_id: string
        }
        Update: {
          baseline_digest?: string
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      presenca_assinaturas: {
        Row: {
          assinatura_tipo: string
          assinatura_url: string | null
          cooperado_user_id: string | null
          cpf: string | null
          created_at: string
          evento_id: string
          horario: string
          id: string
          ip: string | null
          matricula: string | null
          nome: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          assinatura_tipo?: string
          assinatura_url?: string | null
          cooperado_user_id?: string | null
          cpf?: string | null
          created_at?: string
          evento_id: string
          horario?: string
          id?: string
          ip?: string | null
          matricula?: string | null
          nome: string
          user_agent?: string | null
        }
        Update: {
          assinatura_tipo?: string
          assinatura_url?: string | null
          cooperado_user_id?: string | null
          cpf?: string | null
          created_at?: string
          evento_id?: string
          horario?: string
          id?: string
          ip?: string | null
          matricula?: string | null
          nome?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "presenca_assinaturas_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "presenca_eventos"
            referencedColumns: ["id"]
          },
        ]
      }
      presenca_evento_cursos: {
        Row: {
          created_at: string
          curso_id: string
          evento_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          curso_id: string
          evento_id: string
          id?: string
        }
        Update: {
          created_at?: string
          curso_id?: string
          evento_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "presenca_evento_cursos_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "presenca_evento_cursos_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "presenca_eventos"
            referencedColumns: ["id"]
          },
        ]
      }
      presenca_eventos: {
        Row: {
          codigo: string
          course_id: string | null
          created_at: string
          created_by: string | null
          data: string
          data_fim: string | null
          descricao: string | null
          expected_count: number | null
          horario: string | null
          horario_fim: string | null
          id: string
          local: string | null
          nome: string
          responsavel: string | null
          status: string
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          codigo: string
          course_id?: string | null
          created_at?: string
          created_by?: string | null
          data?: string
          data_fim?: string | null
          descricao?: string | null
          expected_count?: number | null
          horario?: string | null
          horario_fim?: string | null
          id?: string
          local?: string | null
          nome: string
          responsavel?: string | null
          status?: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          codigo?: string
          course_id?: string | null
          created_at?: string
          created_by?: string | null
          data?: string
          data_fim?: string | null
          descricao?: string | null
          expected_count?: number | null
          horario?: string | null
          horario_fim?: string | null
          id?: string
          local?: string | null
          nome?: string
          responsavel?: string | null
          status?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "presenca_eventos_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          area_atuacao: string | null
          avatar_url: string | null
          bio: string | null
          cnpj: string | null
          cooperativa: string | null
          cpf: string | null
          created_at: string
          data_nascimento: string | null
          deactivated_at: string | null
          enrollment_number: string | null
          especialidade: string | null
          full_name: string
          id: string
          is_active: boolean
          is_test_user: boolean
          nire: string | null
          phone: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          area_atuacao?: string | null
          avatar_url?: string | null
          bio?: string | null
          cnpj?: string | null
          cooperativa?: string | null
          cpf?: string | null
          created_at?: string
          data_nascimento?: string | null
          deactivated_at?: string | null
          enrollment_number?: string | null
          especialidade?: string | null
          full_name?: string
          id?: string
          is_active?: boolean
          is_test_user?: boolean
          nire?: string | null
          phone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          area_atuacao?: string | null
          avatar_url?: string | null
          bio?: string | null
          cnpj?: string | null
          cooperativa?: string | null
          cpf?: string | null
          created_at?: string
          data_nascimento?: string | null
          deactivated_at?: string | null
          enrollment_number?: string | null
          especialidade?: string | null
          full_name?: string
          id?: string
          is_active?: boolean
          is_test_user?: boolean
          nire?: string | null
          phone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      purchases: {
        Row: {
          access_expires_at: string | null
          amount: number
          course_id: string
          created_at: string
          currency: string
          environment: string
          id: string
          paid_at: string | null
          provider: string | null
          provider_payment_id: string | null
          status: string
          stripe_session_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_expires_at?: string | null
          amount: number
          course_id: string
          created_at?: string
          currency?: string
          environment?: string
          id?: string
          paid_at?: string | null
          provider?: string | null
          provider_payment_id?: string | null
          status?: string
          stripe_session_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_expires_at?: string | null
          amount?: number
          course_id?: string
          created_at?: string
          currency?: string
          environment?: string
          id?: string
          paid_at?: string | null
          provider?: string | null
          provider_payment_id?: string | null
          status?: string
          stripe_session_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      subscription_plans: {
        Row: {
          created_at: string
          description: string | null
          features: NonNullable<Json>
          id: string
          interval: string
          is_active: boolean
          name: string
          price: number
          slug: string
          sort_order: number
          stripe_price_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          features?: NonNullable<Json>
          id?: string
          interval?: string
          is_active?: boolean
          name: string
          price?: number
          slug: string
          sort_order?: number
          stripe_price_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          features?: NonNullable<Json>
          id?: string
          interval?: string
          is_active?: boolean
          name?: string
          price?: number
          slug?: string
          sort_order?: number
          stripe_price_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      support_conversations: {
        Row: {
          created_at: string
          id: string
          last_message_at: string
          last_message_preview: string | null
          status: string
          subject: string
          unread_for_admin: number
          unread_for_user: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_message_at?: string
          last_message_preview?: string | null
          status?: string
          subject?: string
          unread_for_admin?: number
          unread_for_user?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_message_at?: string
          last_message_preview?: string | null
          status?: string
          subject?: string
          unread_for_admin?: number
          unread_for_user?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      support_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          read_at: string | null
          sender_id: string
          sender_role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          read_at?: string | null
          sender_id: string
          sender_role: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          read_at?: string | null
          sender_id?: string
          sender_role?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "support_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_mfa_factors: {
        Row: {
          factor_id: string
          factor_type: string
          friendly_name: string | null
          id: string
          user_id: string
          verified_at: string
        }
        ComputedFields: never
        Insert: {
          factor_id: string
          factor_type?: string
          friendly_name?: string | null
          id?: string
          user_id: string
          verified_at?: string
        }
        Update: {
          factor_id?: string
          factor_type?: string
          friendly_name?: string | null
          id?: string
          user_id?: string
          verified_at?: string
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
      user_subscriptions: {
        Row: {
          cancel_at_period_end: boolean
          canceled_at: string | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          plan_id: string
          price_id: string | null
          product_id: string | null
          provider: string | null
          provider_subscription_id: string | null
          started_at: string | null
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean
          canceled_at?: string | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          plan_id: string
          price_id?: string | null
          product_id?: string | null
          provider?: string | null
          provider_subscription_id?: string | null
          started_at?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean
          canceled_at?: string | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          plan_id?: string
          price_id?: string | null
          product_id?: string | null
          provider?: string | null
          provider_subscription_id?: string | null
          started_at?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "subscription_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      video_play_events: {
        Row: {
          course_id: string
          created_at: string
          id: string
          lesson_id: string
          played_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          lesson_id: string
          played_at?: string
          user_id: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          lesson_id?: string
          played_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_play_events_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_play_events_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "course_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      evaluation_questions_safe: {
        Row: {
          created_at: string | null
          evaluation_id: string | null
          id: string | null
          option_a: string | null
          option_b: string | null
          option_c: string | null
          option_d: string | null
          question_text: string | null
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "evaluation_questions_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "course_evaluations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles_public: {
        Row: {
          avatar_url: string | null
          cooperativa: string | null
          full_name: string | null
          is_active: boolean | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          cooperativa?: string | null
          full_name?: string | null
          is_active?: boolean | null
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          cooperativa?: string | null
          full_name?: string | null
          is_active?: boolean | null
          user_id?: string | null
        }
        Relationships: []
      }
      public_evaluation_questions: {
        Row: {
          created_at: string | null
          evaluation_id: string | null
          id: string | null
          option_a: string | null
          option_b: string | null
          option_c: string | null
          option_d: string | null
          question_text: string | null
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          evaluation_id?: string | null
          id?: string | null
          option_a?: string | null
          option_b?: string | null
          option_c?: string | null
          option_d?: string | null
          question_text?: string | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          evaluation_id?: string | null
          id?: string | null
          option_a?: string | null
          option_b?: string | null
          option_c?: string | null
          option_d?: string | null
          question_text?: string | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "evaluation_questions_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "course_evaluations"
            referencedColumns: ["id"]
          },
        ]
      }
      public_profiles: {
        Row: {
          avatar_url: string | null
          full_name: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          full_name?: string | null
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          full_name?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      assign_default_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: undefined
      }
      assign_default_role_bulk: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      can_access_course: {
        Args: { _course_id: string; _user_id: string }
        Returns: boolean
      }
      cancel_certificate: {
        Args: { _certificate_id: string; _reason: string }
        Returns: undefined
      }
      cancelar_inscricao_eventual: {
        Args: { _id: string; _motivo: string }
        Returns: undefined
      }
      capture_password_reset: { Args: { _user_id: string }; Returns: undefined }
      complete_profile_info: {
        Args: { _cpf?: string; _data_nascimento?: string; _phone?: string }
        Returns: undefined
      }
      delete_course_with_options: {
        Args: { _course_id: string; _preserve_history?: boolean }
        Returns: Json
      }
      encerrar_eventos_vencidos: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      enforce_password_rotation: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      entrar_aula_ao_vivo: { Args: { _live_class_id: string }; Returns: Json }
      get_admin_reports: { Args: Record<PropertyKey, never>; Returns: Json }
      get_duplicate_enrollments: {
        Args: Record<PropertyKey, never>
        Returns: {
          enrollment_number: string
          occurrences: number
          user_ids: string[]
        }[]
      }
      get_enrollment_diagnostics: {
        Args: Record<PropertyKey, never>
        Returns: {
          total_duplicates: number
          total_invalid_format: number
          total_missing_gaps: number
          total_profiles: number
          total_with_valid_enrollment: number
          total_without_enrollment: number
        }[]
      }
      get_evento_cursos_publico: {
        Args: { _codigo: string }
        Returns: {
          description: string
          duration: string
          id: string
          image: string
          title: string
        }[]
      }
      get_evento_publico: {
        Args: { _codigo: string }
        Returns: {
          codigo: string
          data: string
          descricao: string
          horario: string
          id: string
          local: string
          nome: string
          responsavel: string
          status: string
          tipo: string
        }[]
      }
      get_missing_enrollments_with_users: {
        Args: Record<PropertyKey, never>
        Returns: {
          missing_enrollment_number: string
          possible_user_created_at: string
          possible_user_email: string
          possible_user_id: string
          possible_user_name: string
        }[]
      }
      get_professor_stats: { Args: { _professor_id?: string }; Returns: Json }
      get_public_profiles: {
        Args: { _user_ids: string[] }
        Returns: {
          avatar_url: string
          full_name: string
          user_id: string
        }[]
      }
      get_question_answer: { Args: { _question_id: string }; Returns: string }
      get_users_with_invalid_enrollment: {
        Args: Record<PropertyKey, never>
        Returns: {
          cooperativa: string
          created_at: string
          email: string
          enrollment_number: string
          full_name: string
          is_active: boolean
          reason: string
          user_id: string
        }[]
      }
      get_users_without_role: {
        Args: Record<PropertyKey, never>
        Returns: {
          cooperativa: string
          created_at: string
          enrollment_number: string
          full_name: string
          is_active: boolean
          user_id: string
        }[]
      }
      has_active_subscription: { Args: { _user_id: string }; Returns: boolean }
      has_purchased_course: {
        Args: { _course_id: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      inscrever_cooperado_eventual: {
        Args: {
          _campanha_id: string
          _cpf: string
          _endereco: string
          _nome: string
          _telefone: string
        }
        Returns: Json
      }
      is_master_admin: { Args: { _user_id: string }; Returns: boolean }
      link_enrollment_to_user: {
        Args: { _enrollment_number: string; _user_id: string }
        Returns: undefined
      }
      list_professors: {
        Args: Record<PropertyKey, never>
        Returns: {
          area_atuacao: string
          avatar_url: string
          created_at: string
          especialidade: string
          full_name: string
          is_active: boolean
          phone: string
          total_certificates: number
          total_courses: number
          total_revenue: number
          total_students: number
          user_id: string
        }[]
      }
      list_public_profiles: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          full_name: string
          user_id: string
        }[]
      }
      live_attendance_report: {
        Args: { _live_class_id: string }
        Returns: {
          first_join: string
          full_name: string
          last_leave: string
          online: boolean
          percent: number
          presenca: string
          total_seconds: number
          user_id: string
        }[]
      }
      live_can_manage: {
        Args: { _live_class_id: string; _user_id: string }
        Returns: boolean
      }
      live_can_view: {
        Args: { _live_class_id: string; _user_id: string }
        Returns: boolean
      }
      live_class_access: { Args: { _live_class_id: string }; Returns: Json }
      live_class_participants: {
        Args: { _live_class_id: string }
        Returns: {
          avatar_url: string
          full_name: string
          joined_at: string
          left_at: string
          online: boolean
          total_seconds: number
          user_id: string
        }[]
      }
      live_course_attendance_summary: {
        Args: { _course_id: string }
        Returns: {
          live_class_id: string
          media_percent: number
          parciais: number
          presentes: number
          scheduled_at: string
          status: string
          title: string
          total_alunos: number
        }[]
      }
      live_end_class: { Args: { _live_class_id: string }; Returns: Json }
      live_heartbeat: { Args: { _session_id: string }; Returns: undefined }
      live_join_session: { Args: { _live_class_id: string }; Returns: Json }
      live_leave_session: { Args: { _session_id: string }; Returns: undefined }
      live_my_attendance: { Args: { _live_class_id: string }; Returns: Json }
      live_my_classes: {
        Args: Record<PropertyKey, never>
        Returns: {
          course_id: string
          course_title: string
          description: string
          duration_minutes: number
          id: string
          online_count: number
          open_minutes_before: number
          payment_required: boolean
          price: number
          promotional_price: number
          provider: string
          scheduled_at: string
          status: string
          teacher_name: string
          title: string
        }[]
      }
      live_my_history: {
        Args: Record<PropertyKey, never>
        Returns: {
          course_title: string
          live_class_id: string
          percent: number
          presenca: string
          scheduled_at: string
          title: string
          total_seconds: number
        }[]
      }
      live_viewer_participants: {
        Args: { _live_class_id: string }
        Returns: {
          avatar_url: string
          full_name: string
          online: boolean
          role: string
          user_id: string
        }[]
      }
      log_admin_access: { Args: { _user_agent?: string }; Returns: undefined }
      mark_certificate_available: {
        Args: { _certificate_id: string }
        Returns: undefined
      }
      mark_certificate_error: {
        Args: { _certificate_id: string; _message: string }
        Returns: undefined
      }
      mark_lesson_access: {
        Args: { _course_id: string; _lesson_id: string }
        Returns: undefined
      }
      matricular_via_link: { Args: { _course_id: string }; Returns: Json }
      media_storage_path: { Args: { _reference: string }; Returns: string }
      meeting_can_enter: {
        Args: { _id: string; _uid: string }
        Returns: boolean
      }
      meeting_can_view: {
        Args: { _id: string; _uid: string }
        Returns: boolean
      }
      meeting_decide_entry: {
        Args: { _approve: boolean; _request_id: string }
        Returns: undefined
      }
      meeting_heartbeat: { Args: { _sid: string }; Returns: undefined }
      meeting_is_manager: {
        Args: { _id: string; _uid: string }
        Returns: boolean
      }
      meeting_join: { Args: { _id: string }; Returns: string }
      meeting_leave: { Args: { _sid: string }; Returns: undefined }
      meeting_link_info: { Args: { _token: string }; Returns: Json }
      meeting_remove_participant: {
        Args: { _id: string; _target: string }
        Returns: undefined
      }
      meeting_request_entry: { Args: { _token: string }; Returns: undefined }
      meeting_set_state: {
        Args: { _action: string; _id: string }
        Returns: undefined
      }
      needs_password_change: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      owns_course: {
        Args: { _course_id: string; _user_id: string }
        Returns: boolean
      }
      owns_module: {
        Args: { _module_id: string; _user_id: string }
        Returns: boolean
      }
      password_change_required_for: {
        Args: { _user_id: string }
        Returns: boolean
      }
      publicar_gravacao_como_aula: {
        Args: {
          _description?: string
          _module_id?: string
          _new_module_title?: string
          _recording_id: string
          _title?: string
        }
        Returns: Json
      }
      register_certificate_pickup: {
        Args: {
          _attendant_name: string
          _certificate_id: string
          _document_presented: string
          _observations: string
          _signature_url: string
        }
        Returns: undefined
      }
      register_certificate_reissue: {
        Args: { _certificate_id: string }
        Returns: undefined
      }
      registrar_presenca: {
        Args: {
          _assinatura_tipo: string
          _assinatura_url: string
          _codigo: string
          _cpf: string
          _ip: string
          _matricula: string
          _nome: string
          _user_agent: string
        }
        Returns: Json
      }
      reset_course_progress: {
        Args: { _course_id: string }
        Returns: undefined
      }
      resolve_course_short_code: { Args: { _code: string }; Returns: string }
      restore_deleted_course: { Args: { _course_id: string }; Returns: Json }
      set_certificate_delivery_mode: {
        Args: { _certificate_ids: string[]; _mode: string }
        Returns: number
      }
      submit_exam_answers: {
        Args: { _answers: Json; _evaluation_id: string }
        Returns: Json
      }
      tem_acesso_curso_eventual: {
        Args: { _course_id: string; _user_id: string }
        Returns: boolean
      }
      tem_acesso_curso_via_presenca: {
        Args: { _course_id: string; _user_id: string }
        Returns: boolean
      }
      validate_certificate: {
        Args: { _code: string }
        Returns: {
          code: string
          course_duration: string
          course_title: string
          issued_at: string
          status: string
          student_name: string
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "aluno" | "cooperado" | "moderador" | "professor"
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
      app_role: ["admin", "aluno", "cooperado", "moderador", "professor"],
    },
  },
} as const
