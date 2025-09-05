# ShirtGen Feature Module

This feature module contains the integrated ShirtSlop AI shirt design generator.

## Attribution

This code is adapted from **[ShirtSlop](https://github.com/rsproule/shirtslop)** by [@rsproule](https://github.com/rsproule).

Original repository: https://github.com/rsproule/shirtslop

## Structure

- `components/` - React components for UI and 3D visualization
- `hooks/` - Custom React hooks for generation and state management
- `services/` - Backend services for AI generation and Printify
- `context/` - React context providers
- `pages/` - Page components
- `types/` - TypeScript definitions
- `lib/` - Utility functions and constants

## Features

- AI-powered design generation using OpenAI, Anthropic, and Google models
- Interactive 3D shirt preview with Three.js
- Design persistence with IndexedDB
- Printify integration for on-demand printing
- Echo SDK integration for developer rewards

## Usage

The shirtgen feature is accessible at `/shirtgen` in the Atlas Merch application.