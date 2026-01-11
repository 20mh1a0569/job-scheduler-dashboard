# Job Scheduler & Automation Dashboard

A full-stack automation engine for managing background tasks with a modern web interface. Built with Next.js, Express.js, and SQLite/MySQL.

![Job Scheduler Dashboard](https://img.shields.io/badge/Status-Ready%20for%20Development-green)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18.0.0-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)

## ✨ Features

### 🎯 Core Functionality
- **Job Creation**: Create tasks with custom payloads and priorities
- **Job Runner**: Execute jobs with 3-second simulation processing
- **Status Tracking**: Real-time job status monitoring (PENDING → RUNNING → COMPLETED/FAILED)
- **Webhook Integration**: Automated webhook notifications on job completion
- **Priority Management**: LOW, MEDIUM, HIGH priority levels

### 🖥️ Frontend Dashboard
- **Modern UI**: Built with Next.js 14, Tailwind CSS, and Shadcn/ui components
- **Real-time Updates**: Live job status monitoring
- **Filtering & Search**: Filter jobs by status and priority
- **Responsive Design**: Mobile-friendly interface
- **Job Details**: Detailed view with JSON payload formatting

### 🔧 Backend API
- **RESTful Endpoints**: Complete CRUD operations for jobs
- **Input Validation**: Comprehensive request validation with express-validator
- **Error Handling**: Structured error responses and logging
- **Rate Limiting**: API protection with configurable limits
- **Security**: Helmet.js security headers and CORS configuration

### 📊 Database
- **Prisma ORM**: Type-safe database operations
- **SQLite/MySQL**: Flexible database support
- **Migrations**: Version-controlled schema changes
- **Indexing**: Optimized queries for performance

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ ([Download](https://nodejs.org/))
- Git ([Download](https://git-scm.com/))

### Option 1: Automated Setup (Windows)
```powershell
# Run the setup script
.\\setup.ps1
```

### Option 2: Manual Setup
```bash
# Install dependencies
npm run install:all

# Setup database
cd backend
npm run db:generate
npm run db:migrate

# Start development
npm run dev
```

### Option 3: Docker (Optional)
```bash
# Build and run with Docker Compose
docker-compose up --build
```

## 📖 Project Structure

```
job-scheduler-automation-dashboard/
├── 📁 backend/                    # Express.js API Server
│   ├── 📁 src/
│   │   ├── 📁 controllers/        # Route handlers
│   │   ├── 📁 middleware/         # Express middleware
│   │   ├── 📁 routes/             # API route definitions
│   │   ├── 📁 services/           # Business logic
│   │   ├── 📁 utils/              # Utilities & types
│   │   └── 📄 index.ts           # Server entry point
│   ├── 📁 prisma/                # Database schema
│   └── 📄 package.json
├── 📁 frontend/                   # Next.js React App
│   ├── 📁 src/
│   │   ├── 📁 app/               # Next.js App Router
│   │   ├── 📁 components/        # React components
│   │   └── 📁 lib/               # Utilities
│   └── 📄 package.json
├── 📄 package.json               # Workspace config
├── 📄 SETUP.md                   # Detailed setup guide
└── 📄 README.md                  # This file
```

## 🔌 API Endpoints

### Job Management
- `POST /api/jobs` - Create new job
- `GET /api/jobs` - List all jobs (with filtering)
- `GET /api/jobs/:id` - Get job details
- `DELETE /api/jobs/:id` - Delete job
- `GET /api/jobs/stats` - Get job statistics

### Job Execution
- `POST /api/jobs/run/:id` - Execute job

### Webhooks
- `POST /api/webhooks/test` - Test webhook delivery
- `POST /api/webhooks/receive` - Local webhook receiver

### Health Check
- `GET /health` - Server health status

## 🎮 Usage Guide

### 1. Creating a Job
```json
POST /api/jobs
{
  \"taskName\": \"Send Welcome Email\",
  \"payload\": {
    \"email\": \"user@example.com\",
    \"template\": \"welcome\",
    \"variables\": {
      \"name\": \"John Doe\"
    }
  },
  \"priority\": \"HIGH\"
}
```

### 2. Running a Job
```bash
POST /api/jobs/run/1
# Job status changes: PENDING → RUNNING → COMPLETED
```

### 3. Webhook Notification
When a job completes, a webhook is sent:
```json
{
  \"jobId\": 1,
  \"taskName\": \"Send Welcome Email\",
  \"priority\": \"HIGH\",
  \"payload\": { ... },
  \"completedAt\": \"2026-01-11T10:30:00Z\"
}
```

## ⚙️ Configuration

### Backend Environment (.env)
```env
NODE_ENV=development
PORT=3001
DATABASE_URL=\"file:./dev.db\"
WEBHOOK_BASE_URL=\"https://webhook.site\"
WEBHOOK_ID=\"your-unique-webhook-id\"
JWT_SECRET=\"your-secret-key\"
API_RATE_LIMIT=100
LOG_LEVEL=info
```

### Frontend Environment (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Webhook Setup
1. Visit [webhook.site](https://webhook.site/)
2. Copy your unique URL ID
3. Update `WEBHOOK_ID` in backend `.env`
4. Test webhook delivery with `POST /api/webhooks/test`

## 🧪 Testing the System

### End-to-End Test Flow
1. **Start Services**: `npm run dev`
2. **Open Dashboard**: http://localhost:3000
3. **Create Job**: Fill out the creation form
4. **Run Job**: Click the \"Run\" button
5. **Monitor Status**: Watch real-time status updates
6. **Check Webhook**: Verify delivery at webhook.site

### API Testing with curl
```bash
# Create job
curl -X POST http://localhost:3001/api/jobs \\
  -H \"Content-Type: application/json\" \\
  -d '{
    \"taskName\": \"Test Job\",
    \"payload\": {\"test\": true},
    \"priority\": \"MEDIUM\"
  }'

# Run job
curl -X POST http://localhost:3001/api/jobs/run/1

# Get job status
curl http://localhost:3001/api/jobs/1
```

## 📊 Monitoring & Logs

### Application Logs
- **Location**: `backend/logs/`
- **Files**: `combined.log`, `error.log`
- **Format**: JSON structured logging with timestamps

### Database Monitoring
```bash
# Open Prisma Studio
cd backend
npm run db:studio
```

### Performance Metrics
- Job creation rate
- Job completion times
- Webhook delivery success rates
- API response times

## 🔧 Development

### Available Scripts
```bash
# Development
npm run dev              # Start both frontend & backend
npm run dev:frontend     # Start frontend only
npm run dev:backend      # Start backend only

# Building
npm run build            # Build both applications
npm run build:frontend   # Build frontend
npm run build:backend    # Build backend

# Database
npm run db:generate      # Generate Prisma client
npm run db:migrate       # Run migrations
npm run db:reset         # Reset database
npm run db:studio        # Open database UI

# Code Quality
npm run lint             # Lint codebase
npm run lint:fix         # Fix linting issues
```

### Adding New Job Types
1. **Define Types**: Update `utils/types.ts`
2. **Add Validation**: Extend validation middleware
3. **Implement Logic**: Add to job service
4. **Update UI**: Add to frontend components

## 🚀 Production Deployment

### Environment Setup
1. **Database**: Use MySQL for production
2. **Environment**: Update `.env` with production values
3. **Security**: Generate secure JWT secrets
4. **Monitoring**: Configure log aggregation

### Docker Deployment
```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Deploy
docker-compose -f docker-compose.prod.yml up -d
```

### Cloud Deployment Options
- **Vercel**: Frontend deployment
- **Railway/Render**: Backend deployment
- **PlanetScale**: MySQL database
- **Supabase**: PostgreSQL alternative

## 🛠️ Tech Stack Details

### Frontend Stack
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Shadcn/ui**: Modern component library
- **Lucide Icons**: Beautiful icons
- **Date-fns**: Date manipulation

### Backend Stack
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **TypeScript**: Type safety
- **Prisma**: Database ORM
- **Winston**: Logging framework
- **Helmet**: Security middleware

### Database & Tools
- **SQLite**: Development database
- **MySQL**: Production database
- **Prisma Studio**: Database GUI
- **ESLint**: Code linting
- **Prettier**: Code formatting

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Make changes and test thoroughly
4. Commit: `git commit -m 'Add amazing feature'`
5. Push: `git push origin feature/amazing-feature`
6. Open a Pull Request

### Code Standards
- **TypeScript**: Strict mode enabled
- **ESLint**: Extended configuration
- **Prettier**: Code formatting
- **Conventional Commits**: Commit message format

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Prisma](https://prisma.io/) - Database toolkit
- [Shadcn/ui](https://ui.shadcn.com/) - Component library
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Express.js](https://expressjs.com/) - Web framework

## 📞 Support

If you encounter any issues:

1. **Check Setup Guide**: See [SETUP.md](SETUP.md)
2. **Review Logs**: Check `backend/logs/` for errors
3. **Verify Environment**: Ensure all env vars are set
4. **Test Components**: Use individual API endpoints
5. **Open Issue**: Create a GitHub issue with details

---

**Made with ❤️ for automation enthusiasts**

Ready to automate your workflows? Start with `npm run dev` and build something amazing!