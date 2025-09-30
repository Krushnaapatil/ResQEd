import React from 'react';
import { Calendar, TrendingUp, DollarSign, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useAuth } from '../contexts/AuthContext';
import { students, meetings } from '../data/sampleData';
import { getStudentAnalytics, getAttendanceTrend, getSubjectWisePerformance } from '../utils/analytics';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const student = students.find(s => s.userId === user?.id);

  if (!student) return <div>Student data not found</div>;

  const analytics = getStudentAnalytics(student.id);
  const attendanceTrend = getAttendanceTrend(student.id);
  const subjectPerformance = getSubjectWisePerformance(student.id);
  const upcomingMeetings = meetings.filter(m =>
    m.studentId === student.id &&
    m.status === 'scheduled' &&
    new Date(m.scheduledAt) > new Date()
  ).sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());

  const getRiskColor = () => {
    switch (analytics.riskLevel) {
      case 'at_risk': return 'from-red-500 to-red-700';
      case 'medium': return 'from-yellow-500 to-orange-600';
      case 'good': return 'from-green-500 to-green-700';
    }
  };

  const getRiskText = () => {
    switch (analytics.riskLevel) {
      case 'at_risk': return 'At Risk';
      case 'medium': return 'Medium Risk';
      case 'good': return 'Good Standing';
    }
  };

  const feesData = [
    { name: 'Paid', value: 55000, color: '#10B981' },
    { name: 'Pending', value: 20000, color: '#EF4444' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <img src={student.photoUrl} alt={student.fullName} className="w-20 h-20 rounded-full border-4 border-blue-500" />
            <div>
              <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{student.fullName}</h1>
              <p className="text-gray-600 dark:text-gray-400">{student.rollNumber} | {student.class}</p>
            </div>
          </div>
          <div className={`bg-gradient-to-r ${getRiskColor()} text-white px-6 py-3 rounded-lg text-center shadow-lg`}>
            <p className="text-sm font-medium">Status</p>
            <p className="text-xl font-bold">{getRiskText()}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Attendance</p>
              <p className="text-4xl font-bold mt-2">{analytics.attendancePercentage}%</p>
            </div>
            <Calendar className="w-12 h-12 text-blue-200" />
          </div>
          <div className="mt-4 bg-blue-600/30 rounded-full h-2">
            <div className="bg-white rounded-full h-2" style={{ width: `${analytics.attendancePercentage}%` }}></div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-700 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Average Marks</p>
              <p className="text-4xl font-bold mt-2">{analytics.averageMarks}%</p>
            </div>
            <TrendingUp className="w-12 h-12 text-green-200" />
          </div>
          <div className="mt-4 bg-green-600/30 rounded-full h-2">
            <div className="bg-white rounded-full h-2" style={{ width: `${analytics.averageMarks}%` }}></div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Fees Status</p>
              <p className="text-2xl font-bold mt-2 capitalize">{analytics.feesStatus}</p>
            </div>
            <DollarSign className="w-12 h-12 text-purple-200" />
          </div>
          {analytics.feesStatus === 'paid' ? (
            <CheckCircle className="w-6 h-6 text-white mt-4" />
          ) : (
            <AlertTriangle className="w-6 h-6 text-white mt-4" />
          )}
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-700 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium">Upcoming Meetings</p>
              <p className="text-4xl font-bold mt-2">{upcomingMeetings.length}</p>
            </div>
            <Clock className="w-12 h-12 text-orange-200" />
          </div>
          <p className="text-orange-100 text-sm mt-4">with Mentor</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-600" />
            Attendance Trend (Last 6 Months)
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={attendanceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" domain={[0, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }} />
              <Legend />
              <Line type="monotone" dataKey="percentage" stroke="#3B82F6" strokeWidth={3} name="Attendance %" dot={{ fill: '#3B82F6', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-green-600" />
            Subject-Wise Performance
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subjectPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis type="number" domain={[0, 100]} stroke="#9CA3AF" />
              <YAxis type="category" dataKey="subject" stroke="#9CA3AF" width={120} />
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }} />
              <Bar dataKey="average" fill="#10B981" name="Average %" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-purple-600" />
            Fees Payment Overview
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={feesData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {feesData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Total Fees:</span>
              <span className="font-bold text-gray-800 dark:text-white">₹75,000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Paid Amount:</span>
              <span className="font-bold text-green-600">₹55,000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Pending Amount:</span>
              <span className="font-bold text-red-600">₹20,000</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
            <Clock className="w-6 h-6 text-orange-600" />
            Upcoming Counseling Sessions
          </h2>
          {upcomingMeetings.length > 0 ? (
            <div className="space-y-4">
              {upcomingMeetings.map((meeting) => (
                <div key={meeting.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-white">Meeting with Mentor</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {new Date(meeting.scheduledAt).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(meeting.scheduledAt).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    <span className="bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 text-xs font-semibold px-3 py-1 rounded-full">
                      Scheduled
                    </span>
                  </div>
                  {meeting.notes && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
                      <span className="font-medium">Topic:</span> {meeting.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">No upcoming meetings scheduled</p>
            </div>
          )}
        </div>
      </div>

      {analytics.riskLevel === 'at_risk' && (
        <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-red-800 dark:text-red-400 mb-2">Action Required</h3>
              <p className="text-red-700 dark:text-red-300 mb-4">
                Your academic performance needs attention. Please attend the scheduled counseling session with your mentor to discuss improvement strategies.
              </p>
              <ul className="space-y-2 text-sm text-red-700 dark:text-red-300">
                {analytics.attendancePercentage < 75 && (
                  <li>• Focus on improving attendance (Current: {analytics.attendancePercentage}%, Required: 75%+)</li>
                )}
                {analytics.averageMarks < 65 && (
                  <li>• Work on academic performance (Current: {analytics.averageMarks}%, Target: 65%+)</li>
                )}
                {analytics.feesStatus !== 'paid' && (
                  <li>• Complete pending fee payments to avoid any academic holds</li>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;