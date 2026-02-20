import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { validateEmail } from '../../utils/validation';
import { Mail, Lock, LogIn } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  // Redirect logic if already authenticated
  React.useEffect(() => {
    if (isAuthenticated && user) {
      const redirectPath = user.role === 'admin'
        ? '/admin/dashboard'
        : user.role === 'user'
          ? '/user/dashboard'
          : '/store-owner/dashboard';
      navigate(redirectPath);
    }
  }, [isAuthenticated, user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    const emailError = validateEmail(formData.email);
    if (emailError) newErrors.email = emailError;

    if (!formData.password) newErrors.password = 'Password is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await api.post('/auth/login', formData);
      const { token, user } = response.data;

      login(user, token);

      // Redirecting logic based on user role
      const redirectPath = user.role === 'admin'
        ? '/admin/dashboard'
        : user.role === 'user'
          ? '/user/dashboard'
          : '/store-owner/dashboard';

      navigate(redirectPath);
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed. Please try again.';
      setErrors({ submit: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 via-white to-emerald-50 px-4">
  <div className="max-w-md w-full">
    <div className="bg-white/90 backdrop-blur-md border border-gray-100 shadow-2xl rounded-3xl p-8 space-y-8">

      {/* Header */}
      <div className="text-center">
       

        <h2 className="mt-5 text-3xl font-semibold text-gray-800 tracking-tight">
          Welcome Back 👋
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Sign in to continue to your dashboard
        </p>
      </div>

      {/* Form */}
      <form className="space-y-6" onSubmit={handleSubmit}>
        {errors.submit && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-center">
            {errors.submit}
          </div>
        )}

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>

          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full rounded-xl border px-10 py-2.5 outline-none transition focus:ring-2 focus:ring-sky-200 focus:border-sky-500 ${
                errors.email ? "border-red-400" : "border-gray-200"
              }`}
            />
          </div>

          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full rounded-xl border px-10 py-2.5 outline-none transition focus:ring-2 focus:ring-sky-200 focus:border-sky-500 ${
                errors.password ? "border-red-400" : "border-gray-200"
              }`}
            />
          </div>

          {errors.password && (
            <p className="mt-1 text-sm text-red-500">{errors.password}</p>
          )}
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-medium py-2.5 transition shadow-md disabled:opacity-50"
        >
          {loading ? (
            <>
              <div className="h-4 w-4 border-2 border-white border-b-transparent rounded-full animate-spin"></div>
              Signing in...
            </>
          ) : (
            "Sign in"
          )}
        </button>

        {/* Register Link */}
        <p className="text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-sky-600 hover:text-sky-700"
          >
            Register here
          </Link>
        </p>
      </form>
    </div>
  </div>
</div>
  );

};

export default Login;