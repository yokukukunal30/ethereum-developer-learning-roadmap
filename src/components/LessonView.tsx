import { useState } from 'react';
import { getLessonById, getNextLesson, getPreviousLesson, getSectionById } from '../data/roadmap';
import { ChevronLeft, ChevronRight, BookOpen, Code2, Lightbulb, AlertTriangle, Target, CheckCircle2 } from 'lucide-react';
import { lessonContent } from '../data/lessons';
import CodeExercise from './CodeExercise';

interface LessonViewProps {
  lessonId: string;
  onChangeLesson: (lessonId: string) => void;
}

export default function LessonView({ lessonId, onChangeLesson }: LessonViewProps) {
  const [exerciseAnswers, setExerciseAnswers] = useState<{ [key: number]: string }>({});
  const [exerciseFeedback, setExerciseFeedback] = useState<{ [key: number]: { correct: boolean; message: string } }>({});

  const lesson = getLessonById(lessonId);
  const section = lesson ? getSectionById(lesson.sectionId) : undefined;
  const nextLesson = getNextLesson(lessonId);
  const prevLesson = getPreviousLesson(lessonId);
  const content = lessonContent[lessonId];

  if (!lesson || !section || !content) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center text-white">
          <p className="text-xl">Lesson not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-sm text-gray-400">
        <span>{section.title}</span>
        <ChevronRight className="h-4 w-4" />
        <span className="text-purple-300">{lesson.title}</span>
      </div>

      {/* Lesson Header */}
      <div className="mb-8 rounded-2xl border border-purple-500/30 bg-gradient-to-r from-purple-900/30 to-pink-900/30 p-8">
        <div className="mb-4 flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-purple-400" />
          <span className="text-sm font-medium text-purple-300">
            Lesson {lesson.id.toUpperCase()}
          </span>
        </div>
        <h1 className="mb-3 text-4xl font-bold text-white">{lesson.title}</h1>
        <p className="mb-4 text-lg text-gray-300">{content.description}</p>
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <span>⏱ {lesson.duration}</span>
          {lesson.prerequisites.length > 0 && (
            <span>📚 Prerequisites: {lesson.prerequisites.length} lesson(s)</span>
          )}
        </div>
      </div>

      {/* Why You Need This */}
      {content.whyYouNeedThis && (
        <div className="mb-8 rounded-xl border border-blue-500/30 bg-blue-900/20 p-6">
          <div className="mb-3 flex items-center gap-2">
            <Target className="h-5 w-5 text-blue-400" />
            <h2 className="text-xl font-bold text-white">Why You Need This</h2>
          </div>
          <p className="text-gray-300">{content.whyYouNeedThis}</p>
        </div>
      )}

      {/* What to Learn */}
      {content.whatToLearn && (
        <div className="mb-8 rounded-xl border border-purple-500/30 bg-slate-800/50 p-6">
          <div className="mb-4 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-purple-400" />
            <h2 className="text-xl font-bold text-white">What to Learn</h2>
          </div>
          <div className="space-y-3">
            {content.whatToLearn.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-purple-600 text-xs font-bold text-white">
                  ✓
                </span>
                <div className="flex-1">
                  <div className="font-medium text-white">{item.topic}</div>
                  {item.details && <div className="mt-1 text-sm text-gray-400">{item.details}</div>}
                  {item.ethereumRelevance && (
                    <div className="mt-1 flex items-center gap-1 text-sm text-purple-300">
                      <span>⚡</span>
                      <span>{item.ethereumRelevance}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* What to Skip */}
      {content.whatToSkip && content.whatToSkip.length > 0 && (
        <div className="mb-8 rounded-xl border border-red-500/30 bg-red-900/20 p-6">
          <div className="mb-4 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            <h2 className="text-xl font-bold text-white">What to Skip (Not Needed for Ethereum)</h2>
          </div>
          <div className="space-y-2">
            {content.whatToSkip.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="mt-1 text-red-400">✗</span>
                <div className="flex-1 text-gray-300">{item}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      {content.content && (
        <div className="mb-8 rounded-xl border border-purple-500/30 bg-slate-800/50 p-8">
          <div className="prose prose-invert max-w-none">
            {content.content.map((block, idx) => {
              if (block.type === 'heading') {
                return (
                  <h3 key={idx} className="mb-4 mt-6 text-2xl font-bold text-white">
                    {block.content}
                  </h3>
                );
              } else if (block.type === 'text') {
                return (
                  <p key={idx} className="mb-4 leading-relaxed text-gray-300">
                    {block.content}
                  </p>
                );
              } else if (block.type === 'code') {
                return (
                  <div key={idx} className="my-6 overflow-hidden rounded-lg border border-gray-700">
                    <div className="bg-gray-800 px-4 py-2">
                      <div className="flex gap-2">
                        <div className="h-3 w-3 rounded-full bg-red-500"></div>
                        <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                        <div className="h-3 w-3 rounded-full bg-green-500"></div>
                      </div>
                    </div>
                    <pre className="overflow-x-auto bg-gray-900 p-4 text-sm text-gray-100">
                      <code>{block.content}</code>
                    </pre>
                  </div>
                );
              } else if (block.type === 'list') {
                return (
                  <ul key={idx} className="mb-4 space-y-2">
                    {block.items?.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2">
                        <span className="mt-1 text-purple-400">•</span>
                        <span className="text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              } else if (block.type === 'example') {
                return (
                  <div key={idx} className="my-6 rounded-lg border border-green-500/30 bg-green-900/20 p-4">
                    <div className="mb-2 flex items-center gap-2 font-medium text-green-300">
                      <Lightbulb className="h-4 w-4" />
                      Example
                    </div>
                    <div className="text-gray-300">{block.content}</div>
                  </div>
                );
              }
              return null;
            })}
          </div>
        </div>
      )}

      {/* Real-World Usage */}
      {content.realWorldUsage && (
        <div className="mb-8 rounded-xl border border-green-500/30 bg-green-900/20 p-6">
          <div className="mb-4 flex items-center gap-2">
            <Code2 className="h-5 w-5 text-green-400" />
            <h2 className="text-xl font-bold text-white">Real-World Ethereum Usage</h2>
          </div>
          <p className="mb-4 text-gray-300">{content.realWorldUsage.description}</p>
          {content.realWorldUsage.examples && (
            <div className="space-y-3">
              {content.realWorldUsage.examples.map((example, idx) => (
                <div key={idx} className="rounded-lg bg-slate-800/50 p-4">
                  <div className="mb-2 font-medium text-white">{example.title}</div>
                  <div className="text-sm text-gray-400">{example.code}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Exercises */}
      {content.exercises && content.exercises.length > 0 && (
        <div className="mb-8 rounded-xl border border-yellow-500/30 bg-yellow-900/20 p-6">
          <div className="mb-4 flex items-center gap-2">
            <Code2 className="h-5 w-5 text-yellow-400" />
            <h2 className="text-xl font-bold text-white">Practice Exercises</h2>
          </div>
          <p className="mb-6 text-gray-300">Complete these exercises to master the concepts:</p>
          <div className="space-y-6">
            {content.exercises.map((exercise, idx) => (
              <CodeExercise
                key={idx}
                exercise={exercise}
                exerciseNumber={idx + 1}
                onAnswerChange={(answer) => {
                  setExerciseAnswers({ ...exerciseAnswers, [idx]: answer });
                }}
                onSubmit={(answer) => {
                  // Simple validation - in a real app, this would be more sophisticated
                  const isCorrect = !!(exercise.solution && answer.trim().length > 10);
                  setExerciseFeedback({
                    ...exerciseFeedback,
                    [idx]: {
                      correct: isCorrect,
                      message: isCorrect
                        ? '✅ Great job! Your answer looks correct.'
                        : '❌ Try again. Make sure your code is complete.',
                    },
                  });
                }}
                feedback={exerciseFeedback[idx]}
              />
            ))}
          </div>
        </div>
      )}

      {/* Common Mistakes */}
      {content.commonMistakes && content.commonMistakes.length > 0 && (
        <div className="mb-8 rounded-xl border border-orange-500/30 bg-orange-900/20 p-6">
          <div className="mb-4 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-400" />
            <h2 className="text-xl font-bold text-white">Common Mistakes to Avoid</h2>
          </div>
          <div className="space-y-4">
            {content.commonMistakes.map((mistake, idx) => (
              <div key={idx} className="rounded-lg bg-slate-800/50 p-4">
                <div className="mb-2 font-medium text-orange-300">{mistake.mistake}</div>
                <div className="text-sm text-gray-400">{mistake.why}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interview Questions */}
      {content.interviewQuestions && content.interviewQuestions.length > 0 && (
        <div className="mb-8 rounded-xl border border-purple-500/30 bg-purple-900/20 p-6">
          <div className="mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-purple-400" />
            <h2 className="text-xl font-bold text-white">Interview Questions</h2>
          </div>
          <div className="space-y-3">
            {content.interviewQuestions.map((question, idx) => (
              <div key={idx} className="rounded-lg bg-slate-800/50 p-4">
                <div className="mb-2 font-medium text-white">Q: {question.question}</div>
                <div className="text-sm text-gray-400">A: {question.answer}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Resources */}
      {content.resources && (
        <div className="mb-8 rounded-xl border border-blue-500/30 bg-blue-900/20 p-6">
          <div className="mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-400" />
            <h2 className="text-xl font-bold text-white">Resources</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {content.resources.documentation && (
              <div>
                <div className="mb-2 font-medium text-blue-300">📚 Documentation</div>
                <ul className="space-y-1 text-sm">
                  {content.resources.documentation.map((doc, idx) => (
                    <li key={idx} className="text-gray-400">• {doc}</li>
                  ))}
                </ul>
              </div>
            )}
            {content.resources.videos && (
              <div>
                <div className="mb-2 font-medium text-blue-300">🎥 Videos</div>
                <ul className="space-y-1 text-sm">
                  {content.resources.videos.map((video, idx) => (
                    <li key={idx} className="text-gray-400">• {video}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between gap-4">
        <button
          onClick={() => prevLesson && onChangeLesson(prevLesson.id)}
          disabled={!prevLesson}
          className="flex items-center gap-2 rounded-lg bg-slate-700 px-6 py-3 font-medium text-white transition-all hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="h-5 w-5" />
          Previous
        </button>
        <button
          onClick={() => nextLesson && onChangeLesson(nextLesson.id)}
          disabled={!nextLesson}
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-medium text-white transition-all hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next Lesson
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
