import React, { useState } from 'react';
import { Star, Book, Trophy, Gamepad2, ChevronRight, Lock } from 'lucide-react';
import LessonCard from './LessonCard';
import ProgressRing from './ProgressRing';
import NFTGallery from './NFTGallery';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'lessons' | 'progress' | 'nfts'>('lessons');
  const [userProgress] = useState({
    totalLessons: 12,
    completedLessons: 7,
    currentStreak: 5,
    totalNFTs: 3,
    level: 2,
    exp: 450,
    nextLevelExp: 600
  });

  const lessons = [
    {
      id: 1,
      title: 'Math Adventures',
      description: 'Learn counting and basic addition',
      difficulty: 'Easy',
      completed: true,
      locked: false,
      color: 'from-blue-400 to-blue-600',
      icon: '🔢',
      progress: 100
    },
    {
      id: 2,
      title: 'Reading Safari',
      description: 'Discover letters and words',
      difficulty: 'Easy',
      completed: true,
      locked: false,
      color: 'from-green-400 to-green-600',
      icon: '📚',
      progress: 100
    },
    {
      id: 3,
      title: 'Science Lab',
      description: 'Fun experiments and discoveries',
      difficulty: 'Medium',
      completed: false,
      locked: false,
      color: 'from-purple-400 to-purple-600',
      icon: '🔬',
      progress: 60
    },
    {
      id: 4,
      title: 'Art Studio',
      description: 'Colors, shapes, and creativity',
      difficulty: 'Easy',
      completed: false,
      locked: false,
      color: 'from-pink-400 to-pink-600',
      icon: '🎨',
      progress: 30
    },
    {
      id: 5,
      title: 'History Quest',
      description: 'Travel through time',
      difficulty: 'Hard',
      completed: false,
      locked: true,
      color: 'from-yellow-400 to-yellow-600',
      icon: '🏛️',
      progress: 0
    },
    {
      id: 6,
      title: 'Music Magic',
      description: 'Rhythm, melody, and instruments',
      difficulty: 'Medium',
      completed: false,
      locked: true,
      color: 'from-indigo-400 to-indigo-600',
      icon: '🎵',
      progress: 0
    }
  ];

  const calculateOverallProgress = () => {
    return Math.round((userProgress.completedLessons / userProgress.totalLessons) * 100);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 mb-6 text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
          <div className="mb-4 sm:mb-0">
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Welcome back, Explorer! 🚀</h1>
            <p className="text-blue-100">Ready for another adventure in learning?</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
            <div className="text-2xl font-bold">Level {userProgress.level}</div>
            <div className="text-sm opacity-90">{userProgress.exp}/{userProgress.nextLevelExp} XP</div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Book className="text-blue-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{userProgress.completedLessons}</div>
              <div className="text-sm text-gray-600">Lessons Done</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Star className="text-yellow-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{userProgress.currentStreak}</div>
              <div className="text-sm text-gray-600">Day Streak</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Trophy className="text-purple-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{userProgress.totalNFTs}</div>
              <div className="text-sm text-gray-600">NFT Rewards</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center gap-3">
            <ProgressRing
              progress={calculateOverallProgress()}
              size={40}
              strokeWidth={4}
              color="text-green-600"
            />
            <div>
              <div className="text-2xl font-bold text-gray-900">{calculateOverallProgress()}%</div>
              <div className="text-sm text-gray-600">Complete</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 mb-6 bg-white rounded-lg p-1 shadow-sm">
        <button
          onClick={() => setActiveTab('lessons')}
          className={`flex-1 py-3 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'lessons'
              ? 'bg-blue-500 text-white'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Gamepad2 className="inline-block w-5 h-5 mr-2" />
          Lessons
        </button>
        <button
          onClick={() => setActiveTab('progress')}
          className={`flex-1 py-3 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'progress'
              ? 'bg-blue-500 text-white'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Star className="inline-block w-5 h-5 mr-2" />
          Progress
        </button>
        <button
          onClick={() => setActiveTab('nfts')}
          className={`flex-1 py-3 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'nfts'
              ? 'bg-blue-500 text-white'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Trophy className="inline-block w-5 h-5 mr-2" />
          My NFTs
        </button>
      </div>

      {/* Content */}
      {activeTab === 'lessons' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      )}

      {activeTab === 'progress' && (
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Learning Journey</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Overall Progress</h3>
              <div className="flex items-center justify-center mb-4">
                <ProgressRing
                  progress={calculateOverallProgress()}
                  size={120}
                  strokeWidth={8}
                  color="text-blue-600"
                  showPercentage
                />
              </div>
              <p className="text-center text-gray-600">
                {userProgress.completedLessons} of {userProgress.totalLessons} lessons completed
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Achievements</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <Star className="text-white" size={16} />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Math Master!</div>
                    <div className="text-sm text-gray-600">Completed all basic math lessons</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <Book className="text-white" size={16} />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Reading Rockstar!</div>
                    <div className="text-sm text-gray-600">Finished the reading safari</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                    <Trophy className="text-white" size={16} />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">5-Day Streak!</div>
                    <div className="text-sm text-gray-600">Learning every day this week</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'nfts' && <NFTGallery />}
    </div>
  );
};

export default Dashboard;