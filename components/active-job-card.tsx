import { MapPin, Clock } from 'lucide-react'

export function ActiveJobCard() {
  return (
    <div className="bg-white rounded-lg border border-border overflow-hidden">
      <div className="flex items-start justify-between p-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary/20 text-primary text-xs font-semibold px-3 py-1 rounded-full">
              URGENT
            </span>
            <span className="text-sm text-muted-foreground">Appointment ID: #14228849W</span>
          </div>

          <h3 className="text-xl font-bold text-foreground mb-4">
            Sink Repairing - Est To Reach 32mins
          </h3>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span>6301 Eighth St. Carlotta, Delaware 12309</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>Est. 12:30 - 1:15 PM</span>
            </div>
          </div>
        </div>

        <button className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity whitespace-nowrap ml-4">
          View Details →
        </button>
      </div>
    </div>
  )
}
