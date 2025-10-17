import React, { useState } from 'react';
import { Calendar, TrendingUp, BookOpen, HelpCircle, ChevronLeft } from 'lucide-react';

const EmotionTracker = () => {
  const [view, setView] = useState('check-in');
  const [selectedCore, setSelectedCore] = useState(null);
  const [selectedLevel2, setSelectedLevel2] = useState(null);
  const [selectedLevel3, setSelectedLevel3] = useState(null);
  const [difficulty, setDifficulty] = useState(null);
  const [context, setContext] = useState('');
  const [guidedStep, setGuidedStep] = useState(0);
  const [guidedAnswers, setGuidedAnswers] = useState({});
  const [currentMonth] = useState(9);
  const [currentYear] = useState(2025);

  const emotionWheel = {
    angry: {
      color: 'bg-purple-100 border-purple-400',
      textColor: 'text-purple-700',
      level2: {
        'Let down': ['Betrayed', 'Resentful'],
        'Humiliated': ['Ridiculed', 'Disrespected'],
        'Bitter': ['Violated', 'Indignant'],
        'Mad': ['Furious', 'Jealous'],
        'Aggressive': ['Provoked', 'Hostile'],
        'Frustrated': ['Infuriated', 'Annoyed'],
        'Distant': ['Withdrawn', 'Numb'],
        'Critical': ['Skeptical', 'Dismissive']
      }
    },
    fearful: {
      color: 'bg-teal-100 border-teal-400',
      textColor: 'text-teal-700',
      level2: {
        'Scared': ['Helpless', 'Frightened'],
        'Anxious': ['Overwhelmed', 'Worried'],
        'Insecure': ['Inadequate', 'Inferior'],
        'Weak': ['Worthless', 'Insignificant'],
        'Rejected': ['Excluded', 'Persecuted'],
        'Threatened': ['Nervous', 'Exposed']
      }
    },
    disgusted: {
      color: 'bg-green-100 border-green-400',
      textColor: 'text-green-700',
      level2: {
        'Disapproving': ['Judgmental', 'Embarrassed'],
        'Disappointed': ['Appalled', 'Revolted'],
        'Awful': ['Nauseated', 'Detestable'],
        'Repelled': ['Horrified', 'Hesitant']
      }
    },
    sad: {
      color: 'bg-pink-100 border-pink-400',
      textColor: 'text-pink-700',
      level2: {
        'Hurt': ['Embarrassed', 'Disappointed'],
        'Vulnerable': ['Victimized', 'Fragile'],
        'Despair': ['Grief', 'Powerless'],
        'Guilty': ['Ashamed', 'Remorseful'],
        'Depressed': ['Empty', 'Inferior'],
        'Lonely': ['Isolated', 'Abandoned'],
        'Bored': ['Indifferent', 'Apathetic']
      }
    },
    happy: {
      color: 'bg-orange-100 border-orange-400',
      textColor: 'text-orange-700',
      level2: {
        'Playful': ['Aroused', 'Cheeky'],
        'Content': ['Free', 'Joyful'],
        'Interested': ['Curious', 'Inquisitive'],
        'Proud': ['Successful', 'Confident'],
        'Accepted': ['Respected', 'Valued'],
        'Powerful': ['Courageous', 'Creative'],
        'Peaceful': ['Loving', 'Thankful'],
        'Trusting': ['Sensitive', 'Intimate'],
        'Optimistic': ['Hopeful', 'Inspired']
      }
    },
    surprised: {
      color: 'bg-yellow-100 border-yellow-400',
      textColor: 'text-yellow-700',
      level2: {
        'Excited': ['Energetic', 'Eager'],
        'Amazed': ['Awe', 'Astonished'],
        'Confused': ['Disillusioned', 'Perplexed'],
        'Startled': ['Shocked', 'Dismayed']
      }
    },
    bad: {
      color: 'bg-gray-100 border-gray-400',
      textColor: 'text-gray-700',
      level2: {
        'Tired': ['Sleepy', 'Unfocused'],
        'Stressed': ['Overwhelmed', 'Out of control'],
        'Busy': ['Pressured', 'Rushed'],
        'Bored': ['Apathetic', 'Indifferent']
      }
    }
  };

  const wisdomQuotes = [
    "Emotions are information, not instructions",
    "You can feel angry and still choose how to respond",
    "Noticing this feeling is the first step to understanding yourself",
    "All feelings are valid, even the uncomfortable ones",
    "Awareness is power - you're doing the work"
  ];

  const sampleHistory = {
    2025: {
      9: [
        { day: 1, emotion: 'Joyful', core: 'happy', difficulty: 'easy' },
        { day: 2, emotion: 'Worried', core: 'fearful', difficulty: 'uncertain' },
        { day: 3, emotion: 'Confident', core: 'happy', difficulty: 'easy' },
        { day: 5, emotion: 'Annoyed', core: 'angry', difficulty: 'difficult' },
        { day: 6, emotion: 'Thankful', core: 'happy', difficulty: 'easy' },
        { day: 8, emotion: 'Overwhelmed', core: 'fearful', difficulty: 'easy' },
        { day: 10, emotion: 'Eager', core: 'surprised', difficulty: 'easy' },
        { day: 15, emotion: 'Free', core: 'happy', difficulty: 'easy' }
      ]
    }
  };

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay();
  };

  const getEmotionForDay = (day) => {
    const monthData = sampleHistory[currentYear]?.[currentMonth];
    return monthData?.find(entry => entry.day === day);
  };

  const renderCheckIn = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 p-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-full mb-4 shadow-lg">
            <svg viewBox="0 0 24 24" fill="none" className="w-12 h-12">
              <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
              <path d="M12 2 L12 6 M12 18 L12 22 M2 12 L6 12 M18 12 L22 12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12 7 L12 12 L15 15" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="12" r="2" fill="white"/>
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Inner Compass</h1>
          <p className="text-slate-600">Navigate your emotions</p>
        </div>
        
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-2 text-center">How are you feeling?</h2>
          <p className="text-slate-600 mb-8 text-center">Take a moment to check in with yourself</p>
          
          <div className="space-y-4">
            <button
              onClick={() => setView('wheel')}
              className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 text-white py-4 rounded-xl font-semibold hover:from-teal-600 hover:to-cyan-700 transition-all shadow-lg"
            >
              I know how I'm feeling
            </button>
            
            <button
              onClick={() => setView('guided')}
              className="w-full bg-white border-2 border-teal-300 text-teal-700 py-4 rounded-xl font-semibold hover:bg-teal-50 transition-all flex items-center justify-center gap-2"
            >
              <HelpCircle size={20} />
              Help me figure it out
            </button>
          </div>

          <button
            onClick={() => setView('history')}
            className="w-full mt-6 text-slate-600 py-3 rounded-xl font-medium hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
          >
            <Calendar size={18} />
            View my history
          </button>
        </div>
      </div>
    </div>
  );

  const renderWheel = () => (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 p-6">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => {
            if (selectedLevel2) {
              setSelectedLevel2(null);
              setSelectedLevel3(null);
            } else if (selectedCore) {
              setSelectedCore(null);
            } else {
              setView('check-in');
            }
          }}
          className="mb-6 text-slate-600 hover:text-slate-800 flex items-center gap-2"
        >
          <ChevronLeft size={20} />
          Back
        </button>

        {!selectedCore && (
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2 text-center">
              How are you feeling?
            </h2>
            <p className="text-slate-600 mb-6 text-center text-sm">
              Choose a core emotion
            </p>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(emotionWheel).map(([key, data]) => (
                <button
                  key={key}
                  onClick={() => setSelectedCore(key)}
                  className={`${data.color} border-2 p-6 rounded-2xl hover:scale-105 transition-transform shadow-lg`}
                >
                  <span className={`text-xl font-bold ${data.textColor} capitalize`}>
                    {key}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {selectedCore && !selectedLevel2 && (
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2 text-center capitalize">
              {selectedCore}
            </h2>
            <p className="text-slate-600 mb-6 text-center text-sm">
              Get more specific
            </p>
            <div className="grid grid-cols-2 gap-3">
              {Object.keys(emotionWheel[selectedCore].level2).map((emotion) => (
                <button
                  key={emotion}
                  onClick={() => {
                    setSelectedLevel2(emotion);
                    setView('level3');
                  }}
                  className={`${emotionWheel[selectedCore].color} border-2 p-4 rounded-xl hover:scale-105 transition-transform`}
                >
                  <span className={`font-semibold ${emotionWheel[selectedCore].textColor}`}>
                    {emotion}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderLevel3 = () => {
    const level3Options = emotionWheel[selectedCore].level2[selectedLevel2];
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 p-6">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => {
              setSelectedLevel2(null);
              setView('wheel');
            }}
            className="mb-6 text-slate-600 hover:text-slate-800 flex items-center gap-2"
          >
            <ChevronLeft size={20} />
            Back
          </button>

          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2 text-center">
              {selectedLevel2}
            </h2>
            <p className="text-slate-600 mb-6 text-center text-sm">
              Pick the nuance that best describes how you feel
            </p>
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
              {level3Options.map((emotion) => (
                <button
                  key={emotion}
                  onClick={() => {
                    setSelectedLevel3(emotion);
                    setView('difficulty');
                  }}
                  className={`${emotionWheel[selectedCore].color} border-2 p-6 rounded-xl hover:scale-105 transition-transform`}
                >
                  <span className={`font-semibold ${emotionWheel[selectedCore].textColor}`}>
                    {emotion}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderDifficulty = () => {
    const randomQuote = wisdomQuotes[Math.floor(Math.random() * wisdomQuotes.length)];
    
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8">
          {!difficulty ? (
            <>
              <h2 className="text-2xl font-bold text-slate-800 mb-2 text-center">
                You're feeling {selectedLevel3}
              </h2>
              <p className="text-slate-600 mb-6 text-center text-sm">
                A type of {selectedCore}
              </p>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  What's happening? (optional)
                </label>
                <textarea
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="Write a note about why you might be feeling this way..."
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none resize-none"
                  rows={3}
                />
                <p className="text-xs text-slate-500 mt-1">
                  Adding context helps you understand your emotional patterns over time
                </p>
              </div>
              
              <p className="text-lg text-slate-700 mb-6 text-center">
                How easy was it to identify this feeling?
              </p>
              
              <div className="space-y-3">
                {['Very Easy', 'Easy', 'Uncertain', 'Difficult'].map((level) => (
                  <button
                    key={level}
                    onClick={() => setDifficulty(level.toLowerCase().replace(' ', '-'))}
                    className="w-full bg-slate-50 border-2 border-slate-200 text-slate-700 py-3 rounded-xl font-medium hover:bg-teal-50 hover:border-teal-300 transition-all"
                  >
                    {level}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="text-teal-600" size={32} />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">
                  Logged!
                </h2>
                <p className="text-slate-600 mb-6">
                  You identified: <span className="font-semibold">{selectedLevel3}</span>
                </p>
              </div>

              <div className="bg-teal-50 border-l-4 border-teal-500 p-4 rounded-lg mb-6">
                <p className="text-teal-800 italic text-sm">
                  {randomQuote}
                </p>
              </div>

              <div className="bg-slate-50 rounded-lg p-4 mb-6">
                <p className="text-xs text-slate-500 mb-2">Your emotional path:</p>
                <p className="text-sm text-slate-700">
                  <span className="capitalize font-semibold">{selectedCore}</span>
                  {selectedLevel2 && (
                    <> → <span className="font-semibold">{selectedLevel2}</span></>
                  )}
                  {selectedLevel3 && (
                    <> → <span className="font-bold">{selectedLevel3}</span></>
                  )}
                </p>
                {context && (
                  <>
                    <p className="text-xs text-slate-500 mt-3 mb-1">Context:</p>
                    <p className="text-sm text-slate-700 italic">"{context}"</p>
                  </>
                )}
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => {
                    setView('check-in');
                    setSelectedCore(null);
                    setSelectedLevel2(null);
                    setSelectedLevel3(null);
                    setDifficulty(null);
                    setContext('');
                  }}
                  className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 text-white py-3 rounded-xl font-semibold hover:from-teal-600 hover:to-cyan-700 transition-all"
                >
                  Done
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  const renderGuided = () => {
    const questions = [
      {
        question: "Is this feeling pleasant or unpleasant?",
        options: [
          { text: "Pleasant", value: "pleasant" },
          { text: "Unpleasant", value: "unpleasant" }
        ]
      },
      {
        question: "Does your body feel energized or low energy?",
        options: [
          { text: "Energized, activated", value: "high" },
          { text: "Low energy, calm", value: "low" }
        ]
      }
    ];

    const getSuggestedCores = () => {
      const q0 = guidedAnswers.question0;
      const q1 = guidedAnswers.question1;
      
      if (q0 === "pleasant" && q1 === "high") {
        return ["happy", "surprised"];
      }
      
      if (q0 === "pleasant" && q1 === "low") {
        return ["happy"];
      }
      
      if (q0 === "unpleasant" && q1 === "high") {
        return ["angry", "fearful", "disgusted"];
      }
      
      if (q0 === "unpleasant" && q1 === "low") {
        return ["sad", "bad"];
      }
      
      return ["happy", "surprised", "angry", "fearful", "disgusted", "sad", "bad"];
    };

    const handleAnswer = (value) => {
      const newAnswers = { ...guidedAnswers, [`question${guidedStep}`]: value };
      setGuidedAnswers(newAnswers);
      
      if (guidedStep < questions.length - 1) {
        setGuidedStep(guidedStep + 1);
      } else {
        setGuidedStep(guidedStep + 1);
      }
    };

    const handleReset = () => {
      setGuidedStep(0);
      setGuidedAnswers({});
      setView('check-in');
    };

    const currentQuestion = questions[guidedStep];
    const isComplete = guidedStep >= questions.length;
    const suggestedCores = isComplete ? getSuggestedCores() : null;

    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 p-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => {
              if (guidedStep > 0 && !isComplete) {
                setGuidedStep(guidedStep - 1);
              } else {
                handleReset();
              }
            }}
            className="mb-6 text-slate-600 hover:text-slate-800 flex items-center gap-2"
          >
            <ChevronLeft size={20} />
            Back
          </button>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            {!isComplete ? (
              <>
                <div className="flex gap-2 mb-6">
                  {questions.map((q, idx) => (
                    <div
                      key={idx}
                      className={`h-2 flex-1 rounded-full ${
                        idx <= guidedStep ? "bg-teal-500" : "bg-slate-200"
                      }`}
                    />
                  ))}
                </div>

                <h2 className="text-2xl font-bold text-slate-800 mb-2 text-center">
                  Let's figure it out together
                </h2>
                <p className="text-sm text-slate-500 mb-6 text-center">
                  Question {guidedStep + 1} of {questions.length}
                </p>
                
                <div className="space-y-6">
                  <div>
                    <p className="text-lg text-slate-700 mb-4 text-center">
                      {currentQuestion.question}
                    </p>
                    <div className="space-y-3">
                      {currentQuestion.options.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => handleAnswer(option.value)}
                          className="w-full bg-slate-50 border-2 border-slate-200 text-slate-700 py-4 rounded-xl font-medium hover:bg-teal-50 hover:border-teal-300 transition-all"
                        >
                          {option.text}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-slate-800 mb-2 text-center">
                  Based on your answers
                </h2>
                <p className="text-slate-600 mb-6 text-center">
                  You might be feeling one of these
                </p>
                
                <div className="grid grid-cols-2 gap-3">
                  {suggestedCores.map((coreKey) => {
                    const core = emotionWheel[coreKey];
                    return (
                      <button
                        key={coreKey}
                        onClick={() => {
                          setSelectedCore(coreKey);
                          setGuidedStep(0);
                          setGuidedAnswers({});
                          setView('wheel');
                        }}
                        className={`${core.color} border-2 p-6 rounded-xl hover:scale-105 transition-transform`}
                      >
                        <span className={`font-semibold ${core.textColor} capitalize`}>
                          {coreKey}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="text-sm text-slate-500 text-center mt-6 mb-4">
                  Don't see what you're looking for?
                </p>
                <button
                  onClick={() => {
                    setGuidedStep(0);
                    setGuidedAnswers({});
                    setView('wheel');
                  }}
                  className="w-full bg-white border-2 border-slate-300 text-slate-700 py-3 rounded-xl font-medium hover:bg-slate-50 transition-all"
                >
                  Browse all emotions
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderHistory = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const monthData = sampleHistory[currentYear]?.[currentMonth] || [];
    const totalEntries = monthData.length;
    const easyIdentifications = monthData.filter(e => e.difficulty === 'easy' || e.difficulty === 'very-easy').length;
    const easePercentage = totalEntries > 0 ? Math.round((easyIdentifications / totalEntries) * 100) : 0;

    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 p-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setView('check-in')}
            className="mb-6 text-slate-600 hover:text-slate-800 flex items-center gap-2"
          >
            <ChevronLeft size={20} />
            Back
          </button>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="text-teal-600" size={24} />
                <span className="text-sm text-slate-600">Ease of Identification</span>
              </div>
              <p className="text-3xl font-bold text-slate-800">{easePercentage}%</p>
              <p className="text-xs text-slate-500 mt-1">identified easily this month</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="text-cyan-600" size={24} />
                <span className="text-sm text-slate-600">Check-ins</span>
              </div>
              <p className="text-3xl font-bold text-slate-800">{totalEntries}</p>
              <p className="text-xs text-slate-500 mt-1">entries this month</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-800">
                {monthNames[currentMonth]} {currentYear}
              </h2>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-2">
              {dayNames.map(day => (
                <div key={day} className="text-center text-xs font-semibold text-slate-500 py-2">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {[...Array(firstDay)].map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}
              {[...Array(daysInMonth)].map((_, i) => {
                const day = i + 1;
                const entry = getEmotionForDay(day);
                const isToday = day === 15;

                return (
                  <div
                    key={day}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm relative ${
                      entry 
                        ? `${emotionWheel[entry.core].color} border-2 cursor-pointer hover:scale-105 transition-transform` 
                        : 'bg-slate-50 text-slate-400'
                    } ${isToday ? 'ring-2 ring-teal-400 ring-offset-2' : ''}`}
                  >
                    <span className={`font-semibold ${entry ? emotionWheel[entry.core].textColor : ''}`}>
                      {day}
                    </span>
                    {entry && (
                      <>
                        <span className={`text-xs ${emotionWheel[entry.core].textColor} mt-1 px-1 text-center leading-tight`}>
                          {entry.emotion.slice(0, 6)}
                        </span>
                        {entry.difficulty === 'difficult' && (
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full border-2 border-white" />
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <p className="text-sm text-slate-600 mb-3">Legend:</p>
              <div className="flex flex-wrap gap-2 text-xs">
                {Object.entries(emotionWheel).map(([key, data]) => (
                  <div key={key} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded ${data.color} border-2`} />
                    <span className="capitalize text-slate-700">{key}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      {view === 'check-in' && renderCheckIn()}
      {view === 'wheel' && renderWheel()}
      {view === 'level3' && renderLevel3()}
      {view === 'difficulty' && renderDifficulty()}
      {view === 'guided' && renderGuided()}
      {view === 'history' && renderHistory()}
    </div>
  );
};

export default EmotionTracker;