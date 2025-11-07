import { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, Clock, RotateCw } from 'lucide-react';
import { Topic } from '../lib/supabase';
import { generateProblem } from '../lib/problemGenerator';

type ProblemSolverProps = {
  topic: Topic;
  onBack: () => void;
  onSubmitAnswer: (isCorrect: boolean, timeSpent: number) => void;
};

export default function ProblemSolver({ topic, onBack, onSubmitAnswer }: ProblemSolverProps) {
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [problem, setProblem] = useState(generateProblem(topic.name, difficulty));
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'incorrect' | null; message: string }>({ type: null, message: '' });
  const [startTime, setStartTime] = useState(Date.now());
  const [timeSpent, setTimeSpent] = useState(0);
  const [stats, setStats] = useState({ correct: 0, incorrect: 0, total: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      if (!feedback.type) {
        setTimeSpent(Math.floor((Date.now() - startTime) / 1000));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime, feedback.type]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim()) return;

    const normalizedAnswer = userAnswer.trim().toLowerCase().replace(/\s+/g, '');
    const normalizedCorrect = problem.answer.toLowerCase().replace(/\s+/g, '');
    const isCorrect = normalizedAnswer === normalizedCorrect;
    const finalTimeSpent = Math.floor((Date.now() - startTime) / 1000);

    setFeedback({
      type: isCorrect ? 'correct' : 'incorrect',
      message: isCorrect ? 'Excellent! That\'s correct!' : `Not quite. ${problem.explanation}`
    });

    setStats(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      incorrect: prev.incorrect + (isCorrect ? 0 : 1),
      total: prev.total + 1
    }));

    onSubmitAnswer(isCorrect, finalTimeSpent);
  };

  const handleNext = () => {
    setProblem(generateProblem(topic.name, difficulty));
    setUserAnswer('');
    setFeedback({ type: null, message: '' });
    setStartTime(Date.now());
    setTimeSpent(0);
  };

  const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="flex items-center text-slate-600 hover:text-slate-900 transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to topics
          </button>

          <div className="flex items-center gap-2 text-slate-600">
            <Clock className="w-5 h-5" />
            <span className="font-mono text-lg">{timeSpent}s</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border-2 border-slate-200 p-8 mb-6">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-slate-900">{topic.name}</h2>
              <div className="flex gap-2">
                {(['easy', 'medium', 'hard'] as const).map((level) => (
                  <button
                    key={level}
                    onClick={() => {
                      setDifficulty(level);
                      setProblem(generateProblem(topic.name, level));
                      setUserAnswer('');
                      setFeedback({ type: null, message: '' });
                      setStartTime(Date.now());
                    }}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      difficulty === level
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-6 mb-6">
            <p className="text-2xl text-slate-900 font-medium text-center">
              {problem.question}
            </p>
          </div>

          {!feedback.type ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Enter your answer"
                className="w-full px-6 py-4 text-lg border-2 border-slate-300 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                autoFocus
              />
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
              >
                Submit Answer
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className={`flex items-start gap-3 p-4 rounded-xl ${
                feedback.type === 'correct' ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'
              }`}>
                {feedback.type === 'correct' ? (
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <p className={`font-semibold mb-1 ${
                    feedback.type === 'correct' ? 'text-green-900' : 'text-red-900'
                  }`}>
                    {feedback.type === 'correct' ? 'Correct!' : 'Incorrect'}
                  </p>
                  <p className={feedback.type === 'correct' ? 'text-green-700' : 'text-red-700'}>
                    {feedback.message}
                  </p>
                </div>
              </div>
              <button
                onClick={handleNext}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <RotateCw className="w-5 h-5" />
                Next Problem
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 border-2 border-slate-200 text-center">
            <p className="text-sm text-slate-600 mb-1">Total</p>
            <p className="text-3xl font-bold text-slate-900">{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl p-4 border-2 border-green-200 text-center">
            <p className="text-sm text-green-700 mb-1">Correct</p>
            <p className="text-3xl font-bold text-green-600">{stats.correct}</p>
          </div>
          <div className="bg-white rounded-xl p-4 border-2 border-blue-200 text-center">
            <p className="text-sm text-blue-700 mb-1">Accuracy</p>
            <p className="text-3xl font-bold text-blue-600">{accuracy}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
