import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../common/Loading';
import { Users, Store, Star, Plus, BarChart3, StoreIcon } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/ratings/stats');
      setStats(response.data);
    } catch (error) {
      setError('Failed to load dashboard statistics');
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading message="Loading dashboard..." />;

  return (
   <div className="space-y-8">

  {/* Header */}
  <div className="bg-gradient-to-r from-sky-50 to-white border border-gray-100 shadow-sm rounded-2xl p-6 flex items-center justify-between">
    <div>
      <h1 className="text-3xl font-semibold text-gray-800 tracking-tight">
        Admin Dashboard
      </h1>
      <p className="mt-1 text-sm text-gray-500">
        Manage users, stores, and monitor system activity
      </p>
    </div>

    <Link
      to="/admin/add-user"
      className="flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-xl shadow-sm transition"
    >
      <Plus size={16} />
      Add User
    </Link>
  </div>

  {/* Error Alert */}
  {error && (
    <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl">
      {error}
    </div>
  )}

  {/* Statistics Cards */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {/* Users */}
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition">
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-xl bg-sky-100">
          <Users className="h-6 w-6 text-sky-600" />
        </div>
        <div>
          <p className="text-sm text-gray-500">Total Users</p>
          <h3 className="text-xl font-semibold text-gray-800">{stats.totalUsers}</h3>
        </div>
      </div>
      <Link to="/admin/users" className="text-sm text-sky-600 mt-4 inline-block hover:underline">
        View all users →
      </Link>
    </div>

    {/* Stores */}
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition">
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-xl bg-emerald-100">
          <Store className="h-6 w-6 text-emerald-600" />
        </div>
        <div>
          <p className="text-sm text-gray-500">Total Stores</p>
          <h3 className="text-xl font-semibold text-gray-800">{stats.totalStores}</h3>
        </div>
      </div>
      <Link to="/admin/stores" className="text-sm text-emerald-600 mt-4 inline-block hover:underline">
        View all stores →
      </Link>
    </div>

    {/* Ratings */}
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition">
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-xl bg-yellow-100">
          <Star className="h-6 w-6 text-yellow-600" />
        </div>
        <div>
          <p className="text-sm text-gray-500">Total Ratings</p>
          <h3 className="text-xl font-semibold text-gray-800">{stats.totalRatings}</h3>
        </div>
      </div>
      <span className="text-sm text-yellow-600 mt-4 inline-block">
        System engagement metric
      </span>
    </div>
  </div>

  {/* Quick Actions */}
  <div className="bg-white border border-gray-100 shadow-sm rounded-2xl">
    <div className="px-6 py-4 border-b border-gray-100">
      <h3 className="text-lg font-semibold text-gray-800">Quick Actions</h3>
    </div>

    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <Link to="/admin/users" className="group flex items-center gap-4 p-5 border rounded-xl hover:shadow-md transition">
        <Users className="h-8 w-8 text-sky-600" />
        <div>
          <h4 className="font-medium text-gray-800">Manage Users</h4>
          <p className="text-sm text-gray-500">View, search, and manage users</p>
        </div>
      </Link>

      <Link to="/admin/stores" className="group flex items-center gap-4 p-5 border rounded-xl hover:shadow-md transition">
        <Store className="h-8 w-8 text-emerald-600" />
        <div>
          <h4 className="font-medium text-gray-800">Manage Stores</h4>
          <p className="text-sm text-gray-500">Manage store listings</p>
        </div>
      </Link>

      <Link to="/admin/add-user" className="group flex items-center gap-4 p-5 border rounded-xl hover:shadow-md transition">
        <Plus className="h-8 w-8 text-purple-600" />
        <div>
          <h4 className="font-medium text-gray-800">Add New User</h4>
          <p className="text-sm text-gray-500">Create accounts</p>
        </div>
      </Link>

      <Link to="/admin/add-store" className="group flex items-center gap-4 p-5 border rounded-xl hover:shadow-md transition">
        <StoreIcon className="h-8 w-8 text-indigo-600" />
        <div>
          <h4 className="font-medium text-gray-800">Add New Store</h4>
          <p className="text-sm text-gray-500">Create a new store</p>
        </div>
      </Link>
    </div>
  </div>

  {/* Overview Note */}
  <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5 flex gap-3">
    <BarChart3 className="h-5 w-5 text-sky-500 mt-1" />
    <div>
      <h3 className="text-sm font-semibold text-sky-800">System Overview</h3>
      <p className="text-sm text-sky-700 mt-1">
        The system currently has {stats.totalUsers} registered users across {stats.totalStores} stores
        with a total of {stats.totalRatings} ratings submitted.
      </p>
    </div>
  </div>
</div>
  );
};

export default AdminDashboard;