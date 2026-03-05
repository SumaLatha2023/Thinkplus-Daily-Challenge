import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, ChevronLeft, ChevronRight, RefreshCw, FileText, CheckCircle, RotateCcw, Star, BarChart2 } from 'lucide-react';

export default function QuestionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // State for the question data and user's answer
  const [question, setQuestion] = useState(null);
  const [answer, setAnswer] = useState('');

  // Mock fetching question data based on ID
  useEffect(() => {
    // In reality, you'd do: fetch(`http://localhost:5000/api/questions/${id}`)
    
    // Mock Data simulating the two different types:
    if (id === '2') {
      setQuestion({
        id: 2,
        title: "Maximum Possible Value",
        difficulty: "Medium",
        exam: "CAT",
        type: "MCQ",
        text: "If $(a + b\\sqrt{n})$ is the positive square root of $(29 - 12\\sqrt{5})$, where $a$ and $b$ are integers, and $n$ is a natural number, then the maximum possible value of $(a + b + n)$ is :",
        options: ["22", "6", "18", "4"]
      });
    } else {
      setQuestion({
        id: 1,
        title: "Unsold Fruits",
        difficulty: "Easy",
        exam: "CAT",
        type: "Integer",
        text: "A fruit seller has a total of 187 fruits consisting of apples, mangoes and oranges. The number of apples and mangoes are in the ratio 5 : 2. After she sells 75 apples, 26 mangoes and half of the oranges, the ratio of number of unsold apples to number of unsold oranges becomes 3 : 2. The total number of unsold fruits is",
      });
    }
  }, [id]);

  if (!question) return <div className="text-white p-10">Loading question...</div>;

  return (
    <div className="min-h-screen bg-[#1a1d24] text-slate-300 font-sans flex flex-col">
      
      {/* Top Navbar */}
      <nav className="flex items-center justify-between px-6 py-3 bg-[#1e232b] border-b border-slate-700/50">
        <div className="flex items-center gap-6">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" /> Problems
          </button>
          <div className="flex items-center gap-2 bg-[#14171c] px-4 py-1.5 rounded-full border border-slate-700/50">
            <Clock className="w-4 h-4 text-slate-400" />
            <span className="text-sm font-mono text-white">00:00</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6 text-sm text-slate-400">
          <button className="flex items-center gap-1 hover:text-white opacity-50 cursor-not-allowed"><ChevronLeft className="w-4 h-4"/> Previous</button>
          <button className="flex items-center gap-1 hover:text-white"><RefreshCw className="w-4 h-4"/> Random</button>
          <button className="flex items-center gap-1 hover:text-white">Next <ChevronRight className="w-4 h-4"/></button>
        </div>

      </nav>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Panel: Question Context */}
        <div className="w-[55%] flex flex-col border-r border-slate-700/50 overflow-y-auto">
          {/* Sub Navigation */}
          <div className="flex gap-6 px-6 py-4 border-b border-slate-700/50 text-sm font-medium">
            <button className="flex items-center gap-2 text-blue-400 bg-blue-500/10 px-4 py-2 rounded-lg">
              <FileText className="w-4 h-4" /> Description
            </button>
            <button className="flex items-center gap-2 text-slate-400 hover:text-slate-200"><CheckCircle className="w-4 h-4" /> Solutions</button>
            <button className="flex items-center gap-2 text-slate-400 hover:text-slate-200"><RotateCcw className="w-4 h-4" /> Submissions</button>
            <button className="flex items-center gap-2 text-slate-400 hover:text-slate-200"><Star className="w-4 h-4" /> Similar</button>
            <button className="flex items-center gap-2 text-slate-400 hover:text-slate-200"><BarChart2 className="w-4 h-4" /> Analytics</button>
          </div>

          <div className="p-8 flex-1">
            {/* Title & Badges */}
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-white">{question.id}. {question.title}</h1>
              <div className="flex gap-2 text-xs font-semibold">
                <span className={`${
                        question.difficulty === 'Easy' ? 'bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full' : 
                        question.difficulty === 'Medium' ? 'bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full' : 'bg-rose-500/20 text-rose-400 px-3 py-1 rounded-full'
                      }`}
                >{question.difficulty}</span>
                <span className="bg-slate-700 text-slate-300 px-3 py-1 rounded-full">{question.exam}</span>
              </div>
            </div>

            {/* Question Text */}
            <div className="bg-[#242933] border border-slate-700/50 rounded-xl p-6 text-slate-300 leading-relaxed">
              <p>{question.text}</p>
            </div>

            {/* Accordions */}
            <div className="mt-8 border-y border-slate-700/50 py-4 cursor-pointer flex justify-between hover:bg-slate-800/30">
               <span className="flex items-center gap-2 text-sm"><FileText className="w-4 h-4 text-blue-400"/> Tags & Classification</span>
               <ChevronRight className="w-4 h-4 text-slate-500 transform rotate-90" />
            </div>
            <div className="border-b border-slate-700/50 py-4 cursor-pointer flex justify-between hover:bg-slate-800/30">
               <span className="flex items-center gap-2 text-sm text-white font-medium">Discussion (0)</span>
               <ChevronRight className="w-4 h-4 text-slate-500 transform rotate-90" />
            </div>
          </div>
        </div>

        {/* Right Panel: Solving Area */}
        <div className="w-[45%] bg-[#1a1d24] p-6 flex flex-col">
          
          {question.type === "Integer" ? (
             <div className="space-y-4">
               <input 
                 type="text" 
                 placeholder="Enter your answer..." 
                 value={answer}
                 onChange={(e) => setAnswer(e.target.value)}
                 className="w-full bg-[#242933] border border-slate-700/50 rounded-lg p-4 text-white outline-none focus:border-indigo-500 transition-colors"
               />
               <button className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors">
                 Submit
               </button>
             </div>
          ) : (
             <div className="space-y-4 flex-1">
               {question.options.map((opt, i) => (
                 <label key={i} className="flex items-center gap-4 bg-[#242933] border border-slate-700/50 p-4 rounded-lg cursor-pointer hover:border-slate-500 transition-colors">
                   <input 
                     type="radio" 
                     name="mcq_answer" 
                     value={opt}
                     onChange={(e) => setAnswer(e.target.value)}
                     className="w-4 h-4 text-indigo-500 bg-slate-800 border-slate-600 focus:ring-indigo-500"
                   />
                   <span className="text-slate-300">{opt}</span>
                 </label>
               ))}
             </div>
          )}
          
          {question.type === "MCQ" && (
            <div className="mt-auto pt-6 border-t border-slate-700/50">
               <button className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors">
                 Submit
               </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}