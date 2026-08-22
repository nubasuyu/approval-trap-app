"use client";
import { useState } from 'react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [code, setCode] = useState('');
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleEnterCode = async () => {
    setLoading(true);
    setError('');
    
    try {
      const formattedCode = code.trim().toUpperCase();
      
      const codeDocRef = doc(db, 'invite_codes', formattedCode);
      const codeDoc = await getDoc(codeDocRef);

      if (!codeDoc.exists()) {
        setError('Invalid invite code. Please check and try again.');
        setLoading(false);
        return;
      }

      const codeData = codeDoc.data();

      if (codeData.isUsed) {
        setError('This code has already been used. Please contact the admin for a new code.');
        setLoading(false);
        return;
      }

      // Mark code as used
      await updateDoc(codeDocRef, { isUsed: true });
      
      // Save user details to local storage for the workbook and report
      localStorage.setItem('participantId', codeData.participantId);
      localStorage.setItem('fullName', fullName);
      localStorage.setItem('contact', contact);
      
      // Navigate to the introduction page
      router.push('/intro');
      
    } catch (err) {
      console.error('Error verifying code:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-2xl border-t-4 border-purple-600">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-purple-600 font-bold text-lg mb-1">HE Elegance</h2>
          <h1 className="text-3xl font-bold text-purple-900 mb-2">The Approval Trap</h1>
          <p className="text-purple-700 font-medium">Action Workbook</p>
          <p className="text-stone-500 text-sm mt-2">From knowing better • To living bolder</p>
        </div>
        
        <p className="text-stone-600 mb-6 text-center">Enter your personal invite code to begin your journey.</p>
        
        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <label className="block text-stone-700 text-sm font-medium mb-2">Full Name</label>
            <input 
              type="text" 
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full p-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          
          <div>
            <label className="block text-stone-700 text-sm font-medium mb-2">Email or Phone Number</label>
            <input 
              type="text" 
              placeholder="Enter your email or phone number"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full p-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          
          <div>
            <label className="block text-stone-700 text-sm font-medium mb-2">Invite Code</label>
            <input 
              type="text" 
              placeholder="e.g., HE-1234"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full p-3 border border-stone-300 rounded-lg text-center text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>
        
        {/* Error Message */}
        {error && <p className="text-red-500 text-sm mt-4 text-center font-medium">{error}</p>}
        
        {/* Main Action Button */}
        <button 
          onClick={handleEnterCode}
          disabled={loading || !code || !fullName || !contact}
          className="w-full mt-6 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 disabled:bg-stone-300 disabled:cursor-not-allowed transition shadow-md"
        >
          {loading ? 'Verifying...' : 'Begin Journey'}
        </button>

        {/* Discreet Admin Access Link */}
        <div className="mt-8 text-center border-t border-stone-100 pt-4">
          <button 
            onClick={() => router.push('/admin')}
            className="text-xs text-stone-400 hover:text-purple-600 transition"
          >
            Admin Access
          </button>
        </div>
      </div>
    </main>
  );
}