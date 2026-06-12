import { useState } from 'react';
import { sections, Lesson } from '../data/roadmap';
import { Clock, CheckCircle, Circle, ChevronDown, ChevronRight, Play } from 'lucide-react';

interface RoadmapViewProps {
  onStartLesson: (lessonId: string) => void;
  currentLesson: string;
}

export default function RoadmapView({ onStartLesson, currentLesson }: RoadmapViewProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['javascript']));
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  };

  const totalWeeks = sections.reduce((sum, section) => sum + section.estimatedWeeks, 0);
  const totalLessons = sections.reduce((sum, section) => sum + section.lessons.length, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="mb-8 rounded-2xl border border-purple-500/30 bg-gradient-to-r from-purple-900/50 to-pink-900/50 p-8 backdrop-blur-sm">
        <h2 className="mb-4 text-3xl font-bold text-white">
          Complete Ethereum Developer Roadmap
        </h2>
        <p className="mb-6 text-lg text-purple-200">
          From Zero to Job-Ready in {Math.ceil(totalWeeks)} weeks • {totalLessons} Practical Lessons • Project-Based Learning
        </p>
        
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-purple-400/30 bg-purple-950/50 p-4">
            <div className="text-2xl font-bold text-white">{Math.ceil(totalWeeks)} weeks</div>
            <div className="text-sm text-purple-300">Estimated Timeline</div>
          </div>
          <div className="rounded-lg border border-purple-400/30 bg-purple-950/50 p-4">
            <div className="text-2xl font-bold text-white">{sections.length} sections</div>
            <div className="text-sm text-purple-300">Learning Modules</div>
          </div>
          <div className="rounded-lg border border-purple-400/30 bg-purple-950/50 p-4">
            <div className="text-2xl font-bold text-white">{totalLessons} lessons</div>
            <div className="text-sm text-purple-300">Total Lessons</div>
          </div>
        </div>

        <div className="mt-6 rounded-lg bg-yellow-500/10 border border-yellow-500/30 p-4">
          <p className="text-sm text-yellow-200">
            ⚡ <strong>2026 Updated:</strong> This roadmap focuses on modern tools (Foundry, Viem), 
            Layer 2 solutions, and Account Abstraction. Outdated practices are excluded.
          </p>
        </div>
      </div>

      {/* Roadmap Sections */}
      <div className="space-y-4">
        {sections.map((section, idx) => {
          const isExpanded = expandedSections.has(section.id);
          const sectionCompleted = section.lessons.filter(l => completedLessons.has(l.id)).length;
          const sectionProgress = (sectionCompleted / section.lessons.length) * 100;

          return (
            <div
              key={section.id}
              className="overflow-hidden rounded-xl border border-purple-500/30 bg-slate-800/50 backdrop-blur-sm transition-all hover:border-purple-500/50"
            >
              {/* Section Header */}
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full p-6 text-left transition-all hover:bg-purple-900/20"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-purple-600 font-bold text-white">
                      {section.order}
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1 text-xl font-bold text-white">{section.title}</h3>
                      <p className="mb-3 text-sm text-gray-400">{section.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-1 text-purple-300">
                          <Clock className="h-4 w-4" />
                          <span>{section.estimatedWeeks} {section.estimatedWeeks === 1 ? 'week' : 'weeks'}</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-400">
                          <span>{section.lessons.length} lessons</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-32 rounded-full bg-gray-700">
                            <div
                              className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all"
                              style={{ width: `${sectionProgress}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-400">
                            {sectionCompleted}/{section.lessons.length}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    {isExpanded ? (
                      <ChevronDown className="h-6 w-6 text-purple-400" />
                    ) : (
                      <ChevronRight className="h-6 w-6 text-purple-400" />
                    )}
                  </div>
                </div>
              </button>

              {/* Lessons List */}
              {isExpanded && (
                <div className="border-t border-purple-500/20 bg-slate-900/50 p-4">
                  <div className="space-y-2">
                    {section.lessons.map((lesson, lessonIdx) => {
                      const isCompleted = completedLessons.has(lesson.id);
                      const isCurrent = lesson.id === currentLesson;

                      return (
                        <button
                          key={lesson.id}
                          onClick={() => onStartLesson(lesson.id)}
                          className={`group w-full rounded-lg p-4 text-left transition-all ${
                            isCurrent
                              ? 'border-2 border-purple-500 bg-purple-900/30'
                              : 'border border-purple-500/20 bg-slate-800/50 hover:border-purple-500/40 hover:bg-purple-900/20'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex-shrink-0">
                              {isCompleted ? (
                                <CheckCircle className="h-5 w-5 text-green-400" />
                              ) : (
                                <Circle className="h-5 w-5 text-gray-500" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="mb-1 font-medium text-white">
                                {lesson.title}
                              </div>
                              <div className="flex items-center gap-3 text-xs text-gray-400">
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {lesson.duration}
                                </span>
                                {lesson.prerequisites.length > 0 && (
                                  <span className="text-purple-400">
                                    Requires: {lesson.prerequisites.length} lesson(s)
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="flex-shrink-0 opacity-0 transition-opacity group-hover:opacity-100">
                              <Play className="h-5 w-5 text-purple-400" />
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Dependency Note */}
      <div className="mt-8 rounded-xl border border-blue-500/30 bg-blue-900/20 p-6">
        <h3 className="mb-3 font-bold text-white">📊 Understanding Dependencies</h3>
        <p className="mb-4 text-sm text-gray-300">
          This roadmap is carefully structured with dependencies. Each lesson builds on previous ones:
        </p>
        <div className="grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-lg bg-slate-800/50 p-3">
            <div className="mb-1 font-medium text-purple-300">✅ Linear Path</div>
            <div className="text-gray-400">Follow sections 1-21 in order for best results</div>
          </div>
          <div className="rounded-lg bg-slate-800/50 p-3">
            <div className="mb-1 font-medium text-purple-300">🔄 Flexible Pacing</div>
            <div className="text-gray-400">Learn at your own speed, but complete prerequisites first</div>
          </div>
          <div className="rounded-lg bg-slate-800/50 p-3">
            <div className="mb-1 font-medium text-purple-300">🎯 Project-Based</div>
            <div className="text-gray-400">Every section includes hands-on exercises</div>
          </div>
          <div className="rounded-lg bg-slate-800/50 p-3">
            <div className="mb-1 font-medium text-purple-300">💼 Job-Ready</div>
            <div className="text-gray-400">Build portfolio projects employers want to see</div>
          </div>
        </div>
      </div>
    </div>
  );
}
