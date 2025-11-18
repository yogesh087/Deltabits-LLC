'use client'

import { Clock, MapPin, ArrowRight, Mail, Phone } from 'lucide-react'
 import Image from 'next/image' 

export function JobsReceived() {
  return (
    <div >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          Jobs Received
          <span className="bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-full">
            1
          </span>
        </h3>
      </div>

     <div className="space-y-4">
        <div className="border border-border rounded-lg p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h4 className="text-lg font-semibold text-foreground">Sink Repairing</h4>
                <span className="bg-muted text-muted-foreground text-xs font-medium px-2.5 py-1 rounded-full">
                  UBSENT
                </span>
              </div>
              
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>
                  <span className="font-medium">Appointment ID:</span> #142288ASW
                </div>
                <div>
                  <span className="font-medium">Date of Creation:</span> 06:48AM 15 Oct 2025
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6 mb-6">
            <h5 className="text-sm font-semibold text-foreground mb-3">Requirement</h5>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non......
            </p>
          </div>

          <div className="border-t border-border pt-6">
            <div className="flex items-center gap-4">
           
               <Image
                            src="/a3.png"
                            alt="avatar"
                            width={60}
                            height={60}
                            className="rounded-full object-cover"
                          />
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">Ralph Edwards</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Mail className="w-3 h-3" />
                    <span>michelle.riveng@example.com</span>
                  </div>
                  <span>|</span>
                  <div className="flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    <span>(201) 445-452-148</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground mb-2">Since Assigned: 1 hour 30 mins</p>
                <button className="text-primary hover:text-primary/80 font-semibold text-sm flex items-center gap-1">
                  View Details <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
