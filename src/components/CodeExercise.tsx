import { useState } from 'react';
import { Play, Check, X } from 'lucide-react';

interface Exercise {
  question: string;
  hint?: string;
  solution?: string;
}

interface CodeExerciseProps {
  exercise: Exercise;
  exerciseNumber: number;
  onAnswerChange: (answer: string) => void;
  onSubmit: (answer: string) => void;
  feedback?: { correct: boolean; message: string };
}

export default function CodeExercise({
  exercise,
  exerciseNumber,
  onAnswerChange,
  onSubmit,
  feedback,
}: CodeExerciseProps) {
  const [answer, setAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const handleAnswerChange = (value: string) => {
    setAnswer(value);
    onAnswerChange(value);
  };

  const handleSubmit = () => {
    onSubmit(answer);
  };

  return (
    <div className="rounded-lg border border-gray-700 bg-slate-900/50 p-6">
      <div className="mb-4">
        <div className="mb-2 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow-600 text-xs font-bold text-white">
            {exerciseNumber}
          </span>
          <h3 className="font-bold text-white">Exercise {exerciseNumber}</h3>
        </div>
        <p className="text-gray-300">{exercise.question}</p>
      </div>

      <div className="mb-4">
        <textarea
          value={answer}
          onChange={(e) => handleAnswerChange(e.target.value)}
          placeholder="// Write your code here..."
          className="h-48 w-full rounded-lg border border-gray-700 bg-gray-900 p-4 font-mono text-sm text-gray-100 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
          spellCheck={false}
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={handleSubmit}
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-purple-700"
        >
          <Play className="h-4 w-4" />
          Submit Answer
        </button>

        {exercise.hint && (
          <button
            onClick={() => setShowHint(!showHint)}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-blue-700"
          >
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
        )}

        {exercise.solution && (
          <button
            onClick={() => setShowSolution(!showSolution)}
            className="rounded-lg bg-gray-700 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-gray-600"
          >
            {showSolution ? 'Hide Solution' : 'Show Solution'}
          </button>
        )}
      </div>

      {feedback && (
        <div
          className={`mt-4 rounded-lg border p-4 ${
            feedback.correct
              ? 'border-green-500/30 bg-green-900/20'
              : 'border-red-500/30 bg-red-900/20'
          }`}
        >
          <div className="flex items-center gap-2">
            {feedback.correct ? (
              <Check className="h-5 w-5 text-green-400" />
            ) : (
              <X className="h-5 w-5 text-red-400" />
            )}
            <p className={feedback.correct ? 'text-green-300' : 'text-red-300'}>
              {feedback.message}
            </p>
          </div>
        </div>
      )}

      {showHint && exercise.hint && (
        <div className="mt-4 rounded-lg border border-blue-500/30 bg-blue-900/20 p-4">
          <div className="mb-2 font-medium text-blue-300">💡 Hint:</div>
          <p className="text-gray-300">{exercise.hint}</p>
        </div>
      )}

      {showSolution && exercise.solution && (
        <div className="mt-4 rounded-lg border border-gray-700">
          <div className="border-b border-gray-700 bg-gray-800 px-4 py-2">
            <div className="font-medium text-gray-300">✅ Solution:</div>
          </div>
          <pre className="overflow-x-auto bg-gray-900 p-4 text-sm text-gray-100">
            <code>{exercise.solution}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
