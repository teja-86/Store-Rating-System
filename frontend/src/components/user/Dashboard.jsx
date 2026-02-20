import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../common/Loading';
import { useAuth } from '../../context/AuthContext';
import { Star, Store, User, TrendingUp } from 'lucide-react';

const UserDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalRatings: 0,
    averageRating: 0,
    totalStores: 0
  });
  const [recentRatings, setRecentRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [ratingsResponse, storesResponse] = await Promise.all([
        api.get('/ratings/user'),
        api.get('/stores')
      ]);

      const userRatings = ratingsResponse.data;
      const allStores = storesResponse.data;

      setStats({
        totalRatings: userRatings.length,
        averageRating: userRatings.length > 0
          ? userRatings.reduce((sum, rating) => sum + rating.rating, 0) / userRatings.length
          : 0,
        totalStores: allStores.length
      });

      setRecentRatings(userRatings.slice(0, 5));
    } catch (error) {
      setError('Failed to load dashboard data');
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  if (loading) return <Loading message="Loading dashboard..." />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50 px-4 md:px-8 py-10 space-y-10">

  {/* Header */}
  <div className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white rounded-3xl shadow-lg p-6 flex flex-col md:flex-row md:justify-between items-center gap-6">
    <div className="flex items-center gap-4">
      <div className="h-16 w-16 rounded-2xl bg-white/90 backdrop-blur flex items-center justify-center shadow">
        <User className="h-8 w-8 text-sky-600" />
      </div>

      <div>
        <h1 className="text-3xl font-semibold tracking-tight">
          Welcome back, {user?.name} 👋
        </h1>
        <p className="text-white/80 mt-1">
          Explore and rate amazing stores near you
        </p>
      </div>
    </div>

    <div className="flex gap-3">
      <Link
        to="/user/stores"
        className="px-5 py-2 rounded-xl bg-white text-sky-600 font-semibold shadow hover:scale-105 transition"
      >
        Browse Stores
      </Link>

      <Link
        to="/user/profile"
        className="px-5 py-2 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur transition shadow font-semibold"
      >
        My Profile
      </Link>
    </div>
  </div>

  {/* Error */}
  {error && (
    <div className="bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-xl shadow-sm">
      {error}
    </div>
  )}

  {/* Stats Cards */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {[
      { icon: <Star className="h-6 w-6 text-yellow-500" />, label: 'My Ratings', value: stats.totalRatings, color: 'yellow' },
      { icon: <TrendingUp className="h-6 w-6 text-emerald-500" />, label: 'Average Rating', value: stats.averageRating.toFixed(1), color: 'emerald' },
      { icon: <Store className="h-6 w-6 text-sky-500" />, label: 'Available Stores', value: stats.totalStores, color: 'sky', link: '/user/stores' }
    ].map((card, idx) => (
      <div
        key={idx}
        className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 hover:shadow-xl transition duration-300"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-gray-50">
            {card.icon}
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-500">{card.label}</h4>
            <p className="text-2xl font-semibold text-gray-800 mt-1">{card.value}</p>
          </div>
        </div>

        {card.link && (
          <Link
            to={card.link}
            className="mt-4 inline-block text-sm font-semibold text-sky-600 hover:underline"
          >
            View Details →
          </Link>
        )}
      </div>
    ))}
  </div>

  {/* Recent Ratings */}
  <div className="bg-white shadow-sm border border-gray-100 rounded-3xl overflow-hidden">
    <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
      <h3 className="text-lg font-semibold text-gray-800">
        Recent Ratings
      </h3>

      <Link to="/user/stores" className="text-sky-600 font-medium hover:underline">
        View all
      </Link>
    </div>

    {recentRatings.length === 0 ? (
      <div className="px-6 py-14 text-center">
        <Star className="mx-auto h-12 w-12 text-gray-300" />
        <h3 className="mt-3 text-lg font-semibold text-gray-800">
          No ratings yet
        </h3>
        <p className="mt-1 text-gray-500">
          Start rating stores to see your activity here.
        </p>

        <Link
          to="/user/stores"
          className="inline-block mt-6 px-6 py-2 bg-sky-600 text-white rounded-xl hover:bg-sky-700 transition"
        >
          Rate Your First Store
        </Link>
      </div>
    ) : (
      <div className="divide-y divide-gray-100">
        {recentRatings.map((rating) => (
          <div
            key={rating.id}
            className="px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <div>
              <h4 className="text-sm font-semibold text-gray-800">
                {rating.store_name}
              </h4>

              <div className="flex items-center mt-1 gap-1">
                {renderStars(rating.rating)}
                <span className="ml-2 text-sm text-gray-500">
                  {rating.rating}/5
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-400">
              {new Date(rating.created_at).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    )}
  </div>
</div>
  );
};

export default UserDashboard;
