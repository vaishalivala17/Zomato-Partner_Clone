import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getFoods, addFood, updateFood, deleteFood } from '../../store/foodSlice';
import { getImageUrl } from '../../utils/api';

const Menu = () => {
  const dispatch = useDispatch();
  const { foods, loading, actionLoading } = useSelector((state) => state.food);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: 'Starter',
    description: '',
    image: null,
  });

  useEffect(() => {
    dispatch(getFoods({}));
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      const file = files[0];
      setFormData({ ...formData, [name]: file });
      if (file) {
        setImagePreview(URL.createObjectURL(file));
      } else {
        setImagePreview(null);
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const openEditModal = (food) => {
    setEditingId(food._id);
    setFormData({
      title: food.title,
      price: food.price,
      category: food.category,
      description: food.description,
      image: null,
    });
    setImagePreview(food.image ? getImageUrl(food.image) : null);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setFormData({ title: '', price: '', category: 'Starter', description: '', image: null });
    setImagePreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('title', formData.title);
    data.append('price', formData.price);
    data.append('category', formData.category);
    data.append('description', formData.description);
    if (formData.image) {
      data.append('image', formData.image);
    }

    if (editingId) {
      const result = await dispatch(updateFood({ id: editingId, formData: data }));
      if (result.type === 'food/updateFood/fulfilled') {
        closeModal();
      }
    } else {
      const result = await dispatch(addFood(data));
      if (result.type === 'food/addFood/fulfilled') {
        closeModal();
      }
    }
  };

  const handleToggleAvailability = (id, currentStatus) => {
    const data = new FormData();
    data.append('isAvailable', !currentStatus);
    dispatch(updateFood({ id, formData: data }));
  };

  const confirmDelete = (id) => {
    setItemToDelete(id);
    setDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (itemToDelete) {
      await dispatch(deleteFood(itemToDelete));
      setDeleteModalOpen(false);
      setItemToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Menu Management</h1>
        <button
          onClick={() => {
            setEditingId(null);
            setModalOpen(true);
          }}
          className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-5 py-2.5 rounded-lg font-medium transition flex items-center gap-2 shadow-sm"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          Add Item
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center p-12">
          <span className="material-symbols-outlined animate-spin text-[var(--primary)] text-4xl">progress_activity</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {foods.map((food) => (
            <div key={food._id} className={`bg-white rounded-xl shadow-sm border ${food.isAvailable ? 'border-gray-100' : 'border-gray-300 opacity-75'} overflow-hidden transition-all hover:shadow-md`}>
              <div className="h-48 relative">
                <img
                  src={getImageUrl(food.image)}
                  alt={food.title}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Food+Image' }}
                />
                {!food.isAvailable && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="bg-white text-gray-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Unavailable</span>
                  </div>
                )}
                <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-lg text-sm font-bold text-gray-900 shadow-sm">
                  ₹{food.price}
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-gray-900 truncate pr-2">{food.title}</h3>
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-medium">{food.category}</span>
                </div>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4">{food.description}</p>
                
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <label className="flex items-center cursor-pointer">
                    <div className="relative">
                      <input 
                        type="checkbox" 
                        className="sr-only" 
                        checked={food.isAvailable}
                        onChange={() => handleToggleAvailability(food._id, food.isAvailable)}
                        disabled={actionLoading}
                      />
                      <div className={`block w-10 h-6 rounded-full transition-colors ${food.isAvailable ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                      <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${food.isAvailable ? 'transform translate-x-4' : ''}`}></div>
                    </div>
                    <span className="ml-3 text-sm font-medium text-gray-700">
                      {food.isAvailable ? 'Available' : 'Hidden'}
                    </span>
                  </label>

                  <div className="flex gap-1">
                    <button 
                      onClick={() => openEditModal(food)}
                      disabled={actionLoading}
                      className="text-gray-400 hover:text-blue-500 transition p-2 rounded-full hover:bg-blue-50 flex items-center justify-center"
                      title="Edit Item"
                    >
                      <span className="material-symbols-outlined text-xl">edit</span>
                    </button>
                    <button 
                      onClick={() => confirmDelete(food._id)}
                      disabled={actionLoading}
                      className="text-gray-400 hover:text-red-500 transition p-2 rounded-full hover:bg-red-50 flex items-center justify-center"
                      title="Delete Item"
                    >
                      <span className="material-symbols-outlined text-xl">delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {foods.length === 0 && (
            <div className="col-span-full py-12 text-center text-gray-500">
              <span className="material-symbols-outlined text-6xl mb-4 text-gray-300">no_meals</span>
              <p>No food items found. Start adding some!</p>
            </div>
          )}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">{editingId ? 'Edit Item' : 'Add New Item'}</h2>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-700">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                  <input type="number" name="price" value={formData.price} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select name="category" value={formData.category} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] outline-none">
                    <option>Starter</option>
                    <option>Main Course</option>
                    <option>Dessert</option>
                    <option>Beverages</option>
                    <option>Snacks</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea name="description" value={formData.description} onChange={handleChange} rows="3" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] outline-none"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{editingId ? 'Update Image (Optional)' : 'Image'}</label>
                <div className="flex items-center gap-4">
                  {imagePreview && (
                    <img src={imagePreview} alt="Preview" className="w-16 h-16 rounded-lg object-cover border border-gray-200" />
                  )}
                  <input type="file" name="image" accept="image/*" onChange={handleChange} required={!editingId && !imagePreview} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] outline-none" />
                </div>
              </div>
              
              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={closeModal} className="px-5 py-2.5 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition">Cancel</button>
                <button type="submit" disabled={actionLoading} className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-5 py-2.5 rounded-lg font-medium transition flex items-center justify-center min-w-[100px]">
                  {actionLoading ? <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span> : (editingId ? 'Save Changes' : 'Add Item')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-red-500 text-3xl">delete_forever</span>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Delete Item</h2>
            <p className="text-gray-500 mb-6">Are you sure you want to delete this food item? This action cannot be undone.</p>
            <div className="flex justify-center gap-3">
              <button 
                onClick={() => { setDeleteModalOpen(false); setItemToDelete(null); }}
                className="px-5 py-2.5 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition flex-1"
              >
                Cancel
              </button>
              <button 
                onClick={handleDelete}
                disabled={actionLoading}
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-lg font-medium transition flex items-center justify-center flex-1"
              >
                {actionLoading ? <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span> : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;
