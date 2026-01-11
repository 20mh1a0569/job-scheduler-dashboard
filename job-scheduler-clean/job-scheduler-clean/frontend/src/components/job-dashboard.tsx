'use client'

import { useState, useEffect } from 'react'
import { CreateJobForm } from './create-job-form'
import { JobTable } from './job-table'
import { JobStats } from './job-stats'

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH'
export type Status = 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED'

export interface Job {
  id: number
  taskName: string
  payload: object
  priority: Priority
  status: Status
  createdAt: string
  updatedAt: string
  completedAt?: string
}

export function JobDashboard() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [stats, setStats] = useState({
    pending: 0,
    running: 0,
    completed: 0,
    failed: 0,
    total: 0
  })
  const [loading, setLoading] = useState(false)

  const fetchJobs = async () => {
    setLoading(true)
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005'}/api/jobs`)
      if (response.ok) {
        const result = await response.json()
        console.log('Jobs response:', result)
        setJobs(result.data.jobs)
      }
    } catch (error) {
      console.error('Error fetching jobs:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005'}/api/jobs/stats`)
      if (response.ok) {
        const result = await response.json()
        console.log('Stats response:', result)
        setStats(result.data)
      } else {
        console.error('Failed to fetch stats:', response.status)
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const refreshData = () => {
    fetchJobs()
    fetchStats()
  }

  const handleJobCreated = (newJob: Job) => {
    setJobs(prev => [newJob, ...prev])
    // Force immediate stats refresh after job creation
    setTimeout(() => {
      fetchStats()
    }, 500)
  }

  const handleJobRun = async (jobId: number) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005'}/api/jobs/${jobId}/run`, {
        method: 'POST',
      })
      
      if (response.ok) {
        // Force immediate refresh after job run
        setTimeout(() => {
          refreshData()
        }, 500)
      }
    } catch (error) {
      console.error('Error running job:', error)
    }
  }

  const handleJobDelete = async (jobId: number) => {
    if (!confirm('Are you sure you want to delete this job?')) {
      return
    }

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005'}/api/jobs/${jobId}`, {
        method: 'DELETE',
      })
      
      if (response.ok) {
        // Remove job from local state immediately
        setJobs(prev => prev.filter(job => job.id !== jobId))
        // Force stats refresh after job deletion
        setTimeout(() => {
          fetchStats()
        }, 500)
      }
    } catch (error) {
      console.error('Error deleting job:', error)
    }
  }

  useEffect(() => {
    refreshData()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-black shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Job Scheduler & Automation Dashboard
            </h1>
            <p className="text-gray-300 mt-2 text-lg">Manage and monitor your background tasks with ease</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Stats Section */}
        <div className="mb-4">
          <JobStats stats={stats} />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Create Job Form */}
          <div className="lg:col-span-1">
            <CreateJobForm onJobCreated={handleJobCreated} />
          </div>

          {/* Jobs Table */}
          <div className="lg:col-span-2">
            <JobTable 
              jobs={jobs} 
              loading={loading} 
              onRefresh={refreshData} 
              onRunJob={handleJobRun}
              onDeleteJob={handleJobDelete}
            />
          </div>
        </div>
      </div>
    </div>
  )
}