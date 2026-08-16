# Credes

Aplicación móvil para la gestión de créditos, cobranza, mora y trabajo de campo de una institución de microfinanzas.

## Stack

- React Native y TypeScript.
- Expo.
- Ignite Red como base arquitectónica.
- Supabase para base de datos, autenticación y almacenamiento.

## Desarrollo local

1. Instala las dependencias:

   ```bash
   yarn install
   ```

2. Copia las variables de entorno de ejemplo y configura tu proyecto de Supabase:

   ```bash
   cp .env.example .env
   ```

3. Inicia la aplicación:

   ```bash
   yarn start
   ```

También puedes ejecutar `yarn ios`, `yarn android` o `yarn web` según la plataforma de desarrollo.

## Verificación

```bash
yarn compile
yarn lint:check
yarn test
```

La arquitectura y las convenciones del proyecto se describen en [AGENTS.md](./AGENTS.md). Antes de crear pantallas o servicios nuevos, revisa las implementaciones existentes y reutiliza los componentes, el theme, la navegación y los patrones de acceso a datos del proyecto.
