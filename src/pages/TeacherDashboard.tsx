import React, { useState } from 'react';
import { Users, AlertTriangle, TrendingUp, Upload, Search, FileSpreadsheet, X } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { students } from '../data/sampleData';
import { getAllStudentsAnalytics } from '../utils/analytics';

const TeacherDashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadType, setUploadType] = useState<'attendance' | 'marks' | 'fees'>('attendance');
  const [isUploading, setIsUploading] = useState(false);

  const allAnalytics = getAllStudentsAnalytics(students);

  const totalStudents = students.length;
  const atRiskCount = allAnalytics.filter(a => a.riskLevel === 'at_risk').length;
  const mediumCount = allAnalytics.filter(a => a.riskLevel === 'medium').length;
  const goodCount = allAnalytics.filter(a => a.riskLevel === 'good').length;

  const avgAttendance = Math.round(
    allAnalytics.reduce((sum, a) => sum + a.attendancePercentage, 0) / totalStudents
  );

  const avgMarks = Math.round(
    allAnalytics.reduce((sum, a) => sum + a.averageMarks, 0) / totalStudents
  );

  const riskDistribution = [
    { name: 'At Risk', value: atRiskCount, color: '#EF4444' },
    { name: 'Medium', value: mediumCount, color: '#F59E0B' },
    { name: 'Good', value: goodCount, color: '#10B981' }
  ];

  const attendanceRanges = [
    { range: '0-50%', count: allAnalytics.filter(a => a.attendancePercentage < 50).length },
    { range: '50-60%', count: allAnalytics.filter(a => a.attendancePercentage >= 50 && a.attendancePercentage < 60).length },
    { range: '60-75%', count: allAnalytics.filter(a => a.attendancePercentage >= 60 && a.attendancePercentage < 75).length },
    { range: '75-85%', count: allAnalytics.filter(a => a.attendancePercentage >= 75 && a.attendancePercentage < 85).length },
    { range: '85-100%', count: allAnalytics.filter(a => a.attendancePercentage >= 85).length }
  ];

  const marksRanges = [
    { range: '0-40%', count: allAnalytics.filter(a => a.averageMarks < 40).length },
    { range: '40-50%', count: allAnalytics.filter(a => a.averageMarks >= 40 && a.averageMarks < 50).length },
    { range: '50-65%', count: allAnalytics.filter(a => a.averageMarks >= 50 && a.averageMarks < 65).length },
    { range: '65-75%', count: allAnalytics.filter(a => a.averageMarks >= 65 && a.averageMarks < 75).length },
    { range: '75-100%', count: allAnalytics.filter(a => a.averageMarks >= 75).length }
  ];

  const classes = ['All', ...Array.from(new Set(students.map(s => s.class)))];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === 'All' || student.class === selectedClass;
    return matchesSearch && matchesClass;
  });

  const getStudentAnalytics = (studentId: string) => {
    return allAnalytics.find(a => a.studentId === studentId);
  };

  const getRiskBadge = (riskLevel: string) => {
    switch (riskLevel) {
      case 'at_risk':
        return 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300';
      case 'good':
        return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getRiskLabel = (riskLevel: string) => {
    switch (riskLevel) {
      case 'at_risk': return 'At Risk';
      case 'medium': return 'Medium';
      case 'good': return 'Good';
      default: return 'Unknown';
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    setTimeout(() => {
      setIsUploading(false);
      alert(`${uploadType === 'attendance' ? 'Attendance' : uploadType === 'marks' ? 'Marks' : 'Fees'} data uploaded successfully! ${Math.floor(Math.random() * 50 + 50)} records processed.`);
      setShowUploadModal(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Teacher Dashboard</h1>
        <div className="flex gap-3">
          <button
            onClick={() => { setUploadType('attendance'); setShowUploadModal(true); }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Upload className="w-4 h-4" />
            Upload Attendance
          </button>
          <button
            onClick={() => { setUploadType('marks'); setShowUploadModal(true); }}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Upload className="w-4 h-4" />
            Upload Marks
          </button>
          <button
            onClick={() => { setUploadType('fees'); setShowUploadModal(true); }}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Upload className="w-4 h-4" />
            Upload Fees
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Students</p>
              <p className="text-4xl font-bold mt-2">{totalStudents}</p>
            </div>
            <Users className="w-12 h-12 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-700 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm font-medium">At Risk Students</p>
              <p className="text-4xl font-bold mt-2">{atRiskCount}</p>
            </div>
            <AlertTriangle className="w-12 h-12 text-red-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-700 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Avg Attendance</p>
              <p className="text-4xl font-bold mt-2">{avgAttendance}%</p>
            </div>
            <TrendingUp className="w-12 h-12 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Avg Marks</p>
              <p className="text-4xl font-bold mt-2">{avgMarks}%</p>
            </div>
            <TrendingUp className="w-12 h-12 text-purple-200" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Risk Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {riskDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Attendance Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={attendanceRanges}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="range" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#3B82F6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Marks Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={marksRanges}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="range" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#10B981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Performance Overview</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <span className="text-gray-700 dark:text-gray-300">Good Standing</span>
              <span className="text-2xl font-bold text-green-600">{goodCount}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <span className="text-gray-700 dark:text-gray-300">Medium Risk</span>
              <span className="text-2xl font-bold text-yellow-600">{mediumCount}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <span className="text-gray-700 dark:text-gray-300">At Risk</span>
              <span className="text-2xl font-bold text-red-600">{atRiskCount}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search students by name or roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            {classes.map(cls => (
              <option key={cls} value={cls}>{cls}</option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Student</th>
                <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Roll No</th>
                <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Class</th>
                <th className="text-center py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Attendance</th>
                <th className="text-center py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Marks</th>
                <th className="text-center py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Fees</th>
                <th className="text-center py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Risk Level</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map(student => {
                const analytics = getStudentAnalytics(student.id);
                return (
                  <tr key={student.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img src={student.photoUrl} alt={student.fullName} className="w-10 h-10 rounded-full" />
                        <span className="font-medium text-gray-800 dark:text-white">{student.fullName}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{student.rollNumber}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{student.class}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`font-semibold ${analytics && analytics.attendancePercentage >= 75 ? 'text-green-600' : analytics && analytics.attendancePercentage >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {analytics?.attendancePercentage}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`font-semibold ${analytics && analytics.averageMarks >= 65 ? 'text-green-600' : analytics && analytics.averageMarks >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {analytics?.averageMarks}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        analytics?.feesStatus === 'paid' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' :
                        analytics?.feesStatus === 'partial' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' :
                        'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                      }`}>
                        {analytics?.feesStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      {analytics && (
                        <span className={`text-xs px-3 py-1 rounded-full font-semibold ${getRiskBadge(analytics.riskLevel)}`}>
                          {getRiskLabel(analytics.riskLevel)}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                Upload {uploadType === 'attendance' ? 'Attendance' : uploadType === 'marks' ? 'Marks' : 'Fees'} Data
              </h3>
              <button onClick={() => setShowUploadModal(false)} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-blue-500 transition-colors">
              <FileSpreadsheet className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Drag and drop your file here, or click to browse
              </p>
              <input
                type="file"
                accept=".xlsx,.csv,.xls"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg cursor-pointer transition-colors"
              >
                {isUploading ? 'Processing...' : 'Choose File'}
              </label>
            </div>

            {isUploading && (
              <div className="mt-6">
                <div className="flex items-center justify-center gap-3 text-blue-600">
                  <div className="w-6 h-6 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <span>Processing your file...</span>
                </div>
              </div>
            )}

            <div className="mt-6 text-sm text-gray-600 dark:text-gray-400">
              <p className="font-semibold mb-2">Supported formats:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>.xlsx (Excel)</li>
                <li>.csv (Comma Separated Values)</li>
                <li>.xls (Excel 97-2003)</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;