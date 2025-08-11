import { useState } from 'react'

const products = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 99.99, stock: 15 },
  { id: 2, name: 'Coffee Mug', category: 'Kitchen', price: 12.99, stock: 50 },
  { id: 3, name: 'Notebook', category: 'Stationery', price: 5.49, stock: 100 },
  { id: 4, name: 'Phone Case', category: 'Electronics', price: 24.99, stock: 30 },
  { id: 5, name: 'Water Bottle', category: 'Sports', price: 18.99, stock: 25 },
  { id: 6, name: 'Pen Set', category: 'Stationery', price: 8.99, stock: 75 },
  { id: 7, name: 'Bluetooth Speaker', category: 'Electronics', price: 149.99, stock: 8 },
  { id: 8, name: 'Desk Lamp', category: 'Home', price: 34.99, stock: 20 },
]

export default function POS() {
  const [cart, setCart] = useState<Array<{id: number, name: string, price: number, quantity: number}>>([])
  const [searchTerm, setSearchTerm] = useState('')

  const addToCart = (product: typeof products[0]) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  return (
    <div className="grid grid-cols-12 gap-6 h-full">
      {/* Products Section */}
      <div className="col-span-8">
        <div className="mb-4">
          <h2 className="text-xl font-semibold mb-2">Point of Sale</h2>
          <p className="text-gray-600">Search and add products to complete a sale</p>
        </div>
        
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search products by name or scan barcode..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="bg-white rounded-lg border p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Products</h3>
            <span className="text-sm text-gray-600">{filteredProducts.length} products available</span>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="border rounded-lg p-4 hover:bg-gray-50">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-medium">{product.name}</h4>
                    <p className="text-sm text-gray-600">{product.category}</p>
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                    {product.stock}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-lg">${product.price}</span>
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                  >
                    + Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Section */}
      <div className="col-span-4">
        <div className="bg-white rounded-lg border p-4 sticky top-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Cart ({cart.length})</h3>
            <button
              onClick={() => setCart([])}
              className="text-red-600 text-sm hover:underline"
            >
              Clear
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                🛒
              </div>
              <p>Cart is empty</p>
              <p className="text-sm">Add products to start a sale</p>
            </div>
          ) : (
            <>
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center py-2 border-b">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{item.name}</div>
                      <div className="text-xs text-gray-600">
                        ${item.price} × {item.quantity}
                      </div>
                    </div>
                    <div className="font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t pt-4">
                <div className="flex justify-between items-center text-lg font-semibold mb-4">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                
                <div className="space-y-2">
                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium">
                    Process Payment
                  </button>
                  <button className="w-full border border-gray-300 py-2 rounded-lg hover:bg-gray-50">
                    Save for Later
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
