"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function IntroPage() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    // Page 1: Cover
    {
      content: (
        <div className="text-center py-12">
          <div className="mb-8">
            <p className="text-purple-600 font-bold text-lg mb-4">HE Elegance</p>
            <h1 className="text-5xl font-bold text-purple-900 mb-4 leading-tight">
              The Approval<br />Trap
            </h1>
            <h2 className="text-2xl text-purple-700 font-medium mb-2">Action Workbook</h2>
            <p className="text-xl text-stone-600 italic mb-6">From knowing better • To living bolder</p>
            <p className="text-stone-500 mb-8">By Ummu Buhaynah</p>
          </div>
          
          <div className="bg-stone-50 p-6 rounded-lg max-w-lg mx-auto mt-12 border-l-4 border-purple-400">
            <h3 className="font-bold text-purple-900 mb-3">COPYRIGHT & USE</h3>
            <p className="text-sm text-stone-600 mb-2"><strong>© 2026 Ummu Buhaynah. All rights reserved.</strong></p>
            <p className="text-xs text-stone-500 text-left space-y-2">
              <span className="block">This workbook is created for personal reflection and growth.</span>
              <span className="block">It may not be copied, reproduced, redistributed, resold, or shared publicly, in whole or in part, without prior permission from the author.</span>
              <span className="block">You are welcome to print or use your personal copy digitally for your own reflection and journaling.</span>
              <span className="block">Thank you for respecting the work behind this resource.</span>
            </p>
          </div>
        </div>
      )
    },

    // Page 2: Table of Contents
    {
      content: (
        <div className="py-8">
          <h2 className="text-3xl font-bold text-purple-900 mb-8 text-center">Table of Contents</h2>
          
          <div className="space-y-6">
            <div className="border-b-2 border-purple-100 pb-4">
              <h3 className="font-bold text-purple-700 mb-2">A Note Before You Begin</h3>
            </div>

            <div className="border-b-2 border-purple-100 pb-4">
              <h3 className="font-bold text-purple-800 mb-3">PART ONE — LOOK WITHIN</h3>
              <ul className="space-y-2 text-stone-700 ml-4">
                <li>1. My Personal Approval Patterns</li>
                <li>2. My Triggers & Reactions</li>
                <li>3. What I Really Fear</li>
              </ul>
            </div>

            <div className="border-b-2 border-purple-100 pb-4">
              <h3 className="font-bold text-purple-800 mb-3">PART TWO — MAKE THE SHIFT</h3>
              <ul className="space-y-2 text-stone-700 ml-4">
                <li>1. The Decision I've Been Avoiding</li>
                <li>2. What I Can Control</li>
                <li>3. My New Response</li>
              </ul>
            </div>

            <div className="border-b-2 border-purple-100 pb-4">
              <h3 className="font-bold text-purple-800 mb-3">PART THREE — TAKE ACTION</h3>
              <ul className="space-y-2 text-stone-700 ml-4">
                <li>1. My Courage Plan</li>
              </ul>
            </div>

            <div className="border-b-2 border-purple-100 pb-4">
              <h3 className="font-bold text-purple-800 mb-3">MY COMMITMENT</h3>
              <ul className="space-y-2 text-stone-700 ml-4">
                <li>1. Allah Over People</li>
                <li>2. Final Reflection & Duʿā</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-purple-700 mb-2">About the Author</h3>
            </div>
          </div>
        </div>
      )
    },

    // Page 3: A Note Before You Begin
    {
      content: (
        <div className="py-8">
          <h2 className="text-3xl font-bold text-purple-900 mb-8 text-center">A Note Before You Begin</h2>
          
          <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-xl border-2 border-purple-100">
            <p className="text-stone-700 text-lg mb-6 leading-relaxed">
              Dear sister,
            </p>
            
            <p className="text-stone-700 mb-4 leading-relaxed">
              This workbook is not here to teach you what you already know.
            </p>
            
            <p className="text-stone-700 mb-4 leading-relaxed">
              It is here to help you look at your own life.
            </p>
            
            <p className="text-stone-700 mb-6 leading-relaxed">
              Take a moment to slow down. Put aside what people expect from you, what you think you should write, and simply be honest.
            </p>

            <div className="bg-white p-6 rounded-lg mb-6 border-l-4 border-purple-400">
              <p className="text-stone-700 mb-4">
                Some questions may be easy. Others may make you pause.
              </p>
              <p className="text-stone-700 mb-4">
                That's okay.
              </p>
              <p className="text-stone-700 mb-4">
                There are no perfect answers here.
              </p>
              <p className="text-stone-700 mb-4">
                Write honestly. Reflect deeply. And take the steps that Allah makes easy for you.
              </p>
              <p className="text-stone-700 mb-4">
                You do not need to change everything at once.
              </p>
              <p className="text-stone-700 font-medium">
                One honest realisation can lead to one courageous decision.
              </p>
            </div>

            <p className="text-stone-700 italic mb-6">
              May Allah guide your heart, strengthen your resolve, and make this workbook a means of genuine growth.
            </p>

            <p className="text-purple-700 font-bold text-lg">
              Let's begin.
            </p>
          </div>
        </div>
      )
    },

    // Page 4: About the Author
    {
      content: (
        <div className="py-8">
          <h2 className="text-3xl font-bold text-purple-900 mb-8 text-center">About the Author</h2>
          
          <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-xl border-2 border-purple-100">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-purple-800 mb-2">Ummu Buhaynah</h3>
              <p className="text-stone-600 italic">Bilkisu A. Musa</p>
            </div>

            <div className="space-y-4 text-stone-700 leading-relaxed">
              <p>
                Bilkisu A. Musa (Ummu Buhaynah) is a Muslimah, educator, entrepreneur, and mentor passionate about helping Muslim women grow in faith, confidence, and purposeful living.
              </p>
              
              <p>
                Through her teaching, mentoring, and women's-focused platforms, she encourages women to become more intentional about who they are, the choices they make, and the legacy they want to build.
              </p>
              
              <p>
                Her work centres around helping Muslim women navigate the realities of womanhood, marriage, motherhood, personal growth, and purposeful living while keeping Allah at the centre.
              </p>
              
              <div className="bg-white p-6 rounded-lg mt-6 border-l-4 border-purple-400">
                <p className="italic text-stone-700 mb-4">
                  The Approval Trap was written from a place of personal reflection and a desire to help women recognise the weight of seeking people's approval and learn to live with greater sincerity and courage.
                </p>
                <p className="text-stone-700">
                  This workbook is a continuation of that message — not to give you more to read, but to give you space to pause, reflect, and take action.
                </p>
              </div>

              <p className="italic text-stone-700 mt-6">
                May Allah accept this work, make it beneficial, and allow it to reach every woman who needs its message.
              </p>

              <p className="text-purple-700 font-medium text-center mt-6">
                With love,<br />
                Ummu Buhaynah
              </p>
            </div>
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
      window.scrollTo(0, 0);
    } else {
      router.push('/workbook');
    }
  };

  const handleBack = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      window.scrollTo(0, 0);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border-t-4 border-purple-600 mb-6">
          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-purple-600">Page {currentPage + 1} of {pages.length}</span>
            </div>
            <div className="w-full bg-purple-100 rounded-full h-2">
              <div 
                className="bg-purple-600 h-2 rounded-full transition-all" 
                style={{ width: `${((currentPage + 1) / pages.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Page Content */}
          <div className="min-h-[500px]">
            {pages[currentPage].content}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-10 pt-6 border-t border-purple-100">
            <button 
              onClick={handleBack} 
              disabled={currentPage === 0}
              className="px-6 py-3 border-2 border-purple-600 text-purple-600 font-medium rounded-lg disabled:opacity-50 hover:bg-purple-50 transition"
            >
              Back
            </button>
            <button 
              onClick={handleNext}
              className="px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
            >
              {currentPage === pages.length - 1 ? 'Start Workbook' : 'Next'}
            </button>
          </div>
        </div>

        {/* HE Elegance Branding */}
        <div className="text-center">
          <p className="text-purple-600 font-bold">HE Elegance</p>
          <p className="text-stone-500 text-sm">From knowing better • To living bolder</p>
        </div>
      </div>
    </main>
  );
}