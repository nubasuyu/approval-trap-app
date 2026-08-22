"use client";
import { useState, useEffect } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

export default function AdminReportsPage() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        // Fetch all submissions
        const q = query(collection(db, 'submissions'), orderBy('completedAt', 'desc'));
        const querySnapshot = await getDocs(q);
        
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setSubmissions(data);
      } catch (error) {
        console.error("Error fetching submissions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions();
  }, []);

  // Function to Export Data to CSV (Excel)
  const exportToCSV = () => {
    const headers = ["Full Name", "Contact", "Date Completed", "Courage Statement", "Final Word", "Main Fear"];
    const rows = submissions.map(sub => {
      const date = sub.completedAt ? new Date(sub.completedAt.seconds * 1000).toLocaleDateString() : 'N/A';
      return [
        sub.fullName || 'Unknown',
        sub.contact || 'N/A',
        date,
        `"${(sub.answers?.courage_statement || '').replace(/"/g, '""')}"`,
        `"${(sub.answers?.final_one_word || '').replace(/"/g, '""')}"`,
        `"${(sub.answers?.fear_reaction || '').replace(/"/g, '""')}"`
      ].join(',');
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "HE_Elegance_Workbook_Reports.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white flex items-center justify-center">
        <div className="text-purple-600 text-xl">Loading reports...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-white py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-purple-600">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-2xl font-bold text-purple-900">Participant Reports</h1>
              <p className="text-stone-500 text-sm mt-1">Total Completed: {submissions.length}</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => router.push('/admin')}
                className="px-4 py-2 border border-stone-300 rounded-lg text-stone-600 hover:bg-stone-50 transition"
              >
                Back to Admin
              </button>
              {submissions.length > 0 && (
                <button 
                  onClick={exportToCSV}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  Export CSV
                </button>
              )}
            </div>
          </div>

          {/* Table */}
          {submissions.length === 0 ? (
            <div className="text-center py-12 text-stone-500">
              No participants have completed the workbook yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-purple-100 text-purple-800">
                    <th className="py-3 px-4 font-semibold">Name</th>
                    <th className="py-3 px-4 font-semibold">Contact</th>
                    <th className="py-3 px-4 font-semibold">Completed</th>
                    <th className="py-3 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((sub) => {
                    const date = sub.completedAt ? new Date(sub.completedAt.seconds * 1000).toLocaleDateString() : 'N/A';
                    return (
                      <tr key={sub.id} className="border-b border-stone-100 hover:bg-purple-50 transition">
                        <td className="py-4 px-4 font-medium text-stone-800">{sub.fullName || 'Unknown'}</td>
                        <td className="py-4 px-4 text-stone-600">{sub.contact || 'N/A'}</td>
                        <td className="py-4 px-4 text-stone-600">{date}</td>
                        <td className="py-4 px-4 text-right">
                          <button 
                            onClick={() => router.push(`/admin/reports/view?id=${sub.id}`)}
                            className="px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition"
                          >
                            View & Print
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}