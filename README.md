# WealthenX Frontend

A production-grade React landing page for WealthenX - a wealth recovery and inheritance planning platform. Built with modern React, responsive design, and following industry best practices.

## Features

- **Modern React Architecture**: Built with React 18 and functional components
- **Responsive Design**: Mobile-first approach with clean, professional UI
- **Production Ready**: Optimized build setup with Vite
- **Accessible**: Semantic HTML and proper ARIA labels
- **SEO Optimized**: Meta tags and structured content
- **Component Architecture**: Reusable, maintainable components following separation of concerns

## Tech Stack

- **Frontend**: React 18, JavaScript (ES6+)
- **Build Tool**: Vite
- **Styling**: CSS3 with CSS Custom Properties
- **Linting**: ESLint with React rules
- **Icons**: SVG icons and emoji for lightweight performance

## Project Structure

```
src/
├── components/           # Reusable React components
│   ├── Header/          # Navigation header with mobile menu
│   ├── Hero/            # Main hero section with CTA
│   ├── CredibilityStrip/# Trust indicators section
│   ├── PainPoints/      # Problem identification section
│   ├── Solutions/       # Solution presentation section
│   ├── SocialProof/     # Testimonials and statistics
│   └── Footer/          # Site footer with links
├── styles/              # Global CSS styles
└── App.jsx             # Main application component
```

## Getting Started

### Prerequisites

- Node.js 16.0.0 or higher
- npm or yarn package manager

### Installation

1. **Clone and navigate to the project**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build production-ready application
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## Design Philosophy

### Zerodha-Inspired Design
- Clean, minimal interface
- Professional color scheme
- Clear typography hierarchy
- Focused user experience

### Component Architecture
- **Separation of Concerns**: Each component has a single responsibility
- **Reusability**: Components can be easily reused and extended
- **Maintainability**: Clear file structure and naming conventions
- **Scalability**: Easy to add new features and components

### Performance Optimizations
- Lightweight CSS (no external frameworks)
- Optimized images and icons
- Efficient bundle splitting
- Fast development with Vite

## Content Structure

The landing page follows a proven conversion-focused structure:

1. **Header**: Navigation with clear CTA
2. **Hero Section**: Value proposition and primary CTA
3. **Credibility Strip**: Trust indicators and compliance
4. **Pain Points**: Problem identification with statistics
5. **Solutions**: Feature presentation with benefits
6. **Social Proof**: Testimonials and success metrics
7. **Footer**: Additional links and compliance information

## Responsive Design

The application is fully responsive with breakpoints at:
- Mobile: 480px and below
- Tablet: 768px and below
- Desktop: 1024px and above

## Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Production Deployment

### Build for Production

```bash
npm run build
```

This creates a `dist/` folder with optimized assets ready for deployment.

### Deployment Options

The built application can be deployed to:
- Vercel (recommended for React apps)
- Netlify
- AWS S3 + CloudFront
- Any static hosting service

### Environment Configuration

For production deployment, ensure:
- Proper meta tags for SEO
- Analytics tracking (if required)
- Error monitoring setup
- Performance monitoring

## Development Guidelines

### Code Style
- Use functional components with hooks
- Follow React best practices
- Use semantic HTML elements
- Maintain consistent naming conventions

### CSS Architecture
- Use CSS custom properties for theming
- Follow BEM-like naming for CSS classes
- Keep styles component-scoped
- Use responsive design patterns

### Performance Best Practices
- Lazy load images when needed
- Minimize bundle size
- Use efficient animations
- Optimize for Core Web Vitals

## Contributing

1. Follow the existing code style and structure
2. Test responsive design on multiple devices
3. Ensure accessibility standards are met
4. Run linting before committing changes

## License

This project is proprietary software for WealthenX.

---

Built with ❤️ for WealthenX - Securing families' financial futures.



