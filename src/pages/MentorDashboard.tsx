import React, { useState } from 'react';
import { Users, AlertTriangle, Calendar, Send, MessageSquare, Mail, Phone, X } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { students, meetings as initialMeetings } from '../data/sampleData';
import { getAllStudentsAnalytics } from '../utils/analytics';

const MentorDashboard: React.FC = () => {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [messageChannels, setMessageChannels] = useState({
    in_app: true,
    sms: false,
    email: true
  });

  const allAnalytics = getAllStudentsAnalytics(students);

  const totalStudents = students.length;
  const atRiskCount = allAnalytics.filter(a => a.riskLevel === 'at_risk').length;
  const mediumCount = allAnalytics.filter(a => a.riskLevel === 'medium').length;
  const goodCount = allAnalytics.filter(a => a.riskLevel === 'good').length;

  const atRiskStudents = students.filter(s => {
    const analytics = allAnalytics.find(a => a.studentId === s.id);
    return analytics?.riskLevel === 'at_risk';
  });

  const riskDistribution = [
    { name: 'At Risk', value: atRiskCount, color: '#EF4444' },
    { name: 'Medium', value: mediumCount, color: '#F59E0B' },
    { name: 'Good', value: goodCount, color: '#10B981' }
  ];


  const getStudentAnalytics = (studentId: string) => {
    return allAnalytics.find(a => a.studentId === studentId);
  };

  const getRiskBadge = (riskLevel: string) => {
    switch (riskLevel) {
      case 'at_risk':
        return 'bg-red-500 text-white';
      case 'medium':
        return 'bg-yellow-500 text-white';
      case 'good':
        return 'bg-green-500 text-white';
      default:
        return 'bg-gray-500 text-white';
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

  const handleScheduleMeeting = (studentId: string) => {
    setSelectedStudent(studentId);
    setShowMeetingModal(true);
  };

  const handleSendMessage = (studentId: string) => {
    setSelectedStudent(studentId);
    setShowMessageModal(true);
  };

  const submitMessage = () => {
    alert(`Message sent successfully via: ${Object.entries(messageChannels).filter(([_, v]) => v).map(([k]) => k.replace('_', ' ')).join(', ')}`);
    setShowMessageModal(false);
    setMessageChannels({ in_app: true, sms: false, email: true });
  };

  const submitMeeting = () => {
    alert('Meeting scheduled successfully! Student and parents will be notified.');
    setShowMeetingModal(false);
  };

  const selectedStudentData = selectedStudent ? students.find(s => s.id === selectedStudent) : null;
  const selectedStudentAnalytics = selectedStudent ? getStudentAnalytics(selectedStudent) : null;

  const upcomingMeetings = initialMeetings.filter(m =>
    m.status === 'scheduled' && new Date(m.scheduledAt) > new Date()
  ).sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Mentor Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Assigned Students</p>
              <p className="text-4xl font-bold mt-2">{totalStudents}</p>
            </div>
            <Users className="w-12 h-12 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-700 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm font-medium">At Risk</p>
              <p className="text-4xl font-bold mt-2">{atRiskCount}</p>
            </div>
            <AlertTriangle className="w-12 h-12 text-red-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 to-orange-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm font-medium">Medium Risk</p>
              <p className="text-4xl font-bold mt-2">{mediumCount}</p>
            </div>
            <AlertTriangle className="w-12 h-12 text-yellow-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-700 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Good Standing</p>
              <p className="text-4xl font-bold mt-2">{goodCount}</p>
            </div>
            <Users className="w-12 h-12 text-green-200" />
          </div>
        </div>
      </div>

      {atRiskStudents.length > 0 && (
        <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-red-800 dark:text-red-400 mb-2">Priority Alert: {atRiskCount} Students Need Immediate Attention</h3>
              <p className="text-red-700 dark:text-red-300 mb-4">
                The following students are at high risk of dropping out. Please schedule counseling sessions immediately.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {atRiskStudents.map(student => {
                  const analytics = getStudentAnalytics(student.id);
                  return (
                    <div key={student.id} className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src={student.photoUrl} alt={student.fullName} className="w-10 h-10 rounded-full" />
                        <div>
                          <p className="font-semibold text-gray-800 dark:text-white">{student.fullName}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            Att: {analytics?.attendancePercentage}% | Marks: {analytics?.averageMarks}%
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleScheduleMeeting(student.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition-colors"
                      >
                        Schedule
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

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
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Upcoming Meetings</h2>
          {upcomingMeetings.length > 0 ? (
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {upcomingMeetings.map(meeting => {
                const student = students.find(s => s.id === meeting.studentId);
                return (
                  <div key={meeting.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                    <div className="flex items-center gap-3 mb-2">
                      <img src={student?.photoUrl} alt={student?.fullName} className="w-8 h-8 rounded-full" />
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800 dark:text-white text-sm">{student?.fullName}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {new Date(meeting.scheduledAt).toLocaleDateString()} at {new Date(meeting.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                      <span className="bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 text-xs px-2 py-1 rounded">
                        Scheduled
                      </span>
                    </div>
                    {meeting.notes && (
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">{meeting.notes}</p>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">No upcoming meetings</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">All Assigned Students</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Student</th>
                <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Roll No</th>
                <th className="text-center py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Attendance</th>
                <th className="text-center py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Marks</th>
                <th className="text-center py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Fees</th>
                <th className="text-center py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Risk Level</th>
                <th className="text-center py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Contact</th>
                <th className="text-center py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => {
                const analytics = getStudentAnalytics(student.id);
                return (
                  <tr key={student.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img src={student.photoUrl} alt={student.fullName} className="w-10 h-10 rounded-full" />
                        <div>
                          <p className="font-medium text-gray-800 dark:text-white">{student.fullName}</p>
                          <p className="text-xs text-gray-500">{student.class}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{student.rollNumber}</td>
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
                        analytics?.feesStatus === 'paid' ? 'bg-green-100 text-green-700' :
                        analytics?.feesStatus === 'partial' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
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
                    <td className="py-3 px-4">
                      <div className="flex justify-center gap-2">
                        <a href={`tel:${student.parentPhone}`} className="text-blue-600 hover:text-blue-700" title="Call Parent">
                          <Phone className="w-4 h-4" />
                        </a>
                        <a href={`mailto:${student.parentEmail}`} className="text-green-600 hover:text-green-700" title="Email Parent">
                          <Mail className="w-4 h-4" />
                        </a>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleSendMessage(student.id)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs transition-colors flex items-center gap-1"
                        >
                          <MessageSquare className="w-3 h-3" />
                          Message
                        </button>
                        <button
                          onClick={() => handleScheduleMeeting(student.id)}
                          className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded text-xs transition-colors flex items-center gap-1"
                        >
                          <Calendar className="w-3 h-3" />
                          Meet
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showMessageModal && selectedStudentData && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Send Message</h3>
              <button onClick={() => setShowMessageModal(false)} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <img src={selectedStudentData.photoUrl} alt={selectedStudentData.fullName} className="w-12 h-12 rounded-full" />
                <div className="flex-1">
                  <p className="font-semibold text-gray-800 dark:text-white">{selectedStudentData.fullName}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{selectedStudentData.rollNumber}</p>
                </div>
                {selectedStudentAnalytics && (
                  <span className={`text-xs px-3 py-1 rounded-full font-semibold ${getRiskBadge(selectedStudentAnalytics.riskLevel)}`}>
                    {getRiskLabel(selectedStudentAnalytics.riskLevel)}
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Contact Information</label>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Student Phone</p>
                    <p className="font-medium text-gray-800 dark:text-white">{selectedStudentData.parentPhone}</p>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Parent Email</p>
                    <p className="font-medium text-gray-800 dark:text-white text-sm">{selectedStudentData.parentEmail}</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message Channels</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={messageChannels.in_app}
                      onChange={(e) => setMessageChannels({...messageChannels, in_app: e.target.checked})}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <MessageSquare className="w-4 h-4" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">In-App</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={messageChannels.sms}
                      onChange={(e) => setMessageChannels({...messageChannels, sms: e.target.checked})}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <Phone className="w-4 h-4" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">SMS</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={messageChannels.email}
                      onChange={(e) => setMessageChannels({...messageChannels, email: e.target.checked})}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <Mail className="w-4 h-4" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Email</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subject</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Enter message subject"
                  defaultValue="Academic Performance Discussion"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <textarea
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Type your message here..."
                  defaultValue={`Dear ${selectedStudentData.fullName},\n\nI would like to discuss your recent academic performance. Please schedule a meeting at your earliest convenience.\n\nBest regards,\nMr. Rajesh Kumar\nMentor`}
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={submitMessage}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
              <button
                onClick={() => setShowMessageModal(false)}
                className="px-6 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showMeetingModal && selectedStudentData && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Schedule Meeting</h3>
              <button onClick={() => setShowMeetingModal(false)} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <img src={selectedStudentData.photoUrl} alt={selectedStudentData.fullName} className="w-12 h-12 rounded-full" />
                <div className="flex-1">
                  <p className="font-semibold text-gray-800 dark:text-white">{selectedStudentData.fullName}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{selectedStudentData.rollNumber}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Time</label>
                <input
                  type="time"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Meeting Notes</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Add notes about the meeting agenda..."
                  defaultValue="Discuss academic performance, attendance issues, and create improvement plan."
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={submitMeeting}
                className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Schedule Meeting
              </button>
              <button
                onClick={() => setShowMeetingModal(false)}
                className="px-6 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MentorDashboard;