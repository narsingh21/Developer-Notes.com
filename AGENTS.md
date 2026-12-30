# Repository Guidance

## Project Overview

- This is a Next.js 16 App Router project using React 19, TypeScript, Tailwind CSS 4, TanStack Query, and Axios.
- Use the `@/*` alias for imports from the repository root.
- Keep application routes in `app/`, reusable/shared UI in `components/`, and feature-specific code in `features/`.
- Preserve the existing quote, indentation, and naming style in the file being changed.

## Next.js Requirements

This repository uses a newer Next.js version whose APIs and conventions may differ from older documentation.

- Before changing App Router routing, layouts, pages, server/client components, metadata, caching, or other Next.js behavior, read the relevant guide in `node_modules/next/dist/docs/`.
- Prefer the repository's existing Next.js patterns.
- Do not use deprecated APIs or assumptions based solely on prior Next.js versions.
- Keep server/client component boundaries intentional and add `"use client"` only when required.

## Development Workflow

- Install dependencies with `npm install` when needed.
- Run `npm run dev` for local development.
- Run `npm run lint` before completing changes.
- Run `npm run build` for production-build validation when a change affects routing, rendering, imports, types, or configuration.
- Fix issues caused by the change. Do not fix unrelated existing failures.

## Code and File Organization

- Put route entry points and route handlers in `app/`.
- Keep reusable UI primitives in `components/ui/`, shared layout/UI in `components/shared/`, and providers in `components/providers.tsx`.
- Keep feature-specific APIs, components, hooks, constants, and types together under `features/<feature>/`.
- Follow the existing file naming and barrel/import patterns; avoid creating unnecessary abstractions.
- Keep components focused and colocate feature logic with its feature.
- Use strict TypeScript types and avoid `any`.
- Use existing UI components and utilities before adding new ones.

## Styling

- Use Tailwind CSS utility classes and existing theme variables/components.
- Follow the styling patterns already present in adjacent files.
- Avoid broad global CSS changes for component-specific styling.

## Validation

- After editing, run the smallest relevant validation command.
- For TypeScript or import changes, at minimum run `npm run lint`.
- For routing, layout, provider, metadata, or Next.js configuration changes, run `npm run build`.
- Report any validation command that cannot be completed and include the reason.

## Git and Commits

- Follow Conventional Commits as documented in `README.md`.
- Make focused changes and do not include unrelated files.
- Do not amend commits unless explicitly requested.
