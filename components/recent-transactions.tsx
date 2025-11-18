'use client'

import { TrendingUp, TrendingDown } from 'lucide-react'

export function RecentTransactions() {
  return (
    <div className="bg-white rounded-lg p-6 border border-border">
      <h3 className="text-lg font-semibold text-foreground mb-4">Recently Transaction History</h3>

      <div className="space-y-3">
        {[
          {
            name: 'Sink Bottom Repair',
            email: 'ralph.edwards@example.com',
            amount: '$1913',
            date: '01 Oct 25',
            type: 'income',
          },
          {
            name: 'Withdrawal',
            email: 'ralph.edwards@example.com',
            amount: '-$100.80',
            date: '01 Oct 25',
            type: 'expense',
          },
        ].map((transaction, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/70 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  transaction.type === 'income'
                    ? 'bg-green-100'
                    : 'bg-red-100'
                }`}
              >
                {transaction.type === 'income' ? (
                  <TrendingUp className="w-5 h-5 text-green-600" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-red-600" />
                )}
              </div>
              <div>
                <p className="font-medium text-foreground text-sm">{transaction.name}</p>
                <p className="text-xs text-muted-foreground">{transaction.email}</p>
              </div>
            </div>
            <div className="text-right">
              <p
                className={`font-semibold ${
                  transaction.type === 'income'
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}
              >
                {transaction.amount}
              </p>
              <p className="text-xs text-muted-foreground">{transaction.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
