import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../../store/authSlice';
import { getImageUrl } from '../../utils/api';

const Profile = () => {
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);
  
  const [isEditing, setIsEditing] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    image: null,
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
        image: null,
      });
      setImagePreview(user.image ? getImageUrl(user.image) : null);
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      const file = files[0];
      setFormData({ ...formData, [name]: file });
      if (file) {
        setImagePreview(URL.createObjectURL(file));
      } else {
        setImagePreview(user?.image ? getImageUrl(user.image) : null);
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', formData.name);
    data.append('phone', formData.phone);
    data.append('address', formData.address);
    if (formData.image) {
      data.append('image', formData.image);
    }

    await dispatch(updateProfile(data));
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Restaurant Profile</h1>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-5 py-2 rounded-lg font-medium transition shadow-sm flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">edit</span>
            Edit Profile
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {isEditing ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Restaurant Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input type="text" name="phone" value={formData.phone} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] outline-none" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input type="text" name="address" value={formData.address} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] outline-none" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Update Image (Optional)</label>
                <div className="flex items-center gap-4">
                  {imagePreview && (
                    <img src={imagePreview} alt="Preview" className="w-16 h-16 rounded-lg object-cover border border-gray-200" />
                  )}
                  <input type="file" name="image" accept="image/*" onChange={handleChange} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] outline-none" />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button type="button" onClick={() => setIsEditing(false)} className="px-5 py-2.5 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition">Cancel</button>
              <button type="submit" disabled={loading} className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-5 py-2.5 rounded-lg font-medium transition flex items-center justify-center min-w-[120px]">
                {loading ? <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span> : 'Save Changes'}
              </button>
            </div>
          </form>
        ) : (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
             <div className="flex justify-center">
               {user?.image ? (
                 <img 
                   src={getImageUrl(user.image)} 
                   alt="Restaurant" 
                   className="rounded-xl w-full max-w-sm h-64 object-cover border border-gray-200 shadow-sm"
                   onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Restaurant+Image' }}
                 />
               ) : (
                 <div className="w-full max-w-sm h-64 bg-gray-100 rounded-xl border border-gray-200 flex items-center justify-center">
                   <span className="material-symbols-outlined text-6xl text-gray-300">store</span>
                 </div>
               )}
             </div>
             <div className="space-y-6">
                <div>
                  <p className="text-sm text-gray-500 mb-1 font-medium">Restaurant Name</p>
                  <p className="text-xl font-bold text-gray-900">{user?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1 font-medium">Email Address</p>
                  <p className="text-lg text-gray-900">{user?.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1 font-medium">Contact Phone</p>
                  <p className="text-lg text-gray-900">{user?.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1 font-medium">Location</p>
                  <p className="text-lg text-gray-900">{user?.address}</p>
                </div>
                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-[var(--primary)] uppercase tracking-wider">
                    {user?.role}
                  </span>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
