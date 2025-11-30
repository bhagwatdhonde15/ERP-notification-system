import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/axios';

interface Student {
  _id: string;
  prn: string;
  name: string;
  department: string;
  year: string;
  division: string;
}

interface Lecture {
  slotNumber: number;
  subjectName: string;
  status: 'PRESENT' | 'ABSENT';
  remarks: string;
}

const AttendancePage = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [attendance, setAttendance] = useState<Record<string, Lecture[]>>({});
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const lectureSlots = [
    { slotNumber: 1, subjectName: 'Python Programming' },
    { slotNumber: 2, subjectName: 'ADP' },
    { slotNumber: 3, subjectName: 'Applied Science' },
    { slotNumber: 4, subjectName: 'DTIL' },
    { slotNumber: 5, subjectName: 'Library' },
    { slotNumber: 6, subjectName: 'Tutorial' },
  ];

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await api.get('/attendance/students/list');
      setStudents(response.data);
      
      // Initialize attendance state
      const initialAttendance: Record<string, Lecture[]> = {};
      response.data.forEach((student: Student) => {
        initialAttendance[student.prn] = lectureSlots.map(slot => ({
          slotNumber: slot.slotNumber,
          subjectName: slot.subjectName,
          status: 'PRESENT' as const,
          remarks: '',
        }));
      });
      setAttendance(initialAttendance);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateAttendance = (prn: string, slotNumber: number, field: 'status' | 'remarks', value: string) => {
    setAttendance(prev => ({
      ...prev,
      [prn]: prev[prn].map(lecture =>
        lecture.slotNumber === slotNumber
          ? { ...lecture, [field]: value }
          : lecture
      ),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const attendanceData = students.map(student => ({
        prn: student.prn,
        lectures: attendance[student.prn] || [],
      }));

      await api.post('/attendance/daily', {
        date,
        attendanceData,
      });

      alert('Attendance submitted successfully!');
      navigate('/teacher/dashboard');
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to submit attendance');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading students...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-primary text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/teacher/dashboard')}
                className="hover:bg-red-800 px-4 py-2 rounded"
              >
                ← Back
              </button>
              <h1 className="text-xl font-bold">Take Attendance</h1>
            </div>
            <button
              onClick={logout}
              className="bg-red-800 hover:bg-red-900 px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <form onSubmit={handleSubmit}>
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2"
                required
              />
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-primary text-white">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase">PRN</th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase">Name</th>
                      {lectureSlots.map(slot => (
                        <th key={slot.slotNumber} className="px-4 py-3 text-left text-xs font-medium uppercase">
                          {slot.subjectName}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {students.map((student) => (
                      <tr key={student._id}>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                          {student.prn}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {student.name}
                        </td>
                        {lectureSlots.map(slot => (
                          <td key={slot.slotNumber} className="px-4 py-3 whitespace-nowrap">
                            <select
                              value={attendance[student.prn]?.find(l => l.slotNumber === slot.slotNumber)?.status || 'PRESENT'}
                              onChange={(e) => updateAttendance(student.prn, slot.slotNumber, 'status', e.target.value)}
                              className="border border-gray-300 rounded-md px-2 py-1 text-sm"
                            >
                              <option value="PRESENT">Present</option>
                              <option value="ABSENT">Absent</option>
                            </select>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="bg-primary hover:bg-red-800 text-white font-medium py-2 px-6 rounded-md disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit Attendance'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AttendancePage;

