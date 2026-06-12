import { useState } from 'react';
import RoadmapView from './components/RoadmapView';
import LessonView from './components/LessonView';
import { BookOpen, Map, Code } from 'lucide-react';

export type ViewMode = 'roadmap' | 'lesson';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('roadmap');
  const [currentLesson, setCurrentLesson] = useState<string>('js-1');

  const startLearning = (lessonId: string) => {
    setCurrentLesson(lessonId);
    setViewMode('lesson');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-purple-500/20 bg-slate-900/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg">
                <Code className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Ethereum Developer Mentorship</h1>
                <p className="text-xs text-purple-300">Your Path to Web3 Mastery</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('roadmap')}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  viewMode === 'roadmap'
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                }`}
              >
                <Map className="h-4 w-4" />
                Roadmap
              </button>
              <button
                onClick={() => setViewMode('lesson')}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  viewMode === 'lesson'
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                Current Lesson
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {viewMode === 'roadmap' ? (
          <RoadmapView onStartLesson={startLearning} currentLesson={currentLesson} />
        ) : (
          <LessonView lessonId={currentLesson} onChangeLesson={setCurrentLesson} />
        )}
      </main>
    </div>
  );
}
