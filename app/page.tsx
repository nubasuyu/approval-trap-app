"use client";
import { useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [code, setCode] = useState('');
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [showCode, setShowCode] = useState(false); // New state for showing/hiding code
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

      localStorage.setItem('participantId', codeData.participantId);
      localStorage.setItem('fullName', fullName);
      localStorage.setItem('contact', contact);
      
      router.push('/intro');
      
    } catch (err) {
      console.error('Error verifying code:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FAF5FF] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-2xl border-t-4 border-purple-600">
        <div className="text-center mb-8">
          <h2 className="text-purple-600 font-bold text-lg mb-1">HE Elegance</h2>
          <h1 className="text-3xl font-bold text-purple-900 mb-2">The Approval Trap</h1>
          <p className="text-purple-700 font-medium">Action Workbook</p>
          <p className="text-stone-500 text-sm mt-2">From knowing better • To living bolder</p>
        </div>
        
        <p className="text-stone-600 mb-6 text-center">Enter your personal invite code to begin your journey.</p>
        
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
            <div className="relative">
              <input 
                type={showCode ? "text" : "password"}
                placeholder="e.g., HE-1234"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full p-3 pr-12 border border-stone-300 rounded-lg text-center text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                type="button"
                onClick={() => setShowCode(!showCode)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-purple-600 transition focus:outline-none"
                title={showCode ? "Hide code" : "Show code"}
              >
                {showCode ? (
                  // Eye Off Icon
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                ) : (
                  // Eye Icon
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
        
        {error && <p className="text-red-500 text-sm mt-4 text-center font-medium">{error}</p>}
        
        <button 
          onClick={handleEnterCode}
          disabled={loading || !code || !fullName || !contact}
          className="w-full mt-6 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 disabled:bg-stone-300 disabled:cursor-not-allowed transition shadow-md"
        >
          {loading ? 'Verifying...' : 'Begin Journey'}
        </button>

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