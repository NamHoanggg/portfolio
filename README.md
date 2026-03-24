# Innowave

🌊 **Innowave** is a comprehensive web platform designed to empower founders and startup teams with essential tools for growth. From personalized learning resources and mentor connections to access to global startup programs, Innowave serves as a one-stop ecosystem for entrepreneurial success.

![Innowave Demo](./public/assets/preview.png)

🔗 **Live Demo**: [https://innowave-fe.vercel.app/](https://innowave-fe.vercel.app/)

## Introduction

Innowave addresses the critical challenges faced by early-stage startups by providing a curated platform that combines education, networking, and resource access. Built with modern web technologies, it offers a seamless experience across devices while maintaining high performance and accessibility standards.

The platform integrates cutting-edge features like AI-powered assistance, real-time internationalization support, and robust backend services to deliver a professional-grade solution that scales with your business needs.

## Key Features

### 🚀 Core Functionality
- **Marketing & Landing Pages**: Professionally designed pages that effectively communicate Innowave's value proposition
- **Learning Management System**: Comprehensive educational content tailored for founders and startup teams
- **Mentor Matching Platform**: Intelligent system to connect entrepreneurs with experienced mentors
- **AI Virtual Assistant**: Powered by OpenAI for personalized guidance and support

### 🌐 Startup Programs
- **Exchange Program**: Global startup exchange initiatives
- **Network Building**: Community-driven networking opportunities
- **Investor Connections**: Direct access to funding opportunities
- **Stablecoin Integration**: Cryptocurrency features for modern financial management

### 🛠️ Technical Excellence
- **Internationalization (i18n)**: Multi-language support with seamless locale switching
- **Responsive Design**: Optimized for all device sizes and screen resolutions
- **Real-time Updates**: Live data synchronization across the platform
- **Scalable Architecture**: Built to handle growing user bases and feature expansion

## Overall Architecture

Innowave follows a modern full-stack architecture that separates concerns while maintaining tight integration between frontend and backend services.

```mermaid
graph TB
    A[Next.js Frontend] --> B[Mantine UI Components]
    A --> C[React Query]
    A --> D[Zustand Stores]
    C --> E[Supabase Backend]
    E --> F[PostgreSQL Database]
    E --> G[Authentication]
    E --> H[File Storage]
    A --> I[Lingui i18n]
    A --> J[Mux Video Services]

    B --> K[CSS Modules]
    D --> L[Client State]
    C --> M[Server State]

    style A fill:#e1f5fe
    style E fill:#f3e5f5
    style F fill:#e8f5e8
```

### Architecture Overview
- **Frontend Layer**: Next.js with App Router provides server-side rendering and optimized routing
- **UI Layer**: Mantine UI delivers consistent, accessible components with theming support
- **State Management**: Dual approach with React Query for server state and Zustand for client state
- **Backend Integration**: Supabase handles authentication, database operations, and file storage
- **Internationalization**: Lingui manages translations and locale-specific content
- **Media Services**: Mux integration for video streaming and processing

## Installation

### Prerequisites
- Node.js 18+ or Bun runtime
- Git for version control
- Supabase account for backend services

### Step-by-Step Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/hoagminh/innowave-fe.git
   cd innowave-fe
   ```

2. **Install Dependencies**
   ```bash
   # Using npm
   npm install

   # Or using Bun (recommended for better performance)
   bun install
   ```

3. **Verify Installation**
   ```bash
   # Check Node.js version
   node --version

   # Check package installation
   npm list --depth=0
   ```

## Running the Project

### Development Mode
Start the development server with hot reloading:

```bash
# Using npm
npm run dev

# Or using Bun
bun dev
```

The application will be available at `http://localhost:3000`.

### Production Build
Build and run for production:

```bash
# Build the application
npm run build
# or
bun run build

# Start production server
npm run start
# or
bun run start
```

### Additional Commands
- `npm run lint` - Run linting with Biome
- `npm run extract` - Extract internationalization messages
- `npm run compile` - Compile translation files

## Environment Configuration

Create environment files to configure the application:

### Required Variables
Create `.env.local` in the project root:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Optional: Additional configuration
NEXT_PUBLIC_APP_ENV=development
NEXT_PUBLIC_API_URL=https://api.innowave.com
```

### Environment Variable Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `NEXT_PUBLIC_APP_ENV` | Application environment | No |
| `NEXT_PUBLIC_API_URL` | Custom API endpoint | No |

### Security Notes
- Never commit `.env` files to version control
- Use different Supabase projects for development and production
- Rotate API keys regularly for security

## Folder Structure

```
innowave-fe/
├── public/                      # Static assets
│   └── assets/                  # Images, icons, fonts
├── src/
│   ├── app/                     # Next.js App Router pages
│   │   ├── (auth)/              # Authentication routes
│   │   ├── (dashboard)/         # Protected dashboard routes
│   │   └── api/                 # API routes
│   ├── components/              # Reusable UI components
│   │   ├── ui/                  # Basic UI elements
│   │   └── layouts/             # Layout components
│   ├── data/                    # Static data and constants
│   ├── fonts/                   # Custom font files
│   ├── hooks/                   # Custom React hooks
│   ├── i18n/                    # Internationalization logic
│   ├── locales/                 # Translation JSON files
│   │   ├── en/                  # English translations
│   │   └── vi/                  # Vietnamese translations
│   ├── mocks/                   # Development mock data
│   ├── mux/                     # Video streaming utilities
│   ├── providers/               # React context providers
│   ├── queries/                 # React Query API hooks
│   ├── stores/                  # Zustand state stores
│   ├── theme/                   # Mantine theme configuration
│   ├── types/                   # TypeScript type definitions
│   ├── utils/                   # Utility functions
│   └── middleware.ts            # Next.js middleware
├── .env.example                 # Environment variables template
├── biome.json                   # Code formatting configuration
├── next.config.ts               # Next.js configuration
├── package.json                 # Dependencies and scripts
└── tsconfig.json                # TypeScript configuration
```

## Contribution Guidelines

We welcome contributions from the community! Please follow these guidelines to ensure smooth collaboration.

### Development Workflow

1. **Fork and Clone**
   ```bash
   git clone https://github.com/your-username/innowave-fe.git
   cd innowave-fe
   git checkout -b feature/your-feature-name
   ```

2. **Code Quality**
   - Follow TypeScript best practices
   - Use Biome for code formatting: `npm run lint`
   - Ensure CSS follows Stylelint rules
   - Write meaningful commit messages

3. **Commit Conventions**
   We use Conventional Commits:
   ```bash
   # Examples
   git commit -m "feat: add user authentication"
   git commit -m "fix: resolve dashboard loading issue"
   git commit -m "docs: update API documentation"
   ```

4. **Testing**
   - Test your changes thoroughly
   - Ensure no linting errors: `npm run lint`
   - Verify build succeeds: `npm run build`

5. **Pull Request Process**
   - Create a descriptive PR title
   - Include screenshots for UI changes
   - Reference related issues
   - Ensure CI checks pass

### Code Style Guidelines

- **TypeScript**: Strict type checking enabled
- **React**: Functional components with hooks
- **CSS**: CSS Modules for component-scoped styles
- **Naming**: PascalCase for components, camelCase for variables

### Internationalization
When adding new text content:
1. Use Lingui macros in components
2. Run `npm run extract` to update message catalogs
3. Add translations to locale files in `src/locales/`

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

The MIT License allows for free use, modification, and distribution of the software, making it suitable for both open-source and commercial projects.

## Roadmap

### ✅ Completed Features
- **Phase 1**: Core platform foundation
  - User authentication and profiles
  - Basic learning content system
  - Responsive UI with Mantine
  - Supabase backend integration

- **Phase 2**: Enhanced functionality
  - Learning dashboard with progress tracking
  - Admin content management system
  - Multi-language support (i18n)
  - AI assistant integration

### 🚧 In Progress
- **Mentor Booking System**: Direct scheduling and communication tools
- **Analytics Dashboard**: User behavior insights and platform metrics
- **Transaction Processing**: Secure payment handling for premium features

### 📋 Planned Features
- **Mobile Applications**: Native iOS and Android apps
- **Advanced AI Features**: Predictive analytics and personalized recommendations
- **Global Expansion**: Additional language support and regional programs
- **API Ecosystem**: Third-party integrations and developer tools
- **Enterprise Solutions**: Team management and advanced collaboration features

### Contributing to Roadmap
We prioritize features based on community feedback and strategic goals. Join our [GitHub Discussions](https://github.com/hoagminh/innowave-fe/discussions) to suggest new features or vote on upcoming developments.

---

Built with ❤️ by the Innowave team. Empowering startups worldwide.

