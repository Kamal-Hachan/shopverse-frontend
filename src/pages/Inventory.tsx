export default function Inventory() {
  const inventoryItems = [
    { id: 1, product: 'Wireless Headphones', sku: 'WH-001', category: 'Electronics', stock: 15, minStock: 20, cost: 60.00, price: 99.99, status: 'Low Stock', supplier: 'TechCorp' },
    { id: 2, product: 'Coffee Mug', sku: 'CM-002', category: 'Kitchen', stock: 50, minStock: 30, cost: 6.50, price: 12.99, status: 'In Stock', supplier: 'HomeGoods' },
    { id: 3, product: 'USB Cable', sku: 'UC-003', category: 'Electronics', stock: 0, minStock: 25, cost: 3.00, price: 9.99, status: 'Out of Stock', supplier: 'TechCorp' },
    { id: 4, product: 'Notebook', sku: 'NB-004', category: 'Stationery', stock: 100, minStock: 50, cost: 2.00, price: 5.49, status: 'In Stock', supplier: 'OfficeSupply' },
  ]

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Inventory Management</h2>
        <p className="text-gray-600">Track and manage your product inventory</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center">
            <div className="text-blue-500 text-2xl mr-4">📦</div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Products</p>
              <p className="text-2xl font-bold">4</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center">
            <div className="text-green-500 text-2xl mr-4">💰</div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Value</p>
              <p className="text-2xl font-bold">$2698.35</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center">
            <div className="text-purple-500 text-2xl mr-4">📊</div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Cost</p>
              <p className="text-2xl font-bold">$1425.00</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center">
            <div className="text-orange-500 text-2xl mr-4">⚠️</div>
            <div>
              <p className="text-sm font-medium text-gray-600">Low Stock Items</p>
              <p className="text-2xl font-bold">2</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg border p-4 mb-6">
        <div className="flex justify-between items-center">
          <input
            type="text"
            placeholder="Search by product name or SKU..."
            className="border rounded px-3 py-2 w-64 text-sm"
          />
          <select className="border rounded px-3 py-2 text-sm">
            <option>All</option>
            <option>In Stock</option>
            <option>Low Stock</option>
            <option>Out of Stock</option>
          </select>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h3 className="font-semibold">Inventory Items</h3>
          <p className="text-sm text-gray-600">{inventoryItems.length} of {inventoryItems.length} products shown</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr className="text-left">
                <th className="px-6 py-3 font-medium text-gray-600">Product</th>
                <th className="px-6 py-3 font-medium text-gray-600">SKU</th>
                <th className="px-6 py-3 font-medium text-gray-600">Category</th>
                <th className="px-6 py-3 font-medium text-gray-600">Stock</th>
                <th className="px-6 py-3 font-medium text-gray-600">Min Stock</th>
                <th className="px-6 py-3 font-medium text-gray-600">Cost</th>
                <th className="px-6 py-3 font-medium text-gray-600">Price</th>
                <th className="px-6 py-3 font-medium text-gray-600">Status</th>
                <th className="px-6 py-3 font-medium text-gray-600">Supplier</th>
                <th className="px-6 py-3 font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventoryItems.map((item) => (
                <tr key={item.id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-medium">{item.product}</div>
                    <div className="text-xs text-gray-500">Updated: 2024-01-15</div>
                  </td>
                  <td className="px-6 py-4">{item.sku}</td>
                  <td className="px-6 py-4">{item.category}</td>
                  <td className="px-6 py-4">{item.stock}</td>
                  <td className="px-6 py-4">{item.minStock}</td>
                  <td className="px-6 py-4">${item.cost.toFixed(2)}</td>
                  <td className="px-6 py-4">${item.price}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs ${
                      item.status === 'In Stock' ? 'bg-green-100 text-green-800' :
                      item.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">{item.supplier}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="text-blue-600 hover:underline">📝</button>
                      <button className="text-red-600 hover:underline">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
