import React, { useState, useEffect, useRef } from 'react';
import {
  Mic, Square, Volume2, BookOpen, Headphones, MessageSquare,
  HelpCircle, CheckSquare, Timer, ArrowLeft, Sparkles, Send
} from 'lucide-react';
import { practicePrompts } from '../data/mockData';

const modulesList = [
  { name: 'Read Aloud', desc: 'Read corporate paragraphs aloud to test WPM & clarity', icon: BookOpen, color: 'text-sky-400' },
  { name: 'Listen and Repeat', desc: 'Listen to audio without text and repeat verbatim', icon: Headphones, color: 'text-purple-400' },
  { name: 'Short Questions', desc: 'Answer workplace scenario prompts orally', icon: HelpCircle, color: 'text-emerald-400' },
  { name: 'HR Conversational Chat', desc: 'Interactive multi-turn mock HR interview', icon: MessageSquare, color: 'text-amber-400' },
  { name: 'Grammar Core Checks', desc: 'Identify and fix corporate grammar & syntax errors', icon: CheckSquare, color: 'text-rose-400' },
  { name: 'Extempore Free Speech', desc: '30s prep timer + 45s speaking challenge', icon: Timer, color: 'text-indigo-400' },
];

export default function PracticeModules({ initialModule, onEarnXp }) {
  const [activeModule, setActiveModule] = useState(initialModule || null);
  const [promptIndex, setPromptIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [evaluation, setEvaluation] = useState(null);

  // Extempore Timer State
  const [phase, setPhase] = useState('PREP');
  const [secondsLeft, setSecondsLeft] = useState(30);

  // Grammar & HR Chat States
  const [grammarInput, setGrammarInput] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { sender: 'hr', text: 'Hello! Tell me a bit about yourself and why you want to join our engineering team.' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const recognitionRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    if (initialModule) setActiveModule(initialModule);
  }, [initialModule]);

  // Browser Web Speech API Setup
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-IN';

      recognition.onresult = (event) => {
        let text = '';
        for (let i = 0; i < event.results.length; i++) {
          text += event.results[i][0].transcript + ' ';
        }
        setTranscript(text.trim());
      };

      recognition.onerror = () => setIsRecording(false);
      recognitionRef.current = recognition;
    }
    return () => recognitionRef.current?.stop();
  }, []);

  // Extempore 30s Prep -> 45s Speak Countdown
  useEffect(() => {
    if (activeModule !== 'Extempore Free Speech') return;
    if (secondsLeft <= 0) {
      if (phase === 'PREP') {
        setPhase('SPEAK');
        setSecondsLeft(45);
        startMic();
      } else if (isRecording) {
        stopAndEvaluate();
      }
      return;
    }
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [activeModule, secondsLeft, phase, isRecording]);

  const resetSession = (modName) => {
    setActiveModule(modName);
    setPromptIndex(0);
    setTranscript('');
    setEvaluation(null);
    setGrammarInput('');
    setIsRecording(false);
    recognitionRef.current?.stop();
    if (modName === 'Extempore Free Speech') {
      setPhase('PREP');
      setSecondsLeft(30);
    }
  };

  // Text-to-Speech for Listen & Repeat
  const playAudioPrompt = (text) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const startMic = () => {
    setTranscript('');
    setEvaluation(null);
    setIsRecording(true);
    startTimeRef.current = Date.now();
    try {
      recognitionRef.current?.start();
    } catch (e) {
      console.log('Mic already active');
    }
  };

  const stopAndEvaluate = () => {
    setIsRecording(false);
    recognitionRef.current?.stop();

    const durationSec = Math.max(3, Math.round((Date.now() - (startTimeRef.current || Date.now())) / 1000));
    const spoken = transcript.trim() || 'Sample response recorded for evaluation';
    const words = spoken.toLowerCase().split(/\s+/);
    const fillers = ['um', 'uh', 'like', 'basically', 'actually'];
    const fillerCount = words.filter((w) => fillers.includes(w.replace(/[.,!?]/g, ''))).length;
    const wpm = Math.round((words.length / durationSec) * 60);

    let score = 84;
    const currentPrompt = practicePrompts[activeModule]?.[promptIndex];
    if (typeof currentPrompt === 'string' && (activeModule === 'Read Aloud' || activeModule === 'Listen and Repeat')) {
      const expectedWords = currentPrompt.toLowerCase().split(/\s+/);
      const matched = expectedWords.filter((w) => words.includes(w.replace(/[.,!?]/g, '')));
      score = Math.min(100, Math.max(40, Math.round((matched.length / expectedWords.length) * 100)));
    }
    score = Math.max(0, score - fillerCount * 3);

    setEvaluation({
      score,
      wpm,
      fillerCount,
      xp: 40,
      feedback: fillerCount > 1
        ? `Detected ${fillerCount} filler word(s). Try pausing silently instead of saying "um/like".`
        : `Great clarity! Your speaking speed was ${wpm} WPM (Ideal: 120–150 WPM).`
    });
    onEarnXp?.(40);
  };

  const handleGrammarCheck = () => {
    const item = practicePrompts['Grammar Core Checks'][promptIndex];
    const isExact = grammarInput.trim().toLowerCase() === item.correct.toLowerCase();
    setEvaluation({
      score: isExact ? 100 : 65,
      xp: isExact ? 50 : 20,
      feedback: isExact ? `Spot on! ${item.rule}` : `Expected: "${item.correct}". Rule: ${item.rule}`
    });
    onEarnXp?.(isExact ? 50 : 20);
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const hrFollowUps = [
      "That's a solid background. Tell me about a challenging bug or project deadline you handled.",
      "Good approach. Where do you see yourself growing technically in the next two years?",
      "Thank you! Your communication structure and tone were clear and professional."
    ];
    const nextReply = hrFollowUps[Math.min(chatHistory.length - 1, hrFollowUps.length - 1)];
    setChatHistory([...chatHistory, { sender: 'user', text: chatInput }, { sender: 'hr', text: nextReply }]);
    setChatInput('');
    onEarnXp?.(25);
  };

  // All 6 Modules Grid View
  if (!activeModule) {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Interactive Practice Modules</h1>
          <p className="text-sm text-slate-400 mt-1">Select a communication module to start real-time speech & grammar drills.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {modulesList.map((mod) => {
            const Icon = mod.icon;
            return (
              <div key={mod.name} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-indigo-500/40 transition">
                <div>
                  <div className={`w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center mb-4 ${mod.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">{mod.name}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{mod.desc}</p>
                </div>
                <button
                  onClick={() => resetSession(mod.name)}
                  className="mt-5 w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition cursor-pointer"
                >
                  Start Session
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active Practice Workspace
  const prompts = practicePrompts[activeModule] || [];
  const currentPrompt = prompts[promptIndex % prompts.length];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={() => resetSession(null)}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> All Modules
        </button>
        {activeModule === 'Extempore Free Speech' && (
          <span className={`px-3.5 py-1 rounded-full text-xs font-bold ${phase === 'PREP' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'}`}>
            {phase === 'PREP' ? `Prep Time: ${secondsLeft}s` : `Speaking Time: ${secondsLeft}s`}
          </span>
        )}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">{activeModule}</h2>
          {activeModule !== 'HR Conversational Chat' && (
            <button
              onClick={() => { setPromptIndex((i) => i + 1); setEvaluation(null); setTranscript(''); setGrammarInput(''); }}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer"
            >
              Next Prompt &rarr;
            </button>
          )}
        </div>

        {/* HR Chat */}
        {activeModule === 'HR Conversational Chat' ? (
          <div className="space-y-4">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 h-72 overflow-y-auto space-y-3">
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${msg.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-200'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                placeholder="Type your HR response..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
              <button onClick={handleSendChat} className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white cursor-pointer">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : activeModule === 'Grammar Core Checks' ? (
          /* Grammar Check */
          <div className="space-y-4">
            <div className="bg-slate-950 border border-rose-500/30 p-4 rounded-xl">
              <p className="text-xs text-rose-400 font-semibold mb-1">Fix the grammatical error below:</p>
              <p className="text-base text-slate-200">{currentPrompt?.incorrect}</p>
            </div>
            <textarea
              rows={3}
              value={grammarInput}
              onChange={(e) => setGrammarInput(e.target.value)}
              placeholder="Write the corrected sentence here..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
            <button onClick={handleGrammarCheck} className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-semibold cursor-pointer">
              Check Grammar
            </button>
          </div>
        ) : (
          /* Speech Modules */
          <div className="space-y-5">
            {activeModule === 'Listen and Repeat' ? (
              <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl text-center space-y-3">
                <p className="text-xs text-slate-400">Text is hidden. Click below to listen carefully, then repeat.</p>
                <button
                  onClick={() => playAudioPrompt(currentPrompt)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-500 rounded-xl text-sm font-semibold cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" /> Play Audio Sentence
                </button>
              </div>
            ) : (
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-slate-200 text-base leading-relaxed">
                {currentPrompt}
              </div>
            )}

            <div className="bg-slate-950/60 border border-slate-800/80 p-4 rounded-xl min-h-[110px]">
              <p className="text-xs text-slate-500 mb-1.5">Live Speech Transcript:</p>
              <p className="text-sm text-slate-200">{transcript || 'Click Start Speaking and speak into your microphone...'}</p>
            </div>

            {!isRecording ? (
              <button
                onClick={startMic}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Mic className="w-4 h-4" /> Start Speaking
              </button>
            ) : (
              <button
                onClick={stopAndEvaluate}
                className="w-full py-3 bg-rose-600 hover:bg-rose-500 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 animate-pulse cursor-pointer"
              >
                <Square className="w-4 h-4" /> Stop & Evaluate
              </button>
            )}
          </div>
        )}

        {/* Evaluation Result */}
        {evaluation && (
          <div className="bg-indigo-950/60 border border-indigo-500/40 p-4 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-base font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-400" /> Score: {evaluation.score}%
              </span>
              <span className="text-xs font-bold text-amber-400">+{evaluation.xp} XP Earned</span>
            </div>
            {evaluation.wpm !== undefined && (
              <p className="text-xs text-slate-300">Pace: {evaluation.wpm} WPM • Filler Words: {evaluation.fillerCount}</p>
            )}
            <p className="text-sm text-indigo-200">{evaluation.feedback}</p>
          </div>
        )}
      </div>
    </div>
  );
}