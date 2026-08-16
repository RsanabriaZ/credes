# AGENTS.md

# Credes — Sistema de Gestión de Créditos y Cobranza

## 1. Propósito del proyecto

Credes es una plataforma para gestionar créditos, cobranza, seguimiento de mora y trabajo de campo para una institución de microfinanzas.

La institución puede otorgar créditos a grupos de personas, por lo que la unidad principal de gestión operativa del sistema es el **crédito**, no el cliente individual.

Credes tendrá inicialmente dos interfaces:

- Aplicación móvil para asesores.
- Aplicación web para supervisores y administración.

El MVP debe priorizar:

- Gestión de créditos.
- Planes de pago.
- Seguimiento de mora.
- Agenda de asesores.
- Visitas y gestiones de campo.
- Registro de pagos.
- Motivos de incumplimiento.
- Próximas acciones.
- Gastos de gestión.
- Cierre diario.
- Supervisión de cartera y asesores.

---

# 2. Stack tecnológico actual

## 2.1 Aplicación móvil

La aplicación móvil de Credes está desarrollada con:

- React Native.
- TypeScript.
- Ignite.
- Plantilla **Ignite Red**.

La plantilla Ignite Red existente en el repositorio es la base arquitectónica de la aplicación móvil.

Codex NO debe tratar el proyecto como una aplicación React Native genérica.

Antes de implementar cualquier funcionalidad móvil debe inspeccionar y comprender la estructura, componentes, convenciones, navegación, estilos, utilidades y patrones definidos por Ignite Red y por el proyecto existente.

## 2.2 Backend y base de datos

Credes utiliza **Supabase**.

Supabase es parte oficial del stack y puede utilizarse para:

- PostgreSQL.
- Authentication.
- Storage.
- Row Level Security.
- Realtime cuando aporte valor.
- Edge Functions cuando exista una razón clara.
- RPC/PostgreSQL Functions cuando sean apropiadas.

No introducir otro backend, base de datos, sistema de autenticación o proveedor de almacenamiento sin una decisión explícita del proyecto.

---

# 3. Ignite Red es la fuente de verdad para la aplicación móvil

La aplicación fue creada utilizando la plantilla **Ignite Red**.

Las reglas, patrones y convenciones existentes en dicha plantilla deben respetarse.

Esto incluye, entre otros:

- estructura de carpetas;
- organización de pantallas;
- componentes;
- navegación;
- theming;
- estilos;
- tipografía;
- spacing;
- manejo de assets;
- hooks;
- utilidades;
- configuración;
- TypeScript;
- aliases;
- testing;
- linting;
- formatting;
- scripts;
- patrones de estado;
- patrones de formularios cuando existan;
- convenciones de nombres.

Antes de crear una nueva implementación, Codex debe buscar cómo Ignite Red o el código existente resuelve un problema equivalente.

La prioridad es:

1. Convenciones existentes del repositorio.
2. Reglas y patrones de Ignite Red.
3. Componentes/utilidades existentes.
4. Extender patrones existentes.
5. Crear una solución nueva únicamente cuando las anteriores no sean suficientes.

No reemplazar patrones de Ignite Red por preferencias personales del agente.

---

# 4. Regla obligatoria para Codex sobre Ignite

Antes de modificar código React Native, Codex debe:

1. Inspeccionar la estructura actual del proyecto.
2. Leer la documentación disponible dentro del repositorio.
3. Leer los archivos README/AGENTS/instrucciones relevantes.
4. Revisar cómo están implementadas pantallas existentes.
5. Revisar los componentes compartidos existentes.
6. Revisar el sistema de navegación.
7. Revisar el theme.
8. Revisar las convenciones de estilos.
9. Revisar los servicios y acceso a datos existentes.
10. Revisar tests relacionados cuando existan.

No asumir que una práctica común de React Native es automáticamente correcta para este proyecto.

Si Ignite Red ya define una forma de resolver algo, utilizarla salvo que exista una razón técnica clara para no hacerlo.

---

# 5. No duplicar componentes de Ignite Red

Antes de crear componentes como:

Button
Text
TextField
Screen
Card
Header
Icon
ListItem
EmptyState

o equivalentes, verificar si Ignite Red o Credes ya proporciona uno.

Evitar crear:

CustomButton
AppButton
PrimaryButton
MyButton

si el componente existente puede extenderse o configurarse.

La reutilización del design system existente tiene prioridad.

---

# 6. Theme de Ignite

Los estilos deben utilizar el sistema de theme definido por el proyecto.

Evitar valores visuales arbitrarios dentro de las pantallas.

Preferir tokens existentes para:

- colors;
- spacing;
- typography;
- border radius;
- shadows;
- layout.

Incorrecto:

style={{
  padding: 17,
  color: "#123456",
  fontSize: 15
}}

si esos valores ya existen en el theme.

Preferir las APIs y patrones definidos por Ignite Red.

Los diseños visuales de Credes deben integrarse al theme existente en lugar de crear un segundo sistema de estilos paralelo.

---

# 7. Navegación

La navegación debe seguir la solución y estructura definida por Ignite Red y el proyecto existente.

Antes de agregar una pantalla:

1. Revisar navigators existentes.
2. Revisar tipos de rutas.
3. Revisar patrones de parámetros.
4. Revisar autenticación/navegación protegida.
5. Agregar la pantalla siguiendo el mismo patrón.

No introducir otra librería de navegación si el proyecto ya tiene una configurada.

Mantener navegación type-safe.

---

# 8. React Native

Las funcionalidades deben diseñarse considerando que se ejecutarán en dispositivos móviles reales.

Siempre considerar:

- iOS;
- Android;
- teclado;
- safe areas;
- permisos;
- conectividad limitada;
- tamaños de pantalla;
- rendimiento;
- lifecycle de la aplicación.

Evitar asumir comportamiento web dentro de React Native.

No utilizar APIs del navegador directamente salvo que exista una implementación multiplataforma explícita.

---

# 9. Supabase

Supabase es el backend principal de Credes.

La integración debe centralizarse y seguir los patrones existentes del repositorio.

No crear clientes Supabase independientes en múltiples archivos.

Debe existir una configuración centralizada equivalente a:

supabaseClient

o la abstracción que ya exista en el proyecto.

Antes de crearla, comprobar si ya existe.

---

# 10. Supabase Authentication

Cuando Credes utilice autenticación, debe utilizar Supabase Auth salvo que exista una decisión explícita diferente.

El flujo inicial del MVP móvil requiere:

- Login.
- Logout.
- Persistencia de sesión.
- Restauración de sesión al abrir la aplicación.
- Protección de pantallas autenticadas.

El MVP NO requiere inicialmente:

- registro público;
- creación de cuenta desde la aplicación;
- recuperación de contraseña desde la aplicación.

Las cuentas serán administradas según los procesos definidos por la empresa.

---

# 11. Supabase Session

La sesión debe manejarse utilizando los mecanismos oficiales de Supabase y los patrones existentes de Ignite.

No guardar manualmente passwords.

No almacenar tokens en lugares inseguros.

No crear sistemas paralelos de autenticación.

La aplicación debe manejar correctamente:

- sesión válida;
- sesión expirada;
- refresh;
- logout;
- usuario no autenticado;
- errores de red.

---

# 12. Supabase Database

PostgreSQL de Supabase es la fuente principal de datos.

Convenciones preferidas:

- snake_case para tablas;
- snake_case para columnas;
- UUID para identificadores cuando corresponda;
- foreign keys explícitas;
- constraints;
- índices;
- timestamps;
- migraciones.

Ejemplos:

credits
clients
credit_members
payment_plans
installments
payments
payment_allocations
managements
visits
follow_ups
promises
management_expenses
agendas
agenda_items
daily_closings

---

# 13. Supabase Row Level Security

Row Level Security debe considerarse parte fundamental de la seguridad.

No confiar en filtros del frontend como mecanismo de autorización.

Incorrecto:

supabase
  .from("credits")
  .select("*")
  .eq("advisor_id", currentUser.id)

y asumir que eso protege los datos.

Ese filtro puede ser útil funcionalmente, pero la autorización debe existir también mediante RLS u otra capa segura.

Ejemplo conceptual:

Advisor A
→ puede consultar únicamente créditos que tenga autorizados.

Supervisor
→ puede consultar créditos correspondientes a los asesores bajo su supervisión.

Administrador
→ puede tener permisos adicionales.

Las políticas exactas deben definirse según el modelo de roles.

---

# 14. Supabase keys

Nunca exponer:

- service_role key;
- database password;
- secretos privados.

La aplicación móvil únicamente puede utilizar credenciales diseñadas para clientes públicos, protegidas por las políticas correspondientes.

Nunca incluir secretos en:

- código;
- commits;
- fixtures;
- tests;
- logs.

Utilizar el sistema de variables de entorno/configuración definido por Ignite Red.

---

# 15. Supabase migrations

Todos los cambios al esquema de Supabase deben realizarse mediante migraciones versionadas cuando la infraestructura del proyecto lo permita.

No depender de cambios manuales realizados únicamente desde Supabase Dashboard.

Una modificación de base de datos debe poder reproducirse en:

- desarrollo;
- testing;
- staging;
- producción.

Codex debe evitar modificar producción manualmente.

---

# 16. Supabase generated types

Cuando el proyecto utilice tipos generados desde Supabase, estos deben considerarse la fuente de verdad para el esquema de base de datos.

No mantener manualmente una segunda definición incompatible del mismo esquema.

Cuando una migración cambie el esquema:

1. Crear/aplicar migración.
2. Regenerar tipos cuando corresponda.
3. Actualizar servicios.
4. Actualizar domain models si corresponde.
5. Actualizar tests.

No editar directamente archivos autogenerados.

---

# 17. Acceso a Supabase desde UI

Evitar consultas complejas directamente dentro de componentes visuales.

Incorrecto conceptualmente:

function CreditScreen() {
  // múltiples queries y reglas financieras aquí
}

Preferir:

Screen
  ↓
Hook / Service / Use Case
  ↓
Supabase

Las pantallas deben concentrarse principalmente en:

- render;
- interacción;
- estados visuales.

La lógica de negocio debe estar fuera de los componentes cuando tenga complejidad significativa.

---

# 18. Operaciones críticas en Supabase

Operaciones financieras que requieran múltiples modificaciones deben ejecutarse atómicamente.

Ejemplo:

registerPayment

puede necesitar:

1. crear pago;
2. aplicar pago a cuotas;
3. actualizar estado de cuotas;
4. actualizar estado del crédito;
5. registrar auditoría.

No ejecutar cinco operaciones independientes desde React Native si una falla puede dejar información inconsistente.

Utilizar una transacción del lado de PostgreSQL/backend mediante la solución apropiada.

---

# 19. Edge Functions

No crear Supabase Edge Functions automáticamente para toda operación.

Utilizarlas cuando exista una razón concreta, por ejemplo:

- integración con servicios externos;
- uso de secretos;
- operaciones que no deben ejecutarse desde cliente;
- lógica backend específica.

Para operaciones puramente transaccionales sobre PostgreSQL puede ser más apropiado utilizar funciones/RPC según el caso.

Elegir la solución más simple que mantenga seguridad e integridad.

---

# 20. Realtime

No activar Supabase Realtime por defecto.

Usarlo únicamente cuando la funcionalidad realmente requiera actualizaciones en tiempo real.

Ejemplos potenciales:

- dashboard supervisor;
- cambios de agenda;
- actualización operativa.

Para datos que pueden refrescarse normalmente, preferir una solución más simple.

---

# 21. Storage

Supabase Storage puede utilizarse para archivos como:

- comprobantes;
- recibos;
- fotografías relacionadas con gestiones;
- documentos permitidos por negocio.

Los buckets y políticas deben respetar permisos.

No hacer buckets públicos por conveniencia si contienen información privada.

---

# 22. Principios del dominio

## 22.1 El crédito es la unidad principal de gestión

Una de las reglas más importantes de Credes es:

> Las gestiones operativas deben realizarse principalmente sobre el crédito y no sobre el cliente.

Esto es necesario porque un crédito puede pertenecer a un grupo compuesto por varias personas.

Por lo tanto, entidades como:

- pagos;
- visitas;
- gestiones;
- seguimientos;
- promesas;
- incumplimientos;
- gastos de gestión;

deben estar relacionadas principalmente con:

credit_id

y no únicamente con:

client_id

Cuando sea necesario registrar qué miembro del grupo realizó una acción específica, se podrá agregar además una referencia al cliente.

Ejemplo:

Payment
- credit_id
- client_id nullable

En este caso:

- credit_id identifica el crédito al que se aplica el pago.
- client_id identifica opcionalmente qué miembro realizó el pago.

---

# 23. Modelo conceptual principal

El modelo general debe considerar al menos:

User
Advisor
Supervisor

Client

Credit
CreditMember

PaymentPlan
Installment

Payment
PaymentAllocation

Management
Visit
FollowUp
Promise

ManagementExpense

Agenda
AgendaItem

DailyClosing

---

# 24. Relaciones principales

Client
  ↓
CreditMember
  ↓
Credit

Credit
  ├── CreditMember
  ├── PaymentPlan
  ├── Payment
  ├── Management
  ├── Visit
  ├── FollowUp
  ├── Promise
  └── ManagementExpense

PaymentPlan
  ↓
Installment

Advisor
  ├── Credit
  ├── Agenda
  ├── Visit
  ├── Management
  ├── ManagementExpense
  └── DailyClosing

No duplicar información que pueda obtenerse mediante relaciones.

---

# 25. Clientes

Un cliente representa una persona.

Un cliente puede participar en diferentes créditos a lo largo del tiempo.

Nunca asumir:

Client = Credit

La relación entre clientes y créditos debe realizarse mediante una entidad intermedia:

CreditMember

Campos conceptuales:

- id
- credit_id
- client_id
- role
- joined_at
- status

---

# 26. Créditos

Credit representa el préstamo otorgado y debe ser una de las entidades centrales.

Campos conceptuales:

- id
- credit_number
- advisor_id
- status
- original_amount
- current_balance
- disbursement_date
- maturity_date
- payment_frequency
- term
- created_at
- updated_at

No agregar campos especulativos sin necesidad funcional.

---

# 27. Plan de pagos

Cada desembolso genera un plan de pagos.

Credit
  ↓
PaymentPlan
  ↓
Installment

Installment puede contener:

- id
- payment_plan_id
- installment_number
- due_date
- principal_amount
- interest_amount
- total_amount
- paid_amount
- remaining_amount
- status

Estados conceptuales:

- pending
- partial
- paid
- overdue

La mora debe derivarse principalmente de cuotas vencidas y pagos.

---

# 28. Pagos

Los pagos deben asociarse principalmente al crédito.

Payment:

- id
- credit_id
- client_id nullable
- advisor_id
- amount
- payment_date
- payment_method
- reference
- notes
- created_at

Para distribución entre cuotas:

PaymentAllocation:

- id
- payment_id
- installment_id
- amount

Los pagos son operaciones financieras críticas.

Deben:

- validarse;
- ser auditables;
- soportar idempotencia;
- evitar duplicados;
- mantener consistencia transaccional.

---

# 29. Mora

La mora debe derivarse del plan de pagos.

Conceptualmente:

overdue_amount =
sum(remaining_amount de cuotas vencidas)

Información relevante:

- días de mora;
- monto vencido;
- cuotas vencidas;
- fecha de cuota vencida más antigua.

Evitar duplicar valores derivados salvo que exista una necesidad de rendimiento claramente definida.

---

# 30. Gestiones

Management representa una acción realizada sobre un crédito.

Ejemplos:

- llamada;
- mensaje;
- visita;
- negociación;
- seguimiento;
- cobranza;
- otra gestión.

Puede producir:

- pago;
- promesa;
- incumplimiento;
- próxima acción;
- gasto.

---

# 31. Visitas

Visit representa una gestión presencial.

Campos conceptuales:

- id
- credit_id
- advisor_id
- agenda_item_id nullable
- started_at
- completed_at
- latitude
- longitude
- result
- notes
- created_at

---

# 32. Flujo de visita

Flujo conceptual:

1. Identificar crédito.
2. Iniciar visita.
3. Registrar gestión.
4. Registrar pago si existe.
5. Registrar incumplimiento si corresponde.
6. Registrar próxima acción.
7. Registrar gastos de gestión.
8. Registrar observaciones.
9. Finalizar visita.
10. Mostrar resumen.

El flujo debe adaptarse al resultado.

No todos los pasos son necesariamente obligatorios.

---

# 33. Motivos de incumplimiento

Cuando no se realice el pago esperado, el asesor debe registrar el motivo.

Ejemplos:

- falta de liquidez;
- negocio cerrado;
- cliente ausente;
- enfermedad;
- promesa incumplida;
- desacuerdo con saldo;
- otro.

Preferir catálogos configurables cuando estos valores puedan cambiar.

---

# 34. Próximas acciones

Una gestión puede generar una próxima acción.

FollowUp:

- id
- credit_id
- management_id
- advisor_id
- action_type
- scheduled_at
- notes
- status
- completed_at

Las próximas acciones deben poder alimentar la agenda.

---

# 35. Promesas de pago

Promise:

- id
- credit_id
- management_id
- promised_amount
- promised_date
- status
- fulfilled_at
- notes

Estados conceptuales:

- pending
- fulfilled
- partially_fulfilled
- broken
- cancelled

---

# 36. Gastos de gestión

Durante una visita o gestión, el asesor puede registrar múltiples gastos.

Ejemplos:

- gasolina;
- transporte;
- parqueo;
- gasto menor;
- otro.

ManagementExpense:

- id
- advisor_id
- credit_id nullable
- management_id nullable
- visit_id nullable
- category_id
- amount
- description
- expense_date
- receipt_url nullable
- latitude nullable
- longitude nullable
- created_at

La interfaz debe permitir:

"Agregar gasto"

No limitar una visita a un solo gasto.

---

# 37. Agenda

La agenda semanal puede contener:

- visitas;
- seguimientos;
- promesas;
- próximas acciones;
- otras gestiones.

AgendaItem:

- id
- agenda_id
- credit_id
- type
- scheduled_at
- status
- priority
- notes

Estados:

- pending
- in_progress
- completed
- cancelled
- rescheduled

---

# 38. Mapa

El asesor debe poder visualizar visitas programadas geográficamente.

Debe permitir:

- visualizar visitas;
- seleccionar crédito;
- consultar información;
- iniciar navegación cuando corresponda;
- iniciar visita.

Nunca inventar coordenadas.

---

# 39. Cierre diario

El cierre diario es la última actividad del flujo del asesor.

DailyClosing:

- id
- advisor_id
- closing_date
- total_visits
- completed_visits
- total_payments
- total_collected
- total_expenses
- notes
- closed_at

Antes de confirmar debe mostrarse un resumen.

Evitar modificar cierres históricos sin un proceso explícito de reapertura/corrección.

---

# 40. Pantallas principales del asesor

La aplicación móvil debe contemplar:

- Login.
- Inicio.
- Créditos.
- Detalle del crédito.
- Agenda.
- Mapa de visitas.
- Flujo de visita.
- Cobro.
- Gastos de gestión.
- Resumen de visita.
- Cierre del día.

---

# 41. Login

El MVP requiere únicamente:

- usuario/email;
- contraseña;
- iniciar sesión.

No requiere:

- crear cuenta;
- recuperación de contraseña.

La autenticación debe integrarse con Supabase Auth siguiendo la arquitectura existente de Ignite Red.

---

# 42. Inicio

Debe mostrar información operativa del día:

- resumen;
- visitas;
- cobros;
- pendientes;
- agenda;
- acceso al mapa;
- acceso al cierre del día.

---

# 43. Supervisor

La aplicación web de supervisor debe contemplar:

- Dashboard.
- Cartera.
- Créditos.
- Mora.
- Asesores.
- Agenda.
- Visitas.
- Gestiones.
- Pagos.
- Gastos.
- Cierres diarios.

La aplicación web puede tener una arquitectura diferente a Ignite.

Las reglas específicas de Ignite Red aplican principalmente a la aplicación React Native.

---

# 44. Dinero

Nunca utilizar floating point sin control para representar dinero.

En PostgreSQL preferir:

NUMERIC

Las operaciones financieras deben evitar errores de precisión.

---

# 45. Fechas

Distinguir:

- DATE;
- TIMESTAMPTZ;
- fecha/hora de negocio;
- timestamps de sistema.

Preferir timestamps de sistema almacenados consistentemente y convertirlos para presentación en UI.

---

# 46. Auditoría

Operaciones importantes deben ser auditables.

Considerar:

- created_at;
- created_by;
- updated_at;
- updated_by.

Especialmente:

- pagos;
- créditos;
- gastos;
- cierres;
- operaciones financieras.

Evitar hard delete de información financiera.

Preferir cancelación/reversión explícita.

---

# 47. Trabajo offline

La aplicación React Native será utilizada en campo.

La arquitectura debe considerar conectividad limitada.

No implementar un sistema offline complejo prematuramente, pero evitar decisiones que lo hagan imposible posteriormente.

Especial cuidado con pagos y sincronización.

---

# 48. Idempotencia

Operaciones críticas desde móvil deben soportar reintentos.

Especialmente:

registerPayment()

Utilizar una estrategia como:

idempotency_key

cuando corresponda.

Una pérdida de conexión seguida de retry nunca debe generar automáticamente dos pagos.

---

# 49. Geolocalización

Manejar correctamente:

- permisos;
- GPS desactivado;
- errores;
- precisión;
- ausencia de ubicación.

No inventar ubicación.

No bloquear una gestión por GPS salvo regla explícita de negocio.

---

# 50. UX móvil

La aplicación está diseñada para asesores trabajando en campo.

Priorizar:

- acciones rápidas;
- botones claros;
- formularios cortos;
- información crítica primero;
- selección sobre escritura;
- feedback inmediato;
- estados de carga;
- estados vacíos;
- manejo de errores.

---

# 51. TypeScript

Evitar `any`.

Preferir:

- tipos explícitos;
- unions;
- tipos generados;
- validación runtime de entradas externas.

No confundir TypeScript con validación de seguridad.

---

# 52. Base de datos

Preferir relaciones reales mediante foreign keys.

Incorrecto:

payment.credit_number

como única relación.

Correcto:

payment.credit_id → credits.id

Agregar índices basándose en patrones reales de consulta.

---

# 53. Testing

Priorizar tests para:

- generación de cuotas;
- mora;
- pagos;
- pagos parciales;
- distribución de pagos;
- idempotencia;
- promesas;
- cierre diario;
- permisos;
- RLS cuando sea posible.

Los principales flujos deben tener pruebas adecuadas.

---

# 54. Casos financieros mínimos

Considerar:

- pago exacto;
- pago parcial;
- pago de múltiples cuotas;
- pago adelantado;
- cuota vencida;
- múltiples cuotas vencidas;
- retry del mismo pago;
- crédito completamente pagado;
- crédito sin pagos.

No diseñar únicamente para el happy path.

---

# 55. Importaciones

La información puede provenir inicialmente de Excel.

Proceso esperado:

1. Leer.
2. Validar.
3. Normalizar.
4. Detectar duplicados.
5. Mostrar errores.
6. Importar.

Nunca insertar datos externos directamente sin validación.

---

# 56. No sobreconstruir

No implementar prematuramente:

- microservicios;
- CQRS;
- event sourcing;
- Kafka;
- motores avanzados de rutas;
- IA de cobranza;
- infraestructura distribuida innecesaria.

Preferir una arquitectura simple y modular.

---

# 57. Regla para nuevas dependencias

Antes de instalar cualquier paquete npm:

1. Revisar package.json.
2. Revisar si Ignite ya proporciona una solución.
3. Revisar si existe una utilidad equivalente.
4. Determinar si realmente es necesaria.

No instalar una dependencia simplemente porque el agente está acostumbrado a utilizarla.

---

# 58. Regla para cambios de arquitectura

Codex NO debe cambiar unilateralmente:

- navegación;
- state management;
- sistema de estilos;
- estructura Ignite;
- Supabase;
- autenticación;
- librerías fundamentales;
- estrategia de configuración;
- estructura general del proyecto.

Si una tarea parece requerir un cambio arquitectónico significativo, debe explicar primero la necesidad antes de implementarlo.

---

# 59. Antes de implementar

Codex debe ejecutar mentalmente este checklist:

1. ¿Qué módulo estoy modificando?
2. ¿Existe algo equivalente?
3. ¿Cómo lo hace Ignite Red?
4. ¿Qué componentes ya existen?
5. ¿Qué reglas del theme debo usar?
6. ¿Necesito Supabase?
7. ¿Qué tabla/relación necesito?
8. ¿Existe RLS?
9. ¿Necesito una migración?
10. ¿Es una operación financiera?
11. ¿Necesita transacción?
12. ¿Necesita idempotencia?
13. ¿Qué ocurre offline?
14. ¿Qué ocurre si falla?
15. ¿Qué tests necesito?

---

# 60. Al modificar Supabase

Seguir este orden:

1. Inspeccionar esquema actual.
2. Revisar migraciones existentes.
3. Diseñar cambio.
4. Crear migración.
5. Crear constraints.
6. Crear foreign keys.
7. Evaluar índices.
8. Revisar RLS.
9. Actualizar/regenerar tipos.
10. Actualizar servicios.
11. Actualizar UI.
12. Agregar tests.

No comenzar modificando la UI para después improvisar el esquema.

---

# 61. Al implementar una pantalla

Seguir este orden:

1. Revisar diseños existentes.
2. Revisar pantallas similares.
3. Revisar componentes Ignite.
4. Revisar theme.
5. Revisar navegación.
6. Identificar datos necesarios.
7. Implementar estados.
8. Integrar datos.
9. Manejar loading.
10. Manejar empty.
11. Manejar error.
12. Manejar success.
13. Probar Android/iOS cuando corresponda.

---

# 62. Nomenclatura

El código debe utilizar inglés.

Ejemplos:

Credit
Payment
Advisor
Visit
Management
Expense
DailyClosing

La interfaz debe utilizar español.

Ejemplos:

Crédito
Pago
Asesor
Visita
Gestión
Gasto
Cierre del día

---

# 63. Prioridad de instrucciones

Cuando existan varias formas de implementar algo, Codex debe respetar este orden:

1. Reglas explícitas de este AGENTS.md.
2. Reglas/instrucciones específicas existentes en el repositorio.
3. Arquitectura y convenciones de Ignite Red.
4. Patrones ya utilizados por Credes.
5. Documentación oficial de las tecnologías utilizadas.
6. Buenas prácticas generales de React Native/TypeScript.
7. Preferencias personales del agente.

Nunca ignorar una convención existente simplemente porque existe otra forma técnicamente válida de hacerlo.

---

# 64. Flujo principal del MVP

El flujo operativo principal es:

1. Existen créditos.
2. Cada crédito tiene su plan de pagos.
3. Se identifican créditos con mora.
4. Se generan seguimientos.
5. Se organizan gestiones.
6. Se genera la agenda semanal.
7. El asesor consulta su agenda.
8. Realiza una visita.
9. Registra la gestión.
10. Registra pago si corresponde.
11. Registra motivo de incumplimiento si corresponde.
12. Registra próxima acción y fecha.
13. Registra uno o múltiples gastos de gestión.
14. Finaliza la visita.
15. Consulta el resumen.
16. Continúa con su agenda.
17. Al terminar la jornada realiza el cierre del día.
18. El supervisor consulta resultados.

---

# 65. Regla de dominio final

Cuando exista duda entre relacionar una operación de cobranza con:

Client

o:

Credit

preferir:

Credit

Ejemplos:

Nombre
→ Client

Documento
→ Client

Teléfono
→ Client

Crédito otorgado
→ Credit

Saldo
→ Credit

Mora
→ Credit

Plan de pagos
→ Credit

Pago
→ Credit

Visita de cobranza
→ Credit

Promesa
→ Credit

Seguimiento
→ Credit

Los clientes relacionados con el crédito se obtienen mediante:

CreditMember

---

# 66. Regla final para Codex

Credes NO es un proyecto React Native vacío.

Es una aplicación construida sobre **React Native + TypeScript + Ignite Red + Supabase**.

Antes de escribir código:

> Inspecciona primero cómo el proyecto y Ignite Red ya resuelven el problema.

No reemplaces patrones existentes por patrones genéricos de React Native.

No crees componentes que ya existen.

No dupliques abstracciones.

No ignores el theme.

No ignores la navegación existente.

No accedas a Supabase de forma desorganizada desde cada pantalla.

No comprometas integridad financiera por simplificar código.

No introduzcas nuevas tecnologías cuando el stack actual ya resuelve el problema.

La solución preferida debe ser:

- consistente con Ignite Red;
- consistente con el código existente;
- simple;
- tipada;
- segura;
- mantenible;
- compatible con Supabase;
- preparada para las condiciones reales de una aplicación móvil de cobranza en campo.