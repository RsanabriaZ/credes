drop extension if exists "pg_net";

create type "public"."canal_gestion" as enum ('LLAMADA', 'WHATSAPP', 'SMS', 'VISITA', 'REUNION_GRUPAL', 'CORREO', 'OTRO');

create type "public"."estado_actividad" as enum ('PENDIENTE', 'EN_CURSO', 'COMPLETADA', 'CANCELADA', 'NO_REALIZADA');

create type "public"."estado_cargo_mora" as enum ('GENERADO', 'PARCIAL', 'PAGADO', 'CONDONADO', 'ANULADO');

create type "public"."estado_cierre" as enum ('ABIERTO', 'EN_REVISION', 'CERRADO', 'REABIERTO');

create type "public"."estado_credito" as enum ('BORRADOR', 'APROBADO', 'ACTIVO', 'EN_MORA', 'CANCELADO', 'CASTIGADO', 'ANULADO');

create type "public"."estado_cuota" as enum ('PENDIENTE', 'PARCIAL', 'PAGADA', 'VENCIDA', 'CONDONADA', 'ANULADA');

create type "public"."estado_gasto" as enum ('REGISTRADO', 'APROBADO', 'RECHAZADO', 'ANULADO');

create type "public"."estado_pago" as enum ('PENDIENTE', 'APLICADO', 'ANULADO', 'REVERSADO');

create type "public"."estado_promesa" as enum ('PENDIENTE', 'CUMPLIDA', 'PARCIAL', 'INCUMPLIDA', 'CANCELADA');

create type "public"."estado_registro" as enum ('ACTIVO', 'INACTIVO');

create type "public"."medio_pago" as enum ('EFECTIVO', 'TRANSFERENCIA', 'CHEQUE', 'TARJETA', 'OTRO');

create type "public"."modalidad_credito" as enum ('INDIVIDUAL', 'GRUPAL');

create type "public"."periodicidad_pago" as enum ('SEMANAL', 'QUINCENAL', 'MENSUAL', 'OTRA');

create type "public"."prioridad_actividad" as enum ('BAJA', 'NORMAL', 'ALTA', 'URGENTE');

create type "public"."tipo_actividad" as enum ('VISITA', 'LLAMADA', 'COBRO', 'REUNION', 'OTRA');

create type "public"."tipo_calculo_mora" as enum ('FIJO', 'DIARIO_SALDO', 'DIARIO_CUOTA');

create type "public"."tipo_movimiento_cierre" as enum ('PAGO', 'GASTO', 'DEPOSITO', 'AJUSTE', 'REVERSO');

create type "public"."tipo_operacion_credito" as enum ('NUEVO', 'EXTRA', 'REFINANCIAMIENTO', 'REESTRUCTURACION', 'REPROGRAMACION', 'OTRO');

create type "public"."tipo_plan_pago" as enum ('ORIGINAL', 'REPROGRAMADO', 'REESTRUCTURADO');


  create table "public"."agenda_actividades" (
    "actividad_id" uuid not null default gen_random_uuid(),
    "tipo" public.tipo_actividad not null,
    "credito_id" uuid,
    "cliente_id" uuid,
    "grupo_id" uuid,
    "asignado_a_id" uuid not null,
    "inicio_programado" timestamp with time zone not null,
    "fin_programado" timestamp with time zone,
    "prioridad" public.prioridad_actividad not null default 'NORMAL'::public.prioridad_actividad,
    "estado" public.estado_actividad not null default 'PENDIENTE'::public.estado_actividad,
    "gestion_resultante_id" uuid,
    "titulo" text not null,
    "notas" text,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."agenda_actividades" enable row level security;


  create table "public"."asesor_zonas" (
    "asesor_zona_id" uuid not null default gen_random_uuid(),
    "usuario_id" uuid not null,
    "zona_id" uuid not null,
    "fecha_desde" date not null,
    "fecha_hasta" date,
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."asesor_zonas" enable row level security;


  create table "public"."cargos_mora" (
    "cargo_mora_id" uuid not null default gen_random_uuid(),
    "cuota_id" uuid not null,
    "politica_mora_id" uuid not null,
    "fecha_calculo" date not null,
    "dias_mora" integer not null,
    "base_calculo" numeric(14,2) not null,
    "monto_calculado" numeric(14,2) not null,
    "monto_condonado" numeric(14,2) not null default 0,
    "estado" public.estado_cargo_mora not null default 'GENERADO'::public.estado_cargo_mora,
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."cargos_mora" enable row level security;


  create table "public"."cartera_snapshot_diario" (
    "snapshot_id" uuid not null default gen_random_uuid(),
    "credito_id" uuid not null,
    "fecha" date not null,
    "saldo_capital" numeric(14,2) not null,
    "saldo_vencido" numeric(14,2) not null,
    "mora_acumulada" numeric(14,2) not null,
    "dias_mora" integer not null,
    "cuotas_vencidas" integer not null,
    "clasificacion" text,
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."cartera_snapshot_diario" enable row level security;


  create table "public"."cierre_movimientos" (
    "cierre_movimiento_id" uuid not null default gen_random_uuid(),
    "cierre_id" uuid not null,
    "tipo" public.tipo_movimiento_cierre not null,
    "pago_id" uuid,
    "gasto_id" uuid,
    "monto" numeric(14,2) not null,
    "descripcion" text,
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."cierre_movimientos" enable row level security;


  create table "public"."cierres_diarios" (
    "cierre_id" uuid not null default gen_random_uuid(),
    "fecha_operativa" date not null,
    "usuario_id" uuid not null,
    "zona_id" uuid,
    "saldo_inicial" numeric(14,2) not null default 0,
    "total_efectivo" numeric(14,2) not null default 0,
    "total_transferencias" numeric(14,2) not null default 0,
    "total_otros" numeric(14,2) not null default 0,
    "total_recaudado" numeric(14,2) generated always as (((total_efectivo + total_transferencias) + total_otros)) stored,
    "total_gastos" numeric(14,2) not null default 0,
    "efectivo_esperado" numeric(14,2) generated always as (((saldo_inicial + total_efectivo) - total_gastos)) stored,
    "efectivo_reportado" numeric(14,2),
    "diferencia" numeric(14,2) generated always as (
CASE
    WHEN (efectivo_reportado IS NULL) THEN NULL::numeric
    ELSE (efectivo_reportado - ((saldo_inicial + total_efectivo) - total_gastos))
END) stored,
    "estado" public.estado_cierre not null default 'ABIERTO'::public.estado_cierre,
    "cerrado_en" timestamp with time zone,
    "cerrado_por_id" uuid,
    "observacion" text,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."cierres_diarios" enable row level security;


  create table "public"."clientes" (
    "cliente_id" uuid not null default gen_random_uuid(),
    "codigo_cliente" text not null,
    "tipo_documento" text,
    "numero_documento" text,
    "nombres" text not null,
    "apellidos" text not null,
    "nombre_completo" text generated always as (btrim(((nombres || ' '::text) || apellidos))) stored,
    "fecha_nacimiento" date,
    "sexo" text,
    "telefono" text,
    "direccion" text,
    "zona_id" uuid,
    "estado" public.estado_registro not null default 'ACTIVO'::public.estado_registro,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."clientes" enable row level security;


  create table "public"."credito_participantes" (
    "credito_participante_id" uuid not null default gen_random_uuid(),
    "credito_id" uuid not null,
    "cliente_id" uuid not null,
    "monto_asignado" numeric(14,2) not null,
    "porcentaje_participacion" numeric(7,4),
    "es_responsable" boolean not null default false,
    "estado" public.estado_registro not null default 'ACTIVO'::public.estado_registro,
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."credito_participantes" enable row level security;


  create table "public"."creditos" (
    "credito_id" uuid not null default gen_random_uuid(),
    "numero_credito" text not null,
    "producto_id" uuid not null,
    "cliente_id" uuid,
    "grupo_id" uuid,
    "asesor_id" uuid not null,
    "zona_id" uuid not null,
    "credito_origen_id" uuid,
    "fecha_solicitud" date,
    "fecha_aprobacion" date,
    "fecha_desembolso" date,
    "fecha_primer_vencimiento" date,
    "monto_desembolsado" numeric(14,2) not null,
    "capital_financiado" numeric(14,2) not null,
    "tasa_interes" numeric(9,6) not null,
    "tasa_mora" numeric(9,6),
    "numero_cuotas" integer not null,
    "periodicidad" public.periodicidad_pago not null,
    "estado" public.estado_credito not null default 'BORRADOR'::public.estado_credito,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."creditos" enable row level security;


  create table "public"."cuotas" (
    "cuota_id" uuid not null default gen_random_uuid(),
    "plan_pago_id" uuid not null,
    "numero_cuota" integer not null,
    "fecha_vencimiento" date not null,
    "capital_programado" numeric(14,2) not null default 0,
    "interes_programado" numeric(14,2) not null default 0,
    "iva_programado" numeric(14,2) not null default 0,
    "seguro_programado" numeric(14,2) not null default 0,
    "ahorro_programado" numeric(14,2) not null default 0,
    "otros_cargos_programados" numeric(14,2) not null default 0,
    "total_programado" numeric(14,2) generated always as ((((((capital_programado + interes_programado) + iva_programado) + seguro_programado) + ahorro_programado) + otros_cargos_programados)) stored,
    "estado" public.estado_cuota not null default 'PENDIENTE'::public.estado_cuota,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."cuotas" enable row level security;


  create table "public"."gastos_gestion" (
    "gasto_id" uuid not null default gen_random_uuid(),
    "credito_id" uuid,
    "gestion_id" uuid,
    "usuario_id" uuid not null,
    "tipo_gasto_id" uuid not null,
    "fecha" date not null default CURRENT_DATE,
    "monto" numeric(14,2) not null,
    "descripcion" text,
    "comprobante_url" text,
    "estado" public.estado_gasto not null default 'REGISTRADO'::public.estado_gasto,
    "aprobado_por_id" uuid,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."gastos_gestion" enable row level security;


  create table "public"."gestiones_cobranza" (
    "gestion_id" uuid not null default gen_random_uuid(),
    "credito_id" uuid not null,
    "cliente_id" uuid,
    "grupo_id" uuid,
    "cuota_id" uuid,
    "asesor_id" uuid not null,
    "fecha_hora" timestamp with time zone not null default now(),
    "canal" public.canal_gestion not null,
    "resultado_id" uuid not null,
    "contactado" boolean not null default false,
    "persona_contactada" text,
    "notas" text not null,
    "latitud" numeric(10,7),
    "longitud" numeric(10,7),
    "proxima_accion_fecha" timestamp with time zone,
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."gestiones_cobranza" enable row level security;


  create table "public"."grupo_miembros" (
    "grupo_miembro_id" uuid not null default gen_random_uuid(),
    "grupo_id" uuid not null,
    "cliente_id" uuid not null,
    "rol" text not null default 'MIEMBRO'::text,
    "fecha_ingreso" date not null,
    "fecha_salida" date,
    "estado" public.estado_registro not null default 'ACTIVO'::public.estado_registro,
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."grupo_miembros" enable row level security;


  create table "public"."grupos" (
    "grupo_id" uuid not null default gen_random_uuid(),
    "codigo_grupo" text not null,
    "nombre" text not null,
    "zona_id" uuid not null,
    "asesor_actual_id" uuid,
    "fecha_formacion" date,
    "estado" public.estado_registro not null default 'ACTIVO'::public.estado_registro,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."grupos" enable row level security;


  create table "public"."pago_aplicaciones" (
    "pago_aplicacion_id" uuid not null default gen_random_uuid(),
    "pago_id" uuid not null,
    "cuota_id" uuid not null,
    "capital" numeric(14,2) not null default 0,
    "interes" numeric(14,2) not null default 0,
    "iva" numeric(14,2) not null default 0,
    "seguro" numeric(14,2) not null default 0,
    "mora" numeric(14,2) not null default 0,
    "gastos_cobranza" numeric(14,2) not null default 0,
    "ahorro" numeric(14,2) not null default 0,
    "otros" numeric(14,2) not null default 0,
    "total_aplicado" numeric(14,2) generated always as ((((((((capital + interes) + iva) + seguro) + mora) + gastos_cobranza) + ahorro) + otros)) stored,
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."pago_aplicaciones" enable row level security;


  create table "public"."pagos" (
    "pago_id" uuid not null default gen_random_uuid(),
    "numero_recibo" text not null,
    "credito_id" uuid not null,
    "cliente_id" uuid,
    "grupo_id" uuid,
    "fecha_pago" timestamp with time zone not null default now(),
    "monto_recibido" numeric(14,2) not null,
    "medio" public.medio_pago not null,
    "referencia_externa" text,
    "recibido_por_id" uuid not null,
    "estado" public.estado_pago not null default 'PENDIENTE'::public.estado_pago,
    "observacion" text,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."pagos" enable row level security;


  create table "public"."perfiles" (
    "usuario_id" uuid not null,
    "nombre_completo" text not null,
    "telefono" text,
    "estado" public.estado_registro not null default 'ACTIVO'::public.estado_registro,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."perfiles" enable row level security;


  create table "public"."planes_pago" (
    "plan_pago_id" uuid not null default gen_random_uuid(),
    "credito_id" uuid not null,
    "version" integer not null,
    "tipo" public.tipo_plan_pago not null,
    "fecha_generacion" date not null default CURRENT_DATE,
    "vigente" boolean not null default true,
    "motivo" text,
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."planes_pago" enable row level security;


  create table "public"."politicas_mora" (
    "politica_mora_id" uuid not null default gen_random_uuid(),
    "producto_id" uuid not null,
    "dias_gracia" integer not null default 0,
    "tipo_calculo" public.tipo_calculo_mora not null,
    "tasa" numeric(9,6) not null,
    "monto_minimo" numeric(14,2),
    "monto_maximo" numeric(14,2),
    "vigente_desde" date not null,
    "vigente_hasta" date,
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."politicas_mora" enable row level security;


  create table "public"."producto_aliases" (
    "producto_alias_id" uuid not null default gen_random_uuid(),
    "producto_id" uuid not null,
    "alias" text not null,
    "fuente" text not null default 'EXCEL'::text
      );


alter table "public"."producto_aliases" enable row level security;


  create table "public"."productos_credito" (
    "producto_id" uuid not null default gen_random_uuid(),
    "codigo" text not null,
    "nombre" text not null,
    "modalidad" public.modalidad_credito not null,
    "tipo_operacion" public.tipo_operacion_credito not null default 'NUEVO'::public.tipo_operacion_credito,
    "periodicidad_default" public.periodicidad_pago,
    "tasa_iva" numeric(9,6),
    "requiere_seguro" boolean not null default false,
    "estado" public.estado_registro not null default 'ACTIVO'::public.estado_registro,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."productos_credito" enable row level security;


  create table "public"."promesas_pago" (
    "promesa_id" uuid not null default gen_random_uuid(),
    "gestion_id" uuid not null,
    "credito_id" uuid not null,
    "fecha_prometida" date not null,
    "monto_prometido" numeric(14,2) not null,
    "estado" public.estado_promesa not null default 'PENDIENTE'::public.estado_promesa,
    "pago_id" uuid,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."promesas_pago" enable row level security;


  create table "public"."resultados_gestion" (
    "resultado_id" uuid not null default gen_random_uuid(),
    "codigo" text not null,
    "nombre" text not null,
    "requiere_promesa" boolean not null default false,
    "estado" public.estado_registro not null default 'ACTIVO'::public.estado_registro
      );


alter table "public"."resultados_gestion" enable row level security;


  create table "public"."roles" (
    "rol_id" uuid not null default gen_random_uuid(),
    "codigo" text not null,
    "nombre" text not null,
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."roles" enable row level security;


  create table "public"."stg_programaciones_excel" (
    "staging_id" bigint generated always as identity not null,
    "lote_id" uuid not null,
    "archivo" text not null,
    "hoja" text not null,
    "numero_fila" integer not null,
    "asesor_original" text,
    "fecha_original" date,
    "linea_original" text,
    "grupo_o_cliente_original" text,
    "zona_original" text,
    "numero_cuota_original" integer,
    "valor_cuota_original" numeric(18,8),
    "capital_original" numeric(18,8),
    "intereses_original" numeric(18,8),
    "iva_original" numeric(18,8),
    "seguro_original" numeric(18,8),
    "ahv_original" numeric(18,8),
    "hash_fila" text,
    "estado_validacion" text not null default 'PENDIENTE'::text,
    "observaciones" text,
    "credito_id" uuid,
    "cuota_id" uuid,
    "imported_at" timestamp with time zone not null default now()
      );


alter table "public"."stg_programaciones_excel" enable row level security;


  create table "public"."tipos_gasto_gestion" (
    "tipo_gasto_id" uuid not null default gen_random_uuid(),
    "codigo" text not null,
    "nombre" text not null,
    "requiere_comprobante" boolean not null default false,
    "recuperable_cliente" boolean not null default false,
    "estado" public.estado_registro not null default 'ACTIVO'::public.estado_registro
      );


alter table "public"."tipos_gasto_gestion" enable row level security;


  create table "public"."usuario_roles" (
    "usuario_id" uuid not null,
    "rol_id" uuid not null,
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."usuario_roles" enable row level security;


  create table "public"."zonas" (
    "zona_id" uuid not null default gen_random_uuid(),
    "codigo" text not null,
    "nombre" text not null,
    "estado" public.estado_registro not null default 'ACTIVO'::public.estado_registro,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."zonas" enable row level security;

CREATE UNIQUE INDEX agenda_actividades_pkey ON public.agenda_actividades USING btree (actividad_id);

CREATE UNIQUE INDEX asesor_zonas_pkey ON public.asesor_zonas USING btree (asesor_zona_id);

CREATE UNIQUE INDEX asesor_zonas_usuario_id_zona_id_fecha_desde_key ON public.asesor_zonas USING btree (usuario_id, zona_id, fecha_desde);

CREATE UNIQUE INDEX cargos_mora_cuota_id_fecha_calculo_key ON public.cargos_mora USING btree (cuota_id, fecha_calculo);

CREATE UNIQUE INDEX cargos_mora_pkey ON public.cargos_mora USING btree (cargo_mora_id);

CREATE UNIQUE INDEX cartera_snapshot_diario_credito_id_fecha_key ON public.cartera_snapshot_diario USING btree (credito_id, fecha);

CREATE UNIQUE INDEX cartera_snapshot_diario_pkey ON public.cartera_snapshot_diario USING btree (snapshot_id);

CREATE UNIQUE INDEX cierre_movimientos_pkey ON public.cierre_movimientos USING btree (cierre_movimiento_id);

CREATE UNIQUE INDEX cierres_diarios_pkey ON public.cierres_diarios USING btree (cierre_id);

CREATE UNIQUE INDEX clientes_codigo_cliente_key ON public.clientes USING btree (codigo_cliente);

CREATE UNIQUE INDEX clientes_pkey ON public.clientes USING btree (cliente_id);

CREATE UNIQUE INDEX clientes_tipo_documento_numero_documento_key ON public.clientes USING btree (tipo_documento, numero_documento) NULLS NOT DISTINCT;

CREATE UNIQUE INDEX credito_participantes_credito_id_cliente_id_key ON public.credito_participantes USING btree (credito_id, cliente_id);

CREATE UNIQUE INDEX credito_participantes_pkey ON public.credito_participantes USING btree (credito_participante_id);

CREATE UNIQUE INDEX creditos_numero_credito_key ON public.creditos USING btree (numero_credito);

CREATE UNIQUE INDEX creditos_pkey ON public.creditos USING btree (credito_id);

CREATE UNIQUE INDEX cuotas_pkey ON public.cuotas USING btree (cuota_id);

CREATE UNIQUE INDEX cuotas_plan_pago_id_numero_cuota_key ON public.cuotas USING btree (plan_pago_id, numero_cuota);

CREATE UNIQUE INDEX gastos_gestion_pkey ON public.gastos_gestion USING btree (gasto_id);

CREATE UNIQUE INDEX gestiones_cobranza_pkey ON public.gestiones_cobranza USING btree (gestion_id);

CREATE UNIQUE INDEX grupo_miembros_grupo_id_cliente_id_fecha_ingreso_key ON public.grupo_miembros USING btree (grupo_id, cliente_id, fecha_ingreso);

CREATE UNIQUE INDEX grupo_miembros_pkey ON public.grupo_miembros USING btree (grupo_miembro_id);

CREATE UNIQUE INDEX grupos_codigo_grupo_key ON public.grupos USING btree (codigo_grupo);

CREATE UNIQUE INDEX grupos_pkey ON public.grupos USING btree (grupo_id);

CREATE INDEX idx_agenda_asignado_inicio ON public.agenda_actividades USING btree (asignado_a_id, inicio_programado);

CREATE INDEX idx_clientes_zona ON public.clientes USING btree (zona_id);

CREATE INDEX idx_creditos_asesor_estado ON public.creditos USING btree (asesor_id, estado);

CREATE INDEX idx_creditos_cliente ON public.creditos USING btree (cliente_id) WHERE (cliente_id IS NOT NULL);

CREATE INDEX idx_creditos_grupo ON public.creditos USING btree (grupo_id) WHERE (grupo_id IS NOT NULL);

CREATE INDEX idx_creditos_zona_estado ON public.creditos USING btree (zona_id, estado);

CREATE INDEX idx_cuotas_vencimiento_estado ON public.cuotas USING btree (fecha_vencimiento, estado);

CREATE INDEX idx_gastos_usuario_fecha ON public.gastos_gestion USING btree (usuario_id, fecha);

CREATE INDEX idx_gestiones_asesor_fecha ON public.gestiones_cobranza USING btree (asesor_id, fecha_hora DESC);

CREATE INDEX idx_gestiones_credito_fecha ON public.gestiones_cobranza USING btree (credito_id, fecha_hora DESC);

CREATE INDEX idx_grupos_zona_asesor ON public.grupos USING btree (zona_id, asesor_actual_id);

CREATE INDEX idx_pago_aplicaciones_cuota ON public.pago_aplicaciones USING btree (cuota_id);

CREATE INDEX idx_pagos_credito_fecha ON public.pagos USING btree (credito_id, fecha_pago DESC);

CREATE INDEX idx_promesas_fecha_estado ON public.promesas_pago USING btree (fecha_prometida, estado);

CREATE INDEX idx_staging_hash ON public.stg_programaciones_excel USING btree (hash_fila);

CREATE UNIQUE INDEX pago_aplicaciones_pago_id_cuota_id_key ON public.pago_aplicaciones USING btree (pago_id, cuota_id);

CREATE UNIQUE INDEX pago_aplicaciones_pkey ON public.pago_aplicaciones USING btree (pago_aplicacion_id);

CREATE UNIQUE INDEX pagos_numero_recibo_key ON public.pagos USING btree (numero_recibo);

CREATE UNIQUE INDEX pagos_pkey ON public.pagos USING btree (pago_id);

CREATE UNIQUE INDEX perfiles_pkey ON public.perfiles USING btree (usuario_id);

CREATE UNIQUE INDEX planes_pago_credito_id_version_key ON public.planes_pago USING btree (credito_id, version);

CREATE UNIQUE INDEX planes_pago_pkey ON public.planes_pago USING btree (plan_pago_id);

CREATE UNIQUE INDEX politicas_mora_pkey ON public.politicas_mora USING btree (politica_mora_id);

CREATE UNIQUE INDEX producto_aliases_fuente_alias_key ON public.producto_aliases USING btree (fuente, alias);

CREATE UNIQUE INDEX producto_aliases_pkey ON public.producto_aliases USING btree (producto_alias_id);

CREATE UNIQUE INDEX productos_credito_codigo_key ON public.productos_credito USING btree (codigo);

CREATE UNIQUE INDEX productos_credito_pkey ON public.productos_credito USING btree (producto_id);

CREATE UNIQUE INDEX promesas_pago_pkey ON public.promesas_pago USING btree (promesa_id);

CREATE UNIQUE INDEX resultados_gestion_codigo_key ON public.resultados_gestion USING btree (codigo);

CREATE UNIQUE INDEX resultados_gestion_pkey ON public.resultados_gestion USING btree (resultado_id);

CREATE UNIQUE INDEX roles_codigo_key ON public.roles USING btree (codigo);

CREATE UNIQUE INDEX roles_pkey ON public.roles USING btree (rol_id);

CREATE UNIQUE INDEX stg_programaciones_excel_lote_id_hoja_numero_fila_key ON public.stg_programaciones_excel USING btree (lote_id, hoja, numero_fila);

CREATE UNIQUE INDEX stg_programaciones_excel_pkey ON public.stg_programaciones_excel USING btree (staging_id);

CREATE UNIQUE INDEX tipos_gasto_gestion_codigo_key ON public.tipos_gasto_gestion USING btree (codigo);

CREATE UNIQUE INDEX tipos_gasto_gestion_pkey ON public.tipos_gasto_gestion USING btree (tipo_gasto_id);

CREATE UNIQUE INDEX uq_cierre_usuario_zona_fecha ON public.cierres_diarios USING btree (fecha_operativa, usuario_id, COALESCE(zona_id, '00000000-0000-0000-0000-000000000000'::uuid));

CREATE UNIQUE INDEX uq_plan_vigente_por_credito ON public.planes_pago USING btree (credito_id) WHERE vigente;

CREATE UNIQUE INDEX usuario_roles_pkey ON public.usuario_roles USING btree (usuario_id, rol_id);

CREATE UNIQUE INDEX zonas_codigo_key ON public.zonas USING btree (codigo);

CREATE UNIQUE INDEX zonas_pkey ON public.zonas USING btree (zona_id);

alter table "public"."agenda_actividades" add constraint "agenda_actividades_pkey" PRIMARY KEY using index "agenda_actividades_pkey";

alter table "public"."asesor_zonas" add constraint "asesor_zonas_pkey" PRIMARY KEY using index "asesor_zonas_pkey";

alter table "public"."cargos_mora" add constraint "cargos_mora_pkey" PRIMARY KEY using index "cargos_mora_pkey";

alter table "public"."cartera_snapshot_diario" add constraint "cartera_snapshot_diario_pkey" PRIMARY KEY using index "cartera_snapshot_diario_pkey";

alter table "public"."cierre_movimientos" add constraint "cierre_movimientos_pkey" PRIMARY KEY using index "cierre_movimientos_pkey";

alter table "public"."cierres_diarios" add constraint "cierres_diarios_pkey" PRIMARY KEY using index "cierres_diarios_pkey";

alter table "public"."clientes" add constraint "clientes_pkey" PRIMARY KEY using index "clientes_pkey";

alter table "public"."credito_participantes" add constraint "credito_participantes_pkey" PRIMARY KEY using index "credito_participantes_pkey";

alter table "public"."creditos" add constraint "creditos_pkey" PRIMARY KEY using index "creditos_pkey";

alter table "public"."cuotas" add constraint "cuotas_pkey" PRIMARY KEY using index "cuotas_pkey";

alter table "public"."gastos_gestion" add constraint "gastos_gestion_pkey" PRIMARY KEY using index "gastos_gestion_pkey";

alter table "public"."gestiones_cobranza" add constraint "gestiones_cobranza_pkey" PRIMARY KEY using index "gestiones_cobranza_pkey";

alter table "public"."grupo_miembros" add constraint "grupo_miembros_pkey" PRIMARY KEY using index "grupo_miembros_pkey";

alter table "public"."grupos" add constraint "grupos_pkey" PRIMARY KEY using index "grupos_pkey";

alter table "public"."pago_aplicaciones" add constraint "pago_aplicaciones_pkey" PRIMARY KEY using index "pago_aplicaciones_pkey";

alter table "public"."pagos" add constraint "pagos_pkey" PRIMARY KEY using index "pagos_pkey";

alter table "public"."perfiles" add constraint "perfiles_pkey" PRIMARY KEY using index "perfiles_pkey";

alter table "public"."planes_pago" add constraint "planes_pago_pkey" PRIMARY KEY using index "planes_pago_pkey";

alter table "public"."politicas_mora" add constraint "politicas_mora_pkey" PRIMARY KEY using index "politicas_mora_pkey";

alter table "public"."producto_aliases" add constraint "producto_aliases_pkey" PRIMARY KEY using index "producto_aliases_pkey";

alter table "public"."productos_credito" add constraint "productos_credito_pkey" PRIMARY KEY using index "productos_credito_pkey";

alter table "public"."promesas_pago" add constraint "promesas_pago_pkey" PRIMARY KEY using index "promesas_pago_pkey";

alter table "public"."resultados_gestion" add constraint "resultados_gestion_pkey" PRIMARY KEY using index "resultados_gestion_pkey";

alter table "public"."roles" add constraint "roles_pkey" PRIMARY KEY using index "roles_pkey";

alter table "public"."stg_programaciones_excel" add constraint "stg_programaciones_excel_pkey" PRIMARY KEY using index "stg_programaciones_excel_pkey";

alter table "public"."tipos_gasto_gestion" add constraint "tipos_gasto_gestion_pkey" PRIMARY KEY using index "tipos_gasto_gestion_pkey";

alter table "public"."usuario_roles" add constraint "usuario_roles_pkey" PRIMARY KEY using index "usuario_roles_pkey";

alter table "public"."zonas" add constraint "zonas_pkey" PRIMARY KEY using index "zonas_pkey";

alter table "public"."agenda_actividades" add constraint "agenda_actividades_asignado_a_id_fkey" FOREIGN KEY (asignado_a_id) REFERENCES public.perfiles(usuario_id) not valid;

alter table "public"."agenda_actividades" validate constraint "agenda_actividades_asignado_a_id_fkey";

alter table "public"."agenda_actividades" add constraint "agenda_actividades_check" CHECK (((fin_programado IS NULL) OR (fin_programado >= inicio_programado))) not valid;

alter table "public"."agenda_actividades" validate constraint "agenda_actividades_check";

alter table "public"."agenda_actividades" add constraint "agenda_actividades_cliente_id_fkey" FOREIGN KEY (cliente_id) REFERENCES public.clientes(cliente_id) not valid;

alter table "public"."agenda_actividades" validate constraint "agenda_actividades_cliente_id_fkey";

alter table "public"."agenda_actividades" add constraint "agenda_actividades_credito_id_fkey" FOREIGN KEY (credito_id) REFERENCES public.creditos(credito_id) not valid;

alter table "public"."agenda_actividades" validate constraint "agenda_actividades_credito_id_fkey";

alter table "public"."agenda_actividades" add constraint "agenda_actividades_gestion_resultante_id_fkey" FOREIGN KEY (gestion_resultante_id) REFERENCES public.gestiones_cobranza(gestion_id) not valid;

alter table "public"."agenda_actividades" validate constraint "agenda_actividades_gestion_resultante_id_fkey";

alter table "public"."agenda_actividades" add constraint "agenda_actividades_grupo_id_fkey" FOREIGN KEY (grupo_id) REFERENCES public.grupos(grupo_id) not valid;

alter table "public"."agenda_actividades" validate constraint "agenda_actividades_grupo_id_fkey";

alter table "public"."asesor_zonas" add constraint "asesor_zonas_check" CHECK (((fecha_hasta IS NULL) OR (fecha_hasta >= fecha_desde))) not valid;

alter table "public"."asesor_zonas" validate constraint "asesor_zonas_check";

alter table "public"."asesor_zonas" add constraint "asesor_zonas_usuario_id_fkey" FOREIGN KEY (usuario_id) REFERENCES public.perfiles(usuario_id) not valid;

alter table "public"."asesor_zonas" validate constraint "asesor_zonas_usuario_id_fkey";

alter table "public"."asesor_zonas" add constraint "asesor_zonas_usuario_id_zona_id_fecha_desde_key" UNIQUE using index "asesor_zonas_usuario_id_zona_id_fecha_desde_key";

alter table "public"."asesor_zonas" add constraint "asesor_zonas_zona_id_fkey" FOREIGN KEY (zona_id) REFERENCES public.zonas(zona_id) not valid;

alter table "public"."asesor_zonas" validate constraint "asesor_zonas_zona_id_fkey";

alter table "public"."cargos_mora" add constraint "cargos_mora_base_calculo_check" CHECK ((base_calculo >= (0)::numeric)) not valid;

alter table "public"."cargos_mora" validate constraint "cargos_mora_base_calculo_check";

alter table "public"."cargos_mora" add constraint "cargos_mora_check" CHECK (((monto_condonado >= (0)::numeric) AND (monto_condonado <= monto_calculado))) not valid;

alter table "public"."cargos_mora" validate constraint "cargos_mora_check";

alter table "public"."cargos_mora" add constraint "cargos_mora_cuota_id_fecha_calculo_key" UNIQUE using index "cargos_mora_cuota_id_fecha_calculo_key";

alter table "public"."cargos_mora" add constraint "cargos_mora_cuota_id_fkey" FOREIGN KEY (cuota_id) REFERENCES public.cuotas(cuota_id) not valid;

alter table "public"."cargos_mora" validate constraint "cargos_mora_cuota_id_fkey";

alter table "public"."cargos_mora" add constraint "cargos_mora_dias_mora_check" CHECK ((dias_mora >= 0)) not valid;

alter table "public"."cargos_mora" validate constraint "cargos_mora_dias_mora_check";

alter table "public"."cargos_mora" add constraint "cargos_mora_monto_calculado_check" CHECK ((monto_calculado >= (0)::numeric)) not valid;

alter table "public"."cargos_mora" validate constraint "cargos_mora_monto_calculado_check";

alter table "public"."cargos_mora" add constraint "cargos_mora_politica_mora_id_fkey" FOREIGN KEY (politica_mora_id) REFERENCES public.politicas_mora(politica_mora_id) not valid;

alter table "public"."cargos_mora" validate constraint "cargos_mora_politica_mora_id_fkey";

alter table "public"."cartera_snapshot_diario" add constraint "cartera_snapshot_diario_credito_id_fecha_key" UNIQUE using index "cartera_snapshot_diario_credito_id_fecha_key";

alter table "public"."cartera_snapshot_diario" add constraint "cartera_snapshot_diario_credito_id_fkey" FOREIGN KEY (credito_id) REFERENCES public.creditos(credito_id) not valid;

alter table "public"."cartera_snapshot_diario" validate constraint "cartera_snapshot_diario_credito_id_fkey";

alter table "public"."cartera_snapshot_diario" add constraint "cartera_snapshot_diario_cuotas_vencidas_check" CHECK ((cuotas_vencidas >= 0)) not valid;

alter table "public"."cartera_snapshot_diario" validate constraint "cartera_snapshot_diario_cuotas_vencidas_check";

alter table "public"."cartera_snapshot_diario" add constraint "cartera_snapshot_diario_dias_mora_check" CHECK ((dias_mora >= 0)) not valid;

alter table "public"."cartera_snapshot_diario" validate constraint "cartera_snapshot_diario_dias_mora_check";

alter table "public"."cartera_snapshot_diario" add constraint "cartera_snapshot_diario_mora_acumulada_check" CHECK ((mora_acumulada >= (0)::numeric)) not valid;

alter table "public"."cartera_snapshot_diario" validate constraint "cartera_snapshot_diario_mora_acumulada_check";

alter table "public"."cartera_snapshot_diario" add constraint "cartera_snapshot_diario_saldo_capital_check" CHECK ((saldo_capital >= (0)::numeric)) not valid;

alter table "public"."cartera_snapshot_diario" validate constraint "cartera_snapshot_diario_saldo_capital_check";

alter table "public"."cartera_snapshot_diario" add constraint "cartera_snapshot_diario_saldo_vencido_check" CHECK ((saldo_vencido >= (0)::numeric)) not valid;

alter table "public"."cartera_snapshot_diario" validate constraint "cartera_snapshot_diario_saldo_vencido_check";

alter table "public"."cierre_movimientos" add constraint "cierre_movimientos_check" CHECK ((num_nonnulls(pago_id, gasto_id) <= 1)) not valid;

alter table "public"."cierre_movimientos" validate constraint "cierre_movimientos_check";

alter table "public"."cierre_movimientos" add constraint "cierre_movimientos_cierre_id_fkey" FOREIGN KEY (cierre_id) REFERENCES public.cierres_diarios(cierre_id) not valid;

alter table "public"."cierre_movimientos" validate constraint "cierre_movimientos_cierre_id_fkey";

alter table "public"."cierre_movimientos" add constraint "cierre_movimientos_gasto_id_fkey" FOREIGN KEY (gasto_id) REFERENCES public.gastos_gestion(gasto_id) not valid;

alter table "public"."cierre_movimientos" validate constraint "cierre_movimientos_gasto_id_fkey";

alter table "public"."cierre_movimientos" add constraint "cierre_movimientos_monto_check" CHECK ((monto <> (0)::numeric)) not valid;

alter table "public"."cierre_movimientos" validate constraint "cierre_movimientos_monto_check";

alter table "public"."cierre_movimientos" add constraint "cierre_movimientos_pago_id_fkey" FOREIGN KEY (pago_id) REFERENCES public.pagos(pago_id) not valid;

alter table "public"."cierre_movimientos" validate constraint "cierre_movimientos_pago_id_fkey";

alter table "public"."cierres_diarios" add constraint "cierres_diarios_cerrado_por_id_fkey" FOREIGN KEY (cerrado_por_id) REFERENCES public.perfiles(usuario_id) not valid;

alter table "public"."cierres_diarios" validate constraint "cierres_diarios_cerrado_por_id_fkey";

alter table "public"."cierres_diarios" add constraint "cierres_diarios_usuario_id_fkey" FOREIGN KEY (usuario_id) REFERENCES public.perfiles(usuario_id) not valid;

alter table "public"."cierres_diarios" validate constraint "cierres_diarios_usuario_id_fkey";

alter table "public"."cierres_diarios" add constraint "cierres_diarios_zona_id_fkey" FOREIGN KEY (zona_id) REFERENCES public.zonas(zona_id) not valid;

alter table "public"."cierres_diarios" validate constraint "cierres_diarios_zona_id_fkey";

alter table "public"."clientes" add constraint "clientes_codigo_cliente_key" UNIQUE using index "clientes_codigo_cliente_key";

alter table "public"."clientes" add constraint "clientes_tipo_documento_numero_documento_key" UNIQUE using index "clientes_tipo_documento_numero_documento_key";

alter table "public"."clientes" add constraint "clientes_zona_id_fkey" FOREIGN KEY (zona_id) REFERENCES public.zonas(zona_id) not valid;

alter table "public"."clientes" validate constraint "clientes_zona_id_fkey";

alter table "public"."credito_participantes" add constraint "credito_participantes_cliente_id_fkey" FOREIGN KEY (cliente_id) REFERENCES public.clientes(cliente_id) not valid;

alter table "public"."credito_participantes" validate constraint "credito_participantes_cliente_id_fkey";

alter table "public"."credito_participantes" add constraint "credito_participantes_credito_id_cliente_id_key" UNIQUE using index "credito_participantes_credito_id_cliente_id_key";

alter table "public"."credito_participantes" add constraint "credito_participantes_credito_id_fkey" FOREIGN KEY (credito_id) REFERENCES public.creditos(credito_id) ON DELETE CASCADE not valid;

alter table "public"."credito_participantes" validate constraint "credito_participantes_credito_id_fkey";

alter table "public"."credito_participantes" add constraint "credito_participantes_monto_asignado_check" CHECK ((monto_asignado >= (0)::numeric)) not valid;

alter table "public"."credito_participantes" validate constraint "credito_participantes_monto_asignado_check";

alter table "public"."credito_participantes" add constraint "credito_participantes_porcentaje_participacion_check" CHECK (((porcentaje_participacion >= (0)::numeric) AND (porcentaje_participacion <= (100)::numeric))) not valid;

alter table "public"."credito_participantes" validate constraint "credito_participantes_porcentaje_participacion_check";

alter table "public"."creditos" add constraint "creditos_asesor_id_fkey" FOREIGN KEY (asesor_id) REFERENCES public.perfiles(usuario_id) not valid;

alter table "public"."creditos" validate constraint "creditos_asesor_id_fkey";

alter table "public"."creditos" add constraint "creditos_capital_financiado_check" CHECK ((capital_financiado > (0)::numeric)) not valid;

alter table "public"."creditos" validate constraint "creditos_capital_financiado_check";

alter table "public"."creditos" add constraint "creditos_check" CHECK (((cliente_id IS NOT NULL) <> (grupo_id IS NOT NULL))) not valid;

alter table "public"."creditos" validate constraint "creditos_check";

alter table "public"."creditos" add constraint "creditos_check1" CHECK (((credito_origen_id IS NULL) OR (credito_origen_id <> credito_id))) not valid;

alter table "public"."creditos" validate constraint "creditos_check1";

alter table "public"."creditos" add constraint "creditos_check2" CHECK (((fecha_aprobacion IS NULL) OR (fecha_solicitud IS NULL) OR (fecha_aprobacion >= fecha_solicitud))) not valid;

alter table "public"."creditos" validate constraint "creditos_check2";

alter table "public"."creditos" add constraint "creditos_check3" CHECK (((fecha_desembolso IS NULL) OR (fecha_aprobacion IS NULL) OR (fecha_desembolso >= fecha_aprobacion))) not valid;

alter table "public"."creditos" validate constraint "creditos_check3";

alter table "public"."creditos" add constraint "creditos_cliente_id_fkey" FOREIGN KEY (cliente_id) REFERENCES public.clientes(cliente_id) not valid;

alter table "public"."creditos" validate constraint "creditos_cliente_id_fkey";

alter table "public"."creditos" add constraint "creditos_credito_origen_id_fkey" FOREIGN KEY (credito_origen_id) REFERENCES public.creditos(credito_id) not valid;

alter table "public"."creditos" validate constraint "creditos_credito_origen_id_fkey";

alter table "public"."creditos" add constraint "creditos_grupo_id_fkey" FOREIGN KEY (grupo_id) REFERENCES public.grupos(grupo_id) not valid;

alter table "public"."creditos" validate constraint "creditos_grupo_id_fkey";

alter table "public"."creditos" add constraint "creditos_monto_desembolsado_check" CHECK ((monto_desembolsado > (0)::numeric)) not valid;

alter table "public"."creditos" validate constraint "creditos_monto_desembolsado_check";

alter table "public"."creditos" add constraint "creditos_numero_credito_key" UNIQUE using index "creditos_numero_credito_key";

alter table "public"."creditos" add constraint "creditos_numero_cuotas_check" CHECK ((numero_cuotas > 0)) not valid;

alter table "public"."creditos" validate constraint "creditos_numero_cuotas_check";

alter table "public"."creditos" add constraint "creditos_producto_id_fkey" FOREIGN KEY (producto_id) REFERENCES public.productos_credito(producto_id) not valid;

alter table "public"."creditos" validate constraint "creditos_producto_id_fkey";

alter table "public"."creditos" add constraint "creditos_tasa_interes_check" CHECK ((tasa_interes >= (0)::numeric)) not valid;

alter table "public"."creditos" validate constraint "creditos_tasa_interes_check";

alter table "public"."creditos" add constraint "creditos_tasa_mora_check" CHECK (((tasa_mora IS NULL) OR (tasa_mora >= (0)::numeric))) not valid;

alter table "public"."creditos" validate constraint "creditos_tasa_mora_check";

alter table "public"."creditos" add constraint "creditos_zona_id_fkey" FOREIGN KEY (zona_id) REFERENCES public.zonas(zona_id) not valid;

alter table "public"."creditos" validate constraint "creditos_zona_id_fkey";

alter table "public"."cuotas" add constraint "cuotas_ahorro_programado_check" CHECK ((ahorro_programado >= (0)::numeric)) not valid;

alter table "public"."cuotas" validate constraint "cuotas_ahorro_programado_check";

alter table "public"."cuotas" add constraint "cuotas_capital_programado_check" CHECK ((capital_programado >= (0)::numeric)) not valid;

alter table "public"."cuotas" validate constraint "cuotas_capital_programado_check";

alter table "public"."cuotas" add constraint "cuotas_interes_programado_check" CHECK ((interes_programado >= (0)::numeric)) not valid;

alter table "public"."cuotas" validate constraint "cuotas_interes_programado_check";

alter table "public"."cuotas" add constraint "cuotas_iva_programado_check" CHECK ((iva_programado >= (0)::numeric)) not valid;

alter table "public"."cuotas" validate constraint "cuotas_iva_programado_check";

alter table "public"."cuotas" add constraint "cuotas_numero_cuota_check" CHECK ((numero_cuota > 0)) not valid;

alter table "public"."cuotas" validate constraint "cuotas_numero_cuota_check";

alter table "public"."cuotas" add constraint "cuotas_otros_cargos_programados_check" CHECK ((otros_cargos_programados >= (0)::numeric)) not valid;

alter table "public"."cuotas" validate constraint "cuotas_otros_cargos_programados_check";

alter table "public"."cuotas" add constraint "cuotas_plan_pago_id_fkey" FOREIGN KEY (plan_pago_id) REFERENCES public.planes_pago(plan_pago_id) ON DELETE CASCADE not valid;

alter table "public"."cuotas" validate constraint "cuotas_plan_pago_id_fkey";

alter table "public"."cuotas" add constraint "cuotas_plan_pago_id_numero_cuota_key" UNIQUE using index "cuotas_plan_pago_id_numero_cuota_key";

alter table "public"."cuotas" add constraint "cuotas_seguro_programado_check" CHECK ((seguro_programado >= (0)::numeric)) not valid;

alter table "public"."cuotas" validate constraint "cuotas_seguro_programado_check";

alter table "public"."gastos_gestion" add constraint "gastos_gestion_aprobado_por_id_fkey" FOREIGN KEY (aprobado_por_id) REFERENCES public.perfiles(usuario_id) not valid;

alter table "public"."gastos_gestion" validate constraint "gastos_gestion_aprobado_por_id_fkey";

alter table "public"."gastos_gestion" add constraint "gastos_gestion_credito_id_fkey" FOREIGN KEY (credito_id) REFERENCES public.creditos(credito_id) not valid;

alter table "public"."gastos_gestion" validate constraint "gastos_gestion_credito_id_fkey";

alter table "public"."gastos_gestion" add constraint "gastos_gestion_gestion_id_fkey" FOREIGN KEY (gestion_id) REFERENCES public.gestiones_cobranza(gestion_id) not valid;

alter table "public"."gastos_gestion" validate constraint "gastos_gestion_gestion_id_fkey";

alter table "public"."gastos_gestion" add constraint "gastos_gestion_monto_check" CHECK ((monto > (0)::numeric)) not valid;

alter table "public"."gastos_gestion" validate constraint "gastos_gestion_monto_check";

alter table "public"."gastos_gestion" add constraint "gastos_gestion_tipo_gasto_id_fkey" FOREIGN KEY (tipo_gasto_id) REFERENCES public.tipos_gasto_gestion(tipo_gasto_id) not valid;

alter table "public"."gastos_gestion" validate constraint "gastos_gestion_tipo_gasto_id_fkey";

alter table "public"."gastos_gestion" add constraint "gastos_gestion_usuario_id_fkey" FOREIGN KEY (usuario_id) REFERENCES public.perfiles(usuario_id) not valid;

alter table "public"."gastos_gestion" validate constraint "gastos_gestion_usuario_id_fkey";

alter table "public"."gestiones_cobranza" add constraint "gestiones_cobranza_asesor_id_fkey" FOREIGN KEY (asesor_id) REFERENCES public.perfiles(usuario_id) not valid;

alter table "public"."gestiones_cobranza" validate constraint "gestiones_cobranza_asesor_id_fkey";

alter table "public"."gestiones_cobranza" add constraint "gestiones_cobranza_cliente_id_fkey" FOREIGN KEY (cliente_id) REFERENCES public.clientes(cliente_id) not valid;

alter table "public"."gestiones_cobranza" validate constraint "gestiones_cobranza_cliente_id_fkey";

alter table "public"."gestiones_cobranza" add constraint "gestiones_cobranza_credito_id_fkey" FOREIGN KEY (credito_id) REFERENCES public.creditos(credito_id) not valid;

alter table "public"."gestiones_cobranza" validate constraint "gestiones_cobranza_credito_id_fkey";

alter table "public"."gestiones_cobranza" add constraint "gestiones_cobranza_cuota_id_fkey" FOREIGN KEY (cuota_id) REFERENCES public.cuotas(cuota_id) not valid;

alter table "public"."gestiones_cobranza" validate constraint "gestiones_cobranza_cuota_id_fkey";

alter table "public"."gestiones_cobranza" add constraint "gestiones_cobranza_grupo_id_fkey" FOREIGN KEY (grupo_id) REFERENCES public.grupos(grupo_id) not valid;

alter table "public"."gestiones_cobranza" validate constraint "gestiones_cobranza_grupo_id_fkey";

alter table "public"."gestiones_cobranza" add constraint "gestiones_cobranza_latitud_check" CHECK (((latitud IS NULL) OR ((latitud >= ('-90'::integer)::numeric) AND (latitud <= (90)::numeric)))) not valid;

alter table "public"."gestiones_cobranza" validate constraint "gestiones_cobranza_latitud_check";

alter table "public"."gestiones_cobranza" add constraint "gestiones_cobranza_longitud_check" CHECK (((longitud IS NULL) OR ((longitud >= ('-180'::integer)::numeric) AND (longitud <= (180)::numeric)))) not valid;

alter table "public"."gestiones_cobranza" validate constraint "gestiones_cobranza_longitud_check";

alter table "public"."gestiones_cobranza" add constraint "gestiones_cobranza_resultado_id_fkey" FOREIGN KEY (resultado_id) REFERENCES public.resultados_gestion(resultado_id) not valid;

alter table "public"."gestiones_cobranza" validate constraint "gestiones_cobranza_resultado_id_fkey";

alter table "public"."grupo_miembros" add constraint "grupo_miembros_check" CHECK (((fecha_salida IS NULL) OR (fecha_salida >= fecha_ingreso))) not valid;

alter table "public"."grupo_miembros" validate constraint "grupo_miembros_check";

alter table "public"."grupo_miembros" add constraint "grupo_miembros_cliente_id_fkey" FOREIGN KEY (cliente_id) REFERENCES public.clientes(cliente_id) not valid;

alter table "public"."grupo_miembros" validate constraint "grupo_miembros_cliente_id_fkey";

alter table "public"."grupo_miembros" add constraint "grupo_miembros_grupo_id_cliente_id_fecha_ingreso_key" UNIQUE using index "grupo_miembros_grupo_id_cliente_id_fecha_ingreso_key";

alter table "public"."grupo_miembros" add constraint "grupo_miembros_grupo_id_fkey" FOREIGN KEY (grupo_id) REFERENCES public.grupos(grupo_id) not valid;

alter table "public"."grupo_miembros" validate constraint "grupo_miembros_grupo_id_fkey";

alter table "public"."grupos" add constraint "grupos_asesor_actual_id_fkey" FOREIGN KEY (asesor_actual_id) REFERENCES public.perfiles(usuario_id) not valid;

alter table "public"."grupos" validate constraint "grupos_asesor_actual_id_fkey";

alter table "public"."grupos" add constraint "grupos_codigo_grupo_key" UNIQUE using index "grupos_codigo_grupo_key";

alter table "public"."grupos" add constraint "grupos_zona_id_fkey" FOREIGN KEY (zona_id) REFERENCES public.zonas(zona_id) not valid;

alter table "public"."grupos" validate constraint "grupos_zona_id_fkey";

alter table "public"."pago_aplicaciones" add constraint "pago_aplicaciones_ahorro_check" CHECK ((ahorro >= (0)::numeric)) not valid;

alter table "public"."pago_aplicaciones" validate constraint "pago_aplicaciones_ahorro_check";

alter table "public"."pago_aplicaciones" add constraint "pago_aplicaciones_capital_check" CHECK ((capital >= (0)::numeric)) not valid;

alter table "public"."pago_aplicaciones" validate constraint "pago_aplicaciones_capital_check";

alter table "public"."pago_aplicaciones" add constraint "pago_aplicaciones_cuota_id_fkey" FOREIGN KEY (cuota_id) REFERENCES public.cuotas(cuota_id) not valid;

alter table "public"."pago_aplicaciones" validate constraint "pago_aplicaciones_cuota_id_fkey";

alter table "public"."pago_aplicaciones" add constraint "pago_aplicaciones_gastos_cobranza_check" CHECK ((gastos_cobranza >= (0)::numeric)) not valid;

alter table "public"."pago_aplicaciones" validate constraint "pago_aplicaciones_gastos_cobranza_check";

alter table "public"."pago_aplicaciones" add constraint "pago_aplicaciones_interes_check" CHECK ((interes >= (0)::numeric)) not valid;

alter table "public"."pago_aplicaciones" validate constraint "pago_aplicaciones_interes_check";

alter table "public"."pago_aplicaciones" add constraint "pago_aplicaciones_iva_check" CHECK ((iva >= (0)::numeric)) not valid;

alter table "public"."pago_aplicaciones" validate constraint "pago_aplicaciones_iva_check";

alter table "public"."pago_aplicaciones" add constraint "pago_aplicaciones_mora_check" CHECK ((mora >= (0)::numeric)) not valid;

alter table "public"."pago_aplicaciones" validate constraint "pago_aplicaciones_mora_check";

alter table "public"."pago_aplicaciones" add constraint "pago_aplicaciones_otros_check" CHECK ((otros >= (0)::numeric)) not valid;

alter table "public"."pago_aplicaciones" validate constraint "pago_aplicaciones_otros_check";

alter table "public"."pago_aplicaciones" add constraint "pago_aplicaciones_pago_id_cuota_id_key" UNIQUE using index "pago_aplicaciones_pago_id_cuota_id_key";

alter table "public"."pago_aplicaciones" add constraint "pago_aplicaciones_pago_id_fkey" FOREIGN KEY (pago_id) REFERENCES public.pagos(pago_id) not valid;

alter table "public"."pago_aplicaciones" validate constraint "pago_aplicaciones_pago_id_fkey";

alter table "public"."pago_aplicaciones" add constraint "pago_aplicaciones_seguro_check" CHECK ((seguro >= (0)::numeric)) not valid;

alter table "public"."pago_aplicaciones" validate constraint "pago_aplicaciones_seguro_check";

alter table "public"."pagos" add constraint "pagos_check" CHECK ((NOT ((cliente_id IS NOT NULL) AND (grupo_id IS NOT NULL)))) not valid;

alter table "public"."pagos" validate constraint "pagos_check";

alter table "public"."pagos" add constraint "pagos_cliente_id_fkey" FOREIGN KEY (cliente_id) REFERENCES public.clientes(cliente_id) not valid;

alter table "public"."pagos" validate constraint "pagos_cliente_id_fkey";

alter table "public"."pagos" add constraint "pagos_credito_id_fkey" FOREIGN KEY (credito_id) REFERENCES public.creditos(credito_id) not valid;

alter table "public"."pagos" validate constraint "pagos_credito_id_fkey";

alter table "public"."pagos" add constraint "pagos_grupo_id_fkey" FOREIGN KEY (grupo_id) REFERENCES public.grupos(grupo_id) not valid;

alter table "public"."pagos" validate constraint "pagos_grupo_id_fkey";

alter table "public"."pagos" add constraint "pagos_monto_recibido_check" CHECK ((monto_recibido > (0)::numeric)) not valid;

alter table "public"."pagos" validate constraint "pagos_monto_recibido_check";

alter table "public"."pagos" add constraint "pagos_numero_recibo_key" UNIQUE using index "pagos_numero_recibo_key";

alter table "public"."pagos" add constraint "pagos_recibido_por_id_fkey" FOREIGN KEY (recibido_por_id) REFERENCES public.perfiles(usuario_id) not valid;

alter table "public"."pagos" validate constraint "pagos_recibido_por_id_fkey";

alter table "public"."perfiles" add constraint "perfiles_usuario_id_fkey" FOREIGN KEY (usuario_id) REFERENCES auth.users(id) ON DELETE CASCADE not valid;

alter table "public"."perfiles" validate constraint "perfiles_usuario_id_fkey";

alter table "public"."planes_pago" add constraint "planes_pago_credito_id_fkey" FOREIGN KEY (credito_id) REFERENCES public.creditos(credito_id) not valid;

alter table "public"."planes_pago" validate constraint "planes_pago_credito_id_fkey";

alter table "public"."planes_pago" add constraint "planes_pago_credito_id_version_key" UNIQUE using index "planes_pago_credito_id_version_key";

alter table "public"."planes_pago" add constraint "planes_pago_version_check" CHECK ((version > 0)) not valid;

alter table "public"."planes_pago" validate constraint "planes_pago_version_check";

alter table "public"."politicas_mora" add constraint "politicas_mora_check" CHECK (((vigente_hasta IS NULL) OR (vigente_hasta >= vigente_desde))) not valid;

alter table "public"."politicas_mora" validate constraint "politicas_mora_check";

alter table "public"."politicas_mora" add constraint "politicas_mora_check1" CHECK (((monto_maximo IS NULL) OR (monto_minimo IS NULL) OR (monto_maximo >= monto_minimo))) not valid;

alter table "public"."politicas_mora" validate constraint "politicas_mora_check1";

alter table "public"."politicas_mora" add constraint "politicas_mora_dias_gracia_check" CHECK ((dias_gracia >= 0)) not valid;

alter table "public"."politicas_mora" validate constraint "politicas_mora_dias_gracia_check";

alter table "public"."politicas_mora" add constraint "politicas_mora_monto_maximo_check" CHECK (((monto_maximo IS NULL) OR (monto_maximo >= (0)::numeric))) not valid;

alter table "public"."politicas_mora" validate constraint "politicas_mora_monto_maximo_check";

alter table "public"."politicas_mora" add constraint "politicas_mora_monto_minimo_check" CHECK (((monto_minimo IS NULL) OR (monto_minimo >= (0)::numeric))) not valid;

alter table "public"."politicas_mora" validate constraint "politicas_mora_monto_minimo_check";

alter table "public"."politicas_mora" add constraint "politicas_mora_producto_id_fkey" FOREIGN KEY (producto_id) REFERENCES public.productos_credito(producto_id) not valid;

alter table "public"."politicas_mora" validate constraint "politicas_mora_producto_id_fkey";

alter table "public"."politicas_mora" add constraint "politicas_mora_tasa_check" CHECK ((tasa >= (0)::numeric)) not valid;

alter table "public"."politicas_mora" validate constraint "politicas_mora_tasa_check";

alter table "public"."producto_aliases" add constraint "producto_aliases_fuente_alias_key" UNIQUE using index "producto_aliases_fuente_alias_key";

alter table "public"."producto_aliases" add constraint "producto_aliases_producto_id_fkey" FOREIGN KEY (producto_id) REFERENCES public.productos_credito(producto_id) ON DELETE CASCADE not valid;

alter table "public"."producto_aliases" validate constraint "producto_aliases_producto_id_fkey";

alter table "public"."productos_credito" add constraint "productos_credito_codigo_key" UNIQUE using index "productos_credito_codigo_key";

alter table "public"."productos_credito" add constraint "productos_credito_tasa_iva_check" CHECK (((tasa_iva IS NULL) OR ((tasa_iva >= (0)::numeric) AND (tasa_iva <= (1)::numeric)))) not valid;

alter table "public"."productos_credito" validate constraint "productos_credito_tasa_iva_check";

alter table "public"."promesas_pago" add constraint "promesas_pago_credito_id_fkey" FOREIGN KEY (credito_id) REFERENCES public.creditos(credito_id) not valid;

alter table "public"."promesas_pago" validate constraint "promesas_pago_credito_id_fkey";

alter table "public"."promesas_pago" add constraint "promesas_pago_gestion_id_fkey" FOREIGN KEY (gestion_id) REFERENCES public.gestiones_cobranza(gestion_id) not valid;

alter table "public"."promesas_pago" validate constraint "promesas_pago_gestion_id_fkey";

alter table "public"."promesas_pago" add constraint "promesas_pago_monto_prometido_check" CHECK ((monto_prometido > (0)::numeric)) not valid;

alter table "public"."promesas_pago" validate constraint "promesas_pago_monto_prometido_check";

alter table "public"."promesas_pago" add constraint "promesas_pago_pago_id_fkey" FOREIGN KEY (pago_id) REFERENCES public.pagos(pago_id) not valid;

alter table "public"."promesas_pago" validate constraint "promesas_pago_pago_id_fkey";

alter table "public"."resultados_gestion" add constraint "resultados_gestion_codigo_key" UNIQUE using index "resultados_gestion_codigo_key";

alter table "public"."roles" add constraint "roles_codigo_check" CHECK ((codigo = upper(codigo))) not valid;

alter table "public"."roles" validate constraint "roles_codigo_check";

alter table "public"."roles" add constraint "roles_codigo_key" UNIQUE using index "roles_codigo_key";

alter table "public"."stg_programaciones_excel" add constraint "stg_programaciones_excel_credito_id_fkey" FOREIGN KEY (credito_id) REFERENCES public.creditos(credito_id) not valid;

alter table "public"."stg_programaciones_excel" validate constraint "stg_programaciones_excel_credito_id_fkey";

alter table "public"."stg_programaciones_excel" add constraint "stg_programaciones_excel_cuota_id_fkey" FOREIGN KEY (cuota_id) REFERENCES public.cuotas(cuota_id) not valid;

alter table "public"."stg_programaciones_excel" validate constraint "stg_programaciones_excel_cuota_id_fkey";

alter table "public"."stg_programaciones_excel" add constraint "stg_programaciones_excel_lote_id_hoja_numero_fila_key" UNIQUE using index "stg_programaciones_excel_lote_id_hoja_numero_fila_key";

alter table "public"."tipos_gasto_gestion" add constraint "tipos_gasto_gestion_codigo_key" UNIQUE using index "tipos_gasto_gestion_codigo_key";

alter table "public"."usuario_roles" add constraint "usuario_roles_rol_id_fkey" FOREIGN KEY (rol_id) REFERENCES public.roles(rol_id) ON DELETE CASCADE not valid;

alter table "public"."usuario_roles" validate constraint "usuario_roles_rol_id_fkey";

alter table "public"."usuario_roles" add constraint "usuario_roles_usuario_id_fkey" FOREIGN KEY (usuario_id) REFERENCES public.perfiles(usuario_id) ON DELETE CASCADE not valid;

alter table "public"."usuario_roles" validate constraint "usuario_roles_usuario_id_fkey";

alter table "public"."zonas" add constraint "zonas_codigo_key" UNIQUE using index "zonas_codigo_key";

set check_function_bodies = off;

CREATE OR REPLACE FUNCTION public.crear_perfil_nuevo_usuario()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  insert into public.perfiles (usuario_id, nombre_completo)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'nombre_completo', new.email, 'Usuario'))
  on conflict (usuario_id) do nothing;
  return new;
end;
$function$
;

CREATE OR REPLACE FUNCTION public.rls_auto_enable()
 RETURNS event_trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$
DECLARE
  cmd record;
BEGIN
  FOR cmd IN
    SELECT *
    FROM pg_event_trigger_ddl_commands()
    WHERE command_tag IN ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
      AND object_type IN ('table','partitioned table')
  LOOP
     IF cmd.schema_name IS NOT NULL AND cmd.schema_name IN ('public') AND cmd.schema_name NOT IN ('pg_catalog','information_schema') AND cmd.schema_name NOT LIKE 'pg_toast%' AND cmd.schema_name NOT LIKE 'pg_temp%' THEN
      BEGIN
        EXECUTE format('alter table if exists %s enable row level security', cmd.object_identity);
        RAISE LOG 'rls_auto_enable: enabled RLS on %', cmd.object_identity;
      EXCEPTION
        WHEN OTHERS THEN
          RAISE LOG 'rls_auto_enable: failed to enable RLS on %', cmd.object_identity;
      END;
     ELSE
        RAISE LOG 'rls_auto_enable: skip % (either system schema or not in enforced list: %.)', cmd.object_identity, cmd.schema_name;
     END IF;
  END LOOP;
END;
$function$
;

CREATE OR REPLACE FUNCTION public.set_updated_at()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
begin
  new.updated_at = now();
  return new;
end;
$function$
;

CREATE OR REPLACE FUNCTION public.tiene_rol(p_codigos text[])
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select exists (
    select 1
      from public.usuario_roles ur
      join public.roles r on r.rol_id = ur.rol_id
     where ur.usuario_id = auth.uid()
       and r.codigo = any (p_codigos)
  );
$function$
;

create or replace view "public"."v_saldos_cuotas" as  SELECT c.cuota_id,
    pp.credito_id,
    c.numero_cuota,
    c.fecha_vencimiento,
    c.total_programado,
    (COALESCE(sum((((((pa.capital + pa.interes) + pa.iva) + pa.seguro) + pa.ahorro) + pa.otros)) FILTER (WHERE (p.estado = ANY (ARRAY['PENDIENTE'::public.estado_pago, 'APLICADO'::public.estado_pago]))), (0)::numeric))::numeric(14,2) AS total_pagado_cuota,
    (GREATEST((c.total_programado - COALESCE(sum((((((pa.capital + pa.interes) + pa.iva) + pa.seguro) + pa.ahorro) + pa.otros)) FILTER (WHERE (p.estado = ANY (ARRAY['PENDIENTE'::public.estado_pago, 'APLICADO'::public.estado_pago]))), (0)::numeric)), (0)::numeric))::numeric(14,2) AS saldo_cuota,
    GREATEST((CURRENT_DATE - c.fecha_vencimiento), 0) AS dias_vencidos
   FROM (((public.cuotas c
     JOIN public.planes_pago pp ON ((pp.plan_pago_id = c.plan_pago_id)))
     LEFT JOIN public.pago_aplicaciones pa ON ((pa.cuota_id = c.cuota_id)))
     LEFT JOIN public.pagos p ON ((p.pago_id = pa.pago_id)))
  GROUP BY c.cuota_id, pp.credito_id;


CREATE OR REPLACE FUNCTION public.validar_total_aplicado_pago()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare
  v_pago_id uuid := coalesce(new.pago_id, old.pago_id);
  v_total numeric(14,2);
  v_recibido numeric(14,2);
begin
  select coalesce(sum(total_aplicado), 0)
    into v_total
    from public.pago_aplicaciones
   where pago_id = v_pago_id;

  select monto_recibido into v_recibido
    from public.pagos
   where pago_id = v_pago_id;

  if v_total > v_recibido then
    raise exception 'El total aplicado (%) supera el monto recibido (%) del pago %', v_total, v_recibido, v_pago_id;
  end if;
  return null;
end;
$function$
;

grant delete on table "public"."agenda_actividades" to "anon";

grant insert on table "public"."agenda_actividades" to "anon";

grant references on table "public"."agenda_actividades" to "anon";

grant select on table "public"."agenda_actividades" to "anon";

grant trigger on table "public"."agenda_actividades" to "anon";

grant truncate on table "public"."agenda_actividades" to "anon";

grant update on table "public"."agenda_actividades" to "anon";

grant delete on table "public"."agenda_actividades" to "authenticated";

grant insert on table "public"."agenda_actividades" to "authenticated";

grant references on table "public"."agenda_actividades" to "authenticated";

grant select on table "public"."agenda_actividades" to "authenticated";

grant trigger on table "public"."agenda_actividades" to "authenticated";

grant truncate on table "public"."agenda_actividades" to "authenticated";

grant update on table "public"."agenda_actividades" to "authenticated";

grant delete on table "public"."agenda_actividades" to "service_role";

grant insert on table "public"."agenda_actividades" to "service_role";

grant references on table "public"."agenda_actividades" to "service_role";

grant select on table "public"."agenda_actividades" to "service_role";

grant trigger on table "public"."agenda_actividades" to "service_role";

grant truncate on table "public"."agenda_actividades" to "service_role";

grant update on table "public"."agenda_actividades" to "service_role";

grant delete on table "public"."asesor_zonas" to "anon";

grant insert on table "public"."asesor_zonas" to "anon";

grant references on table "public"."asesor_zonas" to "anon";

grant select on table "public"."asesor_zonas" to "anon";

grant trigger on table "public"."asesor_zonas" to "anon";

grant truncate on table "public"."asesor_zonas" to "anon";

grant update on table "public"."asesor_zonas" to "anon";

grant delete on table "public"."asesor_zonas" to "authenticated";

grant insert on table "public"."asesor_zonas" to "authenticated";

grant references on table "public"."asesor_zonas" to "authenticated";

grant select on table "public"."asesor_zonas" to "authenticated";

grant trigger on table "public"."asesor_zonas" to "authenticated";

grant truncate on table "public"."asesor_zonas" to "authenticated";

grant update on table "public"."asesor_zonas" to "authenticated";

grant delete on table "public"."asesor_zonas" to "service_role";

grant insert on table "public"."asesor_zonas" to "service_role";

grant references on table "public"."asesor_zonas" to "service_role";

grant select on table "public"."asesor_zonas" to "service_role";

grant trigger on table "public"."asesor_zonas" to "service_role";

grant truncate on table "public"."asesor_zonas" to "service_role";

grant update on table "public"."asesor_zonas" to "service_role";

grant delete on table "public"."cargos_mora" to "anon";

grant insert on table "public"."cargos_mora" to "anon";

grant references on table "public"."cargos_mora" to "anon";

grant select on table "public"."cargos_mora" to "anon";

grant trigger on table "public"."cargos_mora" to "anon";

grant truncate on table "public"."cargos_mora" to "anon";

grant update on table "public"."cargos_mora" to "anon";

grant delete on table "public"."cargos_mora" to "authenticated";

grant insert on table "public"."cargos_mora" to "authenticated";

grant references on table "public"."cargos_mora" to "authenticated";

grant select on table "public"."cargos_mora" to "authenticated";

grant trigger on table "public"."cargos_mora" to "authenticated";

grant truncate on table "public"."cargos_mora" to "authenticated";

grant update on table "public"."cargos_mora" to "authenticated";

grant delete on table "public"."cargos_mora" to "service_role";

grant insert on table "public"."cargos_mora" to "service_role";

grant references on table "public"."cargos_mora" to "service_role";

grant select on table "public"."cargos_mora" to "service_role";

grant trigger on table "public"."cargos_mora" to "service_role";

grant truncate on table "public"."cargos_mora" to "service_role";

grant update on table "public"."cargos_mora" to "service_role";

grant delete on table "public"."cartera_snapshot_diario" to "anon";

grant insert on table "public"."cartera_snapshot_diario" to "anon";

grant references on table "public"."cartera_snapshot_diario" to "anon";

grant select on table "public"."cartera_snapshot_diario" to "anon";

grant trigger on table "public"."cartera_snapshot_diario" to "anon";

grant truncate on table "public"."cartera_snapshot_diario" to "anon";

grant update on table "public"."cartera_snapshot_diario" to "anon";

grant delete on table "public"."cartera_snapshot_diario" to "authenticated";

grant insert on table "public"."cartera_snapshot_diario" to "authenticated";

grant references on table "public"."cartera_snapshot_diario" to "authenticated";

grant select on table "public"."cartera_snapshot_diario" to "authenticated";

grant trigger on table "public"."cartera_snapshot_diario" to "authenticated";

grant truncate on table "public"."cartera_snapshot_diario" to "authenticated";

grant update on table "public"."cartera_snapshot_diario" to "authenticated";

grant delete on table "public"."cartera_snapshot_diario" to "service_role";

grant insert on table "public"."cartera_snapshot_diario" to "service_role";

grant references on table "public"."cartera_snapshot_diario" to "service_role";

grant select on table "public"."cartera_snapshot_diario" to "service_role";

grant trigger on table "public"."cartera_snapshot_diario" to "service_role";

grant truncate on table "public"."cartera_snapshot_diario" to "service_role";

grant update on table "public"."cartera_snapshot_diario" to "service_role";

grant delete on table "public"."cierre_movimientos" to "anon";

grant insert on table "public"."cierre_movimientos" to "anon";

grant references on table "public"."cierre_movimientos" to "anon";

grant select on table "public"."cierre_movimientos" to "anon";

grant trigger on table "public"."cierre_movimientos" to "anon";

grant truncate on table "public"."cierre_movimientos" to "anon";

grant update on table "public"."cierre_movimientos" to "anon";

grant delete on table "public"."cierre_movimientos" to "authenticated";

grant insert on table "public"."cierre_movimientos" to "authenticated";

grant references on table "public"."cierre_movimientos" to "authenticated";

grant select on table "public"."cierre_movimientos" to "authenticated";

grant trigger on table "public"."cierre_movimientos" to "authenticated";

grant truncate on table "public"."cierre_movimientos" to "authenticated";

grant update on table "public"."cierre_movimientos" to "authenticated";

grant delete on table "public"."cierre_movimientos" to "service_role";

grant insert on table "public"."cierre_movimientos" to "service_role";

grant references on table "public"."cierre_movimientos" to "service_role";

grant select on table "public"."cierre_movimientos" to "service_role";

grant trigger on table "public"."cierre_movimientos" to "service_role";

grant truncate on table "public"."cierre_movimientos" to "service_role";

grant update on table "public"."cierre_movimientos" to "service_role";

grant delete on table "public"."cierres_diarios" to "anon";

grant insert on table "public"."cierres_diarios" to "anon";

grant references on table "public"."cierres_diarios" to "anon";

grant select on table "public"."cierres_diarios" to "anon";

grant trigger on table "public"."cierres_diarios" to "anon";

grant truncate on table "public"."cierres_diarios" to "anon";

grant update on table "public"."cierres_diarios" to "anon";

grant delete on table "public"."cierres_diarios" to "authenticated";

grant insert on table "public"."cierres_diarios" to "authenticated";

grant references on table "public"."cierres_diarios" to "authenticated";

grant select on table "public"."cierres_diarios" to "authenticated";

grant trigger on table "public"."cierres_diarios" to "authenticated";

grant truncate on table "public"."cierres_diarios" to "authenticated";

grant update on table "public"."cierres_diarios" to "authenticated";

grant delete on table "public"."cierres_diarios" to "service_role";

grant insert on table "public"."cierres_diarios" to "service_role";

grant references on table "public"."cierres_diarios" to "service_role";

grant select on table "public"."cierres_diarios" to "service_role";

grant trigger on table "public"."cierres_diarios" to "service_role";

grant truncate on table "public"."cierres_diarios" to "service_role";

grant update on table "public"."cierres_diarios" to "service_role";

grant delete on table "public"."clientes" to "anon";

grant insert on table "public"."clientes" to "anon";

grant references on table "public"."clientes" to "anon";

grant select on table "public"."clientes" to "anon";

grant trigger on table "public"."clientes" to "anon";

grant truncate on table "public"."clientes" to "anon";

grant update on table "public"."clientes" to "anon";

grant delete on table "public"."clientes" to "authenticated";

grant insert on table "public"."clientes" to "authenticated";

grant references on table "public"."clientes" to "authenticated";

grant select on table "public"."clientes" to "authenticated";

grant trigger on table "public"."clientes" to "authenticated";

grant truncate on table "public"."clientes" to "authenticated";

grant update on table "public"."clientes" to "authenticated";

grant delete on table "public"."clientes" to "service_role";

grant insert on table "public"."clientes" to "service_role";

grant references on table "public"."clientes" to "service_role";

grant select on table "public"."clientes" to "service_role";

grant trigger on table "public"."clientes" to "service_role";

grant truncate on table "public"."clientes" to "service_role";

grant update on table "public"."clientes" to "service_role";

grant delete on table "public"."credito_participantes" to "anon";

grant insert on table "public"."credito_participantes" to "anon";

grant references on table "public"."credito_participantes" to "anon";

grant select on table "public"."credito_participantes" to "anon";

grant trigger on table "public"."credito_participantes" to "anon";

grant truncate on table "public"."credito_participantes" to "anon";

grant update on table "public"."credito_participantes" to "anon";

grant delete on table "public"."credito_participantes" to "authenticated";

grant insert on table "public"."credito_participantes" to "authenticated";

grant references on table "public"."credito_participantes" to "authenticated";

grant select on table "public"."credito_participantes" to "authenticated";

grant trigger on table "public"."credito_participantes" to "authenticated";

grant truncate on table "public"."credito_participantes" to "authenticated";

grant update on table "public"."credito_participantes" to "authenticated";

grant delete on table "public"."credito_participantes" to "service_role";

grant insert on table "public"."credito_participantes" to "service_role";

grant references on table "public"."credito_participantes" to "service_role";

grant select on table "public"."credito_participantes" to "service_role";

grant trigger on table "public"."credito_participantes" to "service_role";

grant truncate on table "public"."credito_participantes" to "service_role";

grant update on table "public"."credito_participantes" to "service_role";

grant delete on table "public"."creditos" to "anon";

grant insert on table "public"."creditos" to "anon";

grant references on table "public"."creditos" to "anon";

grant select on table "public"."creditos" to "anon";

grant trigger on table "public"."creditos" to "anon";

grant truncate on table "public"."creditos" to "anon";

grant update on table "public"."creditos" to "anon";

grant delete on table "public"."creditos" to "authenticated";

grant insert on table "public"."creditos" to "authenticated";

grant references on table "public"."creditos" to "authenticated";

grant select on table "public"."creditos" to "authenticated";

grant trigger on table "public"."creditos" to "authenticated";

grant truncate on table "public"."creditos" to "authenticated";

grant update on table "public"."creditos" to "authenticated";

grant delete on table "public"."creditos" to "service_role";

grant insert on table "public"."creditos" to "service_role";

grant references on table "public"."creditos" to "service_role";

grant select on table "public"."creditos" to "service_role";

grant trigger on table "public"."creditos" to "service_role";

grant truncate on table "public"."creditos" to "service_role";

grant update on table "public"."creditos" to "service_role";

grant delete on table "public"."cuotas" to "anon";

grant insert on table "public"."cuotas" to "anon";

grant references on table "public"."cuotas" to "anon";

grant select on table "public"."cuotas" to "anon";

grant trigger on table "public"."cuotas" to "anon";

grant truncate on table "public"."cuotas" to "anon";

grant update on table "public"."cuotas" to "anon";

grant delete on table "public"."cuotas" to "authenticated";

grant insert on table "public"."cuotas" to "authenticated";

grant references on table "public"."cuotas" to "authenticated";

grant select on table "public"."cuotas" to "authenticated";

grant trigger on table "public"."cuotas" to "authenticated";

grant truncate on table "public"."cuotas" to "authenticated";

grant update on table "public"."cuotas" to "authenticated";

grant delete on table "public"."cuotas" to "service_role";

grant insert on table "public"."cuotas" to "service_role";

grant references on table "public"."cuotas" to "service_role";

grant select on table "public"."cuotas" to "service_role";

grant trigger on table "public"."cuotas" to "service_role";

grant truncate on table "public"."cuotas" to "service_role";

grant update on table "public"."cuotas" to "service_role";

grant delete on table "public"."gastos_gestion" to "anon";

grant insert on table "public"."gastos_gestion" to "anon";

grant references on table "public"."gastos_gestion" to "anon";

grant select on table "public"."gastos_gestion" to "anon";

grant trigger on table "public"."gastos_gestion" to "anon";

grant truncate on table "public"."gastos_gestion" to "anon";

grant update on table "public"."gastos_gestion" to "anon";

grant delete on table "public"."gastos_gestion" to "authenticated";

grant insert on table "public"."gastos_gestion" to "authenticated";

grant references on table "public"."gastos_gestion" to "authenticated";

grant select on table "public"."gastos_gestion" to "authenticated";

grant trigger on table "public"."gastos_gestion" to "authenticated";

grant truncate on table "public"."gastos_gestion" to "authenticated";

grant update on table "public"."gastos_gestion" to "authenticated";

grant delete on table "public"."gastos_gestion" to "service_role";

grant insert on table "public"."gastos_gestion" to "service_role";

grant references on table "public"."gastos_gestion" to "service_role";

grant select on table "public"."gastos_gestion" to "service_role";

grant trigger on table "public"."gastos_gestion" to "service_role";

grant truncate on table "public"."gastos_gestion" to "service_role";

grant update on table "public"."gastos_gestion" to "service_role";

grant delete on table "public"."gestiones_cobranza" to "anon";

grant insert on table "public"."gestiones_cobranza" to "anon";

grant references on table "public"."gestiones_cobranza" to "anon";

grant select on table "public"."gestiones_cobranza" to "anon";

grant trigger on table "public"."gestiones_cobranza" to "anon";

grant truncate on table "public"."gestiones_cobranza" to "anon";

grant update on table "public"."gestiones_cobranza" to "anon";

grant delete on table "public"."gestiones_cobranza" to "authenticated";

grant insert on table "public"."gestiones_cobranza" to "authenticated";

grant references on table "public"."gestiones_cobranza" to "authenticated";

grant select on table "public"."gestiones_cobranza" to "authenticated";

grant trigger on table "public"."gestiones_cobranza" to "authenticated";

grant truncate on table "public"."gestiones_cobranza" to "authenticated";

grant update on table "public"."gestiones_cobranza" to "authenticated";

grant delete on table "public"."gestiones_cobranza" to "service_role";

grant insert on table "public"."gestiones_cobranza" to "service_role";

grant references on table "public"."gestiones_cobranza" to "service_role";

grant select on table "public"."gestiones_cobranza" to "service_role";

grant trigger on table "public"."gestiones_cobranza" to "service_role";

grant truncate on table "public"."gestiones_cobranza" to "service_role";

grant update on table "public"."gestiones_cobranza" to "service_role";

grant delete on table "public"."grupo_miembros" to "anon";

grant insert on table "public"."grupo_miembros" to "anon";

grant references on table "public"."grupo_miembros" to "anon";

grant select on table "public"."grupo_miembros" to "anon";

grant trigger on table "public"."grupo_miembros" to "anon";

grant truncate on table "public"."grupo_miembros" to "anon";

grant update on table "public"."grupo_miembros" to "anon";

grant delete on table "public"."grupo_miembros" to "authenticated";

grant insert on table "public"."grupo_miembros" to "authenticated";

grant references on table "public"."grupo_miembros" to "authenticated";

grant select on table "public"."grupo_miembros" to "authenticated";

grant trigger on table "public"."grupo_miembros" to "authenticated";

grant truncate on table "public"."grupo_miembros" to "authenticated";

grant update on table "public"."grupo_miembros" to "authenticated";

grant delete on table "public"."grupo_miembros" to "service_role";

grant insert on table "public"."grupo_miembros" to "service_role";

grant references on table "public"."grupo_miembros" to "service_role";

grant select on table "public"."grupo_miembros" to "service_role";

grant trigger on table "public"."grupo_miembros" to "service_role";

grant truncate on table "public"."grupo_miembros" to "service_role";

grant update on table "public"."grupo_miembros" to "service_role";

grant delete on table "public"."grupos" to "anon";

grant insert on table "public"."grupos" to "anon";

grant references on table "public"."grupos" to "anon";

grant select on table "public"."grupos" to "anon";

grant trigger on table "public"."grupos" to "anon";

grant truncate on table "public"."grupos" to "anon";

grant update on table "public"."grupos" to "anon";

grant delete on table "public"."grupos" to "authenticated";

grant insert on table "public"."grupos" to "authenticated";

grant references on table "public"."grupos" to "authenticated";

grant select on table "public"."grupos" to "authenticated";

grant trigger on table "public"."grupos" to "authenticated";

grant truncate on table "public"."grupos" to "authenticated";

grant update on table "public"."grupos" to "authenticated";

grant delete on table "public"."grupos" to "service_role";

grant insert on table "public"."grupos" to "service_role";

grant references on table "public"."grupos" to "service_role";

grant select on table "public"."grupos" to "service_role";

grant trigger on table "public"."grupos" to "service_role";

grant truncate on table "public"."grupos" to "service_role";

grant update on table "public"."grupos" to "service_role";

grant delete on table "public"."pago_aplicaciones" to "anon";

grant insert on table "public"."pago_aplicaciones" to "anon";

grant references on table "public"."pago_aplicaciones" to "anon";

grant select on table "public"."pago_aplicaciones" to "anon";

grant trigger on table "public"."pago_aplicaciones" to "anon";

grant truncate on table "public"."pago_aplicaciones" to "anon";

grant update on table "public"."pago_aplicaciones" to "anon";

grant delete on table "public"."pago_aplicaciones" to "authenticated";

grant insert on table "public"."pago_aplicaciones" to "authenticated";

grant references on table "public"."pago_aplicaciones" to "authenticated";

grant select on table "public"."pago_aplicaciones" to "authenticated";

grant trigger on table "public"."pago_aplicaciones" to "authenticated";

grant truncate on table "public"."pago_aplicaciones" to "authenticated";

grant update on table "public"."pago_aplicaciones" to "authenticated";

grant delete on table "public"."pago_aplicaciones" to "service_role";

grant insert on table "public"."pago_aplicaciones" to "service_role";

grant references on table "public"."pago_aplicaciones" to "service_role";

grant select on table "public"."pago_aplicaciones" to "service_role";

grant trigger on table "public"."pago_aplicaciones" to "service_role";

grant truncate on table "public"."pago_aplicaciones" to "service_role";

grant update on table "public"."pago_aplicaciones" to "service_role";

grant delete on table "public"."pagos" to "anon";

grant insert on table "public"."pagos" to "anon";

grant references on table "public"."pagos" to "anon";

grant select on table "public"."pagos" to "anon";

grant trigger on table "public"."pagos" to "anon";

grant truncate on table "public"."pagos" to "anon";

grant update on table "public"."pagos" to "anon";

grant delete on table "public"."pagos" to "authenticated";

grant insert on table "public"."pagos" to "authenticated";

grant references on table "public"."pagos" to "authenticated";

grant select on table "public"."pagos" to "authenticated";

grant trigger on table "public"."pagos" to "authenticated";

grant truncate on table "public"."pagos" to "authenticated";

grant update on table "public"."pagos" to "authenticated";

grant delete on table "public"."pagos" to "service_role";

grant insert on table "public"."pagos" to "service_role";

grant references on table "public"."pagos" to "service_role";

grant select on table "public"."pagos" to "service_role";

grant trigger on table "public"."pagos" to "service_role";

grant truncate on table "public"."pagos" to "service_role";

grant update on table "public"."pagos" to "service_role";

grant delete on table "public"."perfiles" to "anon";

grant insert on table "public"."perfiles" to "anon";

grant references on table "public"."perfiles" to "anon";

grant select on table "public"."perfiles" to "anon";

grant trigger on table "public"."perfiles" to "anon";

grant truncate on table "public"."perfiles" to "anon";

grant update on table "public"."perfiles" to "anon";

grant delete on table "public"."perfiles" to "authenticated";

grant insert on table "public"."perfiles" to "authenticated";

grant references on table "public"."perfiles" to "authenticated";

grant select on table "public"."perfiles" to "authenticated";

grant trigger on table "public"."perfiles" to "authenticated";

grant truncate on table "public"."perfiles" to "authenticated";

grant update on table "public"."perfiles" to "authenticated";

grant delete on table "public"."perfiles" to "service_role";

grant insert on table "public"."perfiles" to "service_role";

grant references on table "public"."perfiles" to "service_role";

grant select on table "public"."perfiles" to "service_role";

grant trigger on table "public"."perfiles" to "service_role";

grant truncate on table "public"."perfiles" to "service_role";

grant update on table "public"."perfiles" to "service_role";

grant delete on table "public"."planes_pago" to "anon";

grant insert on table "public"."planes_pago" to "anon";

grant references on table "public"."planes_pago" to "anon";

grant select on table "public"."planes_pago" to "anon";

grant trigger on table "public"."planes_pago" to "anon";

grant truncate on table "public"."planes_pago" to "anon";

grant update on table "public"."planes_pago" to "anon";

grant delete on table "public"."planes_pago" to "authenticated";

grant insert on table "public"."planes_pago" to "authenticated";

grant references on table "public"."planes_pago" to "authenticated";

grant select on table "public"."planes_pago" to "authenticated";

grant trigger on table "public"."planes_pago" to "authenticated";

grant truncate on table "public"."planes_pago" to "authenticated";

grant update on table "public"."planes_pago" to "authenticated";

grant delete on table "public"."planes_pago" to "service_role";

grant insert on table "public"."planes_pago" to "service_role";

grant references on table "public"."planes_pago" to "service_role";

grant select on table "public"."planes_pago" to "service_role";

grant trigger on table "public"."planes_pago" to "service_role";

grant truncate on table "public"."planes_pago" to "service_role";

grant update on table "public"."planes_pago" to "service_role";

grant delete on table "public"."politicas_mora" to "anon";

grant insert on table "public"."politicas_mora" to "anon";

grant references on table "public"."politicas_mora" to "anon";

grant select on table "public"."politicas_mora" to "anon";

grant trigger on table "public"."politicas_mora" to "anon";

grant truncate on table "public"."politicas_mora" to "anon";

grant update on table "public"."politicas_mora" to "anon";

grant delete on table "public"."politicas_mora" to "authenticated";

grant insert on table "public"."politicas_mora" to "authenticated";

grant references on table "public"."politicas_mora" to "authenticated";

grant select on table "public"."politicas_mora" to "authenticated";

grant trigger on table "public"."politicas_mora" to "authenticated";

grant truncate on table "public"."politicas_mora" to "authenticated";

grant update on table "public"."politicas_mora" to "authenticated";

grant delete on table "public"."politicas_mora" to "service_role";

grant insert on table "public"."politicas_mora" to "service_role";

grant references on table "public"."politicas_mora" to "service_role";

grant select on table "public"."politicas_mora" to "service_role";

grant trigger on table "public"."politicas_mora" to "service_role";

grant truncate on table "public"."politicas_mora" to "service_role";

grant update on table "public"."politicas_mora" to "service_role";

grant delete on table "public"."producto_aliases" to "anon";

grant insert on table "public"."producto_aliases" to "anon";

grant references on table "public"."producto_aliases" to "anon";

grant select on table "public"."producto_aliases" to "anon";

grant trigger on table "public"."producto_aliases" to "anon";

grant truncate on table "public"."producto_aliases" to "anon";

grant update on table "public"."producto_aliases" to "anon";

grant delete on table "public"."producto_aliases" to "authenticated";

grant insert on table "public"."producto_aliases" to "authenticated";

grant references on table "public"."producto_aliases" to "authenticated";

grant select on table "public"."producto_aliases" to "authenticated";

grant trigger on table "public"."producto_aliases" to "authenticated";

grant truncate on table "public"."producto_aliases" to "authenticated";

grant update on table "public"."producto_aliases" to "authenticated";

grant delete on table "public"."producto_aliases" to "service_role";

grant insert on table "public"."producto_aliases" to "service_role";

grant references on table "public"."producto_aliases" to "service_role";

grant select on table "public"."producto_aliases" to "service_role";

grant trigger on table "public"."producto_aliases" to "service_role";

grant truncate on table "public"."producto_aliases" to "service_role";

grant update on table "public"."producto_aliases" to "service_role";

grant delete on table "public"."productos_credito" to "anon";

grant insert on table "public"."productos_credito" to "anon";

grant references on table "public"."productos_credito" to "anon";

grant select on table "public"."productos_credito" to "anon";

grant trigger on table "public"."productos_credito" to "anon";

grant truncate on table "public"."productos_credito" to "anon";

grant update on table "public"."productos_credito" to "anon";

grant delete on table "public"."productos_credito" to "authenticated";

grant insert on table "public"."productos_credito" to "authenticated";

grant references on table "public"."productos_credito" to "authenticated";

grant select on table "public"."productos_credito" to "authenticated";

grant trigger on table "public"."productos_credito" to "authenticated";

grant truncate on table "public"."productos_credito" to "authenticated";

grant update on table "public"."productos_credito" to "authenticated";

grant delete on table "public"."productos_credito" to "service_role";

grant insert on table "public"."productos_credito" to "service_role";

grant references on table "public"."productos_credito" to "service_role";

grant select on table "public"."productos_credito" to "service_role";

grant trigger on table "public"."productos_credito" to "service_role";

grant truncate on table "public"."productos_credito" to "service_role";

grant update on table "public"."productos_credito" to "service_role";

grant delete on table "public"."promesas_pago" to "anon";

grant insert on table "public"."promesas_pago" to "anon";

grant references on table "public"."promesas_pago" to "anon";

grant select on table "public"."promesas_pago" to "anon";

grant trigger on table "public"."promesas_pago" to "anon";

grant truncate on table "public"."promesas_pago" to "anon";

grant update on table "public"."promesas_pago" to "anon";

grant delete on table "public"."promesas_pago" to "authenticated";

grant insert on table "public"."promesas_pago" to "authenticated";

grant references on table "public"."promesas_pago" to "authenticated";

grant select on table "public"."promesas_pago" to "authenticated";

grant trigger on table "public"."promesas_pago" to "authenticated";

grant truncate on table "public"."promesas_pago" to "authenticated";

grant update on table "public"."promesas_pago" to "authenticated";

grant delete on table "public"."promesas_pago" to "service_role";

grant insert on table "public"."promesas_pago" to "service_role";

grant references on table "public"."promesas_pago" to "service_role";

grant select on table "public"."promesas_pago" to "service_role";

grant trigger on table "public"."promesas_pago" to "service_role";

grant truncate on table "public"."promesas_pago" to "service_role";

grant update on table "public"."promesas_pago" to "service_role";

grant delete on table "public"."resultados_gestion" to "anon";

grant insert on table "public"."resultados_gestion" to "anon";

grant references on table "public"."resultados_gestion" to "anon";

grant select on table "public"."resultados_gestion" to "anon";

grant trigger on table "public"."resultados_gestion" to "anon";

grant truncate on table "public"."resultados_gestion" to "anon";

grant update on table "public"."resultados_gestion" to "anon";

grant delete on table "public"."resultados_gestion" to "authenticated";

grant insert on table "public"."resultados_gestion" to "authenticated";

grant references on table "public"."resultados_gestion" to "authenticated";

grant select on table "public"."resultados_gestion" to "authenticated";

grant trigger on table "public"."resultados_gestion" to "authenticated";

grant truncate on table "public"."resultados_gestion" to "authenticated";

grant update on table "public"."resultados_gestion" to "authenticated";

grant delete on table "public"."resultados_gestion" to "service_role";

grant insert on table "public"."resultados_gestion" to "service_role";

grant references on table "public"."resultados_gestion" to "service_role";

grant select on table "public"."resultados_gestion" to "service_role";

grant trigger on table "public"."resultados_gestion" to "service_role";

grant truncate on table "public"."resultados_gestion" to "service_role";

grant update on table "public"."resultados_gestion" to "service_role";

grant delete on table "public"."roles" to "anon";

grant insert on table "public"."roles" to "anon";

grant references on table "public"."roles" to "anon";

grant select on table "public"."roles" to "anon";

grant trigger on table "public"."roles" to "anon";

grant truncate on table "public"."roles" to "anon";

grant update on table "public"."roles" to "anon";

grant delete on table "public"."roles" to "authenticated";

grant insert on table "public"."roles" to "authenticated";

grant references on table "public"."roles" to "authenticated";

grant select on table "public"."roles" to "authenticated";

grant trigger on table "public"."roles" to "authenticated";

grant truncate on table "public"."roles" to "authenticated";

grant update on table "public"."roles" to "authenticated";

grant delete on table "public"."roles" to "service_role";

grant insert on table "public"."roles" to "service_role";

grant references on table "public"."roles" to "service_role";

grant select on table "public"."roles" to "service_role";

grant trigger on table "public"."roles" to "service_role";

grant truncate on table "public"."roles" to "service_role";

grant update on table "public"."roles" to "service_role";

grant delete on table "public"."stg_programaciones_excel" to "anon";

grant insert on table "public"."stg_programaciones_excel" to "anon";

grant references on table "public"."stg_programaciones_excel" to "anon";

grant select on table "public"."stg_programaciones_excel" to "anon";

grant trigger on table "public"."stg_programaciones_excel" to "anon";

grant truncate on table "public"."stg_programaciones_excel" to "anon";

grant update on table "public"."stg_programaciones_excel" to "anon";

grant delete on table "public"."stg_programaciones_excel" to "authenticated";

grant insert on table "public"."stg_programaciones_excel" to "authenticated";

grant references on table "public"."stg_programaciones_excel" to "authenticated";

grant select on table "public"."stg_programaciones_excel" to "authenticated";

grant trigger on table "public"."stg_programaciones_excel" to "authenticated";

grant truncate on table "public"."stg_programaciones_excel" to "authenticated";

grant update on table "public"."stg_programaciones_excel" to "authenticated";

grant delete on table "public"."stg_programaciones_excel" to "service_role";

grant insert on table "public"."stg_programaciones_excel" to "service_role";

grant references on table "public"."stg_programaciones_excel" to "service_role";

grant select on table "public"."stg_programaciones_excel" to "service_role";

grant trigger on table "public"."stg_programaciones_excel" to "service_role";

grant truncate on table "public"."stg_programaciones_excel" to "service_role";

grant update on table "public"."stg_programaciones_excel" to "service_role";

grant delete on table "public"."tipos_gasto_gestion" to "anon";

grant insert on table "public"."tipos_gasto_gestion" to "anon";

grant references on table "public"."tipos_gasto_gestion" to "anon";

grant select on table "public"."tipos_gasto_gestion" to "anon";

grant trigger on table "public"."tipos_gasto_gestion" to "anon";

grant truncate on table "public"."tipos_gasto_gestion" to "anon";

grant update on table "public"."tipos_gasto_gestion" to "anon";

grant delete on table "public"."tipos_gasto_gestion" to "authenticated";

grant insert on table "public"."tipos_gasto_gestion" to "authenticated";

grant references on table "public"."tipos_gasto_gestion" to "authenticated";

grant select on table "public"."tipos_gasto_gestion" to "authenticated";

grant trigger on table "public"."tipos_gasto_gestion" to "authenticated";

grant truncate on table "public"."tipos_gasto_gestion" to "authenticated";

grant update on table "public"."tipos_gasto_gestion" to "authenticated";

grant delete on table "public"."tipos_gasto_gestion" to "service_role";

grant insert on table "public"."tipos_gasto_gestion" to "service_role";

grant references on table "public"."tipos_gasto_gestion" to "service_role";

grant select on table "public"."tipos_gasto_gestion" to "service_role";

grant trigger on table "public"."tipos_gasto_gestion" to "service_role";

grant truncate on table "public"."tipos_gasto_gestion" to "service_role";

grant update on table "public"."tipos_gasto_gestion" to "service_role";

grant delete on table "public"."usuario_roles" to "anon";

grant insert on table "public"."usuario_roles" to "anon";

grant references on table "public"."usuario_roles" to "anon";

grant select on table "public"."usuario_roles" to "anon";

grant trigger on table "public"."usuario_roles" to "anon";

grant truncate on table "public"."usuario_roles" to "anon";

grant update on table "public"."usuario_roles" to "anon";

grant delete on table "public"."usuario_roles" to "authenticated";

grant insert on table "public"."usuario_roles" to "authenticated";

grant references on table "public"."usuario_roles" to "authenticated";

grant select on table "public"."usuario_roles" to "authenticated";

grant trigger on table "public"."usuario_roles" to "authenticated";

grant truncate on table "public"."usuario_roles" to "authenticated";

grant update on table "public"."usuario_roles" to "authenticated";

grant delete on table "public"."usuario_roles" to "service_role";

grant insert on table "public"."usuario_roles" to "service_role";

grant references on table "public"."usuario_roles" to "service_role";

grant select on table "public"."usuario_roles" to "service_role";

grant trigger on table "public"."usuario_roles" to "service_role";

grant truncate on table "public"."usuario_roles" to "service_role";

grant update on table "public"."usuario_roles" to "service_role";

grant delete on table "public"."zonas" to "anon";

grant insert on table "public"."zonas" to "anon";

grant references on table "public"."zonas" to "anon";

grant select on table "public"."zonas" to "anon";

grant trigger on table "public"."zonas" to "anon";

grant truncate on table "public"."zonas" to "anon";

grant update on table "public"."zonas" to "anon";

grant delete on table "public"."zonas" to "authenticated";

grant insert on table "public"."zonas" to "authenticated";

grant references on table "public"."zonas" to "authenticated";

grant select on table "public"."zonas" to "authenticated";

grant trigger on table "public"."zonas" to "authenticated";

grant truncate on table "public"."zonas" to "authenticated";

grant update on table "public"."zonas" to "authenticated";

grant delete on table "public"."zonas" to "service_role";

grant insert on table "public"."zonas" to "service_role";

grant references on table "public"."zonas" to "service_role";

grant select on table "public"."zonas" to "service_role";

grant trigger on table "public"."zonas" to "service_role";

grant truncate on table "public"."zonas" to "service_role";

grant update on table "public"."zonas" to "service_role";


  create policy "lectura_autenticados_agenda_actividades"
  on "public"."agenda_actividades"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_agenda_actividades"
  on "public"."agenda_actividades"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "admin_escritura_asesor_zonas"
  on "public"."asesor_zonas"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]));



  create policy "lectura_autenticados_asesor_zonas"
  on "public"."asesor_zonas"
  as permissive
  for select
  to authenticated
using (true);



  create policy "lectura_autenticados_cargos_mora"
  on "public"."cargos_mora"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_cargos_mora"
  on "public"."cargos_mora"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "lectura_autenticados_cartera_snapshot_diario"
  on "public"."cartera_snapshot_diario"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_cartera_snapshot_diario"
  on "public"."cartera_snapshot_diario"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "lectura_autenticados_cierre_movimientos"
  on "public"."cierre_movimientos"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_cierre_movimientos"
  on "public"."cierre_movimientos"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "lectura_autenticados_cierres_diarios"
  on "public"."cierres_diarios"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_cierres_diarios"
  on "public"."cierres_diarios"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "lectura_autenticados_clientes"
  on "public"."clientes"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_clientes"
  on "public"."clientes"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "lectura_autenticados_credito_participantes"
  on "public"."credito_participantes"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_credito_participantes"
  on "public"."credito_participantes"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "lectura_autenticados_creditos"
  on "public"."creditos"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_creditos"
  on "public"."creditos"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "lectura_autenticados_cuotas"
  on "public"."cuotas"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_cuotas"
  on "public"."cuotas"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "lectura_autenticados_gastos_gestion"
  on "public"."gastos_gestion"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_gastos_gestion"
  on "public"."gastos_gestion"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "lectura_autenticados_gestiones_cobranza"
  on "public"."gestiones_cobranza"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_gestiones_cobranza"
  on "public"."gestiones_cobranza"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "lectura_autenticados_grupo_miembros"
  on "public"."grupo_miembros"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_grupo_miembros"
  on "public"."grupo_miembros"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "lectura_autenticados_grupos"
  on "public"."grupos"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_grupos"
  on "public"."grupos"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "lectura_autenticados_pago_aplicaciones"
  on "public"."pago_aplicaciones"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_pago_aplicaciones"
  on "public"."pago_aplicaciones"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "lectura_autenticados_pagos"
  on "public"."pagos"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_pagos"
  on "public"."pagos"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "lectura_autenticados_perfiles"
  on "public"."perfiles"
  as permissive
  for select
  to authenticated
using (true);



  create policy "perfiles_actualizar_propio"
  on "public"."perfiles"
  as permissive
  for update
  to authenticated
using (((usuario_id = auth.uid()) OR public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text])))
with check (((usuario_id = auth.uid()) OR public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text])));



  create policy "lectura_autenticados_planes_pago"
  on "public"."planes_pago"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_planes_pago"
  on "public"."planes_pago"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "admin_escritura_politicas_mora"
  on "public"."politicas_mora"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]));



  create policy "lectura_autenticados_politicas_mora"
  on "public"."politicas_mora"
  as permissive
  for select
  to authenticated
using (true);



  create policy "admin_escritura_producto_aliases"
  on "public"."producto_aliases"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]));



  create policy "lectura_autenticados_producto_aliases"
  on "public"."producto_aliases"
  as permissive
  for select
  to authenticated
using (true);



  create policy "admin_escritura_productos_credito"
  on "public"."productos_credito"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]));



  create policy "lectura_autenticados_productos_credito"
  on "public"."productos_credito"
  as permissive
  for select
  to authenticated
using (true);



  create policy "lectura_autenticados_promesas_pago"
  on "public"."promesas_pago"
  as permissive
  for select
  to authenticated
using (true);



  create policy "operacion_escritura_promesas_pago"
  on "public"."promesas_pago"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text, 'ASESOR'::text, 'CAJA'::text, 'COBRANZA'::text]));



  create policy "admin_escritura_resultados_gestion"
  on "public"."resultados_gestion"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]));



  create policy "lectura_autenticados_resultados_gestion"
  on "public"."resultados_gestion"
  as permissive
  for select
  to authenticated
using (true);



  create policy "admin_escritura_roles"
  on "public"."roles"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]));



  create policy "lectura_autenticados_roles"
  on "public"."roles"
  as permissive
  for select
  to authenticated
using (true);



  create policy "admin_escritura_stg_programaciones_excel"
  on "public"."stg_programaciones_excel"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]));



  create policy "lectura_autenticados_stg_programaciones_excel"
  on "public"."stg_programaciones_excel"
  as permissive
  for select
  to authenticated
using (true);



  create policy "admin_escritura_tipos_gasto_gestion"
  on "public"."tipos_gasto_gestion"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]));



  create policy "lectura_autenticados_tipos_gasto_gestion"
  on "public"."tipos_gasto_gestion"
  as permissive
  for select
  to authenticated
using (true);



  create policy "admin_escritura_usuario_roles"
  on "public"."usuario_roles"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]));



  create policy "lectura_autenticados_usuario_roles"
  on "public"."usuario_roles"
  as permissive
  for select
  to authenticated
using (true);



  create policy "admin_escritura_zonas"
  on "public"."zonas"
  as permissive
  for all
  to authenticated
using (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]))
with check (public.tiene_rol(ARRAY['ADMIN'::text, 'GERENTE'::text]));



  create policy "lectura_autenticados_zonas"
  on "public"."zonas"
  as permissive
  for select
  to authenticated
using (true);


CREATE TRIGGER trg_agenda_actividades_updated_at BEFORE UPDATE ON public.agenda_actividades FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_cierres_diarios_updated_at BEFORE UPDATE ON public.cierres_diarios FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_clientes_updated_at BEFORE UPDATE ON public.clientes FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_creditos_updated_at BEFORE UPDATE ON public.creditos FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_cuotas_updated_at BEFORE UPDATE ON public.cuotas FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_gastos_gestion_updated_at BEFORE UPDATE ON public.gastos_gestion FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_grupos_updated_at BEFORE UPDATE ON public.grupos FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE CONSTRAINT TRIGGER trg_validar_total_aplicado_pago AFTER INSERT OR DELETE OR UPDATE ON public.pago_aplicaciones DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION public.validar_total_aplicado_pago();

CREATE TRIGGER trg_pagos_updated_at BEFORE UPDATE ON public.pagos FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_perfiles_updated_at BEFORE UPDATE ON public.perfiles FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_productos_credito_updated_at BEFORE UPDATE ON public.productos_credito FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_promesas_pago_updated_at BEFORE UPDATE ON public.promesas_pago FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_zonas_updated_at BEFORE UPDATE ON public.zonas FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.crear_perfil_nuevo_usuario();


