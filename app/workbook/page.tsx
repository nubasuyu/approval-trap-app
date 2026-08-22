"use client";
import { useState } from 'react';
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

// 1. Define the types so TypeScript knows exactly what to expect
interface Question {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'checkbox' | 'radio';
  options?: string[];
  placeholder?: string;
}

interface Step {
  title: string;
  introText?: string;
  outroText?: string;
  helperText?: string;
  visualAid?: {
    leftTitle: string;
    leftItems: string[];
    rightTitle: string;
    rightItems: string[];
  };
  questions: Question[];
}

export default function WorkbookPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // 2. Apply the Step[] type to the array
  const steps: Step[] = [
    {
      title: "Part 1: My Personal Approval Patterns",
      introText: "Before you can change a pattern, you need to notice it. Think about your everyday life — not the version of yourself you wish you were, but the version you are right now. Complete the sentences honestly.",
      outroText: "You don't need to solve everything you have written. For now, simply notice the pattern. Awareness comes before change.",
      questions: [
        { id: "care_most_about", label: "I notice that I care most about people's opinions when...", type: "textarea" },
        { id: "people_who_affect", label: "The people whose opinions affect me most are...", type: "textarea" },
        { id: "seek_approval_when", label: "I am most likely to seek approval when I am...", type: "checkbox", options: ["Making an important decision", "Trying something new", "Saying no", "Setting a boundary", "Sharing my opinion", "Making a personal or family choice", "Starting something I care about", "Other"] },
        { id: "situation_seeking", label: "One situation where I often find myself seeking approval is:", type: "textarea" },
        { id: "if_stopped_worrying", label: "If I stopped worrying about being approved of, one thing I would do differently is:", type: "textarea" }
      ]
    },
    {
      title: "Part 1: My Triggers & Reactions",
      introText: "Think of a recent situation where someone's opinion affected you.",
      questions: [
        { id: "trigger_what_happened", label: "1. What Happened? (What did the person say or do?)", type: "textarea" },
        { id: "trigger_immediate_thought", label: "2. What was my immediate thought?", type: "textarea" },
        { id: "trigger_what_felt", label: "3. What did I feel?", type: "checkbox", options: ["Hurt", "Embarrassed", "Discouraged", "Angry", "Guilty", "Anxious", "Confused", "Others..."] },
        { id: "trigger_what_did", label: "4. What did I do next?", type: "textarea" },
        { id: "trigger_wish_done", label: "5. Looking back, what do I wish I had done differently?", type: "textarea" }
      ]
    },
    {
      title: "Part 1: What I Really Fear",
      introText: "Sometimes, what looks like a fear of people's opinions is actually a fear of what might happen if they disapprove of us. Take a moment and complete these honestly.",
      questions: [
        { id: "fear_reaction", label: "The reaction I fear most is...", type: "textarea" },
        { id: "fear_meaning", label: "What am I afraid their opinion will mean about me?", type: "textarea" },
        { id: "fear_basis", label: "Is this fear based on something that has actually happened, or something I am imagining might happen?", type: "radio", options: ["Something I fear might happen", "Something that has happened", "A mixture of both"] },
        { id: "fear_reminder", label: "Reminder to myself: People may misunderstand me. People may disagree with me. But their opinion does not determine my worth or my relationship with Allah.", type: "textarea", placeholder: "Write your personal reflection on this reminder..." }
      ]
    },
    {
      title: "Part 2: The Decision I've Been Avoiding",
      introText: "Sometimes the hardest part isn't knowing what we want. It's being willing to choose it. Think about one decision you've been postponing because you're worried about how others may react.",
      questions: [
        { id: "decision_avoiding", label: "The decision I've been avoiding is:", type: "textarea" },
        { id: "decision_cost", label: "If I continue avoiding this decision for another year, what might it cost me?", type: "textarea" },
        { id: "decision_possible", label: "If I choose to move forward, what could become possible?", type: "textarea" }
      ]
    },
    {
      title: "Part 2: What I Can Control",
      introText: "One reason people's opinions can feel so overwhelming is that we sometimes spend too much energy trying to control how others think, feel, or respond. But not everything is yours to carry.",
      visualAid: {
        leftTitle: "I CAN CONTROL:",
        leftItems: ["My intentions", "My choices", "My effort", "How I speak to others", "How I respond to criticism", "Whether I seek beneficial advice", "Whether I act with wisdom", "Whether I keep trying", "My relationship with Allah"],
        rightTitle: "I CANNOT CONTROL:",
        rightItems: ["What people think", "What people say", "Whether everyone understands me", "How people choose to react", "Whether everyone approves of my choices"]
      },
      questions: [
        { id: "control_outside", label: "Something I have been trying to control that is actually outside my control:", type: "textarea" },
        { id: "control_inside", label: "Something within my control that I need to focus on instead:", type: "textarea" },
        { id: "control_reminder", label: "A reminder for myself: I am responsible for my intention, my choices and my effort. I leave people's opinions and reactions to them.", type: "textarea" }
      ]
    },
    {
      title: "Part 2: My New Response",
      introText: "We cannot always control what people say to us. But we can choose what we do with it. Think of a situation where you usually react from fear, guilt, embarrassment, or the need to be accepted.",
      helperText: "I don't have to react immediately. I can pause. I can think. I can seek wise advice. I can choose what is right. And I can let go of the need to control how others receive my decision.",
      questions: [
        { id: "response_situation", label: "The situation:", type: "textarea" },
        { id: "response_usual", label: "My usual reaction:", type: "textarea" },
        { id: "response_afraid", label: "What am I usually afraid will happen?", type: "textarea" },
        { id: "response_how_like", label: "How would I like to respond instead?", type: "textarea" },
        { id: "response_wise", label: "What would a wise and sincere response look like?", type: "textarea" },
        { id: "response_remind", label: "What will I remind myself before I respond?", type: "textarea" },
        { id: "response_new_reminder", label: "My new reminder:", type: "textarea" }
      ]
    },
    {
      title: "Part 3: My Courage Plan",
      introText: "You don't need to change your whole life today. You only need to decide what one courageous step looks like for you.",
      questions: [
        { id: "courage_area", label: "The area I want to take action in:", type: "textarea" },
        { id: "courage_fear", label: "What can I do when that fear shows up?", type: "textarea" },
        { id: "courage_statement", label: "My Courage Statement. Complete this: I may feel afraid, but I choose to... because...", type: "textarea" },
        { id: "courage_remind", label: "Before I begin, I will remind myself: Allah knows my intention. Allah sees my effort. I will do my part and leave the outcome to Him.", type: "textarea" }
      ],
      outroText: "One step. Then another."
    },
    {
      title: "Part 3: When Someone Disapproves",
      introText: "Someone may disagree with you. Someone may misunderstand your decision. Someone may even criticise you. You cannot control that. But you can prepare yourself for how you will respond.",
      questions: [
        { id: "disapprove_situation", label: "A situation I am worried someone may disapprove of:", type: "textarea" },
        { id: "disapprove_learn", label: "Before I respond, I will ask myself: Is there something beneficial I need to learn from this?", type: "radio", options: ["Yes", "No", "I'm not sure"] },
        { id: "disapprove_expect", label: "What am I expecting them to say?", type: "textarea" },
        { id: "disapprove_instead", label: "Instead of reacting immediately, I will:", type: "checkbox", options: ["Pause", "Make du'a", "Seek wise advice", "Respond calmly", "Take time before responding", "Let the matter go"] },
        { id: "disapprove_personal_reminder", label: "My personal reminder:", type: "textarea" },
        { id: "disapprove_dont", label: "When someone disapproves of me, I do not have to:", type: "checkbox", options: ["Argue", "Over-explain", "Prove myself", "Change my decision immediately", "Carry their words all day"] },
        { id: "disapprove_can", label: "Instead, I can:", type: "checkbox", options: ["Listen", "Discern", "Respond with wisdom", "Make my decision", "Leave the outcome to Allah"] },
        { id: "disapprove_new_response", label: "My new response will be:", type: "textarea" }
      ],
      helperText: "If I need to respond, I can say: “I understand your concern. I'll think about it.” or “Jazākallāhu khayran for sharing your perspective.” or simply: “I appreciate your concern, but I have decided to...”"
    },
    {
      title: "My Allah Over People Commitment",
      introText: "I cannot control what everyone thinks of me. I cannot make everyone understand me. And I cannot please everyone. But I can choose what guides my heart.",
      questions: [
        { id: "commitment_check", label: "My Commitments:", type: "checkbox", options: ["Be sincere in my intentions.", "Seek Allah's pleasure before people's approval.", "Listen to beneficial advice without allowing fear to control me.", "Accept that some people may disagree with me.", "Stop measuring my worth by people's opinions.", "Take courageous steps even when I feel afraid.", "Trust Allah with what I cannot control."] },
        { id: "commitment_choose", label: "So today, I choose to:", type: "textarea" },
        { id: "commitment_different", label: "One thing I will do differently from today is:", type: "textarea" },
        { id: "commitment_remember", label: "I want to remember: I don't need everyone to approve of me. I need to know that I am seeking what pleases Allah.", type: "textarea" },
        { id: "commitment_name", label: "Name:", type: "text" },
        { id: "commitment_date", label: "Date:", type: "text" },
        { id: "commitment_action", label: "The action I am committed to taking is:", type: "textarea" }
      ]
    },
    {
      title: "Final Reflection",
      introText: "Before you close this workbook, take a moment to look back.",
      questions: [
        { id: "final_discovered", label: "The biggest thing I discovered about myself is:", type: "textarea" },
        { id: "final_pattern", label: "The pattern I want to change is:", type: "textarea" },
        { id: "final_fear_remind", label: "When fear returns, I will remind myself:", type: "textarea" },
        { id: "final_one_word", label: "One word I want to carry with me from this journey:", type: "text" }
      ]
    }
  ];

  const updateAnswer = (id: string, value: any) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    } else {
      finishWorkbook();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };

  const finishWorkbook = async () => {
    setLoading(true);
    const participantId = localStorage.getItem('participantId');
    const fullName = localStorage.getItem('fullName');
    const contact = localStorage.getItem('contact');
    
    try {
      await addDoc(collection(db, 'submissions'), {
        participantId: participantId,
        fullName: fullName,
        contact: contact,
        answers: answers,
        completedAt: new Date()
      });
      
      if (participantId) {
        await updateDoc(doc(db, 'participants', participantId), {
          completedWorkbook: true,
          completedAt: new Date()
        });
      }
      
      router.push('/report');
    } catch (error) {
      console.error("Error saving:", error);
      alert("Error saving. Please try again.");
      setLoading(false);
    }
  };

  const currentStepData = steps[currentStep];
  const currentQuestions = currentStepData.questions;

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border-t-4 border-purple-600 mb-6">
          {/* Header & Progress */}
          <div className="text-center mb-8">
            <h2 className="text-purple-600 font-bold text-lg mb-1">HE Elegance</h2>
            <h1 className="text-2xl font-bold text-purple-900">The Approval Trap Workbook</h1>
          </div>
          
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-purple-600">Step {currentStep + 1} of {steps.length}</span>
              <span className="text-sm font-medium text-purple-600">{Math.round(((currentStep + 1) / steps.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-purple-100 rounded-full h-3">
              <div className="bg-purple-600 h-3 rounded-full transition-all" style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}></div>
            </div>
          </div>

          {/* Step Title */}
          <h2 className="text-2xl font-bold text-purple-900 mb-6 text-center border-b-2 border-purple-100 pb-4">
            {currentStepData.title}
          </h2>

          {/* Intro Text */}
          {currentStepData.introText && (
            <div className="mb-8 p-5 bg-purple-50 border-l-4 border-purple-400 rounded-r-lg">
              <p className="text-stone-700 italic leading-relaxed">{currentStepData.introText}</p>
            </div>
          )}

          {/* Visual Aid (For "What I Can Control" page) */}
          {currentStepData.visualAid && (
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="bg-green-50 p-5 rounded-lg border border-green-200">
                <h4 className="font-bold text-green-800 mb-3">{currentStepData.visualAid.leftTitle}</h4>
                <ul className="space-y-2">
                  {currentStepData.visualAid.leftItems.map((item, i) => (
                    <li key={i} className="flex items-start text-stone-700 text-sm">
                      <span className="text-green-600 mr-2">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-50 p-5 rounded-lg border border-red-200">
                <h4 className="font-bold text-red-800 mb-3">{currentStepData.visualAid.rightTitle}</h4>
                <ul className="space-y-2">
                  {currentStepData.visualAid.rightItems.map((item, i) => (
                    <li key={i} className="flex items-start text-stone-700 text-sm">
                      <span className="text-red-600 mr-2">✗</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Questions */}
          <div className="space-y-8">
            {currentQuestions.map((q) => (
              <div key={q.id} className="space-y-3">
                <label className="block text-stone-800 font-semibold text-lg">{q.label}</label>
                
                {q.type === 'text' && (
                  <input 
                    type="text" 
                    placeholder={q.placeholder || ""}
                    className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                    value={answers[q.id] || ''}
                    onChange={(e) => updateAnswer(q.id, e.target.value)}
                  />
                )}
                
                {q.type === 'textarea' && (
                  <textarea 
                    placeholder={q.placeholder || ""}
                    className="w-full p-3 border border-stone-300 rounded-lg h-32 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                    value={answers[q.id] || ''}
                    onChange={(e) => updateAnswer(q.id, e.target.value)}
                  />
                )}

                {q.type === 'checkbox' && (
                  <div className="space-y-3">
                    {q.options?.map(opt => (
                      <label key={opt} className="flex items-center space-x-3 cursor-pointer p-3 border border-stone-200 rounded-lg hover:bg-purple-50 transition">
                        <input 
                          type="checkbox" 
                          className="form-checkbox h-5 w-5 text-purple-600 rounded"
                          checked={(answers[q.id] || []).includes(opt)}
                          onChange={(e) => {
                            const current = answers[q.id] || [];
                            updateAnswer(q.id, e.target.checked ? [...current, opt] : current.filter((i: string) => i !== opt));
                          }}
                        />
                        <span className="text-stone-700">{opt}</span>
                      </label>
                    ))}
                  </div>
                )}

                {q.type === 'radio' && (
                  <div className="space-y-3">
                    {q.options?.map(opt => (
                      <label key={opt} className="flex items-center space-x-3 cursor-pointer p-3 border border-stone-200 rounded-lg hover:bg-purple-50 transition">
                        <input 
                          type="radio" 
                          name={q.id}
                          className="form-radio h-5 w-5 text-purple-600"
                          checked={answers[q.id] === opt}
                          onChange={() => updateAnswer(q.id, opt)}
                        />
                        <span className="text-stone-700">{opt}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Helper Text (Bottom) */}
          {currentStepData.helperText && (
            <div className="mt-8 p-5 bg-amber-50 border-l-4 border-amber-400 rounded-r-lg">
              <p className="text-stone-700 italic leading-relaxed">{currentStepData.helperText}</p>
            </div>
          )}

          {/* Outro Text */}
          {currentStepData.outroText && (
            <div className="mt-8 p-5 bg-stone-50 border-l-4 border-stone-400 rounded-r-lg">
              <p className="text-stone-700 italic leading-relaxed">{currentStepData.outroText}</p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-12 pt-6 border-t border-purple-100">
            <button 
              onClick={handleBack} 
              disabled={currentStep === 0}
              className="px-6 py-3 border-2 border-purple-600 text-purple-600 font-medium rounded-lg disabled:opacity-50 hover:bg-purple-50 transition"
            >
              Back
            </button>
            <button 
              onClick={handleNext}
              disabled={loading}
              className="px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50 transition shadow-md"
            >
              {loading ? 'Saving...' : currentStep === steps.length - 1 ? 'Finish & Get Report' : 'Next'}
            </button>
          </div>
        </div>

        {/* Footer Branding */}
        <div className="text-center pb-8">
          <p className="text-purple-600 font-bold">HE Elegance</p>
          <p className="text-stone-500 text-sm">From knowing better • To living bolder</p>
        </div>
      </div>
    </main>
  );
}