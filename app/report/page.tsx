"use client";
import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

export default function ReportPage() {
  const [reportData, setReportData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchReport = async () => {
      const participantId = localStorage.getItem('participantId');
      const fullName = localStorage.getItem('fullName');
      
      if (!participantId) {
        router.push('/');
        return;
      }

      try {
        const q = query(
          collection(db, 'submissions'),
          where('participantId', '==', participantId)
        );
        
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
          const docs = querySnapshot.docs;
          docs.sort((a, b) => {
            const timeA = a.data().completedAt?.seconds || 0;
            const timeB = b.data().completedAt?.seconds || 0;
            return timeB - timeA; 
          });
          
          const latestDoc = docs[0];
          
          setReportData({
            id: latestDoc.id,
            ...latestDoc.data(),
            userFullName: fullName
          });
        } else {
          alert("No completed workbook found for this user.");
          router.push('/');
        }
      } catch (error: any) {
        console.error("Error fetching report:", error);
        alert("Error loading report: " + error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [router]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF5FF] flex items-center justify-center">
        <div className="text-purple-600 text-xl font-medium">Loading your report...</div>
      </div>
    );
  }

  if (!reportData) {
    return (
      <div className="min-h-screen bg-[#FAF5FF] flex items-center justify-center">
        <div className="text-red-600 text-xl font-medium">No report found.</div>
      </div>
    );
  }

  const { answers, userFullName, completedAt } = reportData;

  return (
    <main className="min-h-screen bg-[#FAF5FF] py-8 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* User-Friendly Top Navigation (Hidden when printing) */}
        <div className="no-print mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <button 
            onClick={() => router.push('/')}
            className="px-5 py-2.5 bg-white border border-purple-200 text-purple-700 rounded-lg font-medium hover:bg-purple-50 transition flex items-center gap-2 shadow-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
          
          <button 
            onClick={handlePrint}
            className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition flex items-center gap-2 shadow-md"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Download / Print Report
          </button>
        </div>

        {/* Printable Report Content */}
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border-t-4 border-purple-600 print:shadow-none print:border-2">
          <div className="text-center mb-12 pb-8 border-b-2 border-purple-100">
            <h2 className="text-purple-600 font-bold text-xl mb-2">HE Elegance</h2>
            <h1 className="text-3xl md:text-4xl font-bold text-purple-900 mb-3">The Approval Trap</h1>
            <p className="text-purple-700 font-medium text-lg mb-2">Action Workbook - Completion Report</p>
            <p className="text-stone-500">From knowing better • To living bolder</p>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg mb-8">
            <h3 className="font-bold text-purple-900 mb-3">Participant Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-stone-600 text-sm">Name</p>
                <p className="font-semibold text-stone-800 text-lg">{userFullName || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-stone-600 text-sm">Completed On</p>
                <p className="font-semibold text-stone-800">
                  {completedAt ? new Date(completedAt.seconds * 1000).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {/* Part 1 */}
            <section>
              <h3 className="text-2xl font-bold text-purple-900 mb-6 pb-2 border-b border-purple-200">Part 1: Look Within</h3>
              <div className="space-y-6">
                {answers.care_most_about && (
                  <div className="mb-4">
                    <p className="text-stone-600 text-sm font-medium mb-1">I notice that I care most about people's opinions when...</p>
                    <p className="text-stone-800 bg-stone-50 p-4 rounded-lg border border-stone-100">{answers.care_most_about}</p>
                  </div>
                )}
                {answers.people_who_affect && (
                  <div className="mb-4">
                    <p className="text-stone-600 text-sm font-medium mb-1">The people whose opinions affect me most are...</p>
                    <p className="text-stone-800 bg-stone-50 p-4 rounded-lg border border-stone-100">{answers.people_who_affect}</p>
                  </div>
                )}
                {answers.seek_approval_when && (
                  <div className="mb-4">
                    <p className="text-stone-600 text-sm font-medium mb-2">I am most likely to seek approval when I am...</p>
                    <div className="flex flex-wrap gap-2">
                      {answers.seek_approval_when.map((item: string, idx: number) => (
                        <span key={idx} className="bg-purple-100 text-purple-800 px-3 py-1.5 rounded-full text-sm font-medium">{item}</span>
                      ))}
                    </div>
                  </div>
                )}
                {answers.fear_reaction && (
                  <div className="mb-4">
                    <p className="text-stone-600 text-sm font-medium mb-1">The reaction I fear most is...</p>
                    <p className="text-stone-800 bg-stone-50 p-4 rounded-lg border border-stone-100">{answers.fear_reaction}</p>
                  </div>
                )}
              </div>
            </section>

            {/* Part 2 */}
            <section>
              <h3 className="text-2xl font-bold text-purple-900 mb-6 pb-2 border-b border-purple-200">Part 2: Make the Shift</h3>
              <div className="space-y-6">
                {answers.decision_avoiding && (
                  <div className="mb-4">
                    <p className="text-stone-600 text-sm font-medium mb-1">The decision I've been avoiding is:</p>
                    <p className="text-stone-800 bg-stone-50 p-4 rounded-lg border border-stone-100">{answers.decision_avoiding}</p>
                  </div>
                )}
                {answers.control_inside && (
                  <div className="mb-4">
                    <p className="text-stone-600 text-sm font-medium mb-1">Something within my control that I need to focus on instead:</p>
                    <p className="text-stone-800 bg-stone-50 p-4 rounded-lg border border-stone-100">{answers.control_inside}</p>
                  </div>
                )}
                {answers.response_how_like && (
                  <div className="mb-4">
                    <p className="text-stone-600 text-sm font-medium mb-1">How would I like to respond instead?</p>
                    <p className="text-stone-800 bg-stone-50 p-4 rounded-lg border border-stone-100">{answers.response_how_like}</p>
                  </div>
                )}
              </div>
            </section>

            {/* Part 3 */}
            <section>
              <h3 className="text-2xl font-bold text-purple-900 mb-6 pb-2 border-b border-purple-200">Part 3: Take Action</h3>
              <div className="space-y-6">
                {answers.courage_statement && (
                  <div className="mb-4">
                    <p className="text-stone-600 text-sm font-medium mb-1">My Courage Statement</p>
                    <p className="text-stone-800 bg-purple-50 p-5 rounded-lg border-l-4 border-purple-600 italic text-lg">{answers.courage_statement}</p>
                  </div>
                )}
                {answers.disapprove_new_response && (
                  <div className="mb-4">
                    <p className="text-stone-600 text-sm font-medium mb-1">My new response will be:</p>
                    <p className="text-stone-800 bg-stone-50 p-4 rounded-lg border border-stone-100">{answers.disapprove_new_response}</p>
                  </div>
                )}
              </div>
            </section>

            {/* Commitment */}
            <section>
              <h3 className="text-2xl font-bold text-purple-900 mb-6 pb-2 border-b border-purple-200">My Commitment</h3>
              {answers.commitment_check && (
                <div className="mb-6">
                  <p className="text-stone-600 text-sm font-medium mb-3">My Commitments:</p>
                  <div className="flex flex-wrap gap-2">
                    {answers.commitment_check.map((item: string, idx: number) => (
                      <span key={idx} className="bg-purple-600 text-white px-3 py-1.5 rounded-full text-sm font-medium">{item}</span>
                    ))}
                  </div>
                </div>
              )}
              {answers.commitment_action && (
                <div className="mb-4">
                  <p className="text-stone-600 text-sm font-medium mb-1">The action I am committed to taking is:</p>
                  <p className="text-stone-800 bg-purple-50 p-5 rounded-lg border border-purple-200 font-semibold text-lg">{answers.commitment_action}</p>
                </div>
              )}
            </section>

            {/* Final Reflection */}
            <section>
              <h3 className="text-2xl font-bold text-purple-900 mb-6 pb-2 border-b border-purple-200">Final Reflection</h3>
              {answers.final_discovered && (
                <div className="mb-4">
                  <p className="text-stone-600 text-sm font-medium mb-1">The biggest thing I discovered about myself is:</p>
                  <p className="text-stone-800 bg-stone-50 p-4 rounded-lg border border-stone-100">{answers.final_discovered}</p>
                </div>
              )}
              {answers.final_one_word && (
                <div className="mb-4 text-center mt-8">
                  <p className="text-stone-600 text-sm font-medium mb-2">One word I want to carry with me from this journey:</p>
                  <p className="text-3xl font-bold text-purple-700 mt-2">"{answers.final_one_word}"</p>
                </div>
              )}
            </section>
          </div>

          {/* Du'a Section */}
          <div className="mt-12 p-8 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl border-2 border-purple-200">
            <h3 className="font-bold text-purple-900 mb-4 text-center text-xl">A Du'a for Courage & Sincerity</h3>
            <p className="text-stone-700 text-center italic text-lg leading-relaxed">
              "Yā Allah, Help me seek Your pleasure above the approval of people. Give me courage when I am afraid, 
              wisdom when I am uncertain, and sincerity in my intentions. Help me trust You, take the right steps, 
              and leave what I cannot control to You. Make me firm upon what pleases You and content with Your guidance. Āmīn."
            </p>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t-2 border-purple-100 text-center">
            <p className="text-purple-600 font-bold text-lg">HE Elegance</p>
            <p className="text-stone-500 text-sm mt-1">The Approval Trap Action Workbook</p>
            <p className="text-stone-400 text-xs mt-4">© 2026 HE Elegance. All rights reserved.</p>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          .print\\:shadow-none { box-shadow: none !important; }
          .print\\:border-2 { border-width: 2px !important; }
          @page { margin: 0.5in; }
        }
      `}</style>
    </main>
  );
}