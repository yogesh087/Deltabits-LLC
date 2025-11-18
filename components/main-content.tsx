'use client'

import { ActiveJobCard } from './active-job-card'
import { JobReport } from './job-report'
import { JobChart } from './job-chart'
import { RecentlyCompletedJobs } from './recently-completed-jobs'
import { RecentTransactions } from './recent-transactions'
import { JobsReceived } from './jobs-received'
import { EarningOverview } from './earning-overview'

export function MainContent() {
  return (
    <main className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        {/* Active Jobs Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-foreground">Active Jobs</h2>
            <span className="text-sm text-muted-foreground">Showing 1 - 4 of 8</span>
          </div>
          <ActiveJobCard />
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Job Report */}
          <div className="lg:col-span-1">
            <JobReport />
          </div>

          {/* Right Column - Earning Overview (blue-bordered box) */}
          <div className="lg:col-span-2">
            <EarningOverview />
          </div>
        </div>

        {/* Jobs Received */}
        <JobsReceived />
      </div>
    </main>
  )
}
