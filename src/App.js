import React, { useState, useEffect, useRef } from "react";

/* ==========================================
   EMBEDDED ICONS (No installation needed!)
   ========================================== */
const createIcon =
  (children) =>
  ({ size = 24, className = "", fill = "none" }) =>
    (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fill}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        {children}
      </svg>
    );

const BookOpen = createIcon(
  <>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </>
);
const Headphones = createIcon(
  <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
);
const GraduationCap = createIcon(
  <>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </>
);
const CheckCircle = createIcon(
  <>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </>
);
const XCircle = createIcon(
  <>
    <circle cx="12" cy="12" r="10" />
    <line x1="15" x2="9" y1="9" y2="15" />
    <line x1="9" x2="15" y1="9" y2="15" />
  </>
);
const Play = createIcon(<polygon points="5 3 19 12 5 21 5 3" />);
const Pause = createIcon(
  <>
    <rect width="4" height="16" x="6" y="4" />
    <rect width="4" height="16" x="14" y="4" />
  </>
);
const Award = createIcon(
  <>
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
  </>
);
const ArrowRight = createIcon(
  <>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </>
);
const RefreshCcw = createIcon(
  <>
    <path d="M21 2v6h-6" />
    <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
    <path d="M3 22v-6h6" />
    <path d="M21 12A9 9 0 0 1 6 18.7L3 16" />
  </>
);
const Star = createIcon(
  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
);
const Lightbulb = createIcon(
  <>
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.9 1.2 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </>
);
const TrendingUp = createIcon(
  <>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </>
);
const MessageSquare = createIcon(
  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
);
const ThumbsUp = createIcon(
  <>
    <path d="M7 10v12" />
    <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z" />
  </>
);
const ThumbsDown = createIcon(
  <>
    <path d="M17 14V2" />
    <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a3.13 3.13 0 0 1-3-3.88Z" />
  </>
);
const BarChart2 = createIcon(
  <>
    <line x1="18" x2="18" y1="20" y2="10" />
    <line x1="12" x2="12" y1="20" y2="4" />
    <line x1="6" x2="6" y1="20" y2="14" />
  </>
);
const Mic = createIcon(
  <>
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" x2="12" y1="19" y2="22" />
  </>
);
const Upload = createIcon(
  <>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" x2="12" y1="3" y2="15" />
  </>
);
const Share2 = createIcon(
  <>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
    <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
  </>
);
const Check = createIcon(<polyline points="20 6 9 17 4 12" />);

/* ==========================================
   MAIN APP COMPONENT
   ========================================== */
export default function App() {
  const [activeTab, setActiveTab] = useState("starting-point");
  const [copied, setCopied] = useState(false);
  const [shareWarning, setShareWarning] = useState(false);

  const handleShare = () => {
    const url = window.location.href;

    // Detect if the app is running in the private preview sandbox
    if (
      url.includes("usercontent.goog") ||
      url.includes("blob:") ||
      url.includes("csb.app")
    ) {
      // Allow sharing on standard code sandbox links if they're public, but block our internal ones
      if (url.includes("usercontent.goog") || url.includes("blob:")) {
        setShareWarning(true);
        setTimeout(() => setShareWarning(false), 5000);
        return;
      }
    }

    // We strictly use document.execCommand('copy') as navigator.clipboard
    // is blocked by the iframe's permissions policy in the preview environment.
    const textArea = document.createElement("textarea");
    textArea.value = url;

    // Prevent scrolling to bottom
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.position = "fixed";

    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
      const successful = document.execCommand("copy");
      if (successful) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } else {
        console.error("Copying text command was unsuccessful");
      }
    } catch (err) {
      console.error("Oops, unable to copy", err);
    }

    document.body.removeChild(textArea);
  };

  return (
    <div
      className="flex flex-col md:flex-row min-h-screen bg-slate-50 text-slate-800"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
      `}</style>

      {/* Sidebar Navigation */}
      <nav className="w-full md:w-64 bg-blue-950 text-white flex flex-col shadow-xl z-10">
        <div className="p-6 bg-blue-900 flex items-center space-x-3">
          <GraduationCap className="text-red-500" size={32} />
          <div>
            <h1 className="text-xl font-extrabold leading-tight tracking-wider">
              Angloeducativo
            </h1>
            <p className="text-blue-200 text-sm font-medium mt-1">
              Unit 13: Future Trends
            </p>
          </div>
        </div>

        <div className="flex flex-row md:flex-col p-4 gap-2 overflow-x-auto md:overflow-visible">
          <NavButton
            active={activeTab === "starting-point"}
            onClick={() => setActiveTab("starting-point")}
            icon={<Lightbulb size={20} />}
            text="Starting Point"
          />
          <NavButton
            active={activeTab === "words"}
            onClick={() => setActiveTab("words")}
            icon={<TrendingUp size={20} />}
            text="Working with Words"
          />
          <NavButton
            active={activeTab === "grammar"}
            onClick={() => setActiveTab("grammar")}
            icon={<BookOpen size={20} />}
            text="Language at Work"
          />
          <NavButton
            active={activeTab === "communication"}
            onClick={() => setActiveTab("communication")}
            icon={<MessageSquare size={20} />}
            text="Business Comm."
          />
          <NavButton
            active={activeTab === "practically"}
            onClick={() => setActiveTab("practically")}
            icon={<Mic size={20} />}
            text="Practically Speaking"
          />
          <NavButton
            active={activeTab === "quiz"}
            onClick={() => setActiveTab("quiz")}
            icon={<Award size={20} />}
            text="Final Quiz"
          />
        </div>

        <div className="mt-auto p-6 hidden md:block">
          <div className="bg-blue-900 rounded-xl p-4 text-sm text-blue-100 border border-blue-800 mb-4">
            <p className="font-bold text-white mb-1">Angloeducativo</p>
            <p className="font-medium">Business Result Pre-Int.</p>
            <p className="mt-2 text-xs text-blue-300">
              Interactive practice matching the book's sections.
            </p>
          </div>

          <div className="relative">
            <button
              onClick={handleShare}
              className={`w-full flex items-center justify-center space-x-2 py-3 rounded-lg font-bold transition-all ${
                copied
                  ? "bg-green-500 text-white"
                  : shareWarning
                  ? "bg-amber-500 text-white"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {copied ? (
                <Check size={18} />
              ) : shareWarning ? (
                <XCircle size={18} />
              ) : (
                <Share2 size={18} />
              )}
              <span>
                {copied
                  ? "Link Copied!"
                  : shareWarning
                  ? "Cannot share preview"
                  : "Share Practice"}
              </span>
            </button>

            {shareWarning && (
              <div className="absolute bottom-full left-0 mb-2 w-full bg-slate-800 text-white text-xs p-3 rounded-lg shadow-xl border border-slate-700 animate-fade-in z-50">
                <p className="font-bold text-amber-400 mb-1">Preview Mode</p>
                <p>
                  This is a private preview link. Please publish the app to
                  generate a shareable public link.
                </p>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto relative">
        {/* Mobile Share Button (Only shows on small screens) */}
        <div className="md:hidden absolute top-4 right-4 z-20 flex flex-col items-end">
          <button
            onClick={handleShare}
            className={`flex items-center justify-center p-2 rounded-full shadow-md transition-all ${
              copied
                ? "bg-green-500 text-white"
                : shareWarning
                ? "bg-amber-500 text-white"
                : "bg-white text-blue-950 hover:bg-slate-100 border border-slate-200"
            }`}
            aria-label="Share"
          >
            {copied ? (
              <Check size={20} />
            ) : shareWarning ? (
              <XCircle size={20} />
            ) : (
              <Share2 size={20} />
            )}
          </button>

          {shareWarning && (
            <div className="mt-2 w-48 bg-slate-800 text-white text-xs p-3 rounded-lg shadow-xl border border-slate-700 animate-fade-in right-0">
              <p className="font-bold text-amber-400 mb-1">Preview Mode</p>
              <p>Publish this app to get a shareable link.</p>
            </div>
          )}
        </div>

        <div className="max-w-4xl mx-auto mt-8 md:mt-0">
          {activeTab === "starting-point" && <StartingPointSection />}
          {activeTab === "words" && <WorkingWithWordsSection />}
          {activeTab === "grammar" && <LanguageAtWorkSection />}
          {activeTab === "communication" && <BusinessCommSection />}
          {activeTab === "practically" && <PracticallySpeakingSection />}
          {activeTab === "quiz" && <QuizSection />}
        </div>
      </main>
    </div>
  );
}

/* ==========================================
   NAVIGATION COMPONENT
   ========================================== */
function NavButton({ active, onClick, icon, text }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 whitespace-nowrap ${
        active
          ? "bg-red-600 text-white shadow-md"
          : "text-blue-200 hover:bg-blue-800 hover:text-white"
      }`}
    >
      {icon}
      <span className="font-semibold">{text}</span>
    </button>
  );
}

/* ==========================================
   STARTING POINT SECTION
   ========================================== */
function StartingPointSection() {
  const [votes, setVotes] = useState({});

  const predictions = [
    {
      id: 1,
      text: "Most people will work from home 100% of the time in the next 10 years.",
      agreeStat: 68,
    },
    {
      id: 2,
      text: "Artificial Intelligence will replace most administrative jobs.",
      agreeStat: 82,
    },
    {
      id: 3,
      text: "The retirement age will increase to 75 in most countries.",
      agreeStat: 55,
    },
    {
      id: 4,
      text: "Cash will completely disappear as a method of payment.",
      agreeStat: 90,
    },
    {
      id: 5,
      text: "Physical offices will be completely replaced by virtual reality spaces.",
      agreeStat: 42,
    },
    {
      id: 6,
      text: "Most people will have multiple 'gig' jobs instead of one permanent career.",
      agreeStat: 88,
    },
    {
      id: 7,
      text: "The global transition to 100% renewable energy for businesses will happen before 2050.",
      agreeStat: 75,
    },
  ];

  const handleVote = (id, choice) => {
    setVotes({ ...votes, [id]: choice });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-blue-950 flex items-center">
            <Lightbulb className="mr-3 text-red-600" />
            Starting Point: Future Trends
          </h2>
        </div>

        <p className="text-slate-600 mb-8 text-lg font-medium">
          Read these predictions about the future of business and work. Do you
          agree or disagree? Vote to see what other students think!
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {predictions.map((pred) => (
            <div
              key={pred.id}
              className="bg-slate-50 rounded-xl p-6 border border-slate-100 flex flex-col justify-between transition-all hover:shadow-md"
            >
              <p className="text-lg font-semibold text-slate-800 mb-6">
                "{pred.text}"
              </p>

              {!votes[pred.id] ? (
                <div className="flex space-x-4">
                  <button
                    onClick={() => handleVote(pred.id, "agree")}
                    className="flex-1 flex items-center justify-center space-x-2 bg-white border-2 border-green-200 text-green-700 hover:bg-green-50 py-2 rounded-lg font-bold transition-colors"
                  >
                    <ThumbsUp size={18} /> <span>Agree</span>
                  </button>
                  <button
                    onClick={() => handleVote(pred.id, "disagree")}
                    className="flex-1 flex items-center justify-center space-x-2 bg-white border-2 border-red-200 text-red-700 hover:bg-red-50 py-2 rounded-lg font-bold transition-colors"
                  >
                    <ThumbsDown size={18} /> <span>Disagree</span>
                  </button>
                </div>
              ) : (
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 animate-fade-in">
                  <p className="text-sm text-blue-900 font-bold mb-2">
                    You voted:{" "}
                    {votes[pred.id] === "agree" ? "Agree 👍" : "Disagree 👎"}
                  </p>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span className="font-semibold">Community Agreement</span>
                    <span className="font-bold text-red-600">
                      {pred.agreeStat}%
                    </span>
                  </div>
                  <div className="w-full bg-blue-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-red-600 h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${pred.agreeStat}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   WORKING WITH WORDS SECTION
   ========================================== */
function WorkingWithWordsSection() {
  const words = [
    { id: 1, text: "Rise / Increase", type: "term", matchId: 1 },
    { id: 2, text: "Fall / Decrease", type: "term", matchId: 2 },
    { id: 3, text: "Fluctuate", type: "term", matchId: 3 },
    { id: 4, text: "Remain stable", type: "term", matchId: 4 },
    { id: 5, text: "Forecast", type: "term", matchId: 5 },
    { id: 11, text: "Plummet / Crash", type: "term", matchId: 6 },
    { id: 12, text: "Rocket / Soar", type: "term", matchId: 7 },
    { id: 13, text: "Peak", type: "term", matchId: 8 },
  ];

  const definitions = [
    { id: 6, text: "To go up ( 📈 )", type: "def", matchId: 1 },
    { id: 7, text: "To go down ( 📉 )", type: "def", matchId: 2 },
    {
      id: 8,
      text: "To go up and down continuously ( 〰️ )",
      type: "def",
      matchId: 3,
    },
    {
      id: 9,
      text: "To stay the same / no change ( ➡️ )",
      type: "def",
      matchId: 4,
    },
    {
      id: 10,
      text: "To predict future trends ( 🔮 )",
      type: "def",
      matchId: 5,
    },
    {
      id: 14,
      text: "To fall suddenly and quickly ( 📉📉 )",
      type: "def",
      matchId: 6,
    },
    {
      id: 15,
      text: "To rise suddenly and quickly ( 🚀 )",
      type: "def",
      matchId: 7,
    },
    {
      id: 16,
      text: "To reach the highest point ( ⛰️ )",
      type: "def",
      matchId: 8,
    },
  ];

  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState([]);
  const [matched, setMatched] = useState([]);
  const [score, setScore] = useState(0);

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    const combined = [...words, ...definitions].sort(() => Math.random() - 0.5);
    setItems(combined);
    setSelected([]);
    setMatched([]);
    setScore(0);
  };

  const handleCardClick = (item) => {
    if (matched.includes(item.id) || selected.some((s) => s.id === item.id))
      return;

    const newSelected = [...selected, item];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      if (
        newSelected[0].matchId === newSelected[1].matchId &&
        newSelected[0].type !== newSelected[1].type
      ) {
        setTimeout(() => {
          setMatched([...matched, newSelected[0].id, newSelected[1].id]);
          setSelected([]);
          setScore((s) => s + 20);
        }, 500);
      } else {
        setTimeout(() => {
          setSelected([]);
        }, 800);
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-blue-950 flex items-center">
            <TrendingUp className="mr-3 text-red-600" />
            Working with Words: Trends
          </h2>
          <div className="bg-red-100 text-red-800 px-4 py-2 rounded-lg font-bold shadow-sm">
            Score: {score}
          </div>
        </div>

        <p className="text-slate-600 mb-6 font-medium">
          Connect the trend vocabulary to its correct meaning or chart movement.
          Click a word, then click its definition!
        </p>

        {matched.length === items.length && items.length > 0 ? (
          <div className="text-center py-12 bg-green-50 rounded-xl border border-green-200">
            <Star
              className="mx-auto text-yellow-500 mb-4"
              size={48}
              fill="currentColor"
            />
            <h3 className="text-2xl font-extrabold text-green-800 mb-2">
              Excellent Work!
            </h3>
            <p className="text-green-700 mb-6 font-medium">
              You've mastered the trend vocabulary for this unit.
            </p>
            <button
              onClick={resetGame}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-md"
            >
              Play Again
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {items.map((item) => {
              const isSelected = selected.some((s) => s.id === item.id);
              const isMatched = matched.includes(item.id);

              return (
                <button
                  key={item.id}
                  onClick={() => handleCardClick(item)}
                  disabled={isMatched || selected.length === 2}
                  className={`
                    p-4 rounded-xl border-2 text-sm font-bold transition-all duration-300 transform
                    ${
                      item.type === "term"
                        ? "col-span-1"
                        : "col-span-2 md:col-span-1 text-xs"
                    }
                    ${
                      isMatched
                        ? "bg-green-100 border-green-300 text-green-800 opacity-50 scale-95"
                        : isSelected
                        ? "bg-blue-50 border-blue-500 text-blue-900 scale-105 shadow-md"
                        : "bg-white border-slate-200 text-slate-700 hover:border-blue-400 hover:shadow-sm"
                    }
                  `}
                >
                  {item.text}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* ==========================================
   LANGUAGE AT WORK SECTION
   ========================================== */
function LanguageAtWorkSection() {
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const exercises = [
    {
      id: 1,
      text: "I believe that online shopping ",
      options: ["will", "going to", "might"],
      correct: "will",
      tail: " completely replace physical stores in 10 years.",
    },
    {
      id: 2,
      text: "Look at those terrible sales figures. We ",
      options: ["will", "are going to", "might"],
      correct: "are going to",
      tail: " have a very difficult quarter.",
    },
    {
      id: 3,
      text: "We haven't decided yet, but we ",
      options: ["will", "going to", "might"],
      correct: "might",
      tail: " open a new branch in Tokyo.",
    },
    {
      id: 4,
      text: "I'm sure they ",
      options: ["won't", "aren't going to", "might not"],
      correct: "won't",
      tail: " sign the contract. They rejected our previous offer.",
    },
    {
      id: 5,
      text: "Look at the dark clouds over the factory. It ",
      options: ["will", "is going to", "might"],
      correct: "is going to",
      tail: " rain before the shift ends.",
    },
    {
      id: 6,
      text: "I ",
      options: ["will", "am going to", "might"],
      correct: "will",
      tail: " definitely send you the report by 5 PM. I promise.",
    },
    {
      id: 7,
      text: "We ",
      options: ["will", "are going to", "might"],
      correct: "are going to",
      tail: " launch the new software in June. The Board just approved the final budget.",
    },
    {
      id: 8,
      text: "They ",
      options: ["will", "are going to", "might"],
      correct: "might",
      tail: " expand into South America, but they are still waiting for the market research.",
    },
  ];

  const handleSelect = (id, value) => {
    setAnswers({ ...answers, [id]: value });
    setShowResults(false);
  };

  const checkAnswers = () => setShowResults(true);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-blue-950 mb-4 flex items-center">
          <BookOpen className="mr-3 text-red-600" />
          Language at Work: Future Predictions
        </h2>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
            <h3 className="font-extrabold text-blue-900 text-lg mb-2">
              Will / Won't
            </h3>
            <p className="text-sm text-slate-700 font-medium">
              Use for predictions based on your personal{" "}
              <strong className="text-blue-950">opinion or belief</strong>.
            </p>
            <p className="text-sm italic mt-2 text-slate-600 font-semibold">
              "I think sales will increase."
            </p>
          </div>
          <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200">
            <h3 className="font-extrabold text-emerald-800 text-lg mb-2">
              Going to
            </h3>
            <p className="text-sm text-slate-700 font-medium">
              Use for predictions based on{" "}
              <strong className="text-emerald-900">present evidence</strong>{" "}
              (something you can see now).
            </p>
            <p className="text-sm italic mt-2 text-slate-600 font-semibold">
              "Look at the graph. Costs are going to rise."
            </p>
          </div>
          <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
            <h3 className="font-extrabold text-amber-800 text-lg mb-2">
              Might / Might not
            </h3>
            <p className="text-sm text-slate-700 font-medium">
              Use when you are{" "}
              <strong className="text-amber-900">not 100% sure</strong> about
              the future (a possibility).
            </p>
            <p className="text-sm italic mt-2 text-slate-600 font-semibold">
              "We might hire new staff next year."
            </p>
          </div>
        </div>

        <h3 className="text-lg font-bold mb-4 text-blue-950">
          Practice: Select the best option
        </h3>
        <div className="space-y-4">
          {exercises.map((ex) => (
            <div
              key={ex.id}
              className="flex flex-wrap items-center bg-slate-50 p-4 rounded-lg border border-slate-100 font-medium"
            >
              <span className="text-slate-700 mr-2">{ex.text}</span>
              <select
                className={`p-2 rounded-md border font-bold focus:ring-2 focus:ring-red-500 outline-none transition-colors shadow-sm
                  ${
                    showResults
                      ? answers[ex.id] === ex.correct
                        ? "bg-green-100 border-green-400 text-green-800"
                        : "bg-red-100 border-red-400 text-red-800"
                      : "bg-white border-slate-300"
                  }`}
                value={answers[ex.id] || ""}
                onChange={(e) => handleSelect(ex.id, e.target.value)}
              >
                <option value="" disabled>
                  Select...
                </option>
                {ex.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <span className="text-slate-700 ml-2">{ex.tail}</span>

              {showResults && answers[ex.id] === ex.correct && (
                <CheckCircle className="text-green-500 ml-auto" size={20} />
              )}
              {showResults && answers[ex.id] !== ex.correct && (
                <XCircle className="text-red-500 ml-auto" size={20} />
              )}
            </div>
          ))}
        </div>

        <button
          onClick={checkAnswers}
          className="mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl transition-colors flex items-center shadow-md"
        >
          Check Answers <ArrowRight className="ml-2" size={18} />
        </button>
      </div>
    </div>
  );
}

/* ==========================================
   BUSINESS COMMUNICATION SECTION
   ========================================== */
function BusinessCommSection() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [audioSrc, setAudioSrc] = useState("/br2_002_a13_3.mp3");

  const handleAudioUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAudioSrc(url);
      setAudioError(false);
      if (audioRef.current) {
        audioRef.current.load();
      }
    }
  };

  const togglePlay = () => {
    setAudioError(false);
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.error("Audio playback error:", error);
            setAudioError(true);
            setIsPlaying(false);
          });
      }
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const dur = audioRef.current.duration;
      setCurrentTime(current);
      setProgress(dur ? (current / dur) * 100 : 0);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "00:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const questions = [
    {
      id: 1,
      q: "How does Ivan ask Jean for a prediction about productivity?",
      options: [
        "'Do you expect to see an increase...?'",
        "'What do you think will happen with...?'",
        "'What's the forecast for...?'",
      ],
      correct: 0,
    },
    {
      id: 2,
      q: "When discussing cost savings, which phrase does Jean use to express hope?",
      options: [
        "'I hope so.'",
        "'Hopefully, it will save...'",
        "'...we hope the new scheme will save...'",
      ],
      correct: 2,
    },
    {
      id: 3,
      q: "How does Ivan ask for a prediction about employee motivation?",
      options: [
        "'Do you expect people to be happy?'",
        "'Do you think people will be happy...?'",
        "'Are they going to be happy?'",
      ],
      correct: 1,
    },
    {
      id: 4,
      q: "When making a prediction about how employees will feel, Jean says: 'Our employees will ________ feel more motivated...'",
      options: ["probably", "definitely", "likely"],
      correct: 1,
    },
    {
      id: 5,
      q: "At the end of the conversation, which exact word does Jean use to express hope about the teleworkers' results?",
      options: ["We hope", "Hopefully,", "I hope so."],
      correct: 1,
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-blue-950 mb-6 flex items-center">
          <MessageSquare className="mr-3 text-red-600" />
          Business Communication: Key Expressions
        </h2>

        {/* Useful Phrases Box */}
        <div className="bg-blue-50 border-l-4 border-red-600 p-5 rounded-r-xl mb-8 shadow-sm">
          <h3 className="font-bold text-blue-950 mb-3 flex items-center">
            <MessageSquare className="mr-2 text-red-600" size={18} />
            Key Expressions (Page 90)
          </h3>
          <ul className="space-y-2 text-blue-900 text-sm font-medium">
            <li>
              • <span className="font-bold">Asking for predictions:</span> "What
              do you think will happen?" / "Do you expect...?" / "What's the
              forecast for..."
            </li>
            <li>
              • <span className="font-bold">Making predictions:</span> "We
              expect (that)..." / "It will probably..." / "We are going to..."
            </li>
            <li>
              • <span className="font-bold">Expressing hope:</span> "We hope
              (that)..." / "Hopefully, ..." / "I hope so."
            </li>
          </ul>
        </div>

        {/* Audio Player */}
        <div className="bg-blue-950 rounded-xl p-6 text-white mb-8 shadow-md">
          <audio
            ref={audioRef}
            src={audioSrc}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setIsPlaying(false)}
            onError={() => setAudioError(true)}
          />
          <div className="flex items-center justify-between mb-4">
            <span className="font-bold text-blue-100 flex items-center">
              <Headphones className="mr-2 text-red-400" size={18} /> Track 13.3
              - Predictions
            </span>
            <span className="text-sm font-mono text-blue-300 font-medium">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          {audioError && (
            <div className="bg-blue-900 border border-red-500/50 p-4 rounded-lg mb-6 animate-fade-in">
              <p className="text-blue-200 text-sm mb-3 flex items-start font-medium">
                <XCircle
                  className="mr-2 flex-shrink-0 text-red-400 mt-0.5"
                  size={16}
                />
                <span>
                  <strong className="text-white">Preview Limitation:</strong>{" "}
                  This preview cannot automatically access the files you
                  attached to our chat.
                </span>
              </p>
              <p className="text-blue-300 text-xs mb-4 ml-6">
                To test the audio player right now, please select the MP3 file
                from your device:
              </p>
              <label className="ml-6 inline-flex items-center justify-center cursor-pointer bg-red-600 hover:bg-red-500 text-white py-2 px-4 rounded-lg text-sm font-bold transition-colors shadow-sm">
                <Upload size={16} className="mr-2" />
                Load Audio File
                <input
                  type="file"
                  accept="audio/mp3, audio/mpeg"
                  onChange={handleAudioUpload}
                  className="hidden"
                />
              </label>
            </div>
          )}

          <div className="flex items-center space-x-4">
            <button
              onClick={togglePlay}
              className="bg-red-600 hover:bg-red-500 text-white rounded-full p-3 transition-transform hover:scale-105 shadow-md"
            >
              {isPlaying ? (
                <Pause fill="currentColor" />
              ) : (
                <Play fill="currentColor" className="ml-1" />
              )}
            </button>
            <div
              className="flex-1 bg-blue-900 h-3 rounded-full overflow-hidden cursor-pointer shadow-inner"
              onClick={(e) => {
                if (audioRef.current && duration) {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pos = (e.clientX - rect.left) / rect.width;
                  audioRef.current.currentTime = pos * duration;
                }
              }}
            >
              <div
                className="bg-red-500 h-full rounded-full transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Comprehension Check */}
        <h3 className="text-lg font-bold mb-2 border-b border-slate-200 pb-2 text-blue-950">
          Listening & Key Expressions Check
        </h3>
        <p className="text-slate-600 mb-6 font-medium text-sm">
          Listen carefully to Track 13.3. Pay attention to the specific language
          the speakers use to discuss future trends and choose the correct
          expressions below.
        </p>
        <div className="space-y-6">
          {questions.map((q, idx) => (
            <div
              key={q.id}
              className="bg-slate-50 p-4 rounded-xl border border-slate-100"
            >
              <p className="font-semibold text-slate-800 mb-3">
                {idx + 1}. {q.q}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, optIdx) => (
                  <label
                    key={optIdx}
                    className={`flex items-center p-3 rounded-lg border cursor-pointer transition-colors font-medium
                    ${
                      answers[q.id] === optIdx
                        ? "bg-blue-50 border-blue-400"
                        : "bg-white border-slate-200 hover:bg-slate-50"
                    }
                    ${
                      submitted &&
                      answers[q.id] === optIdx &&
                      optIdx === q.correct
                        ? "bg-green-100 border-green-400"
                        : ""
                    }
                    ${
                      submitted &&
                      answers[q.id] === optIdx &&
                      optIdx !== q.correct
                        ? "bg-red-100 border-red-400"
                        : ""
                    }
                  `}
                  >
                    <input
                      type="radio"
                      name={`q${q.id}`}
                      className="mr-3 accent-red-600 w-4 h-4"
                      onChange={() => {
                        if (!submitted)
                          setAnswers({ ...answers, [q.id]: optIdx });
                      }}
                      checked={answers[q.id] === optIdx}
                      disabled={submitted}
                    />
                    <span className="text-slate-700">{opt}</span>
                    {submitted && optIdx === q.correct && (
                      <CheckCircle
                        className="text-green-500 ml-auto"
                        size={18}
                      />
                    )}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {!submitted && Object.keys(answers).length === questions.length && (
          <button
            onClick={() => setSubmitted(true)}
            className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-md"
          >
            Submit Answers
          </button>
        )}
      </div>
    </div>
  );
}

/* ==========================================
   PRACTICALLY SPEAKING SECTION
   ========================================== */
function PracticallySpeakingSection() {
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const dialogs = [
    {
      id: 1,
      speakerA: "Do you think we'll reach our sales targets this quarter?",
      speakerB: "Yes, I ",
      options: ["doubt it", "definitely think so", "probably not"],
      correct: "definitely think so",
    },
    {
      id: 2,
      speakerA: "Will the new competitor take our market share?",
      speakerB: "I ",
      options: ["hope so", "doubt it", "definitely"],
      correct: "doubt it",
    },
    {
      id: 3,
      speakerA: "Are we going to open the new office in Berlin next year?",
      speakerB: "I'm ",
      options: ["not sure", "doubt it", "definitely think so"],
      correct: "not sure",
    },
    {
      id: 4,
      speakerA: "Will interest rates go down soon?",
      speakerB: "No, ",
      options: ["probably not", "I definitely think so", "I hope so"],
      correct: "probably not",
    },
  ];

  const handleSelect = (id, value) => {
    setAnswers({ ...answers, [id]: value });
    setShowResults(false);
  };

  const checkAnswers = () => setShowResults(true);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-blue-950 mb-6 flex items-center">
          <Mic className="mr-3 text-red-600" />
          Practically Speaking: Expressing Certainty
        </h2>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="bg-green-50 p-5 rounded-xl border border-green-200">
            <h3 className="font-extrabold text-green-900 text-lg mb-3">
              Strong Certainty
            </h3>
            <ul className="space-y-2 text-sm text-green-800 font-medium">
              <li>• "I definitely think so."</li>
              <li>• "I'm absolutely sure."</li>
              <li>• "Definitely not."</li>
            </ul>
          </div>
          <div className="bg-amber-50 p-5 rounded-xl border border-amber-200">
            <h3 className="font-extrabold text-amber-900 text-lg mb-3">
              Uncertainty / Doubt
            </h3>
            <ul className="space-y-2 text-sm text-amber-800 font-medium">
              <li>• "I'm not sure."</li>
              <li>• "I doubt it."</li>
              <li>• "Probably not."</li>
              <li>• "Maybe / Perhaps."</li>
            </ul>
          </div>
        </div>

        <h3 className="text-lg font-bold mb-4 text-blue-950">
          Practice: Complete the dialogues
        </h3>
        <div className="space-y-4">
          {dialogs.map((dialog) => (
            <div
              key={dialog.id}
              className="bg-slate-50 p-5 rounded-xl border border-slate-100 font-medium"
            >
              <p className="text-slate-700 mb-2">
                <span className="font-extrabold text-blue-900 mr-2">A:</span> "
                {dialog.speakerA}"
              </p>
              <div className="flex items-center text-slate-700 flex-wrap">
                <span className="font-extrabold text-red-600 mr-2">B:</span> "
                {dialog.speakerB}
                <select
                  className={`mx-2 p-1.5 rounded-md border font-bold focus:ring-2 focus:ring-red-500 outline-none transition-colors shadow-sm
                    ${
                      showResults
                        ? answers[dialog.id] === dialog.correct
                          ? "bg-green-100 border-green-400 text-green-800"
                          : "bg-red-100 border-red-400 text-red-800"
                        : "bg-white border-slate-300"
                    }`}
                  value={answers[dialog.id] || ""}
                  onChange={(e) => handleSelect(dialog.id, e.target.value)}
                >
                  <option value="" disabled>
                    Select...
                  </option>
                  {dialog.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                ."
                {showResults && answers[dialog.id] === dialog.correct && (
                  <CheckCircle className="text-green-500 ml-auto" size={20} />
                )}
                {showResults && answers[dialog.id] !== dialog.correct && (
                  <XCircle className="text-red-500 ml-auto" size={20} />
                )}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={checkAnswers}
          className="mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl transition-colors flex items-center shadow-md"
        >
          Check Answers <ArrowRight className="ml-2" size={18} />
        </button>
      </div>
    </div>
  );
}

/* ==========================================
   QUIZ SECTION
   ========================================== */
function QuizSection() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      q: "We ________ to launch the new product next spring. The marketing campaign is already prepared.",
      options: ["will", "are going to", "might"],
      answer: 1,
    },
    {
      q: "I haven't decided about the conference yet. I ________ attend, depending on my schedule.",
      options: ["will", "am going to", "might"],
      answer: 2,
    },
    {
      q: "I'm sure that virtual reality ________ change the way we train employees in the future.",
      options: ["will", "going to", "might not"],
      answer: 0,
    },
    {
      q: "If raw material prices keep rising, our profits will definitely ________.",
      options: ["increase", "forecast", "decrease"],
      answer: 2,
    },
    {
      q: "The analysts have published their ________ for next year's economy.",
      options: ["threats", "forecasts", "opportunities"],
      answer: 1,
    },
    {
      q: "Look at the current time! The traffic is terrible. We ________ be late for the client presentation.",
      options: ["will", "are going to", "might"],
      answer: 1,
    },
    {
      q: "Sales ________ steadily for the first three months, then they dropped suddenly.",
      options: ["increased", "forecasted", "decreased"],
      answer: 0,
    },
    {
      q: "I'm not completely sure about my schedule, but I ________ travel to the New York office next week.",
      options: ["will", "am going to", "might"],
      answer: 2,
    },
    {
      q: "Which word best describes a sudden, dramatic drop in profits?",
      options: ["Fluctuate", "Plummet", "Peak"],
      answer: 1,
    },
    {
      q: "If you are giving a presentation, the phrase 'Let's look at the chart' is used for...",
      options: [
        "Making a prediction",
        "Giving a reason",
        "Referring to a visual aid",
      ],
      answer: 2,
    },
  ];

  const handleAnswer = (selectedIndex) => {
    if (selectedIndex === questions[currentQ].answer) {
      setScore(score + 10);
    }

    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  };

  const restart = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-10 text-center max-w-2xl mx-auto">
        {!showResult ? (
          <>
            <div className="flex justify-between items-center mb-8">
              <span className="text-sm font-extrabold text-blue-900 uppercase tracking-wider">
                Question {currentQ + 1} of {questions.length}
              </span>
              <span className="bg-red-100 text-red-800 text-sm font-bold px-4 py-1.5 rounded-full shadow-sm">
                Score: {score}
              </span>
            </div>

            <div className="mb-8">
              <div className="w-full bg-slate-200 h-2 rounded-full mb-6">
                <div
                  className="bg-red-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentQ / questions.length) * 100}%` }}
                ></div>
              </div>
              <h3 className="text-2xl font-bold text-blue-950 leading-relaxed">
                {questions[currentQ].q}
              </h3>
            </div>

            <div className="space-y-3">
              {questions[currentQ].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className="w-full text-left p-4 rounded-xl border-2 border-slate-100 hover:border-red-400 hover:bg-red-50 font-bold text-slate-700 transition-all transform hover:-translate-y-1 shadow-sm hover:shadow-md"
                >
                  {opt}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="py-8">
            <Award
              className={`mx-auto mb-6 ${
                score === 100 ? "text-yellow-400" : "text-red-500"
              }`}
              size={64}
            />
            <h2 className="text-3xl font-extrabold text-blue-950 mb-2">
              Quiz Complete!
            </h2>
            <p className="text-slate-600 mb-8 font-medium">
              You scored {score} out of 100 points.
            </p>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-8">
              {score >= 80 ? (
                <p className="text-green-700 font-bold text-lg">
                  Outstanding! You are ready for the business world of the
                  future.
                </p>
              ) : score >= 60 ? (
                <p className="text-amber-700 font-bold text-lg">
                  Good job! Review the grammar rules one more time to be
                  perfect.
                </p>
              ) : (
                <p className="text-red-700 font-bold text-lg">
                  Keep practicing! You'll get it next time.
                </p>
              )}
            </div>

            <button
              onClick={restart}
              className="inline-flex items-center justify-center space-x-2 bg-blue-950 hover:bg-blue-900 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-md hover:shadow-lg"
            >
              <RefreshCcw size={18} />
              <span>Try Again</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
