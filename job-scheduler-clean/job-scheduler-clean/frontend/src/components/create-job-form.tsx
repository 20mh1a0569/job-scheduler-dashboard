'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { Label } from './ui/label'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import type { Job, Priority } from './job-dashboard'

interface CreateJobFormProps {
  onJobCreated: (job: Job) => void
}

export function CreateJobForm({ onJobCreated }: CreateJobFormProps) {
  const [taskName, setTaskName] = useState('')
  const [payload, setPayload] = useState('{}')
  const [priority, setPriority] = useState<Priority | ''>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!taskName.trim()) return

    setLoading(true)
    setError('')
    
    try {
      // Validate JSON
      const parsedPayload = JSON.parse(payload)
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005'}/api/jobs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskName: taskName.trim(),
          priority,
          payload: parsedPayload
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error?.message || 'Failed to create job')
      }

      const result = await response.json()
      onJobCreated(result.data)
      
      // Reset form
      setTaskName('')
      setPayload('{}')
      setPriority('')
      
    } catch (error) {
      if (error instanceof SyntaxError) {
        setError('Invalid JSON payload')
      } else {
        setError(error instanceof Error ? error.message : 'An error occurred')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-blue-600 p-6">
        <h2 className="text-xl font-bold text-white">✨ Create New Job</h2>
        <p className="text-green-100 mt-1">Schedule your automation task</p>
      </div>
      
      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="taskName">Task Name</Label>
            <Input
              id="taskName"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              placeholder="e.g., Send Welcome Email"
              required
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="priority">Priority</Label>
            <select
              id="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="mt-1 w-full h-10 px-3 py-2 border border-gray-300 bg-white rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="" disabled>Select priority</option>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
          </div>

          <div>
            <Label htmlFor="payload">Payload (JSON)</Label>
            <Textarea
              id="payload"
              value={payload}
              onChange={(e) => setPayload(e.target.value)}
              placeholder='{"email": "user@example.com", "template": "welcome"}'
              className="mt-1 min-h-[120px] font-mono text-sm"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Enter a valid JSON object
            </p>
          </div>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md border border-red-200">
              {error}
            </div>
          )}

          <Button 
            type="submit" 
            disabled={loading} 
            className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700"
          >
            {loading ? 'Creating...' : 'Create Job'}
          </Button>
        </form>
      </div>
    </div>
  )
}