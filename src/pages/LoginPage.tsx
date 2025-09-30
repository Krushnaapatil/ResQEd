import React, { useState } from 'react';
import { GraduationCap, User, Lock, AlertCircle, UserCog, Users, BookOpen, MessageSquare } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showRoleModal, setShowRoleModal] = useState(false);
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const success = login(email, password);
    if (!success) {
      setError('Invalid credentials. Please try again.');
    }
  };

  const handleRoleClick = (role: string) => {
    if (role === 'admin' || role === 'institute_admin') {
      alert('Coming Soon! This feature is currently under development.');
      return;
    }

    const credentials: Record<string, { email: string; password: string }> = {
      teacher: { email: 'teacher@resqed.com', password: 'teacher123' },
      mentor: { email: 'mentor@resqed.com', password: 'mentor123' },
      student: { email: 'student@resqed.com', password: 'student123' }
    };

    if (credentials[role]) {
      setEmail(credentials[role].email);
      setPassword(credentials[role].password);
      setShowRoleModal(false);
    }
  };

  const roles = [
    { id: 'admin', name: 'Admin', icon: UserCog, color: 'bg-gradient-to-br from-purple-500 to-purple-700', available: false },
    { id: 'institute_admin', name: 'Institute Admin (HOD)', icon: Users, color: 'bg-gradient-to-br from-blue-500 to-blue-700', available: false },
    { id: 'teacher', name: 'Teacher', icon: BookOpen, color: 'bg-gradient-to-br from-green-500 to-green-700', available: true },
    { id: 'mentor', name: 'Mentor', icon: MessageSquare, color: 'bg-gradient-to-br from-orange-500 to-orange-700', available: true },
    { id: 'student', name: 'Student', icon: GraduationCap, color: 'bg-gradient-to-br from-teal-500 to-teal-700', available: true }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-8 items-center">
        <div className="text-center md:text-left space-y-6">
          <div className="flex justify-center md:justify-start">
            <img src="/logo-removebg-preview.png" alt="ResQEd Logo" className="w-34 h-auto" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white">
            ResQEd
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Early Intervention System for Student Dropout Prevention
          </p>
          <div className="space-y-3 text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>AI-Based Dropout Prediction</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Real-Time Student Monitoring</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span>Multi-Channel Communication</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Welcome Back</h2>
            <p className="text-gray-600 dark:text-gray-400">Sign in to your account</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-3 text-red-700 dark:text-red-400">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-[1.02]"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white dark:bg-gray-800 text-gray-500">Or</span>
              </div>
            </div>

            <button
              onClick={() => setShowRoleModal(true)}
              className="mt-6 w-full border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
            >
              Quick Login by Role
            </button>
          </div>

          <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            <p>Demo Credentials:</p>
            <p className="mt-1">Teacher: teacher@resqed.com / teacher123</p>
            <p>Mentor: mentor@resqed.com / mentor123</p>
            <p>Student: student@resqed.com / student123</p>
          </div>
        </div>
      </div>

      {showRoleModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">
              Select Your Role
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {roles.map((role) => {
                const Icon = role.icon;
                return (
                  <button
                    key={role.id}
                    onClick={() => handleRoleClick(role.id)}
                    className={`${role.color} text-white p-6 rounded-xl hover:scale-105 transition-transform duration-200 shadow-lg relative overflow-hidden group`}
                  >
                    {!role.available && (
                      <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded">
                        Coming Soon
                      </div>
                    )}
                    <Icon className="w-12 h-12 mx-auto mb-3" />
                    <p className="font-semibold text-lg">{role.name}</p>
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-200"></div>
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setShowRoleModal(false)}
              className="mt-6 w-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold py-3 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;