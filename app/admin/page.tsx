"use client";
import { useState } from 'react';
import { collection, addDoc, setDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  
  const router = useRouter();

  // Admin Password (Change this to whatever you prefer)
  const ADMIN_PASSWORD = "he-elegance-2026"; 

  const handleLogin = () => {
    if (adminPassword === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect password. Please try again.');
    }
  };

  const generateRandomCode = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `HE-${randomNum}`;
  };

  const handleAddParticipant = async () => {
    if (!fullName || !contact) {
      alert("Please fill in both the Full Name and Contact fields.");
      return;
    }

    setLoading(true);
    setSuccessMessage('');
    setGeneratedCode('');

    try {
      // 1. Generate a unique invite code
      const newCode = generateRandomCode();

      // 2. Add the participant to the 'participants' collection
      const participantDocRef = await addDoc(collection(db, 'participants'), {
        fullName: fullName,
        contact: contact,
        completedWorkbook: false,
        createdAt: new Date()
      });

      // 3. Add the invite code to the 'invite_codes' collection
      await setDoc(doc(db, 'invite_codes', newCode), {
        participantId: participantDocRef.id,
        isUsed: false, // Set to false so they can log in multiple times
        createdAt: new Date()
      });

      setGeneratedCode(newCode);
      setSuccessMessage(`Participant added successfully! Share this code with ${fullName}:`);
      
      // Clear form
      setFullName('');
      setContact('');
    } catch (error) {
      console.error("Error adding participant:", error);
      alert("Error adding participant. Please check console.");
    } finally {
      setLoading(false);
    }
  };

  // --- LOGIN SCREEN ---
  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-purple-50 to-white flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-2xl border-t-4 border-purple-600">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-purple-900">Admin Access</h2>
            <p className="text-stone-500 text-sm mt-1">HE Elegance Dashboard</p>
          </div>
          
          <input 
            type="password" 
            placeholder="Enter admin password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            className="w-full p-3 border border-stone-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          
          {authError && <p className="text-red-500 text-sm mb-4 text-center">{authError}</p>}
          
          <button 
            onClick={handleLogin}
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            Login
          </button>
        </div>
      </main>
    );
  }

  // --- ADMIN DASHBOARD ---
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-white py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-purple-600 mb-6">
          
          {/* Header */}
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-stone-100">
            <div>
              <h1 className="text-2xl font-bold text-purple-900">Admin Dashboard</h1>
              <p className="text-stone-500 text-sm">Manage participants & reports</p>
            </div>
            <button 
              onClick={() => {
                setIsAuthenticated(false);
                setAdminPassword('');
              }}
              className="text-sm text-stone-500 hover:text-red-600 transition font-medium"
            >
              Logout
            </button>
          </div>

          {/* NEW: Link to Reports Dashboard */}
          <div className="mb-8">
            <button 
              onClick={() => router.push('/admin/reports')}
              className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition shadow-md flex items-center justify-center gap-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              View All Reports & Export Data
            </button>
          </div>

          {/* Add Participant Form */}
          <h2 className="text-xl font-semibold text-stone-800 mb-4">Add New Participant</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-stone-700 text-sm font-medium mb-2">Full Name</label>
              <input 
                type="text" 
                placeholder="e.g., Fatima Ahmed"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full p-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            
            <div>
              <label className="block text-stone-700 text-sm font-medium mb-2">Contact (Email or Phone)</label>
              <input 
                type="text" 
                placeholder="e.g., fatima@email.com or 08012345678"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full p-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <button 
              onClick={handleAddParticipant}
              disabled={loading}
              className="w-full mt-4 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 disabled:bg-stone-400 transition"
            >
              {loading ? 'Creating...' : 'Generate Invite Code'}
            </button>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-lg animate-fade-in">
              <p className="text-green-800 font-medium mb-3">{successMessage}</p>
              <div className="bg-white p-4 rounded border border-green-300 flex justify-between items-center shadow-sm">
                <span className="text-2xl font-bold text-purple-700 tracking-wider">{generatedCode}</span>
                <button 
                  onClick={() => navigator.clipboard.writeText(generatedCode)}
                  className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200 transition"
                >
                  Copy Code
                </button>
              </div>
              <p className="text-stone-600 text-sm mt-3">
                Send this code to the participant. They will use it along with their name and contact info to access the workbook.
              </p>
            </div>
          )}

          {/* Quick Guide */}
          <div className="mt-8 bg-purple-50 p-6 rounded-xl border border-purple-100">
            <h3 className="font-bold text-purple-900 mb-3">How it works:</h3>
            <ul className="text-stone-700 text-sm space-y-2 list-disc ml-4">
              <li>Enter the participant's name and contact info above.</li>
              <li>Click <strong>"Generate Invite Code"</strong> to create a unique code (e.g., HE-4829).</li>
              <li>Copy the code and send it to the participant via WhatsApp or Email.</li>
              <li>The participant can use this code to log in multiple times to update their workbook.</li>
              <li>Use the green button above to view completed reports and export data to Excel.</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}