import { User, Student, AttendanceRecord, MarksRecord, FeesRecord, Meeting, Message } from '../types';

export const users: User[] = [
  {
    id: 'teacher-1',
    email: 'teacher@resqed.com',
    fullName: 'Dr. Priya Sharma',
    role: 'teacher',
    photoUrl: 'https://i.pravatar.cc/150?img=1',
    phone: '+91 98765 43210'
  },
  {
    id: 'mentor-1',
    email: 'mentor@resqed.com',
    fullName: 'Mr. Rajesh Kumar',
    role: 'mentor',
    photoUrl: 'https://i.pravatar.cc/150?img=12',
    phone: '+91 98765 43211'
  },
  {
    id: 'student-1',
    email: 'student@resqed.com',
    fullName: 'Aarav Patel',
    role: 'student',
    photoUrl: 'https://i.pravatar.cc/150?img=8',
    phone: '+91 98765 43212'
  }
];

export const students: Student[] = [
  {
    id: 'stud-1',
    userId: 'student-1',
    rollNumber: 'CS2021001',
    class: 'CSE-4A',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00001',
    parentEmail: 'parent1@example.com',
    fullName: 'Aarav Patel',
    photoUrl: 'https://i.pravatar.cc/150?img=8',
    email: 'student@resqed.com'
  },
  {
    id: 'stud-2',
    userId: 'user-2',
    rollNumber: 'CS2021002',
    class: 'CSE-4A',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00002',
    parentEmail: 'parent2@example.com',
    fullName: 'Diya Sharma',
    photoUrl: 'https://i.pravatar.cc/150?img=9',
    email: 'diya.sharma@resqed.com'
  },
  {
    id: 'stud-3',
    userId: 'user-3',
    rollNumber: 'CS2021003',
    class: 'CSE-4A',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00003',
    parentEmail: 'parent3@example.com',
    fullName: 'Arjun Verma',
    photoUrl: 'https://i.pravatar.cc/150?img=11',
    email: 'arjun.verma@resqed.com'
  },
  {
    id: 'stud-4',
    userId: 'user-4',
    rollNumber: 'CS2021004',
    class: 'CSE-4A',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00004',
    parentEmail: 'parent4@example.com',
    fullName: 'Ananya Singh',
    photoUrl: 'https://i.pravatar.cc/150?img=5',
    email: 'ananya.singh@resqed.com'
  },
  {
    id: 'stud-5',
    userId: 'user-5',
    rollNumber: 'CS2021005',
    class: 'CSE-4A',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00005',
    parentEmail: 'parent5@example.com',
    fullName: 'Vivaan Reddy',
    photoUrl: 'https://i.pravatar.cc/150?img=13',
    email: 'vivaan.reddy@resqed.com'
  },
  {
    id: 'stud-6',
    userId: 'user-6',
    rollNumber: 'CS2021006',
    class: 'CSE-4B',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00006',
    parentEmail: 'parent6@example.com',
    fullName: 'Isha Gupta',
    photoUrl: 'https://i.pravatar.cc/150?img=10',
    email: 'isha.gupta@resqed.com'
  },
  {
    id: 'stud-7',
    userId: 'user-7',
    rollNumber: 'CS2021007',
    class: 'CSE-4B',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00007',
    parentEmail: 'parent7@example.com',
    fullName: 'Aditya Mehta',
    photoUrl: 'https://i.pravatar.cc/150?img=14',
    email: 'aditya.mehta@resqed.com'
  },
  {
    id: 'stud-8',
    userId: 'user-8',
    rollNumber: 'CS2021008',
    class: 'CSE-4B',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00008',
    parentEmail: 'parent8@example.com',
    fullName: 'Saanvi Desai',
    photoUrl: 'https://i.pravatar.cc/150?img=16',
    email: 'saanvi.desai@resqed.com'
  },
  {
    id: 'stud-9',
    userId: 'user-9',
    rollNumber: 'CS2021009',
    class: 'CSE-4B',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00009',
    parentEmail: 'parent9@example.com',
    fullName: 'Reyansh Joshi',
    photoUrl: 'https://i.pravatar.cc/150?img=15',
    email: 'reyansh.joshi@resqed.com'
  },
  {
    id: 'stud-10',
    userId: 'user-10',
    rollNumber: 'CS2021010',
    class: 'CSE-4B',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00010',
    parentEmail: 'parent10@example.com',
    fullName: 'Kavya Nair',
    photoUrl: 'https://i.pravatar.cc/150?img=20',
    email: 'kavya.nair@resqed.com'
  },
  {
    id: 'stud-11',
    userId: 'user-11',
    rollNumber: 'CS2021011',
    class: 'CSE-4C',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00011',
    parentEmail: 'parent11@example.com',
    fullName: 'Rohan Kapoor',
    photoUrl: 'https://i.pravatar.cc/150?img=33',
    email: 'rohan.kapoor@resqed.com'
  },
  {
    id: 'stud-12',
    userId: 'user-12',
    rollNumber: 'CS2021012',
    class: 'CSE-4C',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00012',
    parentEmail: 'parent12@example.com',
    fullName: 'Myra Iyer',
    photoUrl: 'https://i.pravatar.cc/150?img=24',
    email: 'myra.iyer@resqed.com'
  },
  {
    id: 'stud-13',
    userId: 'user-13',
    rollNumber: 'CS2021013',
    class: 'CSE-4C',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00013',
    parentEmail: 'parent13@example.com',
    fullName: 'Kabir Malhotra',
    photoUrl: 'https://i.pravatar.cc/150?img=52',
    email: 'kabir.malhotra@resqed.com'
  },
  {
    id: 'stud-14',
    userId: 'user-14',
    rollNumber: 'CS2021014',
    class: 'CSE-4C',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00014',
    parentEmail: 'parent14@example.com',
    fullName: 'Aadhya Pillai',
    photoUrl: 'https://i.pravatar.cc/150?img=26',
    email: 'aadhya.pillai@resqed.com'
  },
  {
    id: 'stud-15',
    userId: 'user-15',
    rollNumber: 'CS2021015',
    class: 'CSE-4C',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00015',
    parentEmail: 'parent15@example.com',
    fullName: 'Vihaan Chatterjee',
    photoUrl: 'https://i.pravatar.cc/150?img=60',
    email: 'vihaan.chatterjee@resqed.com'
  },
  {
    id: 'stud-16',
    userId: 'user-16',
    rollNumber: 'CS2021016',
    class: 'CSE-4D',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00016',
    parentEmail: 'parent16@example.com',
    fullName: 'Navya Bose',
    photoUrl: 'https://i.pravatar.cc/150?img=45',
    email: 'navya.bose@resqed.com'
  },
  {
    id: 'stud-17',
    userId: 'user-17',
    rollNumber: 'CS2021017',
    class: 'CSE-4D',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00017',
    parentEmail: 'parent17@example.com',
    fullName: 'Shivansh Rao',
    photoUrl: 'https://i.pravatar.cc/150?img=68',
    email: 'shivansh.rao@resqed.com'
  },
  {
    id: 'stud-18',
    userId: 'user-18',
    rollNumber: 'CS2021018',
    class: 'CSE-4D',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00018',
    parentEmail: 'parent18@example.com',
    fullName: 'Kiara Menon',
    photoUrl: 'https://i.pravatar.cc/150?img=48',
    email: 'kiara.menon@resqed.com'
  },
  {
    id: 'stud-19',
    userId: 'user-19',
    rollNumber: 'CS2021019',
    class: 'CSE-4D',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00019',
    parentEmail: 'parent19@example.com',
    fullName: 'Ayaan Das',
    photoUrl: 'https://i.pravatar.cc/150?img=59',
    email: 'ayaan.das@resqed.com'
  },
  {
    id: 'stud-20',
    userId: 'user-20',
    rollNumber: 'CS2021020',
    class: 'CSE-4D',
    mentorId: 'mentor-1',
    parentPhone: '+91 98765 00020',
    parentEmail: 'parent20@example.com',
    fullName: 'Pari Bhatt',
    photoUrl: 'https://i.pravatar.cc/150?img=32',
    email: 'pari.bhatt@resqed.com'
  }
];

const generateAttendanceData = (): AttendanceRecord[] => {
  const records: AttendanceRecord[] = [];
  const subjects = ['Mathematics', 'Physics', 'Data Structures', 'DBMS', 'Operating Systems'];
  const startDate = new Date('2025-01-01');
  const endDate = new Date('2025-09-30');

  students.forEach(student => {
    const attendanceRate = student.id === 'stud-1' ? 0.75 :
                          student.id === 'stud-5' ? 0.45 :
                          student.id === 'stud-9' ? 0.55 :
                          student.id === 'stud-13' ? 0.50 :
                          student.id === 'stud-17' ? 0.48 :
                          0.65 + Math.random() * 0.30;

    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      if (d.getDay() !== 0 && d.getDay() !== 6) {
        subjects.forEach(subject => {
          const status = Math.random() < attendanceRate ? 'present' :
                        Math.random() < 0.7 ? 'absent' : 'late';

          records.push({
            id: `att-${student.id}-${d.toISOString().split('T')[0]}-${subject}`,
            studentId: student.id,
            date: d.toISOString().split('T')[0],
            status,
            subject,
            teacherId: 'teacher-1'
          });
        });
      }
    }
  });

  return records;
};

const generateMarksData = (): MarksRecord[] => {
  const records: MarksRecord[] = [];
  const subjects = ['Mathematics', 'Physics', 'Data Structures', 'DBMS', 'Operating Systems'];
  const examTypes: Array<'quiz' | 'midterm' | 'final' | 'assignment'> = ['quiz', 'midterm', 'final', 'assignment'];

  students.forEach(student => {
    const basePerformance = student.id === 'stud-1' ? 65 :
                           student.id === 'stud-5' ? 35 :
                           student.id === 'stud-9' ? 52 :
                           student.id === 'stud-13' ? 48 :
                           student.id === 'stud-17' ? 42 :
                           50 + Math.random() * 45;

    subjects.forEach(subject => {
      examTypes.forEach((examType, idx) => {
        const variance = (Math.random() - 0.5) * 20;
        const marks = Math.max(20, Math.min(100, basePerformance + variance));
        const totalMarks = examType === 'quiz' ? 20 : examType === 'assignment' ? 25 : 100;
        const scaledMarks = Math.round((marks / 100) * totalMarks);

        records.push({
          id: `mark-${student.id}-${subject}-${examType}-${idx}`,
          studentId: student.id,
          subject,
          examType,
          marksObtained: scaledMarks,
          totalMarks,
          examDate: new Date(2025, idx * 2, 15).toISOString().split('T')[0],
          teacherId: 'teacher-1'
        });
      });
    });
  });

  return records;
};

const generateFeesData = (): FeesRecord[] => {
  const records: FeesRecord[] = [];
  const semesters = ['Semester 7', 'Semester 8'];

  students.forEach(student => {
    semesters.forEach((semester, idx) => {
      const totalAmount = 75000;
      const paymentStatus = student.id === 'stud-1' ? 'partial' :
                           student.id === 'stud-5' ? 'pending' :
                           student.id === 'stud-9' ? 'pending' :
                           student.id === 'stud-13' ? 'partial' :
                           Math.random() < 0.7 ? 'paid' : Math.random() < 0.5 ? 'partial' : 'pending';

      const paidAmount = paymentStatus === 'paid' ? totalAmount :
                        paymentStatus === 'partial' ? totalAmount * (0.3 + Math.random() * 0.4) :
                        0;

      records.push({
        id: `fee-${student.id}-${semester}`,
        studentId: student.id,
        semester,
        totalAmount,
        paidAmount: Math.round(paidAmount),
        dueDate: new Date(2025, idx === 0 ? 2 : 8, 15).toISOString().split('T')[0],
        paymentStatus
      });
    });
  });

  return records;
};

const generateMeetings = (): Meeting[] => {
  const atRiskStudents = ['stud-5', 'stud-9', 'stud-13', 'stud-17'];
  const meetings: Meeting[] = [];

  atRiskStudents.forEach((studentId, idx) => {
    meetings.push({
      id: `meet-${studentId}-1`,
      studentId,
      mentorId: 'mentor-1',
      scheduledAt: new Date(2025, 9, 5 + idx, 10, 0).toISOString(),
      status: 'scheduled',
      notes: 'Discuss academic performance and attendance issues'
    });

    meetings.push({
      id: `meet-${studentId}-2`,
      studentId,
      mentorId: 'mentor-1',
      scheduledAt: new Date(2025, 8, 20 - idx, 14, 0).toISOString(),
      status: 'completed',
      notes: 'Reviewed progress. Student needs additional support in Math and Physics.'
    });
  });

  return meetings;
};

export const attendanceRecords = generateAttendanceData();
export const marksRecords = generateMarksData();
export const feesRecords = generateFeesData();
export const meetings = generateMeetings();

export const messages: Message[] = [
  {
    id: 'msg-1',
    senderId: 'mentor-1',
    recipientId: 'stud-5',
    studentId: 'stud-5',
    subject: 'Urgent: Academic Performance Discussion',
    body: 'Dear Vivaan, I would like to schedule a meeting to discuss your recent academic performance. Please check your schedule.',
    channel: 'in_app',
    sentAt: new Date(2025, 8, 15, 10, 30).toISOString()
  }
];