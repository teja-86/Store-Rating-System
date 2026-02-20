import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import { Store, Mail, MapPin, User, ArrowLeft } from 'lucide-react';

const AddStore = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    user_id: '' 
  });
  const [owners, setOwners] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOwners();
  }, []);

  const fetchOwners = async () => {
    try {
      const res = await api.get('/users?role=store_owner');
      setOwners(res.data);
    } catch (error) {
      console.error('Failed to fetch store owners', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/stores', formData);
      navigate('/admin/stores', { state: { message: 'Store created successfully!' } });
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create store. Please try again.';
      setErrors({ submit: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
  {/* Header */}
  <div className="bg-gradient-to-r from-emerald-50 to-white border border-emerald-100 rounded-2xl p-6 flex items-center justify-between shadow-sm">
    <div className="flex items-center gap-4">
      <div className="p-3 rounded-xl bg-emerald-100">
        <Store className="h-7 w-7 text-emerald-600" />
      </div>

      <div>
        <h1 className="text-2xl font-semibold text-gray-800">
          Add New Store
        </h1>
        <p className="text-sm text-gray-500">
          Assign a store to a store owner
        </p>
      </div>
    </div>

    <Link
      to="/admin/stores"
      className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition"
    >
      <ArrowLeft size={16} />
      <span>Back</span>
    </Link>
  </div>

  {/* Form */}
  <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8">
    {errors.submit && (
      <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4">
        {errors.submit}
      </div>
    )}

    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Store Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Store Name
        </label>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 px-4 py-2 outline-none transition"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 px-4 py-2 outline-none transition"
        />
      </div>

      {/* Address */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Address
        </label>
        <textarea
          name="address"
          rows="3"
          required
          value={formData.address}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 px-4 py-2 outline-none transition"
        />
      </div>

      {/* Owner Select */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Assign to Store Owner
        </label>
        <select
          name="user_id"
          required
          value={formData.user_id}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 px-4 py-2 outline-none transition"
        >
          <option value="">Select Store Owner</option>
          {owners.map(owner => (
            <option key={owner.id} value={owner.id}>
              {owner.name} ({owner.email})
            </option>
          ))}
        </select>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 rounded-lg transition shadow-sm"
      >
        {loading ? "Creating Store..." : "Create Store"}
      </button>
    </form>
  </div>
</div>
  );
};

export default AddStore;
