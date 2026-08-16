# AGENTS.md

## Proyecto

**Credes** es una aplicación móvil para la gestión, seguimiento y cobranza de créditos.

La aplicación está orientada principalmente al trabajo diario de:

- Asesores
- Supervisores
- Administradores

El sistema permite administrar créditos, grupos de clientes, planes de pago, vencimientos, mora, agenda de visitas, gestiones de cobranza, pagos, compromisos, gastos de gestión y cierres diarios.

La aplicación está construida con:

- React Native
- Expo
- TypeScript
- Ignite Red Template
- Supabase

La interfaz debe estar en español.

La aplicación debe respetar las convenciones, componentes, arquitectura, tema y reglas existentes de Ignite Red Template.

---

## Principios generales

- Trabaja sobre la estructura existente de Ignite.
- Antes de modificar código, revisa los archivos relacionados y las convenciones existentes.
- Sigue las reglas y patrones ya establecidos en el proyecto.
- No reemplaces configuraciones funcionales sin una razón técnica clara.
- Mantén los cambios pequeños, coherentes y fáciles de revisar.
- No modifiques archivos que no estén relacionados con la tarea.
- No elimines cambios existentes del usuario.
- No ejecutes comandos destructivos como `git reset --hard`.
- No inventes requisitos de negocio.
- Si una decisión cambia significativamente el producto, base de datos o arquitectura, pregunta primero.
- Para decisiones menores, utiliza la alternativa más simple y consistente con el proyecto.
- Siempre que sea práctico, crea componentes reutilizables.
- Evita duplicar lógica de negocio entre pantallas.
- Prioriza código legible sobre abstracciones innecesariamente complejas.
- No implementes funcionalidades futuras que no sean necesarias para la tarea actual.

---

## Stack tecnológico

Utiliza preferentemente:

- React Native
- Expo
- TypeScript en modo estricto
- Ignite Red Template
- React Navigation
- Supabase Auth
- Supabase Postgres
- Supabase Storage cuando corresponda
- TanStack Query
- React Hook Form
- Zod
- Zustand solamente para estado global que no sea estado del servidor

No agregues dependencias nuevas si la funcionalidad puede resolverse correctamente con las herramientas existentes.

Respeta el administrador de paquetes definido por el lockfile.

No cambies entre:

- npm
- Yarn
- pnpm

sin una razón explícita.

---

# Arquitectura

Conserva las convenciones y carpetas existentes de Ignite.

Como guía, separa responsabilidades en:

- `screens`: composición de pantallas.
- `components`: elementos visuales reutilizables.
- `services`: integración con Supabase y servicios externos.
- `repositories`: acceso, consulta y transformación de datos.
- `hooks`: comportamiento reutilizable.
- `models` o `types`: tipos del dominio.
- `utils`: funciones puras.
- `theme`: colores, tipografía, espaciado y tokens visuales.
- `validation`: esquemas de Zod.

Las pantallas no deben comunicarse directamente con Supabase si existe o debe existir una capa de repositorio o servicio.

Evita pantallas excesivamente grandes.

Extrae módulos cuando una pantalla mezcle:

- Presentación
- Consultas
- Formularios
- Reglas de negocio
- Cálculos
- Mutaciones
- Transformaciones de datos

La lógica relacionada con créditos, cuotas, mora, pagos y cierres debe permanecer independiente de React siempre que sea posible.

---

# Types

Las tablas y tipos generados desde Supabase deben mantenerse centralizados.

Preferentemente:

```text
types/database.ts