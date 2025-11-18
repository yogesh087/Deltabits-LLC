'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { ArrowDownLeft, ArrowDownRight, ChevronDown, Wallet } from 'lucide-react'
import { ArrowUpRight } from 'lucide-react';
const chartData = [
  { month: 'Jan', value: 18000 },
  { month: 'Feb', value: 15000 },
  { month: 'Mar', value: 20000 },
  { month: 'Apr', value: 10000 },
  { month: 'May', value: 15000 },
  { month: 'Jun', value: 23000 },
  { month: 'Jul', value: 20000 },
  { month: 'Aug', value: 19000 },
  { month: 'Sep', value: 21000 },
  { month: 'Oct', value: 14000 },
  { month: 'Nov', value: 18000 },
  { month: 'Dec', value: 25000 },
]

export function EarningOverview() {
  return (
    <div className="bg-white rounded-lg border-2 border-blue-500 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-blue-500 rounded flex items-center justify-center">
            <span className="text-white text-xs font-bold">📊</span>
          </div>
          <h3 className="text-lg font-semibold text-foreground">Earning Overview</h3>
        </div>
        <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
          This Year
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Stats Cards Row */}
   <div className="flex items-center justify-between bg-white px-4 py-3 rounded-lg border">
  {/* Income */}
  <div className="flex items-center gap-3 pr-6 border-r">
    <div className="w-10 h-10 rounded-full border flex items-center justify-center">
      <ArrowDownLeft className="text-green-600" />
    </div>
    <div>
      <p className="text-xs font-semibold text-muted-foreground uppercase">INCOME</p>
      <p className="text-lg font-bold text-foreground">$14,587.46</p>
      <span className="text-xs text-green-600 font-semibold">+7.4%</span>
    </div>
  </div>

  {/* Withdrawal */}
  <div className="flex items-center gap-3 pr-6 border-r">
    <div className="w-10 h-10 rounded-full border flex items-center justify-center">
      <ArrowUpRight className="text-orange-600" />
    </div>
    <div>
      <p className="text-xs font-semibold text-muted-foreground uppercase">WITHDRAWAL</p>
      <p className="text-lg font-bold text-foreground">$12,587.46</p>
      <span className="text-xs text-orange-600 font-semibold">-5.2%</span>
    </div>
  </div>

  {/* Due Amount */}
  <div className="flex items-center gap-3 pr-6 border-r">
    <div className="w-10 h-10 rounded-full border flex items-center justify-center">
      <Wallet className="text-blue-600" />
    </div>
    <div>
      <p className="text-xs font-semibold text-muted-foreground uppercase">DUE AMOUNT</p>
      <p className="text-lg font-bold text-foreground">$2,887.46</p>
      <span className="text-xs text-blue-600 font-semibold">Pending</span>
    </div>
  </div>

  {/* Current Balance */}
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 rounded-full border flex items-center justify-center">
      <Wallet className="text-purple-600" />
    </div>
    <div>
      <p className="text-xs font-semibold text-muted-foreground uppercase">Current Balance</p>
      <p className="text-lg font-bold text-foreground">$14,578.36</p>
      <span className="text-xs text-purple-600 font-semibold">Active</span>
    </div>
  </div>
</div>


      {/* Chart */}
      <div className="mb-6 mt-8">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData}>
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

      {/* Transaction History */}
      <div>
        <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase">Recently Transaction History</p>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center gap-3">
              <span className="text-green-600 font-bold"><ArrowDownRight/></span>
              <div>
                <p className="text-sm font-medium text-foreground">Sink Bottom Repair</p>
                <p className="text-xs text-muted-foreground">Order ID: 172458894</p>
              </div>
            </div>
            <p className="text-sm font-bold text-green-600">+ $147.3</p>
          </div>

          <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
            <div className="flex items-center gap-3">
              <span className="text-red-600 font-bold"><ArrowDownLeft/></span>
              <div>
                <p className="text-sm font-medium text-foreground">Withdrawal</p>
                <p className="text-xs text-muted-foreground">Sent to XXX XXX 7435</p>
              </div>
            </div>
            <p className="text-sm font-bold text-red-600">- $1100.80</p>
          </div>
        </div>
      </div>
    </div>
  )
}
