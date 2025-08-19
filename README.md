# Next.js Starter Template

A comprehensive, production-ready Next.js starter template with modern development tools and best practices.

## ✨ Features

- **Next.js 15** - The React Framework for Production
- **React 18** - Latest React with Concurrent Features
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Unstyled, accessible UI components
- **React Query** - Data fetching and state management
- **React Three Fiber** - 3D graphics with Three.js
- **Framer Motion** - Animation library
- **Zod** - Type-safe schema validation
- **ESLint & Prettier** - Code linting and formatting
- **Dark Mode** - Built-in theme switching
- **Font Optimization** - Inter and JetBrains Mono fonts

## 🚀 Quick Start

### Prerequisites

Ensure you have the following installed:
- Node.js 22.17.0
- npm 11.5.2

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-nextjs-starter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your configuration values.

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
my-nextjs-starter/
├── src/
│   ├── app/                    # Next.js 13+ App Router
│   │   ├── globals.css        # Global styles with Tailwind
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # React components
│   │   ├── providers/         # Context providers
│   │   └── ui/                # Reusable UI components
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utility libraries
│   │   ├── env.ts            # Environment validation
│   │   ├── react-query.ts    # Query client configuration
│   │   ├── utils.ts          # Utility functions
│   │   └── validations.ts    # Zod schemas
│   ├── styles/               # Additional stylesheets
│   └── types/                # TypeScript type definitions
├── public/                   # Static assets
├── .eslintrc.json           # ESLint configuration
├── .prettierrc              # Prettier configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── next.config.js           # Next.js configuration
└── package.json             # Dependencies and scripts
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Check TypeScript types

## 🎨 Styling

### Tailwind CSS

This template uses Tailwind CSS with:
- Custom color palette with CSS variables
- Dark mode support
- Custom animations
- Responsive design utilities

### Component Styling

The template includes a `cn()` utility function that combines `clsx` and `tailwind-merge` for optimal class merging:

```typescript
import { cn } from '@/lib/utils';

<div className={cn('base-classes', { 'conditional-class': condition }, additionalClasses)} />
```

## 🔧 Configuration

### Environment Variables

All environment variables are validated using Zod in `src/lib/env.ts`. See `.env.example` for all available options:

- **App Configuration**: Name, version, URL
- **Database**: PostgreSQL connection details
- **API**: FastAPI backend configuration
- **Authentication**: NextAuth.js settings
- **Third-party APIs**: OpenAI, Stripe, etc.
- **Feature Flags**: Enable/disable features

### TypeScript

TypeScript is configured with strict mode and path mapping:

```json
{
  "baseUrl": ".",
  "paths": {
    "@/*": ["./src/*"],
    "@/components/*": ["./src/components/*"],
    "@/lib/*": ["./src/lib/*"]
  }
}
```

## 📦 Key Dependencies

### Production Dependencies

- **@radix-ui/react-\*** - Accessible UI primitives
- **@tanstack/react-query** - Data fetching and caching
- **@react-three/fiber** - React renderer for Three.js
- **framer-motion** - Animation library
- **next-themes** - Theme switching
- **zod** - Schema validation
- **clsx** & **tailwind-merge** - Class name utilities
- **date-fns** - Date manipulation
- **lucide-react** - Icon library
- **recharts** - Chart library

### Development Dependencies

- **@typescript-eslint/\*** - TypeScript ESLint rules
- **eslint-config-prettier** - Prettier integration
- **husky** - Git hooks
- **lint-staged** - Staged file linting

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically on push

### Other Platforms

This template can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render
- Docker

## 🔧 Backend Integration

This template is designed to work with a FastAPI backend. Configure the API URL in your environment variables:

```bash
NEXT_PUBLIC_API_URL="http://localhost:8000"
```

Example API client setup is included in the template with React Query integration.

## 🎯 Best Practices

### Code Organization

- Use the `src/` directory for all source code
- Organize components by feature when the project grows
- Keep utility functions in `src/lib/`
- Use TypeScript for type safety

### Performance

- Images are optimized with Next.js Image component
- Fonts are optimized with Next.js Font optimization
- Bundle analysis available with `@next/bundle-analyzer`

### Security

- Environment variables are validated
- CORS is configured
- Security headers are set in `next.config.js`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the documentation
2. Search existing issues on GitHub
3. Create a new issue with detailed information

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) team for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Radix UI](https://radix-ui.com/) for accessible components
- [React Query](https://tanstack.com/query) for data fetching
- [Vercel](https://vercel.com/) for deployment platform
