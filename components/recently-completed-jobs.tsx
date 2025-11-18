'use client'

export function RecentlyCompletedJobs() {
  return (
    <div className="bg-white rounded-lg p-6 border border-border">
      <h3 className="text-lg font-semibold text-foreground mb-4">Recently Completed Jobs</h3>

      <div className="space-y-3">
        {[
          {
            name: 'Sink Bottom Repair',
            email: 'michelle.riveru@example.com',
            price: '$1473',
            date: '01 Oct 25',
            status: 'completed',
          },
          {
            name: 'Sink Bottom Repair',
            email: 'michelle.riveru@example.com',
            price: '$1473',
            date: '01 Oct 25',
            status: 'completed',
          },
          {
            name: 'Sink Bottom Repair',
            email: 'michelle.riveru@example.com',
            price: '$1473',
            date: '01 Oct 25',
            status: 'completed',
          },
          {
            name: 'Sink Bottom Repair',
            email: 'michelle.riveru@example.com',
            price: '$1473',
            date: '01 Oct 25',
            status: 'completed',
          },
        ].map((job, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/70 transition-colors"
          >
            <div className="flex-1">
              <p className="font-medium text-foreground text-sm">{job.name}</p>
              <p className="text-xs text-muted-foreground">{job.email}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-foreground">{job.price}</p>
              <p className="text-xs text-muted-foreground">{job.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
