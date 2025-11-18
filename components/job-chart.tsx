'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { month: 'Jun', value: 20 },
  { month: 'Feb', value: 18 },
  { month: 'Mar', value: 22 },
  { month: 'Apr', value: 16 },
  { month: 'May', value: 15 },
  { month: 'Jun', value: 23 },
  { month: 'Jul', value: 20 },
  { month: 'Aug', value: 19 },
  { month: 'Sep', value: 21 },
  { month: 'Oct', value: 14 },
  { month: 'Nov', value: 18 },
  { month: 'Dec', value: 25 },
]

export function JobChart() {
  return (
    <div className="bg-white rounded-lg p-6 border border-border">
      <h3 className="text-sm font-semibold text-muted-foreground mb-4 uppercase">
        Forming Overview
      </h3>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12 }}
            stroke="#999"
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 12 }}
            stroke="#999"
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: 'none',
              borderRadius: '8px',
            }}
          />
          <Bar dataKey="value" fill="#ff6b35" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
