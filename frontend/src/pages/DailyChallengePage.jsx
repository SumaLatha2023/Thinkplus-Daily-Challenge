import React, { useEffect, useState, useMemo } from 'react';
import { Search, Bell, User, Calendar as CalIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const examData = {
  CAT: ['Quant', 'VARC', 'DILR'],
  IPMAT: ['Quant (SA)', 'Quant (MCQ)', 'Verbal'],
  CLAT: ['English', 'Current Affairs', 'Legal Reasoning', 'Logical Reasoning', 'Quants']
};

export default function DailyChallengePage() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [exam, setExam] = useState('All');
  const [section, setSection] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
    
  // State for Pick One
  const [pickedQuestionId, setPickedQuestionId] = useState(null);

  // --- Dynamic Calendar Logic ---
  const today = new Date();
  const currentMonthName = today.toLocaleString('default', { month: 'long', year: 'numeric' });
  
  const generateCalendarDays = () => {
    const year = today.getFullYear();
    const month = today.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay(); 
    const shift = (firstDay + 6) % 7; // Adjust so Monday is the first column
    
    const blanks = Array.from({ length: shift }, () => null);
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    return [...blanks, ...days];
  };
  const calendarDays = generateCalendarDays();
  
  // Mock active days where the user made submissions
  const activeSubmissionDays = [1, 2, 3, today.getDate()];

  // Fetch questions from your existing API
  useEffect(() => {
    fetch("http://localhost:5000/api/daily-challenge/practice")
      .then((res) => res.json())
      .then((data) => {
        // Assuming your API returns an object with a 'questions' array
        setQuestions(data.questions || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch questions:", err);
        setLoading(false);
      });
  }, []);

  // Filter Logic
  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      // Assuming your API returns 'exam' and 'section' fields. If not, these will just pass through.
      const matchExam = exam === 'All' || q.exam === exam;
      const matchSection = section === 'All' || q.section === section;
      const matchDifficulty = difficulty === 'All' || q.difficulty === difficulty;
      const title = q.question || q.title || '';
      const matchSearch = title.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchExam && matchSection && matchDifficulty && matchSearch;
    });
  }, [questions, exam, section, difficulty, searchQuery]);

  // Handlers
  const handleExamChange = (e) => {
    setExam(e.target.value);
    setSection('All'); // Reset section when exam changes
  };

  const handlePickOne = () => {
    if (filteredQuestions.length === 0) {
      alert("No questions match your current filters!");
      return;
    }
    const randomIndex = Math.floor(Math.random() * filteredQuestions.length);
    const selectedQuestion = filteredQuestions[randomIndex];
    setPickedQuestionId(selectedQuestion.id);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 font-sans">
      {/* Top Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-8">
          <div className="text-2xl font-bold text-white tracking-wide">Thinkplus</div>
        </div>
        <div className="flex items-center gap-4">
          <Bell className="w-5 h-5 cursor-pointer hover:text-white" />
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
            <User className="w-5 h-5"/>
          </div> 
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Section */}
        <div className="lg:col-span-3 space-y-8">
          
          {/* Header */}
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Practice Questions</h1>
              <p className="text-slate-400">Master your skills with our curated collection of practice problems</p>
            </div>
            <div className="flex gap-6 text-center">
              <div>
                <div className="text-xs text-slate-400">Current Streak</div>
                <div className="text-xl font-bold text-blue-400">1</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Highest Streak</div>
                <div className="text-xl font-bold text-emerald-400">8</div>
              </div>
            </div>
          </div>

          {/* Exam Categories */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-white">Choose an exam to continue</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-slate-800 rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:bg-teal-900/60 border border-transparent hover:border-teal-500/30 transition-all">
                <div className="w-16 h-16 bg-teal-500 rounded-lg"></div>
                <span className="font-bold text-white">CAT</span>
              </div>
              <div className="bg-slate-800 rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:bg-slate-700 border border-transparent hover:border-slate-600 transition-all">
                <div className="w-16 h-16 bg-white rounded-lg"></div>
                <span className="font-bold text-white">IPMAT</span>
              </div>
              <div className="bg-slate-800 rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:bg-cyan-900/60 border border-transparent hover:border-cyan-500/30 transition-all">
                 <div className="w-16 h-16 bg-cyan-400 rounded-lg"></div>
                 <span className="font-bold text-white">CLAT</span>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 items-center bg-slate-800/50 p-2 rounded-lg">
            <select 
              value={exam} 
              onChange={handleExamChange}
              className="bg-slate-800 border border-slate-700 text-white text-sm rounded-lg px-3 py-2 outline-none w-32"
            >
              <option value="All">All Exams</option>
              <option value="CAT">CAT</option>
              <option value="IPMAT">IPMAT</option>
              <option value="CLAT">CLAT</option>
            </select>
            
            <select 
              value={section} 
              onChange={(e) => setSection(e.target.value)}
              disabled={exam === 'All'}
              className="bg-slate-800 border border-slate-700 text-white text-sm rounded-lg px-3 py-2 outline-none w-32 disabled:opacity-50"
            >
              <option value="All">All Sections</option>
              {exam !== 'All' && examData[exam]?.map((sec) => (
                <option key={sec} value={sec}>{sec}</option>
              ))}
            </select>

            <select 
              value={difficulty} 
              onChange={(e) => setDifficulty(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-white text-sm rounded-lg px-3 py-2 outline-none w-32"
            >
              <option value="All">Difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            
            <div className="flex-1 relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 text-white text-sm rounded-lg pl-9 pr-3 py-2 outline-none focus:border-cyan-400" 
              />
            </div>
            
            <button 
              onClick={handlePickOne}
              className="bg-teal-400 text-teal-950 font-bold px-6 py-2 rounded-lg hover:bg-teal-300 transition-colors"
            >
              Pick One
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-sm text-slate-400 border-b border-slate-800">
                  <th className="py-3 px-2 font-medium">Number</th>
                  <th className="py-3 px-2 font-medium">Title</th>
                  <th className="py-3 px-2 font-medium">Difficulty</th>
                  <th className="py-3 px-2 font-medium">Type</th>
                  <th className="py-3 px-2 font-medium">Status</th>
                  <th className="py-3 px-2 font-medium">Accuracy</th>
                  <th className="py-3 px-2 font-medium">Time Spent</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {loading ? (
                  <tr>
                    <td colSpan="7" className="text-center py-8 text-slate-500">Loading questions...</td>
                  </tr>
                ) : filteredQuestions.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-8 text-slate-500">No questions found.</td>
                  </tr>
                ) : (
                  filteredQuestions.map((q, index) => (
                    <tr 
                      key={q.id || index} 
                      className={`border-b border-slate-800/50 transition-colors cursor-pointer ${
                        pickedQuestionId === q.id ? 'bg-teal-900/40 border-l-4 border-l-teal-400' : 'hover:bg-slate-800/30'
                      }`}
                    >
                      <td className="py-4 px-2">{q.id || index + 1}</td>
                      <td className="py-4 px-2 text-blue-400 font-semibold cursor-pointer hover:underline"
    onClick={() => navigate(`/question/${q.id}`)}>{q.question || q.title || 'Untitled'}</td>
                      <td className={`py-4 px-2 ${
                        q.difficulty === 'Easy' ? 'text-emerald-400' : 
                        q.difficulty === 'Medium' ? 'text-amber-500' : 'text-rose-500'
                      }`}>
                        {q.difficulty || 'Medium'}
                      </td>
                      <td className="py-4 px-2">{q.type || 'MCQ'}</td>
                      <td className="py-4 px-2 text-slate-500">{q.status || 'Unsolved'}</td>
                      <td className="py-4 px-2">{q.accuracy || '--%'}</td>
                      <td className="py-4 px-2">{q.timeSpent || '--s'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Progress Widget */}
          <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-6">
               <span className="w-4 h-4 rounded-sm bg-blue-500 inline-block"></span> Your Progress
            </h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <div className="text-3xl font-bold text-blue-400">0</div>
                <div className="text-xs text-slate-400 mt-1">Solved</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400">0.0%</div>
                <div className="text-xs text-slate-400 mt-1">Accuracy</div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Total Time</span><span className="font-medium text-white">0.0 mins</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Avg. Time per Question</span><span className="font-medium text-white">0.0 sec</span></div>
            </div>
          </div>

          {/* Dynamic Activity Calendar */}
          <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
             <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
               <CalIcon className="w-5 h-5 text-blue-400"/> Activity Calendar
             </h2>
             <div className="text-center text-sm font-bold text-blue-400 mb-4 flex justify-between px-4">
                <span>&lt;</span> {currentMonthName} <span>&gt;</span>
             </div>
             
             <div className="grid grid-cols-7 gap-2 text-center text-xs text-slate-400">
                <div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div><div>S</div>
                {calendarDays.map((day, idx) => (
                  <div 
                    key={idx} 
                    className={`py-1 rounded-full w-7 h-7 flex items-center justify-center mx-auto
                      ${!day ? '' : ''}
                      ${day && activeSubmissionDays.includes(day) ? 'bg-teal-500/20 text-teal-400 font-bold border border-teal-500/50' : ''}
                      ${day === today.getDate() && !activeSubmissionDays.includes(day) ? 'border border-blue-500 text-blue-400' : ''}
                    `}
                  >
                    {day || ''}
                  </div>
                ))}
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}