drop trigger if exists "trg_agenda_actividades_updated_at" on "public"."agenda_actividades";

drop trigger if exists "trg_cierres_diarios_updated_at" on "public"."cierres_diarios";

drop trigger if exists "trg_clientes_updated_at" on "public"."clientes";

drop trigger if exists "trg_creditos_updated_at" on "public"."creditos";

drop trigger if exists "trg_cuotas_updated_at" on "public"."cuotas";

drop trigger if exists "trg_gastos_gestion_updated_at" on "public"."gastos_gestion";

drop trigger if exists "trg_grupos_updated_at" on "public"."grupos";

drop trigger if exists "trg_validar_total_aplicado_pago" on "public"."pago_aplicaciones";

drop trigger if exists "trg_pagos_updated_at" on "public"."pagos";

drop trigger if exists "trg_perfiles_updated_at" on "public"."perfiles";

drop trigger if exists "trg_productos_credito_updated_at" on "public"."productos_credito";

drop trigger if exists "trg_promesas_pago_updated_at" on "public"."promesas_pago";

drop trigger if exists "trg_zonas_updated_at" on "public"."zonas";

drop policy "lectura_autenticados_agenda_actividades" on "public"."agenda_actividades";

drop policy "operacion_escritura_agenda_actividades" on "public"."agenda_actividades";

drop policy "admin_escritura_asesor_zonas" on "public"."asesor_zonas";

drop policy "lectura_autenticados_asesor_zonas" on "public"."asesor_zonas";

drop policy "lectura_autenticados_cargos_mora" on "public"."cargos_mora";

drop policy "operacion_escritura_cargos_mora" on "public"."cargos_mora";

drop policy "lectura_autenticados_cartera_snapshot_diario" on "public"."cartera_snapshot_diario";

drop policy "operacion_escritura_cartera_snapshot_diario" on "public"."cartera_snapshot_diario";

drop policy "lectura_autenticados_cierre_movimientos" on "public"."cierre_movimientos";

drop policy "operacion_escritura_cierre_movimientos" on "public"."cierre_movimientos";

drop policy "lectura_autenticados_cierres_diarios" on "public"."cierres_diarios";

drop policy "operacion_escritura_cierres_diarios" on "public"."cierres_diarios";

drop policy "lectura_autenticados_clientes" on "public"."clientes";

drop policy "operacion_escritura_clientes" on "public"."clientes";

drop policy "lectura_autenticados_credito_participantes" on "public"."credito_participantes";

drop policy "operacion_escritura_credito_participantes" on "public"."credito_participantes";

drop policy "lectura_autenticados_creditos" on "public"."creditos";

drop policy "operacion_escritura_creditos" on "public"."creditos";

drop policy "lectura_autenticados_cuotas" on "public"."cuotas";

drop policy "operacion_escritura_cuotas" on "public"."cuotas";

drop policy "lectura_autenticados_gastos_gestion" on "public"."gastos_gestion";

drop policy "operacion_escritura_gastos_gestion" on "public"."gastos_gestion";

drop policy "lectura_autenticados_gestiones_cobranza" on "public"."gestiones_cobranza";

drop policy "operacion_escritura_gestiones_cobranza" on "public"."gestiones_cobranza";

drop policy "lectura_autenticados_grupo_miembros" on "public"."grupo_miembros";

drop policy "operacion_escritura_grupo_miembros" on "public"."grupo_miembros";

drop policy "lectura_autenticados_grupos" on "public"."grupos";

drop policy "operacion_escritura_grupos" on "public"."grupos";

drop policy "lectura_autenticados_pago_aplicaciones" on "public"."pago_aplicaciones";

drop policy "operacion_escritura_pago_aplicaciones" on "public"."pago_aplicaciones";

drop policy "lectura_autenticados_pagos" on "public"."pagos";

drop policy "operacion_escritura_pagos" on "public"."pagos";

drop policy "lectura_autenticados_perfiles" on "public"."perfiles";

drop policy "perfiles_actualizar_propio" on "public"."perfiles";

drop policy "lectura_autenticados_planes_pago" on "public"."planes_pago";

drop policy "operacion_escritura_planes_pago" on "public"."planes_pago";

drop policy "admin_escritura_politicas_mora" on "public"."politicas_mora";

drop policy "lectura_autenticados_politicas_mora" on "public"."politicas_mora";

drop policy "admin_escritura_producto_aliases" on "public"."producto_aliases";

drop policy "lectura_autenticados_producto_aliases" on "public"."producto_aliases";

drop policy "admin_escritura_productos_credito" on "public"."productos_credito";

drop policy "lectura_autenticados_productos_credito" on "public"."productos_credito";

drop policy "lectura_autenticados_promesas_pago" on "public"."promesas_pago";

drop policy "operacion_escritura_promesas_pago" on "public"."promesas_pago";

drop policy "admin_escritura_resultados_gestion" on "public"."resultados_gestion";

drop policy "lectura_autenticados_resultados_gestion" on "public"."resultados_gestion";

drop policy "admin_escritura_roles" on "public"."roles";

drop policy "lectura_autenticados_roles" on "public"."roles";

drop policy "admin_escritura_stg_programaciones_excel" on "public"."stg_programaciones_excel";

drop policy "lectura_autenticados_stg_programaciones_excel" on "public"."stg_programaciones_excel";

drop policy "admin_escritura_tipos_gasto_gestion" on "public"."tipos_gasto_gestion";

drop policy "lectura_autenticados_tipos_gasto_gestion" on "public"."tipos_gasto_gestion";

drop policy "admin_escritura_usuario_roles" on "public"."usuario_roles";

drop policy "lectura_autenticados_usuario_roles" on "public"."usuario_roles";

drop policy "admin_escritura_zonas" on "public"."zonas";

drop policy "lectura_autenticados_zonas" on "public"."zonas";

revoke delete on table "public"."agenda_actividades" from "anon";

revoke insert on table "public"."agenda_actividades" from "anon";

revoke references on table "public"."agenda_actividades" from "anon";

revoke select on table "public"."agenda_actividades" from "anon";

revoke trigger on table "public"."agenda_actividades" from "anon";

revoke truncate on table "public"."agenda_actividades" from "anon";

revoke update on table "public"."agenda_actividades" from "anon";

revoke delete on table "public"."agenda_actividades" from "authenticated";

revoke insert on table "public"."agenda_actividades" from "authenticated";

revoke references on table "public"."agenda_actividades" from "authenticated";

revoke select on table "public"."agenda_actividades" from "authenticated";

revoke trigger on table "public"."agenda_actividades" from "authenticated";

revoke truncate on table "public"."agenda_actividades" from "authenticated";

revoke update on table "public"."agenda_actividades" from "authenticated";

revoke delete on table "public"."agenda_actividades" from "service_role";

revoke insert on table "public"."agenda_actividades" from "service_role";

revoke references on table "public"."agenda_actividades" from "service_role";

revoke select on table "public"."agenda_actividades" from "service_role";

revoke trigger on table "public"."agenda_actividades" from "service_role";

revoke truncate on table "public"."agenda_actividades" from "service_role";

revoke update on table "public"."agenda_actividades" from "service_role";

revoke delete on table "public"."asesor_zonas" from "anon";

revoke insert on table "public"."asesor_zonas" from "anon";

revoke references on table "public"."asesor_zonas" from "anon";

revoke select on table "public"."asesor_zonas" from "anon";

revoke trigger on table "public"."asesor_zonas" from "anon";

revoke truncate on table "public"."asesor_zonas" from "anon";

revoke update on table "public"."asesor_zonas" from "anon";

revoke delete on table "public"."asesor_zonas" from "authenticated";

revoke insert on table "public"."asesor_zonas" from "authenticated";

revoke references on table "public"."asesor_zonas" from "authenticated";

revoke select on table "public"."asesor_zonas" from "authenticated";

revoke trigger on table "public"."asesor_zonas" from "authenticated";

revoke truncate on table "public"."asesor_zonas" from "authenticated";

revoke update on table "public"."asesor_zonas" from "authenticated";

revoke delete on table "public"."asesor_zonas" from "service_role";

revoke insert on table "public"."asesor_zonas" from "service_role";

revoke references on table "public"."asesor_zonas" from "service_role";

revoke select on table "public"."asesor_zonas" from "service_role";

revoke trigger on table "public"."asesor_zonas" from "service_role";

revoke truncate on table "public"."asesor_zonas" from "service_role";

revoke update on table "public"."asesor_zonas" from "service_role";

revoke delete on table "public"."cargos_mora" from "anon";

revoke insert on table "public"."cargos_mora" from "anon";

revoke references on table "public"."cargos_mora" from "anon";

revoke select on table "public"."cargos_mora" from "anon";

revoke trigger on table "public"."cargos_mora" from "anon";

revoke truncate on table "public"."cargos_mora" from "anon";

revoke update on table "public"."cargos_mora" from "anon";

revoke delete on table "public"."cargos_mora" from "authenticated";

revoke insert on table "public"."cargos_mora" from "authenticated";

revoke references on table "public"."cargos_mora" from "authenticated";

revoke select on table "public"."cargos_mora" from "authenticated";

revoke trigger on table "public"."cargos_mora" from "authenticated";

revoke truncate on table "public"."cargos_mora" from "authenticated";

revoke update on table "public"."cargos_mora" from "authenticated";

revoke delete on table "public"."cargos_mora" from "service_role";

revoke insert on table "public"."cargos_mora" from "service_role";

revoke references on table "public"."cargos_mora" from "service_role";

revoke select on table "public"."cargos_mora" from "service_role";

revoke trigger on table "public"."cargos_mora" from "service_role";

revoke truncate on table "public"."cargos_mora" from "service_role";

revoke update on table "public"."cargos_mora" from "service_role";

revoke delete on table "public"."cartera_snapshot_diario" from "anon";

revoke insert on table "public"."cartera_snapshot_diario" from "anon";

revoke references on table "public"."cartera_snapshot_diario" from "anon";

revoke select on table "public"."cartera_snapshot_diario" from "anon";

revoke trigger on table "public"."cartera_snapshot_diario" from "anon";

revoke truncate on table "public"."cartera_snapshot_diario" from "anon";

revoke update on table "public"."cartera_snapshot_diario" from "anon";

revoke delete on table "public"."cartera_snapshot_diario" from "authenticated";

revoke insert on table "public"."cartera_snapshot_diario" from "authenticated";

revoke references on table "public"."cartera_snapshot_diario" from "authenticated";

revoke select on table "public"."cartera_snapshot_diario" from "authenticated";

revoke trigger on table "public"."cartera_snapshot_diario" from "authenticated";

revoke truncate on table "public"."cartera_snapshot_diario" from "authenticated";

revoke update on table "public"."cartera_snapshot_diario" from "authenticated";

revoke delete on table "public"."cartera_snapshot_diario" from "service_role";

revoke insert on table "public"."cartera_snapshot_diario" from "service_role";

revoke references on table "public"."cartera_snapshot_diario" from "service_role";

revoke select on table "public"."cartera_snapshot_diario" from "service_role";

revoke trigger on table "public"."cartera_snapshot_diario" from "service_role";

revoke truncate on table "public"."cartera_snapshot_diario" from "service_role";

revoke update on table "public"."cartera_snapshot_diario" from "service_role";

revoke delete on table "public"."cierre_movimientos" from "anon";

revoke insert on table "public"."cierre_movimientos" from "anon";

revoke references on table "public"."cierre_movimientos" from "anon";

revoke select on table "public"."cierre_movimientos" from "anon";

revoke trigger on table "public"."cierre_movimientos" from "anon";

revoke truncate on table "public"."cierre_movimientos" from "anon";

revoke update on table "public"."cierre_movimientos" from "anon";

revoke delete on table "public"."cierre_movimientos" from "authenticated";

revoke insert on table "public"."cierre_movimientos" from "authenticated";

revoke references on table "public"."cierre_movimientos" from "authenticated";

revoke select on table "public"."cierre_movimientos" from "authenticated";

revoke trigger on table "public"."cierre_movimientos" from "authenticated";

revoke truncate on table "public"."cierre_movimientos" from "authenticated";

revoke update on table "public"."cierre_movimientos" from "authenticated";

revoke delete on table "public"."cierre_movimientos" from "service_role";

revoke insert on table "public"."cierre_movimientos" from "service_role";

revoke references on table "public"."cierre_movimientos" from "service_role";

revoke select on table "public"."cierre_movimientos" from "service_role";

revoke trigger on table "public"."cierre_movimientos" from "service_role";

revoke truncate on table "public"."cierre_movimientos" from "service_role";

revoke update on table "public"."cierre_movimientos" from "service_role";

revoke delete on table "public"."cierres_diarios" from "anon";

revoke insert on table "public"."cierres_diarios" from "anon";

revoke references on table "public"."cierres_diarios" from "anon";

revoke select on table "public"."cierres_diarios" from "anon";

revoke trigger on table "public"."cierres_diarios" from "anon";

revoke truncate on table "public"."cierres_diarios" from "anon";

revoke update on table "public"."cierres_diarios" from "anon";

revoke delete on table "public"."cierres_diarios" from "authenticated";

revoke insert on table "public"."cierres_diarios" from "authenticated";

revoke references on table "public"."cierres_diarios" from "authenticated";

revoke select on table "public"."cierres_diarios" from "authenticated";

revoke trigger on table "public"."cierres_diarios" from "authenticated";

revoke truncate on table "public"."cierres_diarios" from "authenticated";

revoke update on table "public"."cierres_diarios" from "authenticated";

revoke delete on table "public"."cierres_diarios" from "service_role";

revoke insert on table "public"."cierres_diarios" from "service_role";

revoke references on table "public"."cierres_diarios" from "service_role";

revoke select on table "public"."cierres_diarios" from "service_role";

revoke trigger on table "public"."cierres_diarios" from "service_role";

revoke truncate on table "public"."cierres_diarios" from "service_role";

revoke update on table "public"."cierres_diarios" from "service_role";

revoke delete on table "public"."clientes" from "anon";

revoke insert on table "public"."clientes" from "anon";

revoke references on table "public"."clientes" from "anon";

revoke select on table "public"."clientes" from "anon";

revoke trigger on table "public"."clientes" from "anon";

revoke truncate on table "public"."clientes" from "anon";

revoke update on table "public"."clientes" from "anon";

revoke delete on table "public"."clientes" from "authenticated";

revoke insert on table "public"."clientes" from "authenticated";

revoke references on table "public"."clientes" from "authenticated";

revoke select on table "public"."clientes" from "authenticated";

revoke trigger on table "public"."clientes" from "authenticated";

revoke truncate on table "public"."clientes" from "authenticated";

revoke update on table "public"."clientes" from "authenticated";

revoke delete on table "public"."clientes" from "service_role";

revoke insert on table "public"."clientes" from "service_role";

revoke references on table "public"."clientes" from "service_role";

revoke select on table "public"."clientes" from "service_role";

revoke trigger on table "public"."clientes" from "service_role";

revoke truncate on table "public"."clientes" from "service_role";

revoke update on table "public"."clientes" from "service_role";

revoke delete on table "public"."credito_participantes" from "anon";

revoke insert on table "public"."credito_participantes" from "anon";

revoke references on table "public"."credito_participantes" from "anon";

revoke select on table "public"."credito_participantes" from "anon";

revoke trigger on table "public"."credito_participantes" from "anon";

revoke truncate on table "public"."credito_participantes" from "anon";

revoke update on table "public"."credito_participantes" from "anon";

revoke delete on table "public"."credito_participantes" from "authenticated";

revoke insert on table "public"."credito_participantes" from "authenticated";

revoke references on table "public"."credito_participantes" from "authenticated";

revoke select on table "public"."credito_participantes" from "authenticated";

revoke trigger on table "public"."credito_participantes" from "authenticated";

revoke truncate on table "public"."credito_participantes" from "authenticated";

revoke update on table "public"."credito_participantes" from "authenticated";

revoke delete on table "public"."credito_participantes" from "service_role";

revoke insert on table "public"."credito_participantes" from "service_role";

revoke references on table "public"."credito_participantes" from "service_role";

revoke select on table "public"."credito_participantes" from "service_role";

revoke trigger on table "public"."credito_participantes" from "service_role";

revoke truncate on table "public"."credito_participantes" from "service_role";

revoke update on table "public"."credito_participantes" from "service_role";

revoke delete on table "public"."creditos" from "anon";

revoke insert on table "public"."creditos" from "anon";

revoke references on table "public"."creditos" from "anon";

revoke select on table "public"."creditos" from "anon";

revoke trigger on table "public"."creditos" from "anon";

revoke truncate on table "public"."creditos" from "anon";

revoke update on table "public"."creditos" from "anon";

revoke delete on table "public"."creditos" from "authenticated";

revoke insert on table "public"."creditos" from "authenticated";

revoke references on table "public"."creditos" from "authenticated";

revoke select on table "public"."creditos" from "authenticated";

revoke trigger on table "public"."creditos" from "authenticated";

revoke truncate on table "public"."creditos" from "authenticated";

revoke update on table "public"."creditos" from "authenticated";

revoke delete on table "public"."creditos" from "service_role";

revoke insert on table "public"."creditos" from "service_role";

revoke references on table "public"."creditos" from "service_role";

revoke select on table "public"."creditos" from "service_role";

revoke trigger on table "public"."creditos" from "service_role";

revoke truncate on table "public"."creditos" from "service_role";

revoke update on table "public"."creditos" from "service_role";

revoke delete on table "public"."cuotas" from "anon";

revoke insert on table "public"."cuotas" from "anon";

revoke references on table "public"."cuotas" from "anon";

revoke select on table "public"."cuotas" from "anon";

revoke trigger on table "public"."cuotas" from "anon";

revoke truncate on table "public"."cuotas" from "anon";

revoke update on table "public"."cuotas" from "anon";

revoke delete on table "public"."cuotas" from "authenticated";

revoke insert on table "public"."cuotas" from "authenticated";

revoke references on table "public"."cuotas" from "authenticated";

revoke select on table "public"."cuotas" from "authenticated";

revoke trigger on table "public"."cuotas" from "authenticated";

revoke truncate on table "public"."cuotas" from "authenticated";

revoke update on table "public"."cuotas" from "authenticated";

revoke delete on table "public"."cuotas" from "service_role";

revoke insert on table "public"."cuotas" from "service_role";

revoke references on table "public"."cuotas" from "service_role";

revoke select on table "public"."cuotas" from "service_role";

revoke trigger on table "public"."cuotas" from "service_role";

revoke truncate on table "public"."cuotas" from "service_role";

revoke update on table "public"."cuotas" from "service_role";

revoke delete on table "public"."gastos_gestion" from "anon";

revoke insert on table "public"."gastos_gestion" from "anon";

revoke references on table "public"."gastos_gestion" from "anon";

revoke select on table "public"."gastos_gestion" from "anon";

revoke trigger on table "public"."gastos_gestion" from "anon";

revoke truncate on table "public"."gastos_gestion" from "anon";

revoke update on table "public"."gastos_gestion" from "anon";

revoke delete on table "public"."gastos_gestion" from "authenticated";

revoke insert on table "public"."gastos_gestion" from "authenticated";

revoke references on table "public"."gastos_gestion" from "authenticated";

revoke select on table "public"."gastos_gestion" from "authenticated";

revoke trigger on table "public"."gastos_gestion" from "authenticated";

revoke truncate on table "public"."gastos_gestion" from "authenticated";

revoke update on table "public"."gastos_gestion" from "authenticated";

revoke delete on table "public"."gastos_gestion" from "service_role";

revoke insert on table "public"."gastos_gestion" from "service_role";

revoke references on table "public"."gastos_gestion" from "service_role";

revoke select on table "public"."gastos_gestion" from "service_role";

revoke trigger on table "public"."gastos_gestion" from "service_role";

revoke truncate on table "public"."gastos_gestion" from "service_role";

revoke update on table "public"."gastos_gestion" from "service_role";

revoke delete on table "public"."gestiones_cobranza" from "anon";

revoke insert on table "public"."gestiones_cobranza" from "anon";

revoke references on table "public"."gestiones_cobranza" from "anon";

revoke select on table "public"."gestiones_cobranza" from "anon";

revoke trigger on table "public"."gestiones_cobranza" from "anon";

revoke truncate on table "public"."gestiones_cobranza" from "anon";

revoke update on table "public"."gestiones_cobranza" from "anon";

revoke delete on table "public"."gestiones_cobranza" from "authenticated";

revoke insert on table "public"."gestiones_cobranza" from "authenticated";

revoke references on table "public"."gestiones_cobranza" from "authenticated";

revoke select on table "public"."gestiones_cobranza" from "authenticated";

revoke trigger on table "public"."gestiones_cobranza" from "authenticated";

revoke truncate on table "public"."gestiones_cobranza" from "authenticated";

revoke update on table "public"."gestiones_cobranza" from "authenticated";

revoke delete on table "public"."gestiones_cobranza" from "service_role";

revoke insert on table "public"."gestiones_cobranza" from "service_role";

revoke references on table "public"."gestiones_cobranza" from "service_role";

revoke select on table "public"."gestiones_cobranza" from "service_role";

revoke trigger on table "public"."gestiones_cobranza" from "service_role";

revoke truncate on table "public"."gestiones_cobranza" from "service_role";

revoke update on table "public"."gestiones_cobranza" from "service_role";

revoke delete on table "public"."grupo_miembros" from "anon";

revoke insert on table "public"."grupo_miembros" from "anon";

revoke references on table "public"."grupo_miembros" from "anon";

revoke select on table "public"."grupo_miembros" from "anon";

revoke trigger on table "public"."grupo_miembros" from "anon";

revoke truncate on table "public"."grupo_miembros" from "anon";

revoke update on table "public"."grupo_miembros" from "anon";

revoke delete on table "public"."grupo_miembros" from "authenticated";

revoke insert on table "public"."grupo_miembros" from "authenticated";

revoke references on table "public"."grupo_miembros" from "authenticated";

revoke select on table "public"."grupo_miembros" from "authenticated";

revoke trigger on table "public"."grupo_miembros" from "authenticated";

revoke truncate on table "public"."grupo_miembros" from "authenticated";

revoke update on table "public"."grupo_miembros" from "authenticated";

revoke delete on table "public"."grupo_miembros" from "service_role";

revoke insert on table "public"."grupo_miembros" from "service_role";

revoke references on table "public"."grupo_miembros" from "service_role";

revoke select on table "public"."grupo_miembros" from "service_role";

revoke trigger on table "public"."grupo_miembros" from "service_role";

revoke truncate on table "public"."grupo_miembros" from "service_role";

revoke update on table "public"."grupo_miembros" from "service_role";

revoke delete on table "public"."grupos" from "anon";

revoke insert on table "public"."grupos" from "anon";

revoke references on table "public"."grupos" from "anon";

revoke select on table "public"."grupos" from "anon";

revoke trigger on table "public"."grupos" from "anon";

revoke truncate on table "public"."grupos" from "anon";

revoke update on table "public"."grupos" from "anon";

revoke delete on table "public"."grupos" from "authenticated";

revoke insert on table "public"."grupos" from "authenticated";

revoke references on table "public"."grupos" from "authenticated";

revoke select on table "public"."grupos" from "authenticated";

revoke trigger on table "public"."grupos" from "authenticated";

revoke truncate on table "public"."grupos" from "authenticated";

revoke update on table "public"."grupos" from "authenticated";

revoke delete on table "public"."grupos" from "service_role";

revoke insert on table "public"."grupos" from "service_role";

revoke references on table "public"."grupos" from "service_role";

revoke select on table "public"."grupos" from "service_role";

revoke trigger on table "public"."grupos" from "service_role";

revoke truncate on table "public"."grupos" from "service_role";

revoke update on table "public"."grupos" from "service_role";

revoke delete on table "public"."pago_aplicaciones" from "anon";

revoke insert on table "public"."pago_aplicaciones" from "anon";

revoke references on table "public"."pago_aplicaciones" from "anon";

revoke select on table "public"."pago_aplicaciones" from "anon";

revoke trigger on table "public"."pago_aplicaciones" from "anon";

revoke truncate on table "public"."pago_aplicaciones" from "anon";

revoke update on table "public"."pago_aplicaciones" from "anon";

revoke delete on table "public"."pago_aplicaciones" from "authenticated";

revoke insert on table "public"."pago_aplicaciones" from "authenticated";

revoke references on table "public"."pago_aplicaciones" from "authenticated";

revoke select on table "public"."pago_aplicaciones" from "authenticated";

revoke trigger on table "public"."pago_aplicaciones" from "authenticated";

revoke truncate on table "public"."pago_aplicaciones" from "authenticated";

revoke update on table "public"."pago_aplicaciones" from "authenticated";

revoke delete on table "public"."pago_aplicaciones" from "service_role";

revoke insert on table "public"."pago_aplicaciones" from "service_role";

revoke references on table "public"."pago_aplicaciones" from "service_role";

revoke select on table "public"."pago_aplicaciones" from "service_role";

revoke trigger on table "public"."pago_aplicaciones" from "service_role";

revoke truncate on table "public"."pago_aplicaciones" from "service_role";

revoke update on table "public"."pago_aplicaciones" from "service_role";

revoke delete on table "public"."pagos" from "anon";

revoke insert on table "public"."pagos" from "anon";

revoke references on table "public"."pagos" from "anon";

revoke select on table "public"."pagos" from "anon";

revoke trigger on table "public"."pagos" from "anon";

revoke truncate on table "public"."pagos" from "anon";

revoke update on table "public"."pagos" from "anon";

revoke delete on table "public"."pagos" from "authenticated";

revoke insert on table "public"."pagos" from "authenticated";

revoke references on table "public"."pagos" from "authenticated";

revoke select on table "public"."pagos" from "authenticated";

revoke trigger on table "public"."pagos" from "authenticated";

revoke truncate on table "public"."pagos" from "authenticated";

revoke update on table "public"."pagos" from "authenticated";

revoke delete on table "public"."pagos" from "service_role";

revoke insert on table "public"."pagos" from "service_role";

revoke references on table "public"."pagos" from "service_role";

revoke select on table "public"."pagos" from "service_role";

revoke trigger on table "public"."pagos" from "service_role";

revoke truncate on table "public"."pagos" from "service_role";

revoke update on table "public"."pagos" from "service_role";

revoke delete on table "public"."perfiles" from "anon";

revoke insert on table "public"."perfiles" from "anon";

revoke references on table "public"."perfiles" from "anon";

revoke select on table "public"."perfiles" from "anon";

revoke trigger on table "public"."perfiles" from "anon";

revoke truncate on table "public"."perfiles" from "anon";

revoke update on table "public"."perfiles" from "anon";

revoke delete on table "public"."perfiles" from "authenticated";

revoke insert on table "public"."perfiles" from "authenticated";

revoke references on table "public"."perfiles" from "authenticated";

revoke select on table "public"."perfiles" from "authenticated";

revoke trigger on table "public"."perfiles" from "authenticated";

revoke truncate on table "public"."perfiles" from "authenticated";

revoke update on table "public"."perfiles" from "authenticated";

revoke delete on table "public"."perfiles" from "service_role";

revoke insert on table "public"."perfiles" from "service_role";

revoke references on table "public"."perfiles" from "service_role";

revoke select on table "public"."perfiles" from "service_role";

revoke trigger on table "public"."perfiles" from "service_role";

revoke truncate on table "public"."perfiles" from "service_role";

revoke update on table "public"."perfiles" from "service_role";

revoke delete on table "public"."planes_pago" from "anon";

revoke insert on table "public"."planes_pago" from "anon";

revoke references on table "public"."planes_pago" from "anon";

revoke select on table "public"."planes_pago" from "anon";

revoke trigger on table "public"."planes_pago" from "anon";

revoke truncate on table "public"."planes_pago" from "anon";

revoke update on table "public"."planes_pago" from "anon";

revoke delete on table "public"."planes_pago" from "authenticated";

revoke insert on table "public"."planes_pago" from "authenticated";

revoke references on table "public"."planes_pago" from "authenticated";

revoke select on table "public"."planes_pago" from "authenticated";

revoke trigger on table "public"."planes_pago" from "authenticated";

revoke truncate on table "public"."planes_pago" from "authenticated";

revoke update on table "public"."planes_pago" from "authenticated";

revoke delete on table "public"."planes_pago" from "service_role";

revoke insert on table "public"."planes_pago" from "service_role";

revoke references on table "public"."planes_pago" from "service_role";

revoke select on table "public"."planes_pago" from "service_role";

revoke trigger on table "public"."planes_pago" from "service_role";

revoke truncate on table "public"."planes_pago" from "service_role";

revoke update on table "public"."planes_pago" from "service_role";

revoke delete on table "public"."politicas_mora" from "anon";

revoke insert on table "public"."politicas_mora" from "anon";

revoke references on table "public"."politicas_mora" from "anon";

revoke select on table "public"."politicas_mora" from "anon";

revoke trigger on table "public"."politicas_mora" from "anon";

revoke truncate on table "public"."politicas_mora" from "anon";

revoke update on table "public"."politicas_mora" from "anon";

revoke delete on table "public"."politicas_mora" from "authenticated";

revoke insert on table "public"."politicas_mora" from "authenticated";

revoke references on table "public"."politicas_mora" from "authenticated";

revoke select on table "public"."politicas_mora" from "authenticated";

revoke trigger on table "public"."politicas_mora" from "authenticated";

revoke truncate on table "public"."politicas_mora" from "authenticated";

revoke update on table "public"."politicas_mora" from "authenticated";

revoke delete on table "public"."politicas_mora" from "service_role";

revoke insert on table "public"."politicas_mora" from "service_role";

revoke references on table "public"."politicas_mora" from "service_role";

revoke select on table "public"."politicas_mora" from "service_role";

revoke trigger on table "public"."politicas_mora" from "service_role";

revoke truncate on table "public"."politicas_mora" from "service_role";

revoke update on table "public"."politicas_mora" from "service_role";

revoke delete on table "public"."producto_aliases" from "anon";

revoke insert on table "public"."producto_aliases" from "anon";

revoke references on table "public"."producto_aliases" from "anon";

revoke select on table "public"."producto_aliases" from "anon";

revoke trigger on table "public"."producto_aliases" from "anon";

revoke truncate on table "public"."producto_aliases" from "anon";

revoke update on table "public"."producto_aliases" from "anon";

revoke delete on table "public"."producto_aliases" from "authenticated";

revoke insert on table "public"."producto_aliases" from "authenticated";

revoke references on table "public"."producto_aliases" from "authenticated";

revoke select on table "public"."producto_aliases" from "authenticated";

revoke trigger on table "public"."producto_aliases" from "authenticated";

revoke truncate on table "public"."producto_aliases" from "authenticated";

revoke update on table "public"."producto_aliases" from "authenticated";

revoke delete on table "public"."producto_aliases" from "service_role";

revoke insert on table "public"."producto_aliases" from "service_role";

revoke references on table "public"."producto_aliases" from "service_role";

revoke select on table "public"."producto_aliases" from "service_role";

revoke trigger on table "public"."producto_aliases" from "service_role";

revoke truncate on table "public"."producto_aliases" from "service_role";

revoke update on table "public"."producto_aliases" from "service_role";

revoke delete on table "public"."productos_credito" from "anon";

revoke insert on table "public"."productos_credito" from "anon";

revoke references on table "public"."productos_credito" from "anon";

revoke select on table "public"."productos_credito" from "anon";

revoke trigger on table "public"."productos_credito" from "anon";

revoke truncate on table "public"."productos_credito" from "anon";

revoke update on table "public"."productos_credito" from "anon";

revoke delete on table "public"."productos_credito" from "authenticated";

revoke insert on table "public"."productos_credito" from "authenticated";

revoke references on table "public"."productos_credito" from "authenticated";

revoke select on table "public"."productos_credito" from "authenticated";

revoke trigger on table "public"."productos_credito" from "authenticated";

revoke truncate on table "public"."productos_credito" from "authenticated";

revoke update on table "public"."productos_credito" from "authenticated";

revoke delete on table "public"."productos_credito" from "service_role";

revoke insert on table "public"."productos_credito" from "service_role";

revoke references on table "public"."productos_credito" from "service_role";

revoke select on table "public"."productos_credito" from "service_role";

revoke trigger on table "public"."productos_credito" from "service_role";

revoke truncate on table "public"."productos_credito" from "service_role";

revoke update on table "public"."productos_credito" from "service_role";

revoke delete on table "public"."promesas_pago" from "anon";

revoke insert on table "public"."promesas_pago" from "anon";

revoke references on table "public"."promesas_pago" from "anon";

revoke select on table "public"."promesas_pago" from "anon";

revoke trigger on table "public"."promesas_pago" from "anon";

revoke truncate on table "public"."promesas_pago" from "anon";

revoke update on table "public"."promesas_pago" from "anon";

revoke delete on table "public"."promesas_pago" from "authenticated";

revoke insert on table "public"."promesas_pago" from "authenticated";

revoke references on table "public"."promesas_pago" from "authenticated";

revoke select on table "public"."promesas_pago" from "authenticated";

revoke trigger on table "public"."promesas_pago" from "authenticated";

revoke truncate on table "public"."promesas_pago" from "authenticated";

revoke update on table "public"."promesas_pago" from "authenticated";

revoke delete on table "public"."promesas_pago" from "service_role";

revoke insert on table "public"."promesas_pago" from "service_role";

revoke references on table "public"."promesas_pago" from "service_role";

revoke select on table "public"."promesas_pago" from "service_role";

revoke trigger on table "public"."promesas_pago" from "service_role";

revoke truncate on table "public"."promesas_pago" from "service_role";

revoke update on table "public"."promesas_pago" from "service_role";

revoke delete on table "public"."resultados_gestion" from "anon";

revoke insert on table "public"."resultados_gestion" from "anon";

revoke references on table "public"."resultados_gestion" from "anon";

revoke select on table "public"."resultados_gestion" from "anon";

revoke trigger on table "public"."resultados_gestion" from "anon";

revoke truncate on table "public"."resultados_gestion" from "anon";

revoke update on table "public"."resultados_gestion" from "anon";

revoke delete on table "public"."resultados_gestion" from "authenticated";

revoke insert on table "public"."resultados_gestion" from "authenticated";

revoke references on table "public"."resultados_gestion" from "authenticated";

revoke select on table "public"."resultados_gestion" from "authenticated";

revoke trigger on table "public"."resultados_gestion" from "authenticated";

revoke truncate on table "public"."resultados_gestion" from "authenticated";

revoke update on table "public"."resultados_gestion" from "authenticated";

revoke delete on table "public"."resultados_gestion" from "service_role";

revoke insert on table "public"."resultados_gestion" from "service_role";

revoke references on table "public"."resultados_gestion" from "service_role";

revoke select on table "public"."resultados_gestion" from "service_role";

revoke trigger on table "public"."resultados_gestion" from "service_role";

revoke truncate on table "public"."resultados_gestion" from "service_role";

revoke update on table "public"."resultados_gestion" from "service_role";

revoke delete on table "public"."roles" from "anon";

revoke insert on table "public"."roles" from "anon";

revoke references on table "public"."roles" from "anon";

revoke select on table "public"."roles" from "anon";

revoke trigger on table "public"."roles" from "anon";

revoke truncate on table "public"."roles" from "anon";

revoke update on table "public"."roles" from "anon";

revoke delete on table "public"."roles" from "authenticated";

revoke insert on table "public"."roles" from "authenticated";

revoke references on table "public"."roles" from "authenticated";

revoke select on table "public"."roles" from "authenticated";

revoke trigger on table "public"."roles" from "authenticated";

revoke truncate on table "public"."roles" from "authenticated";

revoke update on table "public"."roles" from "authenticated";

revoke delete on table "public"."roles" from "service_role";

revoke insert on table "public"."roles" from "service_role";

revoke references on table "public"."roles" from "service_role";

revoke select on table "public"."roles" from "service_role";

revoke trigger on table "public"."roles" from "service_role";

revoke truncate on table "public"."roles" from "service_role";

revoke update on table "public"."roles" from "service_role";

revoke delete on table "public"."stg_programaciones_excel" from "anon";

revoke insert on table "public"."stg_programaciones_excel" from "anon";

revoke references on table "public"."stg_programaciones_excel" from "anon";

revoke select on table "public"."stg_programaciones_excel" from "anon";

revoke trigger on table "public"."stg_programaciones_excel" from "anon";

revoke truncate on table "public"."stg_programaciones_excel" from "anon";

revoke update on table "public"."stg_programaciones_excel" from "anon";

revoke delete on table "public"."stg_programaciones_excel" from "authenticated";

revoke insert on table "public"."stg_programaciones_excel" from "authenticated";

revoke references on table "public"."stg_programaciones_excel" from "authenticated";

revoke select on table "public"."stg_programaciones_excel" from "authenticated";

revoke trigger on table "public"."stg_programaciones_excel" from "authenticated";

revoke truncate on table "public"."stg_programaciones_excel" from "authenticated";

revoke update on table "public"."stg_programaciones_excel" from "authenticated";

revoke delete on table "public"."stg_programaciones_excel" from "service_role";

revoke insert on table "public"."stg_programaciones_excel" from "service_role";

revoke references on table "public"."stg_programaciones_excel" from "service_role";

revoke select on table "public"."stg_programaciones_excel" from "service_role";

revoke trigger on table "public"."stg_programaciones_excel" from "service_role";

revoke truncate on table "public"."stg_programaciones_excel" from "service_role";

revoke update on table "public"."stg_programaciones_excel" from "service_role";

revoke delete on table "public"."tipos_gasto_gestion" from "anon";

revoke insert on table "public"."tipos_gasto_gestion" from "anon";

revoke references on table "public"."tipos_gasto_gestion" from "anon";

revoke select on table "public"."tipos_gasto_gestion" from "anon";

revoke trigger on table "public"."tipos_gasto_gestion" from "anon";

revoke truncate on table "public"."tipos_gasto_gestion" from "anon";

revoke update on table "public"."tipos_gasto_gestion" from "anon";

revoke delete on table "public"."tipos_gasto_gestion" from "authenticated";

revoke insert on table "public"."tipos_gasto_gestion" from "authenticated";

revoke references on table "public"."tipos_gasto_gestion" from "authenticated";

revoke select on table "public"."tipos_gasto_gestion" from "authenticated";

revoke trigger on table "public"."tipos_gasto_gestion" from "authenticated";

revoke truncate on table "public"."tipos_gasto_gestion" from "authenticated";

revoke update on table "public"."tipos_gasto_gestion" from "authenticated";

revoke delete on table "public"."tipos_gasto_gestion" from "service_role";

revoke insert on table "public"."tipos_gasto_gestion" from "service_role";

revoke references on table "public"."tipos_gasto_gestion" from "service_role";

revoke select on table "public"."tipos_gasto_gestion" from "service_role";

revoke trigger on table "public"."tipos_gasto_gestion" from "service_role";

revoke truncate on table "public"."tipos_gasto_gestion" from "service_role";

revoke update on table "public"."tipos_gasto_gestion" from "service_role";

revoke delete on table "public"."usuario_roles" from "anon";

revoke insert on table "public"."usuario_roles" from "anon";

revoke references on table "public"."usuario_roles" from "anon";

revoke select on table "public"."usuario_roles" from "anon";

revoke trigger on table "public"."usuario_roles" from "anon";

revoke truncate on table "public"."usuario_roles" from "anon";

revoke update on table "public"."usuario_roles" from "anon";

revoke delete on table "public"."usuario_roles" from "authenticated";

revoke insert on table "public"."usuario_roles" from "authenticated";

revoke references on table "public"."usuario_roles" from "authenticated";

revoke select on table "public"."usuario_roles" from "authenticated";

revoke trigger on table "public"."usuario_roles" from "authenticated";

revoke truncate on table "public"."usuario_roles" from "authenticated";

revoke update on table "public"."usuario_roles" from "authenticated";

revoke delete on table "public"."usuario_roles" from "service_role";

revoke insert on table "public"."usuario_roles" from "service_role";

revoke references on table "public"."usuario_roles" from "service_role";

revoke select on table "public"."usuario_roles" from "service_role";

revoke trigger on table "public"."usuario_roles" from "service_role";

revoke truncate on table "public"."usuario_roles" from "service_role";

revoke update on table "public"."usuario_roles" from "service_role";

revoke delete on table "public"."zonas" from "anon";

revoke insert on table "public"."zonas" from "anon";

revoke references on table "public"."zonas" from "anon";

revoke select on table "public"."zonas" from "anon";

revoke trigger on table "public"."zonas" from "anon";

revoke truncate on table "public"."zonas" from "anon";

revoke update on table "public"."zonas" from "anon";

revoke delete on table "public"."zonas" from "authenticated";

revoke insert on table "public"."zonas" from "authenticated";

revoke references on table "public"."zonas" from "authenticated";

revoke select on table "public"."zonas" from "authenticated";

revoke trigger on table "public"."zonas" from "authenticated";

revoke truncate on table "public"."zonas" from "authenticated";

revoke update on table "public"."zonas" from "authenticated";

revoke delete on table "public"."zonas" from "service_role";

revoke insert on table "public"."zonas" from "service_role";

revoke references on table "public"."zonas" from "service_role";

revoke select on table "public"."zonas" from "service_role";

revoke trigger on table "public"."zonas" from "service_role";

revoke truncate on table "public"."zonas" from "service_role";

revoke update on table "public"."zonas" from "service_role";

alter table "public"."agenda_actividades" drop constraint "agenda_actividades_asignado_a_id_fkey";

alter table "public"."agenda_actividades" drop constraint "agenda_actividades_check";

alter table "public"."agenda_actividades" drop constraint "agenda_actividades_cliente_id_fkey";

alter table "public"."agenda_actividades" drop constraint "agenda_actividades_credito_id_fkey";

alter table "public"."agenda_actividades" drop constraint "agenda_actividades_gestion_resultante_id_fkey";

alter table "public"."agenda_actividades" drop constraint "agenda_actividades_grupo_id_fkey";

alter table "public"."asesor_zonas" drop constraint "asesor_zonas_check";

alter table "public"."asesor_zonas" drop constraint "asesor_zonas_usuario_id_fkey";

alter table "public"."asesor_zonas" drop constraint "asesor_zonas_usuario_id_zona_id_fecha_desde_key";

alter table "public"."asesor_zonas" drop constraint "asesor_zonas_zona_id_fkey";

alter table "public"."cargos_mora" drop constraint "cargos_mora_base_calculo_check";

alter table "public"."cargos_mora" drop constraint "cargos_mora_check";

alter table "public"."cargos_mora" drop constraint "cargos_mora_cuota_id_fecha_calculo_key";

alter table "public"."cargos_mora" drop constraint "cargos_mora_cuota_id_fkey";

alter table "public"."cargos_mora" drop constraint "cargos_mora_dias_mora_check";

alter table "public"."cargos_mora" drop constraint "cargos_mora_monto_calculado_check";

alter table "public"."cargos_mora" drop constraint "cargos_mora_politica_mora_id_fkey";

alter table "public"."cartera_snapshot_diario" drop constraint "cartera_snapshot_diario_credito_id_fecha_key";

alter table "public"."cartera_snapshot_diario" drop constraint "cartera_snapshot_diario_credito_id_fkey";

alter table "public"."cartera_snapshot_diario" drop constraint "cartera_snapshot_diario_cuotas_vencidas_check";

alter table "public"."cartera_snapshot_diario" drop constraint "cartera_snapshot_diario_dias_mora_check";

alter table "public"."cartera_snapshot_diario" drop constraint "cartera_snapshot_diario_mora_acumulada_check";

alter table "public"."cartera_snapshot_diario" drop constraint "cartera_snapshot_diario_saldo_capital_check";

alter table "public"."cartera_snapshot_diario" drop constraint "cartera_snapshot_diario_saldo_vencido_check";

alter table "public"."cierre_movimientos" drop constraint "cierre_movimientos_check";

alter table "public"."cierre_movimientos" drop constraint "cierre_movimientos_cierre_id_fkey";

alter table "public"."cierre_movimientos" drop constraint "cierre_movimientos_gasto_id_fkey";

alter table "public"."cierre_movimientos" drop constraint "cierre_movimientos_monto_check";

alter table "public"."cierre_movimientos" drop constraint "cierre_movimientos_pago_id_fkey";

alter table "public"."cierres_diarios" drop constraint "cierres_diarios_cerrado_por_id_fkey";

alter table "public"."cierres_diarios" drop constraint "cierres_diarios_usuario_id_fkey";

alter table "public"."cierres_diarios" drop constraint "cierres_diarios_zona_id_fkey";

alter table "public"."clientes" drop constraint "clientes_codigo_cliente_key";

alter table "public"."clientes" drop constraint "clientes_tipo_documento_numero_documento_key";

alter table "public"."clientes" drop constraint "clientes_zona_id_fkey";

alter table "public"."credito_participantes" drop constraint "credito_participantes_cliente_id_fkey";

alter table "public"."credito_participantes" drop constraint "credito_participantes_credito_id_cliente_id_key";

alter table "public"."credito_participantes" drop constraint "credito_participantes_credito_id_fkey";

alter table "public"."credito_participantes" drop constraint "credito_participantes_monto_asignado_check";

alter table "public"."credito_participantes" drop constraint "credito_participantes_porcentaje_participacion_check";

alter table "public"."creditos" drop constraint "creditos_asesor_id_fkey";

alter table "public"."creditos" drop constraint "creditos_capital_financiado_check";

alter table "public"."creditos" drop constraint "creditos_check";

alter table "public"."creditos" drop constraint "creditos_check1";

alter table "public"."creditos" drop constraint "creditos_check2";

alter table "public"."creditos" drop constraint "creditos_check3";

alter table "public"."creditos" drop constraint "creditos_cliente_id_fkey";

alter table "public"."creditos" drop constraint "creditos_credito_origen_id_fkey";

alter table "public"."creditos" drop constraint "creditos_grupo_id_fkey";

alter table "public"."creditos" drop constraint "creditos_monto_desembolsado_check";

alter table "public"."creditos" drop constraint "creditos_numero_credito_key";

alter table "public"."creditos" drop constraint "creditos_numero_cuotas_check";

alter table "public"."creditos" drop constraint "creditos_producto_id_fkey";

alter table "public"."creditos" drop constraint "creditos_tasa_interes_check";

alter table "public"."creditos" drop constraint "creditos_tasa_mora_check";

alter table "public"."creditos" drop constraint "creditos_zona_id_fkey";

alter table "public"."cuotas" drop constraint "cuotas_ahorro_programado_check";

alter table "public"."cuotas" drop constraint "cuotas_capital_programado_check";

alter table "public"."cuotas" drop constraint "cuotas_interes_programado_check";

alter table "public"."cuotas" drop constraint "cuotas_iva_programado_check";

alter table "public"."cuotas" drop constraint "cuotas_numero_cuota_check";

alter table "public"."cuotas" drop constraint "cuotas_otros_cargos_programados_check";

alter table "public"."cuotas" drop constraint "cuotas_plan_pago_id_fkey";

alter table "public"."cuotas" drop constraint "cuotas_plan_pago_id_numero_cuota_key";

alter table "public"."cuotas" drop constraint "cuotas_seguro_programado_check";

alter table "public"."gastos_gestion" drop constraint "gastos_gestion_aprobado_por_id_fkey";

alter table "public"."gastos_gestion" drop constraint "gastos_gestion_credito_id_fkey";

alter table "public"."gastos_gestion" drop constraint "gastos_gestion_gestion_id_fkey";

alter table "public"."gastos_gestion" drop constraint "gastos_gestion_monto_check";

alter table "public"."gastos_gestion" drop constraint "gastos_gestion_tipo_gasto_id_fkey";

alter table "public"."gastos_gestion" drop constraint "gastos_gestion_usuario_id_fkey";

alter table "public"."gestiones_cobranza" drop constraint "gestiones_cobranza_asesor_id_fkey";

alter table "public"."gestiones_cobranza" drop constraint "gestiones_cobranza_cliente_id_fkey";

alter table "public"."gestiones_cobranza" drop constraint "gestiones_cobranza_credito_id_fkey";

alter table "public"."gestiones_cobranza" drop constraint "gestiones_cobranza_cuota_id_fkey";

alter table "public"."gestiones_cobranza" drop constraint "gestiones_cobranza_grupo_id_fkey";

alter table "public"."gestiones_cobranza" drop constraint "gestiones_cobranza_latitud_check";

alter table "public"."gestiones_cobranza" drop constraint "gestiones_cobranza_longitud_check";

alter table "public"."gestiones_cobranza" drop constraint "gestiones_cobranza_resultado_id_fkey";

alter table "public"."grupo_miembros" drop constraint "grupo_miembros_check";

alter table "public"."grupo_miembros" drop constraint "grupo_miembros_cliente_id_fkey";

alter table "public"."grupo_miembros" drop constraint "grupo_miembros_grupo_id_cliente_id_fecha_ingreso_key";

alter table "public"."grupo_miembros" drop constraint "grupo_miembros_grupo_id_fkey";

alter table "public"."grupos" drop constraint "grupos_asesor_actual_id_fkey";

alter table "public"."grupos" drop constraint "grupos_codigo_grupo_key";

alter table "public"."grupos" drop constraint "grupos_zona_id_fkey";

alter table "public"."pago_aplicaciones" drop constraint "pago_aplicaciones_ahorro_check";

alter table "public"."pago_aplicaciones" drop constraint "pago_aplicaciones_capital_check";

alter table "public"."pago_aplicaciones" drop constraint "pago_aplicaciones_cuota_id_fkey";

alter table "public"."pago_aplicaciones" drop constraint "pago_aplicaciones_gastos_cobranza_check";

alter table "public"."pago_aplicaciones" drop constraint "pago_aplicaciones_interes_check";

alter table "public"."pago_aplicaciones" drop constraint "pago_aplicaciones_iva_check";

alter table "public"."pago_aplicaciones" drop constraint "pago_aplicaciones_mora_check";

alter table "public"."pago_aplicaciones" drop constraint "pago_aplicaciones_otros_check";

alter table "public"."pago_aplicaciones" drop constraint "pago_aplicaciones_pago_id_cuota_id_key";

alter table "public"."pago_aplicaciones" drop constraint "pago_aplicaciones_pago_id_fkey";

alter table "public"."pago_aplicaciones" drop constraint "pago_aplicaciones_seguro_check";

alter table "public"."pagos" drop constraint "pagos_check";

alter table "public"."pagos" drop constraint "pagos_cliente_id_fkey";

alter table "public"."pagos" drop constraint "pagos_credito_id_fkey";

alter table "public"."pagos" drop constraint "pagos_grupo_id_fkey";

alter table "public"."pagos" drop constraint "pagos_monto_recibido_check";

alter table "public"."pagos" drop constraint "pagos_numero_recibo_key";

alter table "public"."pagos" drop constraint "pagos_recibido_por_id_fkey";

alter table "public"."perfiles" drop constraint "perfiles_usuario_id_fkey";

alter table "public"."planes_pago" drop constraint "planes_pago_credito_id_fkey";

alter table "public"."planes_pago" drop constraint "planes_pago_credito_id_version_key";

alter table "public"."planes_pago" drop constraint "planes_pago_version_check";

alter table "public"."politicas_mora" drop constraint "politicas_mora_check";

alter table "public"."politicas_mora" drop constraint "politicas_mora_check1";

alter table "public"."politicas_mora" drop constraint "politicas_mora_dias_gracia_check";

alter table "public"."politicas_mora" drop constraint "politicas_mora_monto_maximo_check";

alter table "public"."politicas_mora" drop constraint "politicas_mora_monto_minimo_check";

alter table "public"."politicas_mora" drop constraint "politicas_mora_producto_id_fkey";

alter table "public"."politicas_mora" drop constraint "politicas_mora_tasa_check";

alter table "public"."producto_aliases" drop constraint "producto_aliases_fuente_alias_key";

alter table "public"."producto_aliases" drop constraint "producto_aliases_producto_id_fkey";

alter table "public"."productos_credito" drop constraint "productos_credito_codigo_key";

alter table "public"."productos_credito" drop constraint "productos_credito_tasa_iva_check";

alter table "public"."promesas_pago" drop constraint "promesas_pago_credito_id_fkey";

alter table "public"."promesas_pago" drop constraint "promesas_pago_gestion_id_fkey";

alter table "public"."promesas_pago" drop constraint "promesas_pago_monto_prometido_check";

alter table "public"."promesas_pago" drop constraint "promesas_pago_pago_id_fkey";

alter table "public"."resultados_gestion" drop constraint "resultados_gestion_codigo_key";

alter table "public"."roles" drop constraint "roles_codigo_check";

alter table "public"."roles" drop constraint "roles_codigo_key";

alter table "public"."stg_programaciones_excel" drop constraint "stg_programaciones_excel_credito_id_fkey";

alter table "public"."stg_programaciones_excel" drop constraint "stg_programaciones_excel_cuota_id_fkey";

alter table "public"."stg_programaciones_excel" drop constraint "stg_programaciones_excel_lote_id_hoja_numero_fila_key";

alter table "public"."tipos_gasto_gestion" drop constraint "tipos_gasto_gestion_codigo_key";

alter table "public"."usuario_roles" drop constraint "usuario_roles_rol_id_fkey";

alter table "public"."usuario_roles" drop constraint "usuario_roles_usuario_id_fkey";

alter table "public"."zonas" drop constraint "zonas_codigo_key";

drop function if exists "public"."crear_perfil_nuevo_usuario"();

drop function if exists "public"."rls_auto_enable"();

drop function if exists "public"."tiene_rol"(p_codigos text[]);

drop view if exists "public"."v_saldos_cuotas";

drop function if exists "public"."validar_total_aplicado_pago"();

alter table "public"."agenda_actividades" drop constraint "agenda_actividades_pkey";

alter table "public"."asesor_zonas" drop constraint "asesor_zonas_pkey";

alter table "public"."cargos_mora" drop constraint "cargos_mora_pkey";

alter table "public"."cartera_snapshot_diario" drop constraint "cartera_snapshot_diario_pkey";

alter table "public"."cierre_movimientos" drop constraint "cierre_movimientos_pkey";

alter table "public"."cierres_diarios" drop constraint "cierres_diarios_pkey";

alter table "public"."clientes" drop constraint "clientes_pkey";

alter table "public"."credito_participantes" drop constraint "credito_participantes_pkey";

alter table "public"."creditos" drop constraint "creditos_pkey";

alter table "public"."cuotas" drop constraint "cuotas_pkey";

alter table "public"."gastos_gestion" drop constraint "gastos_gestion_pkey";

alter table "public"."gestiones_cobranza" drop constraint "gestiones_cobranza_pkey";

alter table "public"."grupo_miembros" drop constraint "grupo_miembros_pkey";

alter table "public"."grupos" drop constraint "grupos_pkey";

alter table "public"."pago_aplicaciones" drop constraint "pago_aplicaciones_pkey";

alter table "public"."pagos" drop constraint "pagos_pkey";

alter table "public"."perfiles" drop constraint "perfiles_pkey";

alter table "public"."planes_pago" drop constraint "planes_pago_pkey";

alter table "public"."politicas_mora" drop constraint "politicas_mora_pkey";

alter table "public"."producto_aliases" drop constraint "producto_aliases_pkey";

alter table "public"."productos_credito" drop constraint "productos_credito_pkey";

alter table "public"."promesas_pago" drop constraint "promesas_pago_pkey";

alter table "public"."resultados_gestion" drop constraint "resultados_gestion_pkey";

alter table "public"."roles" drop constraint "roles_pkey";

alter table "public"."stg_programaciones_excel" drop constraint "stg_programaciones_excel_pkey";

alter table "public"."tipos_gasto_gestion" drop constraint "tipos_gasto_gestion_pkey";

alter table "public"."usuario_roles" drop constraint "usuario_roles_pkey";

alter table "public"."zonas" drop constraint "zonas_pkey";

drop index if exists "public"."agenda_actividades_pkey";

drop index if exists "public"."asesor_zonas_pkey";

drop index if exists "public"."asesor_zonas_usuario_id_zona_id_fecha_desde_key";

drop index if exists "public"."cargos_mora_cuota_id_fecha_calculo_key";

drop index if exists "public"."cargos_mora_pkey";

drop index if exists "public"."cartera_snapshot_diario_credito_id_fecha_key";

drop index if exists "public"."cartera_snapshot_diario_pkey";

drop index if exists "public"."cierre_movimientos_pkey";

drop index if exists "public"."cierres_diarios_pkey";

drop index if exists "public"."clientes_codigo_cliente_key";

drop index if exists "public"."clientes_pkey";

drop index if exists "public"."clientes_tipo_documento_numero_documento_key";

drop index if exists "public"."credito_participantes_credito_id_cliente_id_key";

drop index if exists "public"."credito_participantes_pkey";

drop index if exists "public"."creditos_numero_credito_key";

drop index if exists "public"."creditos_pkey";

drop index if exists "public"."cuotas_pkey";

drop index if exists "public"."cuotas_plan_pago_id_numero_cuota_key";

drop index if exists "public"."gastos_gestion_pkey";

drop index if exists "public"."gestiones_cobranza_pkey";

drop index if exists "public"."grupo_miembros_grupo_id_cliente_id_fecha_ingreso_key";

drop index if exists "public"."grupo_miembros_pkey";

drop index if exists "public"."grupos_codigo_grupo_key";

drop index if exists "public"."grupos_pkey";

drop index if exists "public"."idx_agenda_asignado_inicio";

drop index if exists "public"."idx_clientes_zona";

drop index if exists "public"."idx_creditos_asesor_estado";

drop index if exists "public"."idx_creditos_cliente";

drop index if exists "public"."idx_creditos_grupo";

drop index if exists "public"."idx_creditos_zona_estado";

drop index if exists "public"."idx_cuotas_vencimiento_estado";

drop index if exists "public"."idx_gastos_usuario_fecha";

drop index if exists "public"."idx_gestiones_asesor_fecha";

drop index if exists "public"."idx_gestiones_credito_fecha";

drop index if exists "public"."idx_grupos_zona_asesor";

drop index if exists "public"."idx_pago_aplicaciones_cuota";

drop index if exists "public"."idx_pagos_credito_fecha";

drop index if exists "public"."idx_promesas_fecha_estado";

drop index if exists "public"."idx_staging_hash";

drop index if exists "public"."pago_aplicaciones_pago_id_cuota_id_key";

drop index if exists "public"."pago_aplicaciones_pkey";

drop index if exists "public"."pagos_numero_recibo_key";

drop index if exists "public"."pagos_pkey";

drop index if exists "public"."perfiles_pkey";

drop index if exists "public"."planes_pago_credito_id_version_key";

drop index if exists "public"."planes_pago_pkey";

drop index if exists "public"."politicas_mora_pkey";

drop index if exists "public"."producto_aliases_fuente_alias_key";

drop index if exists "public"."producto_aliases_pkey";

drop index if exists "public"."productos_credito_codigo_key";

drop index if exists "public"."productos_credito_pkey";

drop index if exists "public"."promesas_pago_pkey";

drop index if exists "public"."resultados_gestion_codigo_key";

drop index if exists "public"."resultados_gestion_pkey";

drop index if exists "public"."roles_codigo_key";

drop index if exists "public"."roles_pkey";

drop index if exists "public"."stg_programaciones_excel_lote_id_hoja_numero_fila_key";

drop index if exists "public"."stg_programaciones_excel_pkey";

drop index if exists "public"."tipos_gasto_gestion_codigo_key";

drop index if exists "public"."tipos_gasto_gestion_pkey";

drop index if exists "public"."uq_cierre_usuario_zona_fecha";

drop index if exists "public"."uq_plan_vigente_por_credito";

drop index if exists "public"."usuario_roles_pkey";

drop index if exists "public"."zonas_codigo_key";

drop index if exists "public"."zonas_pkey";

drop table "public"."agenda_actividades";

drop table "public"."asesor_zonas";

drop table "public"."cargos_mora";

drop table "public"."cartera_snapshot_diario";

drop table "public"."cierre_movimientos";

drop table "public"."cierres_diarios";

drop table "public"."clientes";

drop table "public"."credito_participantes";

drop table "public"."creditos";

drop table "public"."cuotas";

drop table "public"."gastos_gestion";

drop table "public"."gestiones_cobranza";

drop table "public"."grupo_miembros";

drop table "public"."grupos";

drop table "public"."pago_aplicaciones";

drop table "public"."pagos";

drop table "public"."perfiles";

drop table "public"."planes_pago";

drop table "public"."politicas_mora";

drop table "public"."producto_aliases";

drop table "public"."productos_credito";

drop table "public"."promesas_pago";

drop table "public"."resultados_gestion";

drop table "public"."roles";

drop table "public"."stg_programaciones_excel";

drop table "public"."tipos_gasto_gestion";

drop table "public"."usuario_roles";

drop table "public"."zonas";


  create table "public"."agenda" (
    "id" uuid not null default gen_random_uuid(),
    "advisor_id" uuid not null,
    "credit_id" uuid not null,
    "scheduled_date" date not null,
    "scheduled_time" time without time zone,
    "status" text not null default 'pending'::text,
    "notes" text,
    "completed_at" timestamp with time zone,
    "rescheduled_to_id" uuid,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."agenda" enable row level security;


  create table "public"."credits" (
    "id" uuid not null default gen_random_uuid(),
    "advisor_id" uuid,
    "credit_number" text not null,
    "group_name" text not null,
    "status" text not null default 'active'::text,
    "disbursement_date" date,
    "original_amount" numeric(14,2) not null default 0,
    "outstanding_balance" numeric(14,2) not null default 0,
    "latitude" numeric(10,7),
    "longitude" numeric(10,7),
    "address" text,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now(),
    "group_id" uuid,
    "person_id" uuid
      );


alter table "public"."credits" enable row level security;


  create table "public"."daily_closures" (
    "id" uuid not null default gen_random_uuid(),
    "advisor_id" uuid not null,
    "closure_date" date not null,
    "total_agenda" integer not null default 0,
    "completed_agenda" integer not null default 0,
    "pending_agenda" integer not null default 0,
    "total_collected" numeric(14,2) not null default 0,
    "notes" text,
    "closed_at" timestamp with time zone not null default now(),
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."daily_closures" enable row level security;


  create table "public"."group_members" (
    "id" uuid not null default gen_random_uuid(),
    "group_id" uuid not null,
    "person_id" uuid not null,
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."group_members" enable row level security;


  create table "public"."groups" (
    "id" uuid not null default gen_random_uuid(),
    "name" text not null,
    "address" text,
    "is_active" boolean not null default true,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."groups" enable row level security;


  create table "public"."payments" (
    "id" uuid not null default gen_random_uuid(),
    "credit_id" uuid not null,
    "agenda_id" uuid,
    "advisor_id" uuid not null,
    "amount" numeric(14,2) not null,
    "payment_date" timestamp with time zone not null default now(),
    "payment_method" text,
    "reference" text,
    "notes" text,
    "created_at" timestamp with time zone not null default now()
      );


alter table "public"."payments" enable row level security;


  create table "public"."persons" (
    "id" uuid not null default gen_random_uuid(),
    "full_name" text not null,
    "identification" text,
    "phone" text,
    "address" text,
    "is_active" boolean not null default true,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."persons" enable row level security;


  create table "public"."profiles" (
    "id" uuid not null,
    "full_name" text not null,
    "role" text not null default 'advisor'::text,
    "is_active" boolean not null default true,
    "created_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."profiles" enable row level security;

drop type "public"."canal_gestion";

drop type "public"."estado_actividad";

drop type "public"."estado_cargo_mora";

drop type "public"."estado_cierre";

drop type "public"."estado_credito";

drop type "public"."estado_cuota";

drop type "public"."estado_gasto";

drop type "public"."estado_pago";

drop type "public"."estado_promesa";

drop type "public"."estado_registro";

drop type "public"."medio_pago";

drop type "public"."modalidad_credito";

drop type "public"."periodicidad_pago";

drop type "public"."prioridad_actividad";

drop type "public"."tipo_actividad";

drop type "public"."tipo_calculo_mora";

drop type "public"."tipo_movimiento_cierre";

drop type "public"."tipo_operacion_credito";

drop type "public"."tipo_plan_pago";

CREATE UNIQUE INDEX agenda_pkey ON public.agenda USING btree (id);

CREATE UNIQUE INDEX credits_credit_number_key ON public.credits USING btree (credit_number);

CREATE UNIQUE INDEX credits_pkey ON public.credits USING btree (id);

CREATE UNIQUE INDEX daily_closures_advisor_id_closure_date_key ON public.daily_closures USING btree (advisor_id, closure_date);

CREATE UNIQUE INDEX daily_closures_pkey ON public.daily_closures USING btree (id);

CREATE UNIQUE INDEX group_members_group_id_person_id_key ON public.group_members USING btree (group_id, person_id);

CREATE UNIQUE INDEX group_members_pkey ON public.group_members USING btree (id);

CREATE UNIQUE INDEX groups_pkey ON public.groups USING btree (id);

CREATE INDEX idx_agenda_advisor_date ON public.agenda USING btree (advisor_id, scheduled_date);

CREATE INDEX idx_agenda_credit_id ON public.agenda USING btree (credit_id);

CREATE INDEX idx_agenda_status ON public.agenda USING btree (status);

CREATE INDEX idx_credits_advisor_id ON public.credits USING btree (advisor_id);

CREATE INDEX idx_credits_group_id ON public.credits USING btree (group_id);

CREATE INDEX idx_credits_person_id ON public.credits USING btree (person_id);

CREATE INDEX idx_daily_closures_advisor_date ON public.daily_closures USING btree (advisor_id, closure_date);

CREATE INDEX idx_group_members_group_id ON public.group_members USING btree (group_id);

CREATE INDEX idx_group_members_person_id ON public.group_members USING btree (person_id);

CREATE INDEX idx_payments_advisor_id ON public.payments USING btree (advisor_id);

CREATE INDEX idx_payments_agenda_id ON public.payments USING btree (agenda_id);

CREATE INDEX idx_payments_credit_id ON public.payments USING btree (credit_id);

CREATE UNIQUE INDEX payments_pkey ON public.payments USING btree (id);

CREATE UNIQUE INDEX persons_pkey ON public.persons USING btree (id);

CREATE UNIQUE INDEX profiles_pkey ON public.profiles USING btree (id);

alter table "public"."agenda" add constraint "agenda_pkey" PRIMARY KEY using index "agenda_pkey";

alter table "public"."credits" add constraint "credits_pkey" PRIMARY KEY using index "credits_pkey";

alter table "public"."daily_closures" add constraint "daily_closures_pkey" PRIMARY KEY using index "daily_closures_pkey";

alter table "public"."group_members" add constraint "group_members_pkey" PRIMARY KEY using index "group_members_pkey";

alter table "public"."groups" add constraint "groups_pkey" PRIMARY KEY using index "groups_pkey";

alter table "public"."payments" add constraint "payments_pkey" PRIMARY KEY using index "payments_pkey";

alter table "public"."persons" add constraint "persons_pkey" PRIMARY KEY using index "persons_pkey";

alter table "public"."profiles" add constraint "profiles_pkey" PRIMARY KEY using index "profiles_pkey";

alter table "public"."agenda" add constraint "agenda_advisor_id_fkey" FOREIGN KEY (advisor_id) REFERENCES public.profiles(id) ON DELETE RESTRICT not valid;

alter table "public"."agenda" validate constraint "agenda_advisor_id_fkey";

alter table "public"."agenda" add constraint "agenda_credit_id_fkey" FOREIGN KEY (credit_id) REFERENCES public.credits(id) ON DELETE CASCADE not valid;

alter table "public"."agenda" validate constraint "agenda_credit_id_fkey";

alter table "public"."agenda" add constraint "agenda_rescheduled_to_id_fkey" FOREIGN KEY (rescheduled_to_id) REFERENCES public.agenda(id) ON DELETE SET NULL not valid;

alter table "public"."agenda" validate constraint "agenda_rescheduled_to_id_fkey";

alter table "public"."agenda" add constraint "agenda_status_check" CHECK ((status = ANY (ARRAY['pending'::text, 'completed'::text, 'cancelled'::text, 'rescheduled'::text]))) not valid;

alter table "public"."agenda" validate constraint "agenda_status_check";

alter table "public"."credits" add constraint "credits_advisor_id_fkey" FOREIGN KEY (advisor_id) REFERENCES public.profiles(id) ON DELETE SET NULL not valid;

alter table "public"."credits" validate constraint "credits_advisor_id_fkey";

alter table "public"."credits" add constraint "credits_borrower_check" CHECK ((((group_id IS NOT NULL) AND (person_id IS NULL)) OR ((group_id IS NULL) AND (person_id IS NOT NULL)))) not valid;

alter table "public"."credits" validate constraint "credits_borrower_check";

alter table "public"."credits" add constraint "credits_credit_number_key" UNIQUE using index "credits_credit_number_key";

alter table "public"."credits" add constraint "credits_group_id_fkey" FOREIGN KEY (group_id) REFERENCES public.groups(id) ON DELETE RESTRICT not valid;

alter table "public"."credits" validate constraint "credits_group_id_fkey";

alter table "public"."credits" add constraint "credits_person_id_fkey" FOREIGN KEY (person_id) REFERENCES public.persons(id) ON DELETE RESTRICT not valid;

alter table "public"."credits" validate constraint "credits_person_id_fkey";

alter table "public"."credits" add constraint "credits_status_check" CHECK ((status = ANY (ARRAY['active'::text, 'completed'::text, 'cancelled'::text, 'defaulted'::text]))) not valid;

alter table "public"."credits" validate constraint "credits_status_check";

alter table "public"."daily_closures" add constraint "daily_closures_advisor_id_closure_date_key" UNIQUE using index "daily_closures_advisor_id_closure_date_key";

alter table "public"."daily_closures" add constraint "daily_closures_advisor_id_fkey" FOREIGN KEY (advisor_id) REFERENCES public.profiles(id) ON DELETE RESTRICT not valid;

alter table "public"."daily_closures" validate constraint "daily_closures_advisor_id_fkey";

alter table "public"."group_members" add constraint "group_members_group_id_fkey" FOREIGN KEY (group_id) REFERENCES public.groups(id) ON DELETE CASCADE not valid;

alter table "public"."group_members" validate constraint "group_members_group_id_fkey";

alter table "public"."group_members" add constraint "group_members_group_id_person_id_key" UNIQUE using index "group_members_group_id_person_id_key";

alter table "public"."group_members" add constraint "group_members_person_id_fkey" FOREIGN KEY (person_id) REFERENCES public.persons(id) ON DELETE CASCADE not valid;

alter table "public"."group_members" validate constraint "group_members_person_id_fkey";

alter table "public"."payments" add constraint "payments_advisor_id_fkey" FOREIGN KEY (advisor_id) REFERENCES public.profiles(id) ON DELETE RESTRICT not valid;

alter table "public"."payments" validate constraint "payments_advisor_id_fkey";

alter table "public"."payments" add constraint "payments_agenda_id_fkey" FOREIGN KEY (agenda_id) REFERENCES public.agenda(id) ON DELETE SET NULL not valid;

alter table "public"."payments" validate constraint "payments_agenda_id_fkey";

alter table "public"."payments" add constraint "payments_amount_check" CHECK ((amount > (0)::numeric)) not valid;

alter table "public"."payments" validate constraint "payments_amount_check";

alter table "public"."payments" add constraint "payments_credit_id_fkey" FOREIGN KEY (credit_id) REFERENCES public.credits(id) ON DELETE RESTRICT not valid;

alter table "public"."payments" validate constraint "payments_credit_id_fkey";

alter table "public"."profiles" add constraint "profiles_id_fkey" FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE not valid;

alter table "public"."profiles" validate constraint "profiles_id_fkey";

alter table "public"."profiles" add constraint "profiles_role_check" CHECK ((role = ANY (ARRAY['advisor'::text, 'supervisor'::text, 'admin'::text]))) not valid;

alter table "public"."profiles" validate constraint "profiles_role_check";

CREATE TRIGGER agenda_set_updated_at BEFORE UPDATE ON public.agenda FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER credits_set_updated_at BEFORE UPDATE ON public.credits FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER groups_set_updated_at BEFORE UPDATE ON public.groups FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER persons_set_updated_at BEFORE UPDATE ON public.persons FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER profiles_set_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

drop trigger if exists "on_auth_user_created" on "auth"."users";


