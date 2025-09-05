# Attribution

## ShirtSlop Integration

This project incorporates substantial code from **[ShirtSlop](https://github.com/rsproule/shirtslop)**, an AI-powered shirt design generator.

### Original Project
- **Repository**: https://github.com/rsproule/shirtslop
- **Creator**: [@rsproule](https://github.com/rsproule)
- **Website**: https://www.shirtslop.com/
- **Description**: AI-powered shirt design generator that creates custom graphics for t-shirts and hosts on Shopify

### Integrated Components

The following components from ShirtSlop have been integrated into Atlas Merch under `/src/features/shirtgen/`:

#### Core Features
- **AI Generation System**: Multi-model support (OpenAI, Anthropic, Google) for design generation
- **3D Shirt Preview**: Three.js-based interactive shirt model with texture placement
- **Design Persistence**: IndexedDB-based design history and favorites system
- **Printify Integration**: Complete product creation and publishing workflow
- **Echo SDK Integration**: Developer rewards system for AI generations

#### Components
- `components/3d/` - 3D shirt visualization components
- `components/forms/` - Design input and control forms
- `components/ui/` - UI components including buttons, cards, dialogs
- `hooks/` - Custom React hooks for image generation, persistence, and state management
- `services/` - Backend services for Printify, name generation, and database operations
- `context/` - React context for shirt data management
- `types/` - TypeScript type definitions

### Modifications

The original ShirtSlop code has been adapted to:
- Integrate with the Farcaster Mini Apps framework
- Use Next.js App Router instead of Vite
- Include Farcaster authentication and social features
- Support mini app navigation patterns
- Enable social sharing and commerce features

### License

The ShirtSlop project does not specify a license. This integration has been done with respect to the original work and maintains attribution to the original creator.

### Acknowledgments

Special thanks to [@rsproule](https://github.com/rsproule) and contributors to the ShirtSlop project for creating an innovative AI-powered design platform that serves as the foundation for Atlas Merch's design generation features.

The ShirtSlop project is built on [Echo](https://echo.merit.systems), where:
- Every AI generation pays the developers
- Every T-shirt purchased pays the developers

For more information about the original project, visit [terminal.merit.systems/rsproule/shirtslop](https://terminal.merit.systems/rsproule/shirtslop).