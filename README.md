# Doctori Platform - Next.js Frontend

A modern, responsive web application for the Doctori medical booking platform built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern UI/UX** - Clean, professional design with Tailwind CSS
- **Authentication System** - JWT-based authentication with role-based access
- **Admin Dashboard** - Comprehensive admin panel for user and system management
- **Testing Tools** - Built-in authentication and API testing utilities
- **Responsive Design** - Mobile-first design that works on all devices
- **Type Safety** - Full TypeScript support for better development experience

## 📋 Prerequisites

- Node.js 18+
- npm 9+
- Backend services running (User Service on port 3001)

## 🛠️ Installation

### 1. Install Dependencies
```bash
# From project root
npm run setup:frontend

# Or manually
cd frontend/web-app
npm install
```

### 2. Environment Setup
```bash
# Copy environment template
cp env.example .env.local

# Edit .env.local with your configuration
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_NAME=Doctori Platform
```

### 3. Start Development Server
```bash
# From project root
npm run dev:frontend

# Or manually
cd frontend/web-app
npm run dev
```

The application will be available at http://localhost:3000

## 🎯 Available Pages

### Main Pages
- **/** - Dashboard (requires authentication)
- **/login** - Login page with demo credentials
- **/admin/dashboard** - Admin dashboard (admin only)

### Testing Pages
- **/test/auth** - Authentication testing tools
- **/test/api** - API endpoint testing
- **/test/admin** - Admin-specific tests

## 🔐 Demo Credentials

The application comes with pre-seeded demo users:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@doctori.com | password123 |
| Doctor | dr.smith@doctori.com | password123 |
| Patient | patient1@example.com | password123 |

## 🧪 Testing Features

### Authentication Testing
- Test login with different user roles
- View current authentication status
- JWT token inspection
- Session management testing

### API Testing
- Test all backend endpoints
- View response data and status codes
- Authentication requirement testing
- Error handling validation

### Admin Testing
- User management operations
- System health monitoring
- Dashboard statistics
- Real-time data updates

## 🏗️ Project Structure

```
frontend/web-app/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── admin/             # Admin dashboard pages
│   │   ├── test/              # Testing pages
│   │   ├── login/             # Authentication pages
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── contexts/              # React contexts
│   │   └── AuthContext.tsx    # Authentication context
│   ├── lib/                   # Utility libraries
│   │   └── api.ts             # API client configuration
│   └── components/            # Reusable components
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── next.config.js             # Next.js configuration
```

## 🎨 UI Components

### Design System
- **Colors**: Primary (blue), Secondary (green), Medical (cyan)
- **Typography**: Inter font family
- **Components**: Custom button, input, card components
- **Icons**: Heroicons for consistent iconography

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

### Code Quality
- **ESLint** - Code linting and formatting
- **Prettier** - Code formatting
- **TypeScript** - Type safety and IntelliSense
- **Tailwind CSS** - Utility-first CSS framework

## 🔌 API Integration

### Authentication Flow
1. User submits login credentials
2. Backend validates and returns JWT token
3. Token stored in cookies and API headers
4. Protected routes check authentication status
5. Automatic token refresh and error handling

### API Client Features
- Automatic JWT token attachment
- Request/response interceptors
- Error handling and retry logic
- TypeScript type definitions

## 🚀 Deployment

### Production Build
```bash
npm run build
npm run start
```

### Environment Variables
```bash
NEXT_PUBLIC_API_URL=https://api.doctori.com
NEXT_PUBLIC_APP_NAME=Doctori Platform
NODE_ENV=production
```

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🐛 Troubleshooting

### Common Issues

1. **API Connection Failed**
   - Ensure backend services are running
   - Check NEXT_PUBLIC_API_URL in .env.local
   - Verify CORS settings on backend

2. **Authentication Issues**
   - Clear browser cookies and localStorage
   - Check JWT token expiration
   - Verify user credentials

3. **Build Errors**
   - Run `npm run type-check` to identify TypeScript errors
   - Check for missing dependencies
   - Verify environment variables

### Debug Mode
Enable debug logging by setting:
```bash
NEXT_PUBLIC_ENABLE_DEBUG=true
```

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [React Hook Form Documentation](https://react-hook-form.com)

## 🤝 Contributing

1. Follow the existing code style and patterns
2. Add TypeScript types for all new components
3. Test authentication flows thoroughly
4. Update documentation for new features
5. Ensure responsive design for all screen sizes

## 📄 License

This project is part of the Doctori Platform and follows the same licensing terms.





