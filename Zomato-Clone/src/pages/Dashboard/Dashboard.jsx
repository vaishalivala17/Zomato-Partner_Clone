import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOrders } from '../../store/orderSlice';
import { getFoods } from '../../store/foodSlice';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { totalCount: ordersCount } = useSelector((state) => state.order);
  const { totalCount: foodsCount } = useSelector((state) => state.food);

  useEffect(() => {
    dispatch(getOrders({ limit: 1 }));
    dispatch(getFoods({ limit: 1 }));
  }, [dispatch]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
        <p className="text-gray-500 mt-1">Here is what's happening with your restaurant today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition">
          <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl">receipt_long</span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Orders</p>
            <p className="text-2xl font-bold text-gray-900">{ordersCount}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition">
          <div className="w-14 h-14 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl">restaurant_menu</span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Menu Items</p>
            <p className="text-2xl font-bold text-gray-900">{foodsCount}</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
            <h3 className="font-semibold text-gray-900 text-lg">Quick Actions</h3>
          </div>
          <div className="p-6 grid grid-cols-2 gap-4">
            <a href="/menu" className="flex flex-col items-center justify-center p-4 bg-red-50 hover:bg-red-100 text-[var(--primary)] rounded-xl transition cursor-pointer border border-red-100">
              <span className="material-symbols-outlined text-3xl mb-2">add_circle</span>
              <span className="font-medium text-center">Add New Food</span>
            </a>
            <a href="/orders" className="flex flex-col items-center justify-center p-4 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl transition cursor-pointer border border-blue-100">
              <span className="material-symbols-outlined text-3xl mb-2">pending_actions</span>
              <span className="font-medium text-center">View Pending</span>
            </a>
            <a href="/profile" className="flex flex-col items-center justify-center p-4 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl transition cursor-pointer border border-gray-200">
              <span className="material-symbols-outlined text-3xl mb-2">storefront</span>
              <span className="font-medium text-center">Edit Profile</span>
            </a>
            <a href="/menu" className="flex flex-col items-center justify-center p-4 bg-green-50 hover:bg-green-100 text-green-600 rounded-xl transition cursor-pointer border border-green-100">
              <span className="material-symbols-outlined text-3xl mb-2">inventory_2</span>
              <span className="font-medium text-center">Manage Stock</span>
            </a>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
            <h3 className="font-semibold text-gray-900 text-lg">Performance Snapshot</h3>
          </div>
          <div className="p-6 flex flex-col justify-center h-[calc(100%-69px)]">
             <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <p className="text-sm font-medium text-gray-500">Order Completion Rate</p>
                    <p className="text-lg font-bold text-gray-900">94%</p>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div className="bg-green-500 h-2.5 rounded-full" style={{ width: '94%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <p className="text-sm font-medium text-gray-500">Menu Availability</p>
                    <p className="text-lg font-bold text-gray-900">85%</p>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                   <div className="flex items-center gap-2 text-yellow-600">
                     <span className="material-symbols-outlined">star</span>
                     <span className="font-bold">4.8 / 5.0</span>
                   </div>
                   <span className="text-sm text-gray-500">Customer Rating</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
