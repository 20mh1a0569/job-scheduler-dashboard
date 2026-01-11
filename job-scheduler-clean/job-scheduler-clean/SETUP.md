# Job Scheduler & Automation Dashboard - Setup Instructions

## Prerequisites

### 1. Install Node.js
You need to install Node.js to run this project. Download and install it from:
- **Official Website**: https://nodejs.org/ (Recommended: LTS version 18 or higher)
- **Alternative**: Use winget: `winget install OpenJS.NodeJS`

### 2. Install Git (if not already installed)
- Download from: https://git-scm.com/download/win
- Or use winget: `winget install Git.Git`

## Quick Setup Script

After installing Node.js, run this PowerShell script in the project root:

```powershell
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install
npm run db:generate

# Install frontend dependencies  
cd ../frontend
npm install

# Return to root
cd ..

Write-Host "Setup complete! ✅" -ForegroundColor Green
Write-Host ""
Write-Host "To start development:" -ForegroundColor Yellow
Write-Host "1. Backend: cd backend && npm run dev" -ForegroundColor Cyan
Write-Host "2. Frontend: cd frontend && npm run dev" -ForegroundColor Cyan
Write-Host "3. Both: npm run dev (from root)" -ForegroundColor Cyan
```

## Manual Setup Steps

If you prefer manual setup:

### 1. Install Dependencies
```bash
# Root workspace
npm install

# Backend
cd backend
npm install

# Frontend  
cd frontend
npm install
```

### 2. Database Setup
```bash
cd backend
npm run db:generate
npm run db:migrate
```

### 3. Environment Configuration

#### Backend (.env)
```env
NODE_ENV=development
PORT=3001
DATABASE_URL="file:./dev.db"
WEBHOOK_BASE_URL="https://webhook.site"
WEBHOOK_ID="your-webhook-id-here"
JWT_SECRET=your-jwt-secret-here
API_RATE_LIMIT=100
LOG_LEVEL=info
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 4. Start Development Servers

```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend  
cd frontend && npm run dev

# Or both from root:
npm run dev
```

## Project Structure

```
job-scheduler-automation-dashboard/
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Express middleware  
│   │   ├── routes/         # API route definitions
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utilities and types
│   │   └── index.ts        # Server entry point
│   ├── prisma/             # Database schema and migrations
│   └── package.json
├── frontend/               # Next.js React application  
│   ├── src/
│   │   ├── app/           # Next.js app router
│   │   ├── components/     # React components
│   │   └── lib/           # Utility functions
│   └── package.json
├── database/              # Database files (SQLite)
└── package.json          # Root workspace configuration
```

## Features Included

✅ **Backend API**
- Job CRUD operations
- Job runner with status tracking  
- Webhook integration
- Input validation and error handling
- Logging and monitoring

✅ **Frontend Dashboard**  
- Job creation form
- Job status table with filters
- Real-time status updates
- Modern UI with Tailwind CSS + Shadcn/ui

✅ **Database**
- SQLite with Prisma ORM
- Job schema with status tracking
- Database migrations

✅ **Additional Features**
- TypeScript throughout
- Rate limiting and security
- Environment configuration
- Comprehensive error handling

## Usage

1. **Create Job**: Fill out the form with task name, JSON payload, and priority
2. **Run Job**: Click "Run" button to start job processing  
3. **Monitor**: Watch status changes in real-time
4. **Webhooks**: Jobs trigger webhooks on completion

## API Endpoints

- `POST /api/jobs` - Create job
- `GET /api/jobs` - List jobs (with filters)
- `GET /api/jobs/:id` - Get job details  
- `POST /api/jobs/run/:id` - Run job
- `GET /api/jobs/stats` - Job statistics
- `POST /api/webhooks/test` - Test webhook

## Webhook Configuration

1. Go to https://webhook.site/ and get a unique URL
2. Update `WEBHOOK_ID` in `.env` with the ID from the URL
3. Jobs will send webhook notifications on completion

## Troubleshooting

### Common Issues

1. **Node.js not found**: Make sure Node.js is installed and in PATH
2. **Port conflicts**: Change PORT in backend .env if 3001 is taken  
3. **Database errors**: Run `npm run db:generate` in backend folder
4. **CORS errors**: Check NEXT_PUBLIC_API_URL matches backend URL

### Logs

- Backend logs: `backend/logs/`
- Frontend logs: Browser console
- Database: Prisma logs in terminal

## Testing

Test the complete flow:
1. Start both servers
2. Create a test job via frontend
3. Run the job and observe status changes
4. Check webhook.site for webhook delivery
5. Verify logs for proper operation