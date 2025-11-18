'use client'
import Image from 'next/image'
export function JobReport() {
  const jobs = [
    { name: 'Sink Bottom Repair', email: 'michelle.riveru@example.com', price: '$1473', date: '01 Oct 25', avatar: '/a1.png' },
    { name: 'Sink Bottom Repair', email: 'michelle.riveru@example.com', price: '$1473', date: '01 Oct 25', avatar: '/a2.png' },
    { name: 'Sink Bottom Repair', email: 'michelle.riveru@example.com', price: '$1473', date: '01 Oct 25', avatar: '/a3.png' },
    { name: 'Sink Bottom Repair', email: 'michelle.riveru@example.com', price: '$1473', date: '01 Oct 25', avatar: '/a4.png' },
    { name: 'Sink Bottom Repair', email: 'michelle.riveru@example.com', price: '$1473', date: '01 Oct 25', avatar: '/a5.png' },
  ]
  return (
    <div className="bg-white rounded-lg p-6 border border-border">
      <h3 className="text-sm font-semibold text-muted-foreground mb-4 uppercase">
        Job Report
      </h3>

      <div className="mb-6">
        <p className="text-4xl font-bold text-foreground">854</p>
        <p className="text-xs text-muted-foreground mt-1">
          +38 more jobs than last month
        </p>
      </div>

      <div className="w-full bg-gradient-to-r from-primary via-primary to-accent rounded-full h-3 overflow-hidden">
        <div className="w-4/5 h-full bg-primary"></div>
      </div>

      <div className="flex justify-between mt-4 text-xs">
        <span className="text-muted-foreground">Completed</span>
        <span className="text-muted-foreground">Current</span>
      </div>

       <div className="mt-6 space-y-3">
      <h4 className="text-xs font-semibold text-muted-foreground uppercase">
        Recently Completed Jobs
      </h4>

      {jobs.map((job, index) => (
        <div
          key={index}
          className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/70 transition-colors cursor-pointer"
        >
          {/* Avatar + Job Details */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Image
              src={job.avatar}
              alt="avatar"
              width={40}
              height={40}
              className="rounded-full object-cover"
            />

            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {job.name}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {job.email}
              </p>
            </div>
          </div>

          {/* Price + Date */}
          <div className="text-right ml-2 flex-shrink-0">
            <p className="text-sm font-semibold text-foreground">
              {job.price}
            </p>
            <p className="text-xs text-muted-foreground">{job.date}</p>
          </div>
        </div>
      ))}

      <button className="w-full text-center text-primary text-sm font-semibold py-2 hover:underline">
        See All Jobs History →
      </button>
    </div>
    </div>
  )
}
