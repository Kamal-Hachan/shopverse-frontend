export default function Dashboard() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Dashboard</h2>
        <p className="text-gray-600">Welcome back! Here's what's happening with your store.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold">$48,532</p>
              <p className="text-sm text-green-600">📈 +12.5%</p>
            </div>
            <div className="text-green-500 text-2xl">💰</div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Orders Today</p>
              <p className="text-2xl font-bold">143</p>
              <p className="text-sm text-green-600">📈 +8.2%</p>
            </div>
            <div className="text-blue-500 text-2xl">🛒</div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Customers</p>
              <p className="text-2xl font-bold">2,847</p>
              <p className="text-sm text-green-600">👥 +15.1%</p>
            </div>
            <div className="text-purple-500 text-2xl">👥</div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Low Stock Items</p>
              <p className="text-2xl font-bold">12</p>
              <p className="text-sm text-red-600">⚠️ -3 items</p>
            </div>
            <div className="text-orange-500 text-2xl">📦</div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="font-semibold mb-2">Daily Sales</h3>
          <p className="text-sm text-gray-600 mb-4">Sales performance over the last week</p>
          <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
            📊 Chart Placeholder
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="font-semibold mb-2">Revenue Trend</h3>
          <p className="text-sm text-gray-600 mb-4">Monthly revenue over the last 6 months</p>
          <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
            📈 Chart Placeholder
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="font-semibold mb-4">Sales by Category</h3>
          <p className="text-sm text-gray-600 mb-4">Product category breakdown</p>
          <div className="h-48 bg-gray-100 rounded flex items-center justify-center">
            🍰 Pie Chart Placeholder
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="font-semibold mb-4">Top Products</h3>
          <p className="text-sm text-gray-600 mb-4">Best performing products this month</p>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-medium">Wireless Headphones</span>
              <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">1250 units sold</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium">Smart Watch</span>
              <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">890 units sold</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">⚠️ Low Stock Alert</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">Items that need restocking</p>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-medium">Wireless Mouse</span>
              <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">Critical</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium">HDMI Cable</span>
              <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Low</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
