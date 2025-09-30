import { Student, RiskLevel, StudentAnalytics } from '../types';
import { attendanceRecords, marksRecords, feesRecords } from '../data/sampleData';

export const calculateAttendancePercentage = (studentId: string): number => {
  const studentAttendance = attendanceRecords.filter(a => a.studentId === studentId);
  if (studentAttendance.length === 0) return 0;

  const presentCount = studentAttendance.filter(a => a.status === 'present').length;
  return Math.round((presentCount / studentAttendance.length) * 100);
};

export const calculateAverageMarks = (studentId: string): number => {
  const studentMarks = marksRecords.filter(m => m.studentId === studentId);
  if (studentMarks.length === 0) return 0;

  const totalPercentage = studentMarks.reduce((sum, mark) => {
    return sum + (mark.marksObtained / mark.totalMarks) * 100;
  }, 0);

  return Math.round(totalPercentage / studentMarks.length);
};

export const getFeesStatus = (studentId: string): 'paid' | 'partial' | 'pending' => {
  const studentFees = feesRecords.filter(f => f.studentId === studentId);
  if (studentFees.length === 0) return 'pending';

  const allPaid = studentFees.every(f => f.paymentStatus === 'paid');
  const anyPending = studentFees.some(f => f.paymentStatus === 'pending');

  if (allPaid) return 'paid';
  if (anyPending) return 'pending';
  return 'partial';
};

export const calculateRiskLevel = (attendance: number, marks: number, fees: string): RiskLevel => {
  let riskScore = 0;

  if (attendance < 60) riskScore += 3;
  else if (attendance < 75) riskScore += 1;

  if (marks < 50) riskScore += 3;
  else if (marks < 65) riskScore += 1;

  if (fees === 'pending') riskScore += 2;
  else if (fees === 'partial') riskScore += 1;

  if (riskScore >= 5) return 'at_risk';
  if (riskScore >= 2) return 'medium';
  return 'good';
};

export const getStudentAnalytics = (studentId: string): StudentAnalytics => {
  const attendance = calculateAttendancePercentage(studentId);
  const marks = calculateAverageMarks(studentId);
  const fees = getFeesStatus(studentId);
  const riskLevel = calculateRiskLevel(attendance, marks, fees);

  return {
    studentId,
    attendancePercentage: attendance,
    averageMarks: marks,
    feesStatus: fees,
    riskLevel
  };
};

export const getAllStudentsAnalytics = (students: Student[]): StudentAnalytics[] => {
  return students.map(student => getStudentAnalytics(student.id));
};

export const getAttendanceTrend = (studentId: string, months: number = 6) => {
  const now = new Date();
  const monthsAgo = new Date(now.getFullYear(), now.getMonth() - months, 1);

  const relevantAttendance = attendanceRecords.filter(a =>
    a.studentId === studentId && new Date(a.date) >= monthsAgo
  );

  const monthlyData: Record<string, { present: number; total: number }> = {};

  relevantAttendance.forEach(record => {
    const date = new Date(record.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = { present: 0, total: 0 };
    }

    monthlyData[monthKey].total++;
    if (record.status === 'present') {
      monthlyData[monthKey].present++;
    }
  });

  return Object.entries(monthlyData)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, data]) => ({
      month: new Date(month + '-01').toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      percentage: Math.round((data.present / data.total) * 100)
    }));
};

export const getMarksTrend = (studentId: string) => {
  const studentMarks = marksRecords
    .filter(m => m.studentId === studentId)
    .sort((a, b) => new Date(a.examDate).getTime() - new Date(b.examDate).getTime());

  const subjectData: Record<string, Array<{ date: string; percentage: number }>> = {};

  studentMarks.forEach(mark => {
    if (!subjectData[mark.subject]) {
      subjectData[mark.subject] = [];
    }
    subjectData[mark.subject].push({
      date: mark.examDate,
      percentage: Math.round((mark.marksObtained / mark.totalMarks) * 100)
    });
  });

  return subjectData;
};

export const getSubjectWisePerformance = (studentId: string) => {
  const studentMarks = marksRecords.filter(m => m.studentId === studentId);
  const subjectAverages: Record<string, { total: number; count: number }> = {};

  studentMarks.forEach(mark => {
    if (!subjectAverages[mark.subject]) {
      subjectAverages[mark.subject] = { total: 0, count: 0 };
    }
    subjectAverages[mark.subject].total += (mark.marksObtained / mark.totalMarks) * 100;
    subjectAverages[mark.subject].count++;
  });

  return Object.entries(subjectAverages).map(([subject, data]) => ({
    subject,
    average: Math.round(data.total / data.count)
  }));
};