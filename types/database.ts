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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      agenda_actividades: {
        Row: {
          actividad_id: string
          asignado_a_id: string
          cliente_id: string | null
          created_at: string
          credito_id: string | null
          estado: Database["public"]["Enums"]["estado_actividad"]
          fin_programado: string | null
          gestion_resultante_id: string | null
          grupo_id: string | null
          inicio_programado: string
          notas: string | null
          prioridad: Database["public"]["Enums"]["prioridad_actividad"]
          tipo: Database["public"]["Enums"]["tipo_actividad"]
          titulo: string
          updated_at: string
        }
        Insert: {
          actividad_id?: string
          asignado_a_id: string
          cliente_id?: string | null
          created_at?: string
          credito_id?: string | null
          estado?: Database["public"]["Enums"]["estado_actividad"]
          fin_programado?: string | null
          gestion_resultante_id?: string | null
          grupo_id?: string | null
          inicio_programado: string
          notas?: string | null
          prioridad?: Database["public"]["Enums"]["prioridad_actividad"]
          tipo: Database["public"]["Enums"]["tipo_actividad"]
          titulo: string
          updated_at?: string
        }
        Update: {
          actividad_id?: string
          asignado_a_id?: string
          cliente_id?: string | null
          created_at?: string
          credito_id?: string | null
          estado?: Database["public"]["Enums"]["estado_actividad"]
          fin_programado?: string | null
          gestion_resultante_id?: string | null
          grupo_id?: string | null
          inicio_programado?: string
          notas?: string | null
          prioridad?: Database["public"]["Enums"]["prioridad_actividad"]
          tipo?: Database["public"]["Enums"]["tipo_actividad"]
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agenda_actividades_asignado_a_id_fkey"
            columns: ["asignado_a_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["usuario_id"]
          },
          {
            foreignKeyName: "agenda_actividades_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["cliente_id"]
          },
          {
            foreignKeyName: "agenda_actividades_credito_id_fkey"
            columns: ["credito_id"]
            isOneToOne: false
            referencedRelation: "creditos"
            referencedColumns: ["credito_id"]
          },
          {
            foreignKeyName: "agenda_actividades_gestion_resultante_id_fkey"
            columns: ["gestion_resultante_id"]
            isOneToOne: false
            referencedRelation: "gestiones_cobranza"
            referencedColumns: ["gestion_id"]
          },
          {
            foreignKeyName: "agenda_actividades_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos"
            referencedColumns: ["grupo_id"]
          },
        ]
      }
      asesor_zonas: {
        Row: {
          asesor_zona_id: string
          created_at: string
          fecha_desde: string
          fecha_hasta: string | null
          usuario_id: string
          zona_id: string
        }
        Insert: {
          asesor_zona_id?: string
          created_at?: string
          fecha_desde: string
          fecha_hasta?: string | null
          usuario_id: string
          zona_id: string
        }
        Update: {
          asesor_zona_id?: string
          created_at?: string
          fecha_desde?: string
          fecha_hasta?: string | null
          usuario_id?: string
          zona_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "asesor_zonas_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["usuario_id"]
          },
          {
            foreignKeyName: "asesor_zonas_zona_id_fkey"
            columns: ["zona_id"]
            isOneToOne: false
            referencedRelation: "zonas"
            referencedColumns: ["zona_id"]
          },
        ]
      }
      cargos_mora: {
        Row: {
          base_calculo: number
          cargo_mora_id: string
          created_at: string
          cuota_id: string
          dias_mora: number
          estado: Database["public"]["Enums"]["estado_cargo_mora"]
          fecha_calculo: string
          monto_calculado: number
          monto_condonado: number
          politica_mora_id: string
        }
        Insert: {
          base_calculo: number
          cargo_mora_id?: string
          created_at?: string
          cuota_id: string
          dias_mora: number
          estado?: Database["public"]["Enums"]["estado_cargo_mora"]
          fecha_calculo: string
          monto_calculado: number
          monto_condonado?: number
          politica_mora_id: string
        }
        Update: {
          base_calculo?: number
          cargo_mora_id?: string
          created_at?: string
          cuota_id?: string
          dias_mora?: number
          estado?: Database["public"]["Enums"]["estado_cargo_mora"]
          fecha_calculo?: string
          monto_calculado?: number
          monto_condonado?: number
          politica_mora_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cargos_mora_cuota_id_fkey"
            columns: ["cuota_id"]
            isOneToOne: false
            referencedRelation: "cuotas"
            referencedColumns: ["cuota_id"]
          },
          {
            foreignKeyName: "cargos_mora_cuota_id_fkey"
            columns: ["cuota_id"]
            isOneToOne: false
            referencedRelation: "v_saldos_cuotas"
            referencedColumns: ["cuota_id"]
          },
          {
            foreignKeyName: "cargos_mora_politica_mora_id_fkey"
            columns: ["politica_mora_id"]
            isOneToOne: false
            referencedRelation: "politicas_mora"
            referencedColumns: ["politica_mora_id"]
          },
        ]
      }
      cartera_snapshot_diario: {
        Row: {
          clasificacion: string | null
          created_at: string
          credito_id: string
          cuotas_vencidas: number
          dias_mora: number
          fecha: string
          mora_acumulada: number
          saldo_capital: number
          saldo_vencido: number
          snapshot_id: string
        }
        Insert: {
          clasificacion?: string | null
          created_at?: string
          credito_id: string
          cuotas_vencidas: number
          dias_mora: number
          fecha: string
          mora_acumulada: number
          saldo_capital: number
          saldo_vencido: number
          snapshot_id?: string
        }
        Update: {
          clasificacion?: string | null
          created_at?: string
          credito_id?: string
          cuotas_vencidas?: number
          dias_mora?: number
          fecha?: string
          mora_acumulada?: number
          saldo_capital?: number
          saldo_vencido?: number
          snapshot_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cartera_snapshot_diario_credito_id_fkey"
            columns: ["credito_id"]
            isOneToOne: false
            referencedRelation: "creditos"
            referencedColumns: ["credito_id"]
          },
        ]
      }
      cierre_movimientos: {
        Row: {
          cierre_id: string
          cierre_movimiento_id: string
          created_at: string
          descripcion: string | null
          gasto_id: string | null
          monto: number
          pago_id: string | null
          tipo: Database["public"]["Enums"]["tipo_movimiento_cierre"]
        }
        Insert: {
          cierre_id: string
          cierre_movimiento_id?: string
          created_at?: string
          descripcion?: string | null
          gasto_id?: string | null
          monto: number
          pago_id?: string | null
          tipo: Database["public"]["Enums"]["tipo_movimiento_cierre"]
        }
        Update: {
          cierre_id?: string
          cierre_movimiento_id?: string
          created_at?: string
          descripcion?: string | null
          gasto_id?: string | null
          monto?: number
          pago_id?: string | null
          tipo?: Database["public"]["Enums"]["tipo_movimiento_cierre"]
        }
        Relationships: [
          {
            foreignKeyName: "cierre_movimientos_cierre_id_fkey"
            columns: ["cierre_id"]
            isOneToOne: false
            referencedRelation: "cierres_diarios"
            referencedColumns: ["cierre_id"]
          },
          {
            foreignKeyName: "cierre_movimientos_gasto_id_fkey"
            columns: ["gasto_id"]
            isOneToOne: false
            referencedRelation: "gastos_gestion"
            referencedColumns: ["gasto_id"]
          },
          {
            foreignKeyName: "cierre_movimientos_pago_id_fkey"
            columns: ["pago_id"]
            isOneToOne: false
            referencedRelation: "pagos"
            referencedColumns: ["pago_id"]
          },
        ]
      }
      cierres_diarios: {
        Row: {
          cerrado_en: string | null
          cerrado_por_id: string | null
          cierre_id: string
          created_at: string
          diferencia: number | null
          efectivo_esperado: number | null
          efectivo_reportado: number | null
          estado: Database["public"]["Enums"]["estado_cierre"]
          fecha_operativa: string
          observacion: string | null
          saldo_inicial: number
          total_efectivo: number
          total_gastos: number
          total_otros: number
          total_recaudado: number | null
          total_transferencias: number
          updated_at: string
          usuario_id: string
          zona_id: string | null
        }
        Insert: {
          cerrado_en?: string | null
          cerrado_por_id?: string | null
          cierre_id?: string
          created_at?: string
          diferencia?: number | null
          efectivo_esperado?: number | null
          efectivo_reportado?: number | null
          estado?: Database["public"]["Enums"]["estado_cierre"]
          fecha_operativa: string
          observacion?: string | null
          saldo_inicial?: number
          total_efectivo?: number
          total_gastos?: number
          total_otros?: number
          total_recaudado?: number | null
          total_transferencias?: number
          updated_at?: string
          usuario_id: string
          zona_id?: string | null
        }
        Update: {
          cerrado_en?: string | null
          cerrado_por_id?: string | null
          cierre_id?: string
          created_at?: string
          diferencia?: number | null
          efectivo_esperado?: number | null
          efectivo_reportado?: number | null
          estado?: Database["public"]["Enums"]["estado_cierre"]
          fecha_operativa?: string
          observacion?: string | null
          saldo_inicial?: number
          total_efectivo?: number
          total_gastos?: number
          total_otros?: number
          total_recaudado?: number | null
          total_transferencias?: number
          updated_at?: string
          usuario_id?: string
          zona_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cierres_diarios_cerrado_por_id_fkey"
            columns: ["cerrado_por_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["usuario_id"]
          },
          {
            foreignKeyName: "cierres_diarios_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["usuario_id"]
          },
          {
            foreignKeyName: "cierres_diarios_zona_id_fkey"
            columns: ["zona_id"]
            isOneToOne: false
            referencedRelation: "zonas"
            referencedColumns: ["zona_id"]
          },
        ]
      }
      clientes: {
        Row: {
          apellidos: string
          cliente_id: string
          codigo_cliente: string
          created_at: string
          direccion: string | null
          estado: Database["public"]["Enums"]["estado_registro"]
          fecha_nacimiento: string | null
          nombre_completo: string | null
          nombres: string
          numero_documento: string | null
          sexo: string | null
          telefono: string | null
          tipo_documento: string | null
          updated_at: string
          zona_id: string | null
        }
        Insert: {
          apellidos: string
          cliente_id?: string
          codigo_cliente: string
          created_at?: string
          direccion?: string | null
          estado?: Database["public"]["Enums"]["estado_registro"]
          fecha_nacimiento?: string | null
          nombre_completo?: string | null
          nombres: string
          numero_documento?: string | null
          sexo?: string | null
          telefono?: string | null
          tipo_documento?: string | null
          updated_at?: string
          zona_id?: string | null
        }
        Update: {
          apellidos?: string
          cliente_id?: string
          codigo_cliente?: string
          created_at?: string
          direccion?: string | null
          estado?: Database["public"]["Enums"]["estado_registro"]
          fecha_nacimiento?: string | null
          nombre_completo?: string | null
          nombres?: string
          numero_documento?: string | null
          sexo?: string | null
          telefono?: string | null
          tipo_documento?: string | null
          updated_at?: string
          zona_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clientes_zona_id_fkey"
            columns: ["zona_id"]
            isOneToOne: false
            referencedRelation: "zonas"
            referencedColumns: ["zona_id"]
          },
        ]
      }
      credito_participantes: {
        Row: {
          cliente_id: string
          created_at: string
          credito_id: string
          credito_participante_id: string
          es_responsable: boolean
          estado: Database["public"]["Enums"]["estado_registro"]
          monto_asignado: number
          porcentaje_participacion: number | null
        }
        Insert: {
          cliente_id: string
          created_at?: string
          credito_id: string
          credito_participante_id?: string
          es_responsable?: boolean
          estado?: Database["public"]["Enums"]["estado_registro"]
          monto_asignado: number
          porcentaje_participacion?: number | null
        }
        Update: {
          cliente_id?: string
          created_at?: string
          credito_id?: string
          credito_participante_id?: string
          es_responsable?: boolean
          estado?: Database["public"]["Enums"]["estado_registro"]
          monto_asignado?: number
          porcentaje_participacion?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "credito_participantes_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["cliente_id"]
          },
          {
            foreignKeyName: "credito_participantes_credito_id_fkey"
            columns: ["credito_id"]
            isOneToOne: false
            referencedRelation: "creditos"
            referencedColumns: ["credito_id"]
          },
        ]
      }
      creditos: {
        Row: {
          asesor_id: string
          capital_financiado: number
          cliente_id: string | null
          created_at: string
          credito_id: string
          credito_origen_id: string | null
          estado: Database["public"]["Enums"]["estado_credito"]
          fecha_aprobacion: string | null
          fecha_desembolso: string | null
          fecha_primer_vencimiento: string | null
          fecha_solicitud: string | null
          grupo_id: string | null
          monto_desembolsado: number
          numero_credito: string
          numero_cuotas: number
          periodicidad: Database["public"]["Enums"]["periodicidad_pago"]
          producto_id: string
          tasa_interes: number
          tasa_mora: number | null
          updated_at: string
          zona_id: string
        }
        Insert: {
          asesor_id: string
          capital_financiado: number
          cliente_id?: string | null
          created_at?: string
          credito_id?: string
          credito_origen_id?: string | null
          estado?: Database["public"]["Enums"]["estado_credito"]
          fecha_aprobacion?: string | null
          fecha_desembolso?: string | null
          fecha_primer_vencimiento?: string | null
          fecha_solicitud?: string | null
          grupo_id?: string | null
          monto_desembolsado: number
          numero_credito: string
          numero_cuotas: number
          periodicidad: Database["public"]["Enums"]["periodicidad_pago"]
          producto_id: string
          tasa_interes: number
          tasa_mora?: number | null
          updated_at?: string
          zona_id: string
        }
        Update: {
          asesor_id?: string
          capital_financiado?: number
          cliente_id?: string | null
          created_at?: string
          credito_id?: string
          credito_origen_id?: string | null
          estado?: Database["public"]["Enums"]["estado_credito"]
          fecha_aprobacion?: string | null
          fecha_desembolso?: string | null
          fecha_primer_vencimiento?: string | null
          fecha_solicitud?: string | null
          grupo_id?: string | null
          monto_desembolsado?: number
          numero_credito?: string
          numero_cuotas?: number
          periodicidad?: Database["public"]["Enums"]["periodicidad_pago"]
          producto_id?: string
          tasa_interes?: number
          tasa_mora?: number | null
          updated_at?: string
          zona_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "creditos_asesor_id_fkey"
            columns: ["asesor_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["usuario_id"]
          },
          {
            foreignKeyName: "creditos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["cliente_id"]
          },
          {
            foreignKeyName: "creditos_credito_origen_id_fkey"
            columns: ["credito_origen_id"]
            isOneToOne: false
            referencedRelation: "creditos"
            referencedColumns: ["credito_id"]
          },
          {
            foreignKeyName: "creditos_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos"
            referencedColumns: ["grupo_id"]
          },
          {
            foreignKeyName: "creditos_producto_id_fkey"
            columns: ["producto_id"]
            isOneToOne: false
            referencedRelation: "productos_credito"
            referencedColumns: ["producto_id"]
          },
          {
            foreignKeyName: "creditos_zona_id_fkey"
            columns: ["zona_id"]
            isOneToOne: false
            referencedRelation: "zonas"
            referencedColumns: ["zona_id"]
          },
        ]
      }
      cuotas: {
        Row: {
          ahorro_programado: number
          capital_programado: number
          created_at: string
          cuota_id: string
          estado: Database["public"]["Enums"]["estado_cuota"]
          fecha_vencimiento: string
          interes_programado: number
          iva_programado: number
          numero_cuota: number
          otros_cargos_programados: number
          plan_pago_id: string
          seguro_programado: number
          total_programado: number | null
          updated_at: string
        }
        Insert: {
          ahorro_programado?: number
          capital_programado?: number
          created_at?: string
          cuota_id?: string
          estado?: Database["public"]["Enums"]["estado_cuota"]
          fecha_vencimiento: string
          interes_programado?: number
          iva_programado?: number
          numero_cuota: number
          otros_cargos_programados?: number
          plan_pago_id: string
          seguro_programado?: number
          total_programado?: number | null
          updated_at?: string
        }
        Update: {
          ahorro_programado?: number
          capital_programado?: number
          created_at?: string
          cuota_id?: string
          estado?: Database["public"]["Enums"]["estado_cuota"]
          fecha_vencimiento?: string
          interes_programado?: number
          iva_programado?: number
          numero_cuota?: number
          otros_cargos_programados?: number
          plan_pago_id?: string
          seguro_programado?: number
          total_programado?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cuotas_plan_pago_id_fkey"
            columns: ["plan_pago_id"]
            isOneToOne: false
            referencedRelation: "planes_pago"
            referencedColumns: ["plan_pago_id"]
          },
        ]
      }
      gastos_gestion: {
        Row: {
          aprobado_por_id: string | null
          comprobante_url: string | null
          created_at: string
          credito_id: string | null
          descripcion: string | null
          estado: Database["public"]["Enums"]["estado_gasto"]
          fecha: string
          gasto_id: string
          gestion_id: string | null
          monto: number
          tipo_gasto_id: string
          updated_at: string
          usuario_id: string
        }
        Insert: {
          aprobado_por_id?: string | null
          comprobante_url?: string | null
          created_at?: string
          credito_id?: string | null
          descripcion?: string | null
          estado?: Database["public"]["Enums"]["estado_gasto"]
          fecha?: string
          gasto_id?: string
          gestion_id?: string | null
          monto: number
          tipo_gasto_id: string
          updated_at?: string
          usuario_id: string
        }
        Update: {
          aprobado_por_id?: string | null
          comprobante_url?: string | null
          created_at?: string
          credito_id?: string | null
          descripcion?: string | null
          estado?: Database["public"]["Enums"]["estado_gasto"]
          fecha?: string
          gasto_id?: string
          gestion_id?: string | null
          monto?: number
          tipo_gasto_id?: string
          updated_at?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gastos_gestion_aprobado_por_id_fkey"
            columns: ["aprobado_por_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["usuario_id"]
          },
          {
            foreignKeyName: "gastos_gestion_credito_id_fkey"
            columns: ["credito_id"]
            isOneToOne: false
            referencedRelation: "creditos"
            referencedColumns: ["credito_id"]
          },
          {
            foreignKeyName: "gastos_gestion_gestion_id_fkey"
            columns: ["gestion_id"]
            isOneToOne: false
            referencedRelation: "gestiones_cobranza"
            referencedColumns: ["gestion_id"]
          },
          {
            foreignKeyName: "gastos_gestion_tipo_gasto_id_fkey"
            columns: ["tipo_gasto_id"]
            isOneToOne: false
            referencedRelation: "tipos_gasto_gestion"
            referencedColumns: ["tipo_gasto_id"]
          },
          {
            foreignKeyName: "gastos_gestion_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["usuario_id"]
          },
        ]
      }
      gestiones_cobranza: {
        Row: {
          asesor_id: string
          canal: Database["public"]["Enums"]["canal_gestion"]
          cliente_id: string | null
          contactado: boolean
          created_at: string
          credito_id: string
          cuota_id: string | null
          fecha_hora: string
          gestion_id: string
          grupo_id: string | null
          latitud: number | null
          longitud: number | null
          notas: string
          persona_contactada: string | null
          proxima_accion_fecha: string | null
          resultado_id: string
        }
        Insert: {
          asesor_id: string
          canal: Database["public"]["Enums"]["canal_gestion"]
          cliente_id?: string | null
          contactado?: boolean
          created_at?: string
          credito_id: string
          cuota_id?: string | null
          fecha_hora?: string
          gestion_id?: string
          grupo_id?: string | null
          latitud?: number | null
          longitud?: number | null
          notas: string
          persona_contactada?: string | null
          proxima_accion_fecha?: string | null
          resultado_id: string
        }
        Update: {
          asesor_id?: string
          canal?: Database["public"]["Enums"]["canal_gestion"]
          cliente_id?: string | null
          contactado?: boolean
          created_at?: string
          credito_id?: string
          cuota_id?: string | null
          fecha_hora?: string
          gestion_id?: string
          grupo_id?: string | null
          latitud?: number | null
          longitud?: number | null
          notas?: string
          persona_contactada?: string | null
          proxima_accion_fecha?: string | null
          resultado_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gestiones_cobranza_asesor_id_fkey"
            columns: ["asesor_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["usuario_id"]
          },
          {
            foreignKeyName: "gestiones_cobranza_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["cliente_id"]
          },
          {
            foreignKeyName: "gestiones_cobranza_credito_id_fkey"
            columns: ["credito_id"]
            isOneToOne: false
            referencedRelation: "creditos"
            referencedColumns: ["credito_id"]
          },
          {
            foreignKeyName: "gestiones_cobranza_cuota_id_fkey"
            columns: ["cuota_id"]
            isOneToOne: false
            referencedRelation: "cuotas"
            referencedColumns: ["cuota_id"]
          },
          {
            foreignKeyName: "gestiones_cobranza_cuota_id_fkey"
            columns: ["cuota_id"]
            isOneToOne: false
            referencedRelation: "v_saldos_cuotas"
            referencedColumns: ["cuota_id"]
          },
          {
            foreignKeyName: "gestiones_cobranza_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos"
            referencedColumns: ["grupo_id"]
          },
          {
            foreignKeyName: "gestiones_cobranza_resultado_id_fkey"
            columns: ["resultado_id"]
            isOneToOne: false
            referencedRelation: "resultados_gestion"
            referencedColumns: ["resultado_id"]
          },
        ]
      }
      grupo_miembros: {
        Row: {
          cliente_id: string
          created_at: string
          estado: Database["public"]["Enums"]["estado_registro"]
          fecha_ingreso: string
          fecha_salida: string | null
          grupo_id: string
          grupo_miembro_id: string
          rol: string
        }
        Insert: {
          cliente_id: string
          created_at?: string
          estado?: Database["public"]["Enums"]["estado_registro"]
          fecha_ingreso: string
          fecha_salida?: string | null
          grupo_id: string
          grupo_miembro_id?: string
          rol?: string
        }
        Update: {
          cliente_id?: string
          created_at?: string
          estado?: Database["public"]["Enums"]["estado_registro"]
          fecha_ingreso?: string
          fecha_salida?: string | null
          grupo_id?: string
          grupo_miembro_id?: string
          rol?: string
        }
        Relationships: [
          {
            foreignKeyName: "grupo_miembros_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["cliente_id"]
          },
          {
            foreignKeyName: "grupo_miembros_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos"
            referencedColumns: ["grupo_id"]
          },
        ]
      }
      grupos: {
        Row: {
          asesor_actual_id: string | null
          codigo_grupo: string
          created_at: string
          estado: Database["public"]["Enums"]["estado_registro"]
          fecha_formacion: string | null
          grupo_id: string
          nombre: string
          updated_at: string
          zona_id: string
        }
        Insert: {
          asesor_actual_id?: string | null
          codigo_grupo: string
          created_at?: string
          estado?: Database["public"]["Enums"]["estado_registro"]
          fecha_formacion?: string | null
          grupo_id?: string
          nombre: string
          updated_at?: string
          zona_id: string
        }
        Update: {
          asesor_actual_id?: string | null
          codigo_grupo?: string
          created_at?: string
          estado?: Database["public"]["Enums"]["estado_registro"]
          fecha_formacion?: string | null
          grupo_id?: string
          nombre?: string
          updated_at?: string
          zona_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "grupos_asesor_actual_id_fkey"
            columns: ["asesor_actual_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["usuario_id"]
          },
          {
            foreignKeyName: "grupos_zona_id_fkey"
            columns: ["zona_id"]
            isOneToOne: false
            referencedRelation: "zonas"
            referencedColumns: ["zona_id"]
          },
        ]
      }
      pago_aplicaciones: {
        Row: {
          ahorro: number
          capital: number
          created_at: string
          cuota_id: string
          gastos_cobranza: number
          interes: number
          iva: number
          mora: number
          otros: number
          pago_aplicacion_id: string
          pago_id: string
          seguro: number
          total_aplicado: number | null
        }
        Insert: {
          ahorro?: number
          capital?: number
          created_at?: string
          cuota_id: string
          gastos_cobranza?: number
          interes?: number
          iva?: number
          mora?: number
          otros?: number
          pago_aplicacion_id?: string
          pago_id: string
          seguro?: number
          total_aplicado?: number | null
        }
        Update: {
          ahorro?: number
          capital?: number
          created_at?: string
          cuota_id?: string
          gastos_cobranza?: number
          interes?: number
          iva?: number
          mora?: number
          otros?: number
          pago_aplicacion_id?: string
          pago_id?: string
          seguro?: number
          total_aplicado?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "pago_aplicaciones_cuota_id_fkey"
            columns: ["cuota_id"]
            isOneToOne: false
            referencedRelation: "cuotas"
            referencedColumns: ["cuota_id"]
          },
          {
            foreignKeyName: "pago_aplicaciones_cuota_id_fkey"
            columns: ["cuota_id"]
            isOneToOne: false
            referencedRelation: "v_saldos_cuotas"
            referencedColumns: ["cuota_id"]
          },
          {
            foreignKeyName: "pago_aplicaciones_pago_id_fkey"
            columns: ["pago_id"]
            isOneToOne: false
            referencedRelation: "pagos"
            referencedColumns: ["pago_id"]
          },
        ]
      }
      pagos: {
        Row: {
          cliente_id: string | null
          created_at: string
          credito_id: string
          estado: Database["public"]["Enums"]["estado_pago"]
          fecha_pago: string
          grupo_id: string | null
          medio: Database["public"]["Enums"]["medio_pago"]
          monto_recibido: number
          numero_recibo: string
          observacion: string | null
          pago_id: string
          recibido_por_id: string
          referencia_externa: string | null
          updated_at: string
        }
        Insert: {
          cliente_id?: string | null
          created_at?: string
          credito_id: string
          estado?: Database["public"]["Enums"]["estado_pago"]
          fecha_pago?: string
          grupo_id?: string | null
          medio: Database["public"]["Enums"]["medio_pago"]
          monto_recibido: number
          numero_recibo: string
          observacion?: string | null
          pago_id?: string
          recibido_por_id: string
          referencia_externa?: string | null
          updated_at?: string
        }
        Update: {
          cliente_id?: string | null
          created_at?: string
          credito_id?: string
          estado?: Database["public"]["Enums"]["estado_pago"]
          fecha_pago?: string
          grupo_id?: string | null
          medio?: Database["public"]["Enums"]["medio_pago"]
          monto_recibido?: number
          numero_recibo?: string
          observacion?: string | null
          pago_id?: string
          recibido_por_id?: string
          referencia_externa?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pagos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["cliente_id"]
          },
          {
            foreignKeyName: "pagos_credito_id_fkey"
            columns: ["credito_id"]
            isOneToOne: false
            referencedRelation: "creditos"
            referencedColumns: ["credito_id"]
          },
          {
            foreignKeyName: "pagos_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos"
            referencedColumns: ["grupo_id"]
          },
          {
            foreignKeyName: "pagos_recibido_por_id_fkey"
            columns: ["recibido_por_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["usuario_id"]
          },
        ]
      }
      perfiles: {
        Row: {
          created_at: string
          estado: Database["public"]["Enums"]["estado_registro"]
          nombre_completo: string
          telefono: string | null
          updated_at: string
          usuario_id: string
        }
        Insert: {
          created_at?: string
          estado?: Database["public"]["Enums"]["estado_registro"]
          nombre_completo: string
          telefono?: string | null
          updated_at?: string
          usuario_id: string
        }
        Update: {
          created_at?: string
          estado?: Database["public"]["Enums"]["estado_registro"]
          nombre_completo?: string
          telefono?: string | null
          updated_at?: string
          usuario_id?: string
        }
        Relationships: []
      }
      planes_pago: {
        Row: {
          created_at: string
          credito_id: string
          fecha_generacion: string
          motivo: string | null
          plan_pago_id: string
          tipo: Database["public"]["Enums"]["tipo_plan_pago"]
          version: number
          vigente: boolean
        }
        Insert: {
          created_at?: string
          credito_id: string
          fecha_generacion?: string
          motivo?: string | null
          plan_pago_id?: string
          tipo: Database["public"]["Enums"]["tipo_plan_pago"]
          version: number
          vigente?: boolean
        }
        Update: {
          created_at?: string
          credito_id?: string
          fecha_generacion?: string
          motivo?: string | null
          plan_pago_id?: string
          tipo?: Database["public"]["Enums"]["tipo_plan_pago"]
          version?: number
          vigente?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "planes_pago_credito_id_fkey"
            columns: ["credito_id"]
            isOneToOne: false
            referencedRelation: "creditos"
            referencedColumns: ["credito_id"]
          },
        ]
      }
      politicas_mora: {
        Row: {
          created_at: string
          dias_gracia: number
          monto_maximo: number | null
          monto_minimo: number | null
          politica_mora_id: string
          producto_id: string
          tasa: number
          tipo_calculo: Database["public"]["Enums"]["tipo_calculo_mora"]
          vigente_desde: string
          vigente_hasta: string | null
        }
        Insert: {
          created_at?: string
          dias_gracia?: number
          monto_maximo?: number | null
          monto_minimo?: number | null
          politica_mora_id?: string
          producto_id: string
          tasa: number
          tipo_calculo: Database["public"]["Enums"]["tipo_calculo_mora"]
          vigente_desde: string
          vigente_hasta?: string | null
        }
        Update: {
          created_at?: string
          dias_gracia?: number
          monto_maximo?: number | null
          monto_minimo?: number | null
          politica_mora_id?: string
          producto_id?: string
          tasa?: number
          tipo_calculo?: Database["public"]["Enums"]["tipo_calculo_mora"]
          vigente_desde?: string
          vigente_hasta?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "politicas_mora_producto_id_fkey"
            columns: ["producto_id"]
            isOneToOne: false
            referencedRelation: "productos_credito"
            referencedColumns: ["producto_id"]
          },
        ]
      }
      producto_aliases: {
        Row: {
          alias: string
          fuente: string
          producto_alias_id: string
          producto_id: string
        }
        Insert: {
          alias: string
          fuente?: string
          producto_alias_id?: string
          producto_id: string
        }
        Update: {
          alias?: string
          fuente?: string
          producto_alias_id?: string
          producto_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "producto_aliases_producto_id_fkey"
            columns: ["producto_id"]
            isOneToOne: false
            referencedRelation: "productos_credito"
            referencedColumns: ["producto_id"]
          },
        ]
      }
      productos_credito: {
        Row: {
          codigo: string
          created_at: string
          estado: Database["public"]["Enums"]["estado_registro"]
          modalidad: Database["public"]["Enums"]["modalidad_credito"]
          nombre: string
          periodicidad_default:
            | Database["public"]["Enums"]["periodicidad_pago"]
            | null
          producto_id: string
          requiere_seguro: boolean
          tasa_iva: number | null
          tipo_operacion: Database["public"]["Enums"]["tipo_operacion_credito"]
          updated_at: string
        }
        Insert: {
          codigo: string
          created_at?: string
          estado?: Database["public"]["Enums"]["estado_registro"]
          modalidad: Database["public"]["Enums"]["modalidad_credito"]
          nombre: string
          periodicidad_default?:
            | Database["public"]["Enums"]["periodicidad_pago"]
            | null
          producto_id?: string
          requiere_seguro?: boolean
          tasa_iva?: number | null
          tipo_operacion?: Database["public"]["Enums"]["tipo_operacion_credito"]
          updated_at?: string
        }
        Update: {
          codigo?: string
          created_at?: string
          estado?: Database["public"]["Enums"]["estado_registro"]
          modalidad?: Database["public"]["Enums"]["modalidad_credito"]
          nombre?: string
          periodicidad_default?:
            | Database["public"]["Enums"]["periodicidad_pago"]
            | null
          producto_id?: string
          requiere_seguro?: boolean
          tasa_iva?: number | null
          tipo_operacion?: Database["public"]["Enums"]["tipo_operacion_credito"]
          updated_at?: string
        }
        Relationships: []
      }
      promesas_pago: {
        Row: {
          created_at: string
          credito_id: string
          estado: Database["public"]["Enums"]["estado_promesa"]
          fecha_prometida: string
          gestion_id: string
          monto_prometido: number
          pago_id: string | null
          promesa_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          credito_id: string
          estado?: Database["public"]["Enums"]["estado_promesa"]
          fecha_prometida: string
          gestion_id: string
          monto_prometido: number
          pago_id?: string | null
          promesa_id?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          credito_id?: string
          estado?: Database["public"]["Enums"]["estado_promesa"]
          fecha_prometida?: string
          gestion_id?: string
          monto_prometido?: number
          pago_id?: string | null
          promesa_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "promesas_pago_credito_id_fkey"
            columns: ["credito_id"]
            isOneToOne: false
            referencedRelation: "creditos"
            referencedColumns: ["credito_id"]
          },
          {
            foreignKeyName: "promesas_pago_gestion_id_fkey"
            columns: ["gestion_id"]
            isOneToOne: false
            referencedRelation: "gestiones_cobranza"
            referencedColumns: ["gestion_id"]
          },
          {
            foreignKeyName: "promesas_pago_pago_id_fkey"
            columns: ["pago_id"]
            isOneToOne: false
            referencedRelation: "pagos"
            referencedColumns: ["pago_id"]
          },
        ]
      }
      resultados_gestion: {
        Row: {
          codigo: string
          estado: Database["public"]["Enums"]["estado_registro"]
          nombre: string
          requiere_promesa: boolean
          resultado_id: string
        }
        Insert: {
          codigo: string
          estado?: Database["public"]["Enums"]["estado_registro"]
          nombre: string
          requiere_promesa?: boolean
          resultado_id?: string
        }
        Update: {
          codigo?: string
          estado?: Database["public"]["Enums"]["estado_registro"]
          nombre?: string
          requiere_promesa?: boolean
          resultado_id?: string
        }
        Relationships: []
      }
      roles: {
        Row: {
          codigo: string
          created_at: string
          nombre: string
          rol_id: string
        }
        Insert: {
          codigo: string
          created_at?: string
          nombre: string
          rol_id?: string
        }
        Update: {
          codigo?: string
          created_at?: string
          nombre?: string
          rol_id?: string
        }
        Relationships: []
      }
      stg_programaciones_excel: {
        Row: {
          ahv_original: number | null
          archivo: string
          asesor_original: string | null
          capital_original: number | null
          credito_id: string | null
          cuota_id: string | null
          estado_validacion: string
          fecha_original: string | null
          grupo_o_cliente_original: string | null
          hash_fila: string | null
          hoja: string
          imported_at: string
          intereses_original: number | null
          iva_original: number | null
          linea_original: string | null
          lote_id: string
          numero_cuota_original: number | null
          numero_fila: number
          observaciones: string | null
          seguro_original: number | null
          staging_id: number
          valor_cuota_original: number | null
          zona_original: string | null
        }
        Insert: {
          ahv_original?: number | null
          archivo: string
          asesor_original?: string | null
          capital_original?: number | null
          credito_id?: string | null
          cuota_id?: string | null
          estado_validacion?: string
          fecha_original?: string | null
          grupo_o_cliente_original?: string | null
          hash_fila?: string | null
          hoja: string
          imported_at?: string
          intereses_original?: number | null
          iva_original?: number | null
          linea_original?: string | null
          lote_id: string
          numero_cuota_original?: number | null
          numero_fila: number
          observaciones?: string | null
          seguro_original?: number | null
          staging_id?: never
          valor_cuota_original?: number | null
          zona_original?: string | null
        }
        Update: {
          ahv_original?: number | null
          archivo?: string
          asesor_original?: string | null
          capital_original?: number | null
          credito_id?: string | null
          cuota_id?: string | null
          estado_validacion?: string
          fecha_original?: string | null
          grupo_o_cliente_original?: string | null
          hash_fila?: string | null
          hoja?: string
          imported_at?: string
          intereses_original?: number | null
          iva_original?: number | null
          linea_original?: string | null
          lote_id?: string
          numero_cuota_original?: number | null
          numero_fila?: number
          observaciones?: string | null
          seguro_original?: number | null
          staging_id?: never
          valor_cuota_original?: number | null
          zona_original?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stg_programaciones_excel_credito_id_fkey"
            columns: ["credito_id"]
            isOneToOne: false
            referencedRelation: "creditos"
            referencedColumns: ["credito_id"]
          },
          {
            foreignKeyName: "stg_programaciones_excel_cuota_id_fkey"
            columns: ["cuota_id"]
            isOneToOne: false
            referencedRelation: "cuotas"
            referencedColumns: ["cuota_id"]
          },
          {
            foreignKeyName: "stg_programaciones_excel_cuota_id_fkey"
            columns: ["cuota_id"]
            isOneToOne: false
            referencedRelation: "v_saldos_cuotas"
            referencedColumns: ["cuota_id"]
          },
        ]
      }
      tipos_gasto_gestion: {
        Row: {
          codigo: string
          estado: Database["public"]["Enums"]["estado_registro"]
          nombre: string
          recuperable_cliente: boolean
          requiere_comprobante: boolean
          tipo_gasto_id: string
        }
        Insert: {
          codigo: string
          estado?: Database["public"]["Enums"]["estado_registro"]
          nombre: string
          recuperable_cliente?: boolean
          requiere_comprobante?: boolean
          tipo_gasto_id?: string
        }
        Update: {
          codigo?: string
          estado?: Database["public"]["Enums"]["estado_registro"]
          nombre?: string
          recuperable_cliente?: boolean
          requiere_comprobante?: boolean
          tipo_gasto_id?: string
        }
        Relationships: []
      }
      usuario_roles: {
        Row: {
          created_at: string
          rol_id: string
          usuario_id: string
        }
        Insert: {
          created_at?: string
          rol_id: string
          usuario_id: string
        }
        Update: {
          created_at?: string
          rol_id?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "usuario_roles_rol_id_fkey"
            columns: ["rol_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["rol_id"]
          },
          {
            foreignKeyName: "usuario_roles_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["usuario_id"]
          },
        ]
      }
      zonas: {
        Row: {
          codigo: string
          created_at: string
          estado: Database["public"]["Enums"]["estado_registro"]
          nombre: string
          updated_at: string
          zona_id: string
        }
        Insert: {
          codigo: string
          created_at?: string
          estado?: Database["public"]["Enums"]["estado_registro"]
          nombre: string
          updated_at?: string
          zona_id?: string
        }
        Update: {
          codigo?: string
          created_at?: string
          estado?: Database["public"]["Enums"]["estado_registro"]
          nombre?: string
          updated_at?: string
          zona_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      v_saldos_cuotas: {
        Row: {
          credito_id: string | null
          cuota_id: string | null
          dias_vencidos: number | null
          fecha_vencimiento: string | null
          numero_cuota: number | null
          saldo_cuota: number | null
          total_pagado_cuota: number | null
          total_programado: number | null
        }
        Relationships: [
          {
            foreignKeyName: "planes_pago_credito_id_fkey"
            columns: ["credito_id"]
            isOneToOne: false
            referencedRelation: "creditos"
            referencedColumns: ["credito_id"]
          },
        ]
      }
    }
    Functions: {
      tiene_rol: { Args: { p_codigos: string[] }; Returns: boolean }
    }
    Enums: {
      canal_gestion:
        | "LLAMADA"
        | "WHATSAPP"
        | "SMS"
        | "VISITA"
        | "REUNION_GRUPAL"
        | "CORREO"
        | "OTRO"
      estado_actividad:
        | "PENDIENTE"
        | "EN_CURSO"
        | "COMPLETADA"
        | "CANCELADA"
        | "NO_REALIZADA"
      estado_cargo_mora:
        | "GENERADO"
        | "PARCIAL"
        | "PAGADO"
        | "CONDONADO"
        | "ANULADO"
      estado_cierre: "ABIERTO" | "EN_REVISION" | "CERRADO" | "REABIERTO"
      estado_credito:
        | "BORRADOR"
        | "APROBADO"
        | "ACTIVO"
        | "EN_MORA"
        | "CANCELADO"
        | "CASTIGADO"
        | "ANULADO"
      estado_cuota:
        | "PENDIENTE"
        | "PARCIAL"
        | "PAGADA"
        | "VENCIDA"
        | "CONDONADA"
        | "ANULADA"
      estado_gasto: "REGISTRADO" | "APROBADO" | "RECHAZADO" | "ANULADO"
      estado_pago: "PENDIENTE" | "APLICADO" | "ANULADO" | "REVERSADO"
      estado_promesa:
        | "PENDIENTE"
        | "CUMPLIDA"
        | "PARCIAL"
        | "INCUMPLIDA"
        | "CANCELADA"
      estado_registro: "ACTIVO" | "INACTIVO"
      medio_pago: "EFECTIVO" | "TRANSFERENCIA" | "CHEQUE" | "TARJETA" | "OTRO"
      modalidad_credito: "INDIVIDUAL" | "GRUPAL"
      periodicidad_pago: "SEMANAL" | "QUINCENAL" | "MENSUAL" | "OTRA"
      prioridad_actividad: "BAJA" | "NORMAL" | "ALTA" | "URGENTE"
      tipo_actividad: "VISITA" | "LLAMADA" | "COBRO" | "REUNION" | "OTRA"
      tipo_calculo_mora: "FIJO" | "DIARIO_SALDO" | "DIARIO_CUOTA"
      tipo_movimiento_cierre:
        | "PAGO"
        | "GASTO"
        | "DEPOSITO"
        | "AJUSTE"
        | "REVERSO"
      tipo_operacion_credito:
        | "NUEVO"
        | "EXTRA"
        | "REFINANCIAMIENTO"
        | "REESTRUCTURACION"
        | "REPROGRAMACION"
        | "OTRO"
      tipo_plan_pago: "ORIGINAL" | "REPROGRAMADO" | "REESTRUCTURADO"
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
    Enums: {
      canal_gestion: [
        "LLAMADA",
        "WHATSAPP",
        "SMS",
        "VISITA",
        "REUNION_GRUPAL",
        "CORREO",
        "OTRO",
      ],
      estado_actividad: [
        "PENDIENTE",
        "EN_CURSO",
        "COMPLETADA",
        "CANCELADA",
        "NO_REALIZADA",
      ],
      estado_cargo_mora: [
        "GENERADO",
        "PARCIAL",
        "PAGADO",
        "CONDONADO",
        "ANULADO",
      ],
      estado_cierre: ["ABIERTO", "EN_REVISION", "CERRADO", "REABIERTO"],
      estado_credito: [
        "BORRADOR",
        "APROBADO",
        "ACTIVO",
        "EN_MORA",
        "CANCELADO",
        "CASTIGADO",
        "ANULADO",
      ],
      estado_cuota: [
        "PENDIENTE",
        "PARCIAL",
        "PAGADA",
        "VENCIDA",
        "CONDONADA",
        "ANULADA",
      ],
      estado_gasto: ["REGISTRADO", "APROBADO", "RECHAZADO", "ANULADO"],
      estado_pago: ["PENDIENTE", "APLICADO", "ANULADO", "REVERSADO"],
      estado_promesa: [
        "PENDIENTE",
        "CUMPLIDA",
        "PARCIAL",
        "INCUMPLIDA",
        "CANCELADA",
      ],
      estado_registro: ["ACTIVO", "INACTIVO"],
      medio_pago: ["EFECTIVO", "TRANSFERENCIA", "CHEQUE", "TARJETA", "OTRO"],
      modalidad_credito: ["INDIVIDUAL", "GRUPAL"],
      periodicidad_pago: ["SEMANAL", "QUINCENAL", "MENSUAL", "OTRA"],
      prioridad_actividad: ["BAJA", "NORMAL", "ALTA", "URGENTE"],
      tipo_actividad: ["VISITA", "LLAMADA", "COBRO", "REUNION", "OTRA"],
      tipo_calculo_mora: ["FIJO", "DIARIO_SALDO", "DIARIO_CUOTA"],
      tipo_movimiento_cierre: [
        "PAGO",
        "GASTO",
        "DEPOSITO",
        "AJUSTE",
        "REVERSO",
      ],
      tipo_operacion_credito: [
        "NUEVO",
        "EXTRA",
        "REFINANCIAMIENTO",
        "REESTRUCTURACION",
        "REPROGRAMACION",
        "OTRO",
      ],
      tipo_plan_pago: ["ORIGINAL", "REPROGRAMADO", "REESTRUCTURADO"],
    },
  },
} as const
