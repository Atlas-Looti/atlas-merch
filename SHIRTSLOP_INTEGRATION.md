# ShirtSlop Integration Reference

## Integration Details

**Date**: September 5, 2025  
**Original Repository**: https://github.com/rsproule/shirtslop  
**Original Commit**: 6c47d75 (Latest at time of integration)

## How to Recover Original Repository

If you need to reference the original ShirtSlop code:

```bash
git clone https://github.com/rsproule/shirtslop.git
cd shirtslop
git checkout 6c47d75  # Specific commit we integrated from
```

## File Migration Map

### Source Code Migration
All source files from `shirtslop/src/` were migrated to `atlas-merch/src/features/shirtgen/`:

| Original Location | New Location |
|-------------------|--------------|
| `shirtslop/src/components/` | `atlas-merch/src/features/shirtgen/components/` |
| `shirtslop/src/hooks/` | `atlas-merch/src/features/shirtgen/hooks/` |
| `shirtslop/src/services/` | `atlas-merch/src/features/shirtgen/services/` |
| `shirtslop/src/context/` | `atlas-merch/src/features/shirtgen/context/` |
| `shirtslop/src/types/` | `atlas-merch/src/features/shirtgen/types/` |
| `shirtslop/src/pages/` | `atlas-merch/src/features/shirtgen/pages/` |
| `shirtslop/src/assets/` | `atlas-merch/src/features/shirtgen/assets/` |

### API Migration
| Original | New |
|----------|-----|
| `shirtslop/api/printify.ts` | `atlas-merch/src/app/api/commerce/printify/route.ts` |

### Public Assets
| Original | New |
|----------|-----|
| `shirtslop/public/*` | `atlas-merch/public/*` |

### CSS
| Original | New |
|----------|-----|
| `shirtslop/src/index.css` | `atlas-merch/src/features/shirtgen/shirtgen.css` |

## Key Changes Made During Integration

### 1. Import Path Updates
- All imports updated from `@/` to `@/features/shirtgen/`
- React Router replaced with Next.js navigation
- `import.meta.env.DEV` replaced with `process.env.NODE_ENV === 'development'`

### 2. Routing Changes
- Vite routing converted to Next.js App Router
- Created layout at `/src/app/shirtgen/layout.tsx`
- Pages at `/src/app/shirtgen/page.tsx` and `/src/app/shirtgen/view/page.tsx`

### 3. API Conversion
- Vercel Functions converted to Next.js API Routes
- Printify API now at `/api/commerce/printify`

### 4. Build System
- Vite configuration removed
- Integrated with Next.js build system
- ESLint configuration unified

### 5. Dependencies Merged
Key dependencies added from ShirtSlop:
- `@ai-sdk/anthropic`, `@ai-sdk/google`, `@ai-sdk/openai`
- `@react-three/drei`, `@react-three/fiber`, `three`
- `@merit-systems/echo-react-sdk`
- `dexie`, `dexie-react-hooks`
- `motion`, `openai`, `ai`

### 6. Created Files
- `/src/features/shirtgen/lib/utils.ts` - Utility functions including `cn()` and `SHOPIFY_URL`
- `/src/features/shirtgen/lib/productDescription.ts` - Product description template
- `/src/auth.ts` - Basic auth module placeholder

## Troubleshooting

### If Components Are Missing
Check if imports are using the correct path: `@/features/shirtgen/`

### If Build Fails
1. Check dependencies in package.json
2. Verify all import.meta.env references are converted
3. Ensure React Router code is converted to Next.js navigation

### If Styles Are Missing
The ShirtSlop CSS was integrated but not imported in the main layout due to Tailwind layer conflicts.
Consider importing specific styles as needed.

### If API Calls Fail
- Check that `/api/commerce/printify` endpoint is accessible
- Verify environment variables for PRINTIFY_TOKEN and PRINTIFY_SHOP_ID

## Original Configuration Files (Not Migrated)

These files were specific to the Vite build and not needed:
- `vite.config.ts`
- `tsconfig.app.json`, `tsconfig.node.json`
- `postcss.config.js`, `tailwind.config.js`
- `eslint.config.js`
- `.prettierrc`, `.prettierignore`

## Environment Variables Needed

From ShirtSlop, ensure these are configured:
```
PRINTIFY_TOKEN=
PRINTIFY_SHOP_ID=
```

## Success Verification

✅ Build succeeds: `npm run build`  
✅ ShirtGen accessible at `/shirtgen`  
✅ 3D shirt preview works  
✅ AI generation functions  
✅ Printify integration operational  

## Notes

- Original ShirtSlop used Echo SDK for developer rewards on AI generations
- Integration maintains all original functionality within Farcaster Mini App context
- Attribution maintained in README.md, ATTRIBUTION.md, and package.json