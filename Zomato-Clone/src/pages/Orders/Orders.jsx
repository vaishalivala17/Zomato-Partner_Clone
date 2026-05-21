import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOrders, updateOrderStatus } from '../../store/orderSlice';
import { getImageUrl } from '../../utils/api';

const Orders = () => {
  const dispatch = useDispatch();
  const { orders, loading, page, pages, actionLoading } = useSelector((state) => state.order);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchOrders(1);
  }, [dispatch, filter]);

  const fetchOrders = (pageNumber) => {
    const params = { page: pageNumber, limit: 10 };
    if (filter !== 'all') {
      params.status = filter;
    }
    dispatch(getOrders(params));
  };

  const handleStatusUpdate = (id, status) => {
    dispatch(updateOrderStatus({ id, status }));
  };

  const formatText = (text) => {
    return text
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
  };


  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'confirmed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'preparing': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'out_for_delivery': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'delivered': return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const statusOptions = ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
        
        <div className="flex bg-white rounded-lg p-1 border border-gray-200 shadow-sm overflow-x-auto">
          {['all', 'pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap transition ${
                filter === tab 
                  ? 'bg-[var(--primary)] text-white' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {formatText(tab)}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center p-12">
          <span className="material-symbols-outlined animate-spin text-[var(--primary)] text-4xl">progress_activity</span>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600 uppercase tracking-wider">
                  <th className="p-4 font-semibold">Order ID</th>
                  <th className="p-4 font-semibold">Items</th>
                  <th className="p-4 font-semibold">Total</th>
                  <th className="p-4 font-semibold">Address</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50 transition">
                    <td className="p-4 align-top">
                      <span className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        #{order._id.substring(order._id.length - 6)}
                      </span>
                      <div className="text-xs text-gray-400 mt-1">
                        {new Date(order.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </div>
                    </td>
                    <td className="p-4 align-top">
                      <ul className="space-y-2">
                        {order.items.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <img 
                              src={getImageUrl(item.foodId?.image)} 
                              alt={item.title} 
                              className="w-10 h-10 rounded object-cover border border-gray-200"
                              onError={(e) => { e.target.src = 'https://via.placeholder.com/40?text=Food' }}
                            />
                            <div>
                              <p className="text-sm font-medium text-gray-900">{item.title}</p>
                              <p className="text-xs text-gray-500">{item.quantity} x ₹{item.price}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-4 align-top font-bold text-gray-900">
                      ₹{order.totalAmount}
                    </td>
                    <td className="p-4 align-top text-sm text-gray-600 max-w-[200px] truncate">
                      {order.deliveryAddress}
                    </td>
                    <td className="p-4 align-top">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                        {formatText(order.status)}
                      </span>
                    </td>
                    <td className="p-4 align-top">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                        disabled={actionLoading || order.status === 'delivered' || order.status === 'cancelled'}
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-[var(--primary)] focus:border-[var(--primary)] block w-full p-2 outline-none disabled:opacity-50"
                      >
                        {statusOptions.map(opt => (
                          <option key={opt} value={opt}>
                            Update to: {formatText(opt)}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-gray-500">
                      <div className="flex flex-col items-center justify-center">
                        <span className="material-symbols-outlined text-5xl text-gray-300 mb-2">inbox</span>
                        <p>No orders found for the selected filter.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {pages > 1 && (
            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
              <span className="text-sm text-gray-700">
                Page <span className="font-semibold">{page}</span> of <span className="font-semibold">{pages}</span>
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => fetchOrders(page - 1)}
                  disabled={page === 1}
                  className="px-3 py-1 border border-gray-300 rounded-md bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition"
                >
                  Previous
                </button>
                <button
                  onClick={() => fetchOrders(page + 1)}
                  disabled={page === pages}
                  className="px-3 py-1 border border-gray-300 rounded-md bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Orders;
