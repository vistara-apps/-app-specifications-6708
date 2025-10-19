import React, { useState } from 'react';
import { ChevronRight, Lock, Star, Play } from 'lucide-react';
import ProgressRing from './ProgressRing';

interface Lesson {
  id: number;
  title: string;
  description: string;
  difficulty: string;
  completed: boolean;
  locked: boolean;
  color: string;
  icon: string;
  progress: number;
}

interface LessonCardProps {
  lesson: Lesson;
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const handleStartLesson = () => {
    if (lesson.locked) return;
    setIsPlaying(true);
    // Simulate lesson progress
    setTimeout(() => {
      setIsPlaying(false);
      // Could trigger NFT reward here
    }, 3000);
  };

  return (
    <div className={`bg-white rounded-xl shadow-md overflow-hidden card-hover ${lesson.locked ? 'opacity-60' : ''}`}>
      <div className={`h-32 bg-gradient-to-r ${lesson.color} relative`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl">{lesson.icon}</span>
        </div>
        
        {lesson.locked && (
          <div className="absolute top-3 right-3 w-8 h-8 bg-black/30 rounded-full flex items-center justify-center">
            <Lock className="text-white" size={16} />
          </div>
        )}

        {lesson.completed && (
          <div className="absolute top-3 right-3 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
            <Star className="text-white" size={16} />
          </div>
        )}

        <div className="absolute bottom-3 left-3">
          <ProgressRing
            progress={lesson.progress}
            size={32}
            strokeWidth={3}
            color="text-white"
          />
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-gray-900">{lesson.title}</h3>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(lesson.difficulty)}`}>
            {lesson.difficulty}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4">{lesson.description}</p>

        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            {lesson.progress}% complete
          </div>
          
          <button
            onClick={handleStartLesson}
            disabled={lesson.locked || isPlaying}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              lesson.locked
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : isPlaying
                ? 'bg-blue-100 text-blue-600'
                : lesson.completed
                ? 'bg-green-100 text-green-600 hover:bg-green-200'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {isPlaying ? (
              <>
                <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                Playing...
              </>
            ) : lesson.locked ? (
              <>
                <Lock size={16} />
                Locked
              </>
            ) : lesson.completed ? (
              <>
                <Star size={16} />
                Review
              </>
            ) : (
              <>
                <Play size={16} />
                {lesson.progress > 0 ? 'Continue' : 'Start'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LessonCard;