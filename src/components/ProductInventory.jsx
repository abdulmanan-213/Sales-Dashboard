export default function ProductInventory() {
  return (
    <div className="p-7">
      <h3 className="text-xl font-bold">Product Inventory</h3>
      <table className="w-full mt-2 border-collapse">
        <thead>
          <tr className="bg-gray-20">
            <th className="p-3 text-left border-b border-gray-300">
              Product Name
            </th>
            <th className="p-3 text-left border-b border-gray-300">Price</th>
            <th className="p-3 text-left border-b border-gray-300">Quantity</th>
            <th className="p-3 text-left border-b border-gray-300">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-gray-100">
            <td className="p-3 border-b border-gray-200">
              Wireless Headphones
            </td>
            <td className="p-3 border-b border-gray-200">$129.99</td>
            <td className="p-3 border-b border-gray-200">45</td>
            <td className="p-3 border-b border-gray-200">
              <span className="px-2 py-1 text-sm text-green-800 bg-green-100 rounded-full">
                Completed
              </span>
            </td>
          </tr>
          <tr>
            <td className="p-3 border-b border-gray-200">Smartphone X</td>
            <td className="p-3 border-b border-gray-200">$899.00</td>
            <td className="p-3 border-b border-gray-200">12</td>
            <td className="p-3 border-b border-gray-200">
              <span className="px-2 py-1 text-sm text-yellow-800 bg-yellow-100 rounded-full">
                Pending
              </span>
            </td>
          </tr>
          <tr className="bg-gray-100">
            <td className="p-3 border-b border-gray-200">Bluetooth Speaker</td>
            <td className="p-3 border-b border-gray-200">$59.95</td>
            <td className="p-3 border-b border-gray-200">0</td>
            <td className="p-3 border-b border-gray-200">
              <span className="px-2 py-1 text-sm text-red-800 bg-red-100 rounded-full">
                Rejected
              </span>
            </td>
          </tr>
          <tr>
            <td className="p-3 border-b border-gray-200">Laptop Pro</td>
            <td className="p-3 border-b border-gray-200">$1,299.00</td>
            <td className="p-3 border-b border-gray-200">8</td>
            <td className="p-3 border-b border-gray-200">
              <span className="px-2 py-1 text-sm text-green-800 bg-green-100 rounded-full">
                Completed
              </span>
            </td>
          </tr>
          <tr className="bg-gray-100">
            <td className="p-3 border-b border-gray-200">Fitness Tracker</td>
            <td className="p-3 border-b border-gray-200">$79.99</td>
            <td className="p-3 border-b border-gray-200">23</td>
            <td className="p-3 border-b border-gray-200">
              <span className="px-2 py-1 text-sm text-yellow-800 bg-yellow-100 rounded-full">
                Pending
              </span>
            </td>
          </tr>
          <tr>
            <td className="p-3 border-b border-gray-200">4K Monitor</td>
            <td className="p-3 border-b border-gray-200">$349.00</td>
            <td className="p-3 border-b border-gray-200">5</td>
            <td className="p-3 border-b border-gray-200">
              <span className="px-2 py-1 text-sm text-red-800 bg-red-100 rounded-full">
                Rejected
              </span>
            </td>
          </tr>
          <tr className="bg-gray-100">
            <td className="p-3 border-b border-gray-200">
              Mechanical Keyboard
            </td>
            <td className="p-3 border-b border-gray-200">$89.99</td>
            <td className="p-3 border-b border-gray-200">32</td>
            <td className="p-3 border-b border-gray-200">
              <span className="px-2 py-1 text-sm text-green-800 bg-green-100 rounded-full">
                Completed
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
