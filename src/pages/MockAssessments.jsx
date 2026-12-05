import React, { useState, useEffect, useRef } from 'react';
import {
  Award, Clock, Layers, Mic, Square, Volume2, ArrowLeft, CheckCircle2, RotateCcw
} from 'lucide-react';
import { companySimulators } from '../data/mockData';

export default function MockAssessments({ initialCompany, onCompleteMock }) {
  const [selectedCompany, setSelectedCompany] = useState(initialCompany || null);
  const [roundIdx, setRoundIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [textAnswer, setTextAnswer] = useState('');
  const [answers, setAnswers] = useState([]);
  const [isFinished, setIsFinished] = useState(false);

  const recognitionRef = useRef(null);

  useEffect(() => {
    if (initialCompany && companySimulators[initialCompany]) {
      startExam(initialCompany);
    }
  }, [initialCompany]);

  // Web Speech API Setup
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

  // Exam Global Countdown Timer
  useEffect(() => {
    if (!selectedCompany || isFinished || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          finishExam(answers);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [selectedCompany, isFinished, timeLeft]);

  const startExam = (compKey) => {
    const sim = companySimulators[compKey];
    setSelectedCompany(compKey);
    setRoundIdx(0);
    setTimeLeft(sim.durationMins * 60);
    setAnswers([]);
    setTranscript('');
    setTextAnswer('');
    setIsFinished(false);
    setIsRecording(false);
  };

  const playAudio = (text) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    window.speechSynthesis.speak(utterance);
  };

  const toggleMic = () => {
    if (!isRecording) {
      setTranscript('');
      setIsRecording(true);
      try {
        recognitionRef.current?.start();
      } catch (e) {
        console.log('Mic active');
      }
    } else {
      setIsRecording(false);
      recognitionRef.current?.stop();
    }
  };

  const handleNextRound = () => {
    setIsRecording(false);
    recognitionRef.current?.stop();

    const sim = companySimulators[selectedCompany];
    const currentRound = sim.rounds[roundIdx];
    const responseText = currentRound.type === 'Correct Sentence' ? textAnswer : transcript;

    // Simple scoring simulation
    const wordCount = responseText.trim().split(/\s+/).filter(Boolean).length;
    const roundScore = wordCount >= 4 ? Math.min(96, 75 + wordCount) : 60;

    const updatedAnswers = [...answers, { round: currentRound.type, response: responseText || 'No response', score: roundScore }];
    setAnswers(updatedAnswers);
    setTranscript('');
    setTextAnswer('');

    if (roundIdx + 1 < sim.rounds.length) {
      setRoundIdx(roundIdx + 1);
    } else {
      finishExam(updatedAnswers);
    }
  };

  const finishExam = (finalAnswers) => {
    setIsRecording(false);
    recognitionRef.current?.stop();
    setIsFinished(true);

    const avgScore = finalAnswers.length
      ? Math.round(finalAnswers.reduce((acc, item) => acc + item.score, 0) / finalAnswers.length)
      : 75;

    onCompleteMock?.({
      id: Date.now(),
      company: selectedCompany,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      score: avgScore,
      feedback: avgScore >= 80
        ? 'Strong corporate clarity and steady pacing across rounds.'
        : 'Good attempt; practice sentence correction and reduce pauses.'
    });
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // 1. Company Selection Grid
  if (!selectedCompany) {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Corporate Exam Simulations</h1>
          <p className="text-sm text-slate-400 mt-1">Full-length timed placement communication mock tests modeled on actual hiring drives.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(companySimulators).map(([key, sim]) => (
            <div key={key} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-indigo-500/40 transition">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-indigo-500/15 text-indigo-400 text-xs font-bold rounded-lg">{key}</span>
                  <Award className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-base font-bold text-white">{sim.name}</h3>
                <div className="flex items-center gap-4 text-xs text-slate-400 mt-3">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {sim.durationMins} Mins</span>
                  <span className="flex items-center gap-1"><Layers className="w-3.5 h-3.5" /> {sim.totalRounds} Rounds</span>
                </div>
              </div>
              <button
                onClick={() => startExam(key)}
                className="mt-5 w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition cursor-pointer"
              >
                Start Mock Assessment
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const sim = companySimulators[selectedCompany];

  // 2. Final Scorecard Screen
  if (isFinished) {
    const overallScore = answers.length
      ? Math.round(answers.reduce((acc, a) => acc + a.score, 0) / answers.length)
      : 75;

    return (
      <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">{selectedCompany} Assessment Completed!</h2>
          <p className="text-sm text-slate-400 mt-1">Your result has been added to your Dashboard history & +100 XP awarded.</p>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-400 uppercase tracking-wider">Overall Readiness Score</p>
          <p className="text-4xl font-extrabold text-indigo-400 mt-1">{overallScore}%</p>
        </div>

        <div className="text-left space-y-2">
          {answers.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center bg-slate-950/70 px-4 py-2.5 rounded-xl border border-slate-800 text-xs">
              <span className="text-slate-300 font-medium">Round {idx + 1}: {item.round}</span>
              <span className="font-bold text-emerald-400">{item.score}%</span>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => startExam(selectedCompany)}
            className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Re-attempt
          </button>
          <button
            onClick={() => setSelectedCompany(null)}
            className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-semibold cursor-pointer"
          >
            Back to Simulators
          </button>
        </div>
      </div>
    );
  }

  // 3. Active Round Screen
  const currentRound = sim.rounds[roundIdx];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setSelectedCompany(null)}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Exit Exam
        </button>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 font-semibold">
            Sample Round {roundIdx + 1} of {sim.rounds.length}
          </span>
          <span className="px-3 py-1 bg-rose-500/15 text-rose-400 border border-rose-500/30 rounded-full text-xs font-bold">
            {formatTime(timeLeft)}
          </span>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div>
          <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-400 text-xs font-bold rounded-lg">
            {currentRound.type}
          </span>
          <h2 className="text-lg font-bold text-white mt-3">{sim.name}</h2>
        </div>

        {currentRound.type === 'Listen and Repeat' ? (
          <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl text-center space-y-3">
            <p className="text-xs text-slate-400">Listen carefully to the audio prompt and repeat it clearly:</p>
            <button
              onClick={() => playAudio(currentRound.prompt)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-500 rounded-xl text-sm font-semibold cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Play Prompt Audio
            </button>
          </div>
        ) : (
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-base text-slate-200 leading-relaxed">
            {currentRound.prompt}
          </div>
        )}

        {currentRound.type === 'Correct Sentence' ? (
          <textarea
            rows={3}
            value={textAnswer}
            onChange={(e) => setTextAnswer(e.target.value)}
            placeholder="Type the grammatically corrected sentence..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
        ) : (
          <div className="space-y-4">
            <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl min-h-[100px]">
              <p className="text-xs text-slate-500 mb-1">Captured Speech:</p>
              <p className="text-sm text-slate-200">{transcript || 'Click Start Mic and speak your response...'}</p>
            </div>
            <button
              onClick={toggleMic}
              className={`w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer ${
                isRecording ? 'bg-rose-600 hover:bg-rose-500 animate-pulse' : 'bg-emerald-600 hover:bg-emerald-500'
              }`}
            >
              {isRecording ? <><Square className="w-4 h-4" /> Stop Recording</> : <><Mic className="w-4 h-4" /> Start Mic</>}
            </button>
          </div>
        )}

        <button
          onClick={handleNextRound}
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-semibold cursor-pointer"
        >
          {roundIdx + 1 < sim.rounds.length ? 'Submit & Next Round →' : 'Finish Assessment'}
        </button>
      </div>
    </div>
  );
}
