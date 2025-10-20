'use client';

import { useState } from 'react';
import { format, subDays } from 'date-fns';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Target, 
  Users,
  Calendar,
  Download,
  ChevronUp,
  ChevronDown,
  Shield
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

const salesTrendData = [
  { month: 'Jan', sales: 45000, target: 50000 },
  { month: 'Feb', sales: 52000, target: 50000 },
  { month: 'Mar', sales: 48000, target: 50000 },
  { month: 'Apr', sales: 61000, target: 55000 },
  { month: 'May', sales: 55000, target: 55000 },
  { month: 'Jun', sales: 67000, target: 60000 },
  { month: 'Jul', sales: 72000, target: 65000 },
  { month: 'Aug', sales: 68000, target: 65000 },
  { month: 'Sep', sales: 75000, target: 70000 },
  { month: 'Oct', sales: 82000, target: 75000 },
  { month: 'Nov', sales: 79000, target: 75000 },
  { month: 'Dec', sales: 91000, target: 80000 },
];

const funnelData = [
  { stage: 'Leads', value: 1000, color: '#3b82f6' },
  { stage: 'Qualified', value: 650, color: '#10b981' },
  { stage: 'Proposal', value: 380, color: '#f59e0b' },
  { stage: 'Negotiation', value: 210, color: '#ef4444' },
  { stage: 'Closed Won', value: 145, color: '#22c55e' },
];

const geographicalData = [
  { region: 'North America', sales: 285000, percentage: 38 },
  { region: 'Europe', sales: 225000, percentage: 30 },
  { region: 'Asia Pacific', sales: 165000, percentage: 22 },
  { region: 'Latin America', sales: 52500, percentage: 7 },
  { region: 'Middle East', sales: 22500, percentage: 3 },
];

const leaderboardData = [
  { id: 1, name: 'Sarah Johnson', deals: 47, revenue: 285000, conversion: 32, trend: 'up' },
  { id: 2, name: 'Michael Chen', deals: 42, revenue: 268000, conversion: 29, trend: 'up' },
  { id: 3, name: 'Emily Rodriguez', deals: 39, revenue: 245000, conversion: 28, trend: 'down' },
  { id: 4, name: 'David Kim', deals: 35, revenue: 218000, conversion: 26, trend: 'up' },
  { id: 5, name: 'Jessica Williams', deals: 33, revenue: 205000, conversion: 25, trend: 'up' },
  { id: 6, name: 'Robert Taylor', deals: 31, revenue: 192000, conversion: 24, trend: 'down' },
  { id: 7, name: 'Amanda Martinez', deals: 28, revenue: 178000, conversion: 23, trend: 'up' },
  { id: 8, name: 'James Anderson', deals: 26, revenue: 165000, conversion: 22, trend: 'down' },
];

type SortField = 'name' | 'deals' | 'revenue' | 'conversion';
type SortDirection = 'asc' | 'desc';

export default function Home() {
  const [dateRange, setDateRange] = useState({
    start: format(subDays(new Date(), 30), 'yyyy-MM-dd'),
    end: format(new Date(), 'yyyy-MM-dd')
  });
  const [sortField, setSortField] = useState<SortField>('revenue');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [userRole] = useState<'admin' | 'manager' | 'sales'>('admin');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedLeaderboard = [...leaderboardData].sort((a, b) => {
    const multiplier = sortDirection === 'asc' ? 1 : -1;
    if (sortField === 'name') {
      return multiplier * a.name.localeCompare(b.name);
    }
    return multiplier * (a[sortField] - b[sortField]);
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200 print:shadow-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Sales Performance Dashboard
              </h1>
              {userRole === 'admin' && (
                <span 
                  className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded"
                  role="status"
                  aria-label="User role: Administrator"
                >
                  <Shield className="w-3 h-3" aria-hidden="true" />
                  Admin
                </span>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
                <Calendar className="w-4 h-4 text-gray-500" aria-hidden="true" />
                <label htmlFor="date-start" className="sr-only">Start date</label>
                <input
                  id="date-start"
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  className="bg-transparent border-none text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                  aria-label="Start date"
                />
                <span className="text-gray-400">to</span>
                <label htmlFor="date-end" className="sr-only">End date</label>
                <input
                  id="date-end"
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  className="bg-transparent border-none text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                  aria-label="End date"
                />
              </div>
              <button
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors print:hidden"
                aria-label="Print report"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span className="text-sm font-medium">Export Report</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <section aria-labelledby="kpi-heading" className="mb-8">
          <h2 id="kpi-heading" className="sr-only">Key Performance Indicators</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">Total Sales</span>
                <DollarSign className="w-5 h-5 text-green-600" aria-hidden="true" />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900">$795K</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="w-4 h-4 text-green-600" aria-hidden="true" />
                    <span className="text-sm font-medium text-green-600">+12.5%</span>
                    <span className="text-xs text-gray-500">vs last period</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">Conversion Rate</span>
                <Target className="w-5 h-5 text-blue-600" aria-hidden="true" />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900">14.5%</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="w-4 h-4 text-green-600" aria-hidden="true" />
                    <span className="text-sm font-medium text-green-600">+2.3%</span>
                    <span className="text-xs text-gray-500">vs last period</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">Avg Deal Size</span>
                <DollarSign className="w-5 h-5 text-purple-600" aria-hidden="true" />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900">$5,483</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingDown className="w-4 h-4 text-red-600" aria-hidden="true" />
                    <span className="text-sm font-medium text-red-600">-3.2%</span>
                    <span className="text-xs text-gray-500">vs last period</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">Active Deals</span>
                <Users className="w-5 h-5 text-orange-600" aria-hidden="true" />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900">145</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="w-4 h-4 text-green-600" aria-hidden="true" />
                    <span className="text-sm font-medium text-green-600">+8.7%</span>
                    <span className="text-xs text-gray-500">vs last period</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <section aria-labelledby="trend-heading" className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 id="trend-heading" className="text-lg font-semibold text-gray-900 mb-4">
              Monthly Sales Trend
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="month" 
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                />
                <Legend 
                  wrapperStyle={{ fontSize: '14px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  name="Actual Sales"
                  dot={{ fill: '#10b981', r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="target" 
                  stroke="#6b7280" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Target"
                  dot={{ fill: '#6b7280', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </section>

          <section aria-labelledby="funnel-heading" className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 id="funnel-heading" className="text-lg font-semibold text-gray-900 mb-4">
              Sales Funnel
            </h2>
            <div className="space-y-3">
              {funnelData.map((item, index) => {
                const percentage = index === 0 ? 100 : (item.value / funnelData[0].value) * 100;
                return (
                  <div key={item.stage}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{item.stage}</span>
                      <span className="text-sm font-semibold text-gray-900">{item.value}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden">
                      <div
                        className="h-full flex items-center justify-end px-3 text-white text-xs font-medium transition-all duration-500"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: item.color
                        }}
                        role="progressbar"
                        aria-valuenow={percentage}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${item.stage}: ${percentage.toFixed(1)}%`}
                      >
                        {percentage.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <section aria-labelledby="geography-heading" className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 id="geography-heading" className="text-lg font-semibold text-gray-900 mb-4">
              Sales by Region
            </h2>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={geographicalData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ percentage }) => `${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="sales"
                  >
                    {geographicalData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => `$${value.toLocaleString()}`}
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 w-full sm:w-auto">
                {geographicalData.map((item, index) => (
                  <div key={item.region} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      aria-hidden="true"
                    />
                    <span className="text-sm text-gray-700 flex-1">{item.region}</span>
                    <span className="text-sm font-semibold text-gray-900">
                      ${(item.sales / 1000).toFixed(0)}k
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section aria-labelledby="leaderboard-heading" className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 id="leaderboard-heading" className="text-lg font-semibold text-gray-900 mb-4">
              Top Performers
            </h2>
            <div className="space-y-3">
              {sortedLeaderboard.slice(0, 5).map((rep, index) => (
                <div 
                  key={rep.id}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{rep.name}</p>
                    <p className="text-xs text-gray-500">{rep.deals} deals closed</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">
                      ${(rep.revenue / 1000).toFixed(0)}k
                    </p>
                    <div className="flex items-center justify-end gap-1">
                      {rep.trend === 'up' ? (
                        <TrendingUp className="w-3 h-3 text-green-600" aria-hidden="true" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-red-600" aria-hidden="true" />
                      )}
                      <span className={`text-xs ${rep.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        {rep.conversion}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section aria-labelledby="full-leaderboard-heading" className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 id="full-leaderboard-heading" className="text-lg font-semibold text-gray-900">
              Sales Team Leaderboard
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full" role="table">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rank
                  </th>
                  <th scope="col" className="px-6 py-3 text-left">
                    <button
                      onClick={() => handleSort('name')}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                      aria-label={`Sort by name ${sortField === 'name' ? (sortDirection === 'asc' ? 'descending' : 'ascending') : ''}`}
                    >
                      Sales Rep
                      {sortField === 'name' && (
                        sortDirection === 'asc' ? 
                          <ChevronUp className="w-4 h-4" aria-hidden="true" /> : 
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left">
                    <button
                      onClick={() => handleSort('deals')}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                      aria-label={`Sort by deals ${sortField === 'deals' ? (sortDirection === 'asc' ? 'descending' : 'ascending') : ''}`}
                    >
                      Deals Closed
                      {sortField === 'deals' && (
                        sortDirection === 'asc' ? 
                          <ChevronUp className="w-4 h-4" aria-hidden="true" /> : 
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left">
                    <button
                      onClick={() => handleSort('revenue')}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                      aria-label={`Sort by revenue ${sortField === 'revenue' ? (sortDirection === 'asc' ? 'descending' : 'ascending') : ''}`}
                    >
                      Revenue
                      {sortField === 'revenue' && (
                        sortDirection === 'asc' ? 
                          <ChevronUp className="w-4 h-4" aria-hidden="true" /> : 
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left">
                    <button
                      onClick={() => handleSort('conversion')}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                      aria-label={`Sort by conversion rate ${sortField === 'conversion' ? (sortDirection === 'asc' ? 'descending' : 'ascending') : ''}`}
                    >
                      Conversion Rate
                      {sortField === 'conversion' && (
                        sortDirection === 'asc' ? 
                          <ChevronUp className="w-4 h-4" aria-hidden="true" /> : 
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trend
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sortedLeaderboard.map((rep, index) => (
                  <tr 
                    key={rep.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-700 font-semibold text-sm">
                        {index + 1}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{rep.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{rep.deals}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">
                        ${rep.revenue.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{rep.conversion}%</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {rep.trend === 'up' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                          <TrendingUp className="w-3 h-3" aria-hidden="true" />
                          Up
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded">
                          <TrendingDown className="w-3 h-3" aria-hidden="true" />
                          Down
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <style jsx global>{`
        @media print {
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  );
}
