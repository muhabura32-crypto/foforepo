import React, { useState, useEffect } from 'react'
import axios from 'axios'
import StatsCard from '../components/StatsCard'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [recentStockIn, setRecentStockIn] = useState([])
  const [recentStockOut, setRecentStockOut] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const [statsRes, stockInRes, stockOutRes] = await Promise.all([
        axios.get('/api/parts/stats'),
        axios.get('/api/stock-in?limit=5'),
        axios.get('/api/stock-out?limit=5')
      ])
      
      setStats(statsRes.data.data)
      setRecentStockIn(stockInRes.data.data)
      setRecentStockOut(stockOutRes.data.data)
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Total Spare Parts"
          value={stats?.totalParts || 0}
          color="bg-blue-100"
          icon={<svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>}
        />
        <StatsCard
          title="Total Quantity"
          value={stats?.totalQuantity || 0}
          color="bg-green-100"
          icon={<svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" /></svg>}
        />
        <StatsCard
          title="Total Stock In"
          value={`$${stats?.totalStockIn || 0}`}
          color="bg-yellow-100"
          icon={<svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>}
        />
        <StatsCard
          title="Total Stock Out"
          value={`$${stats?.totalStockOut || 0}`}
          color="bg-red-100"
          icon={<svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>}
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Stock In</h3>
          <div className="space-y-3">
            {recentStockIn.length === 0 ? (
              <p className="text-gray-500 text-sm">No recent stock in records</p>
            ) : (
              recentStockIn.slice(0, 5).map((record) => (
                <div key={record.stock_in_id} className="flex justify-between items-center text-sm">
                  <div>
                    <p className="font-medium text-gray-900">{record.part_name}</p>
                    <p className="text-gray-500">{record.quantity} units</p>
                  </div>
                  <span className="text-green-600 font-medium">+${record.total_price}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Stock Out</h3>
          <div className="space-y-3">
            {recentStockOut.length === 0 ? (
              <p className="text-gray-500 text-sm">No recent stock out records</p>
            ) : (
              recentStockOut.slice(0, 5).map((record) => (
                <div key={record.stock_out_id} className="flex justify-between items-center text-sm">
                  <div>
                    <p className="font-medium text-gray-900">{record.part_name}</p>
                    <p className="text-gray-500">{record.quantity} units</p>
                  </div>
                  <span className="text-red-600 font-medium">-${record.total_price}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}