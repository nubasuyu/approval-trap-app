"use client";
import { useState, useEffect, Suspense } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useRouter, useSearchParams } from 'next/navigation';

function ReportViewContent() {
  const [reportData, setReportData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const searchParams = useSearchParams();
  const submissionId = searchParams.get('id');

  useEffect(() => {
    const fetchReport = async () => {
      if (!submissionId) {
        router.push('/admin/reports');
        return;
      }

      try {
        const docRef = doc(db, 'submissions', submissionId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setReportData({ id: docSnap.id, ...docSnap.data() });
        } else {
          alert("Report not found.");
          router.push('/admin/reports');
        }
      } catch (error) {
        console.error("Error fetching report:", error);
        alert("Error loading report.");
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [submissionId, router]);

  const handlePrint = () => window.print();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF5FF] flex items-center justify-center text-purple-600 text-xl">
        Loading report...
      </div>
    );
  }

  if (!reportData) {
    return (
      <div className="min-h-screen bg-[#FAF5FF] flex items-center justify-center text-red-600 text-xl">
        Report not found.
      </div>
    );
  }

  const { answers, fullName, contact, completedAt } = reportData;

  return (
    <main className="min-h-screen bg-[#FAF5FF] py-8 px-4">
      {/* Admin Navigation (Hidden when printing) */}
      <div className="no-print max-w-4xl mx-auto mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <button 
          onClick={() => router.push('/admin/reports')}
          className="px-5 py-2.5 bg-white border border-purple-200 text-purple-700 rounded-lg font-medium hover:bg-purple-50 transition flex items-center gap-2 shadow-sm"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Reports List
        </button>
        <button 
          onClick={handlePrint}
          className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition flex items-center gap-2 shadow-md"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Print / Save as PDF
        </button>
      </div>

      {/* Printable Report Content */}
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-xl border-t-4 border-purple-600 print:shadow-none print:border-2">
        <div className="text-center mb-12 pb-8 border-b-2 border-purple-100">
          <h2 className="text-purple-600 font-bold text-xl mb-2">HE Elegance</h2>
          <h1 className="text-3xl md:text-4xl font-bold text-purple-900 mb-3">The Approval Trap</h1>
          <p className="text-purple-700 font-medium text-lg mb-2">Action Workbook - Completion Report</p>
          <p className="text-stone-500">From knowing better • To living bolder</p>
        </div>

        <div className="bg-purple-50 p-6 rounded-lg mb-8">
          <h3 className="font-bold text-purple-900 mb-3">Participant Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-stone-600 text-sm">Name</p>
              <p className="font-semibold text-stone-800 text-lg">{fullName || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-stone-600 text-sm">Contact</p>
              <p className="font-semibold text-stone-800">{contact || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-stone-600 text-sm">Completed On</p>
              <p className="font-semibold text-stone-800">
                {completedAt ? new Date(completedAt.seconds * 1000).toLocaleDateString() : 'N/A'}
              </p>
            </div>
          </div>
        </div>

        {/* Key Highlights for Admin Follow-up */}
        <div className="space-y-4 mb-8 p-6 bg-amber-50 rounded-lg border border-amber-200">
          <h3 className="font-bold text-amber-900 text-lg flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            Key Highlights for Follow-up
          </h3>
          {answers?.courage_statement && (
            <div>
              <p className="text-stone-600 text-sm font-medium">Courage Statement:</p>
              <p className="text-stone-800 italic bg-white p-3 rounded border border-amber-100 mt-1">"{answers.courage_statement}"</p>
            </div>
          )}
          {answers?.commitment_action && (
            <div>
              <p className="text-stone-600 text-sm font-medium">Committed Action:</p>
              <p className="text-stone-800 italic bg-white p-3 rounded border border-amber-100 mt-1">"{answers.commitment_action}"</p>
            </div>
          )}
          {answers?.final_one_word && (
            <div>
              <p className="text-stone-600 text-sm font-medium">Word they are carrying forward:</p>
              <p className="text-2xl font-bold text-purple-700 mt-1">"{answers.final_one_word}"</p>
            </div>
          )}
        </div>

        {/* Full Answers Summary */}
        <div className="space-y-8">
          <section>
            <h3 className="text-2xl font-bold text-purple-900 mb-4 pb-2 border-b border-purple-200">Part 1: Look Within</h3>
            {answers?.care_most_about && <div className="mb-4"><p className="text-xs text-stone-500 uppercase font-bold tracking-wide">Care most about opinions when...</p><p className="text-stone-800 mt-1 bg-stone-50 p-3 rounded">{answers.care_most_about}</p></div>}
            {answers?.people_who_affect && <div className="mb-4"><p className="text-xs text-stone-500 uppercase font-bold tracking-wide">People who affect them most...</p><p className="text-stone-800 mt-1 bg-stone-50 p-3 rounded">{answers.people_who_affect}</p></div>}
            {answers?.fear_reaction && <div className="mb-4"><p className="text-xs text-stone-500 uppercase font-bold tracking-wide">Reaction they fear most...</p><p className="text-stone-800 mt-1 bg-stone-50 p-3 rounded">{answers.fear_reaction}</p></div>}
          </section>

          <section>
            <h3 className="text-2xl font-bold text-purple-900 mb-4 pb-2 border-b border-purple-200">Part 2: Make the Shift</h3>
            {answers?.decision_avoiding && <div className="mb-4"><p className="text-xs text-stone-500 uppercase font-bold tracking-wide">Decision avoided...</p><p className="text-stone-800 mt-1 bg-stone-50 p-3 rounded">{answers.decision_avoiding}</p></div>}
            {answers?.control_inside && <div className="mb-4"><p className="text-xs text-stone-500 uppercase font-bold tracking-wide">Focusing on controlling...</p><p className="text-stone-800 mt-1 bg-stone-50 p-3 rounded">{answers.control_inside}</p></div>}
          </section>

          <section>
            <h3 className="text-2xl font-bold text-purple-900 mb-4 pb-2 border-b border-purple-200">Part 3: Take Action</h3>
            {answers?.disapprove_new_response && <div className="mb-4"><p className="text-xs text-stone-500 uppercase font-bold tracking-wide">New response to disapproval...</p><p className="text-stone-800 mt-1 bg-stone-50 p-3 rounded">{answers.disapprove_new_response}</p></div>}
          </section>

          <section>
            <h3 className="text-2xl font-bold text-purple-900 mb-4 pb-2 border-b border-purple-200">Final Reflection</h3>
            {answers?.final_discovered && <div className="mb-4"><p className="text-xs text-stone-500 uppercase font-bold tracking-wide">Biggest discovery...</p><p className="text-stone-800 mt-1 bg-stone-50 p-3 rounded">{answers.final_discovered}</p></div>}
            {answers?.final_pattern && <div className="mb-4"><p className="text-xs text-stone-500 uppercase font-bold tracking-wide">Pattern to change...</p><p className="text-stone-800 mt-1 bg-stone-50 p-3 rounded">{answers.final_pattern}</p></div>}
          </section>
        </div>

        <div className="mt-12 pt-8 border-t-2 border-purple-100 text-center">
          <p className="text-purple-600 font-bold text-lg">HE Elegance</p>
          <p className="text-stone-400 text-xs mt-2">Admin View - Confidential</p>
        </div>
      </div>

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

export default function AdminReportView() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF5FF] flex items-center justify-center text-purple-600">Loading...</div>}>
      <ReportViewContent />
    </Suspense>
  );
}