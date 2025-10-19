import React, { useState } from 'react';
import { User, CreditCard, BarChart3, Settings, Trophy, Book, Star, TrendingUp } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import ProgressRing from './ProgressRing';

const ParentDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'children' | 'subscription' | 'analytics'>('overview');
  const [subscriptionPaid, setSubscriptionPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const children = [
    {
      id: 1,
      name: 'Emma',
      age: 7,
      avatar: '👧',
      progress: 75,
      completedLessons: 9,
      totalLessons: 12,
      nftsEarned: 4,
      currentStreak: 5,
      lastActive: '2024-01-15',
      favoriteSubject: 'Math'
    },
    {
      id: 2,
      name: 'Alex',
      age: 6,
      avatar: '👦',
      progress: 45,
      completedLessons: 5,
      totalLessons: 12,
      nftsEarned: 2,
      currentStreak: 3,
      lastActive: '2024-01-14',
      favoriteSubject: 'Reading'
    }
  ];

  const handleSubscriptionPayment = async () => {
    try {
      await createSession();
      setSubscriptionPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const subscriptionTiers = [
    {
      name: 'Basic',
      price: '$9.99/month',
      features: ['Up to 2 children', 'Basic lessons', 'Progress tracking', 'Standard NFTs'],
      current: !subscriptionPaid
    },
    {
      name: 'Premium',
      price: '$19.99/month',
      features: ['Unlimited children', 'All lessons', 'Advanced analytics', 'Exclusive NFTs', 'Priority support'],
      current: subscriptionPaid
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="bg-white rounded-xl p-6 mb-6 shadow-md">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Parent Dashboard</h1>
        <p className="text-gray-600">Monitor your children's learning progress and manage your account</p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 mb-6 bg-white rounded-lg p-1 shadow-sm overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-shrink-0 py-3 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'overview'
              ? 'bg-blue-500 text-white'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <BarChart3 className="inline-block w-5 h-5 mr-2" />
          Overview
        </button>
        <button
          onClick={() => setActiveTab('children')}
          className={`flex-shrink-0 py-3 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'children'
              ? 'bg-blue-500 text-white'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <User className="inline-block w-5 h-5 mr-2" />
          Children
        </button>
        <button
          onClick={() => setActiveTab('subscription')}
          className={`flex-shrink-0 py-3 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'subscription'
              ? 'bg-blue-500 text-white'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <CreditCard className="inline-block w-5 h-5 mr-2" />
          Subscription
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex-shrink-0 py-3 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'analytics'
              ? 'bg-blue-500 text-white'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <TrendingUp className="inline-block w-5 h-5 mr-2" />
          Analytics
        </button>
      </div>

      {/* Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <User className="text-blue-600" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{children.length}</div>
                  <div className="text-sm text-gray-600">Active Children</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Book className="text-green-600" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {children.reduce((sum, child) => sum + child.completedLessons, 0)}
                  </div>
                  <div className="text-sm text-gray-600">Total Lessons</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Trophy className="text-purple-600" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {children.reduce((sum, child) => sum + child.nftsEarned, 0)}
                  </div>
                  <div className="text-sm text-gray-600">NFTs Earned</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Star className="text-yellow-600" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {Math.max(...children.map(child => child.currentStreak))}
                  </div>
                  <div className="text-sm text-gray-600">Best Streak</div>
                </div>
              </div>
            </div>
          </div>

          {/* Children Overview */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Children Progress</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {children.map((child) => (
                <div key={child.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-2xl">
                      {child.avatar}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{child.name}, {child.age}</h3>
                      <p className="text-sm text-gray-600">Loves {child.favoriteSubject}</p>
                    </div>
                    <div className="ml-auto">
                      <ProgressRing
                        progress={child.progress}
                        size={48}
                        strokeWidth={4}
                        color="text-blue-600"
                        showPercentage
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="font-semibold text-gray-900">{child.completedLessons}</div>
                      <div className="text-xs text-gray-600">Lessons</div>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{child.nftsEarned}</div>
                      <div className="text-xs text-gray-600">NFTs</div>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{child.currentStreak}</div>
                      <div className="text-xs text-gray-600">Streak</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'children' && (
        <div className="space-y-6">
          {children.map((child) => (
            <div key={child.id} className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-3xl">
                  {child.avatar}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900">{child.name}</h2>
                  <p className="text-gray-600">Age {child.age} • Last active: {new Date(child.lastActive).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <ProgressRing
                    progress={child.progress}
                    size={80}
                    strokeWidth={6}
                    color="text-blue-600"
                    showPercentage
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{child.completedLessons}</div>
                  <div className="text-sm text-gray-600">Completed Lessons</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{child.nftsEarned}</div>
                  <div className="text-sm text-gray-600">NFTs Earned</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">{child.currentStreak}</div>
                  <div className="text-sm text-gray-600">Day Streak</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{child.favoriteSubject}</div>
                  <div className="text-sm text-gray-600">Favorite Subject</div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold text-gray-900 mb-2">Recent Achievements</h3>
                <div className="flex gap-2 flex-wrap">
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                    📚 Reading Master
                  </span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                    🔢 Math Wizard
                  </span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                    🏆 5-Day Streak
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'subscription' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Subscription Management</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {subscriptionTiers.map((tier) => (
                <div
                  key={tier.name}
                  className={`border-2 rounded-xl p-6 ${
                    tier.current ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{tier.name}</h3>
                    {tier.current && (
                      <span className="px-3 py-1 bg-blue-500 text-white rounded-full text-sm font-medium">
                        Current Plan
                      </span>
                    )}
                  </div>
                  
                  <div className="text-3xl font-bold text-gray-900 mb-4">{tier.price}</div>
                  
                  <ul className="space-y-2 mb-6">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-600">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  {!tier.current && (
                    <button
                      onClick={handleSubscriptionPayment}
                      className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-colors"
                    >
                      Upgrade to {tier.name}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {subscriptionPaid && (
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-green-800 font-medium">
                    Payment successful! Your Premium subscription is now active.
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment History</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">Premium Subscription</div>
                  <div className="text-sm text-gray-600">January 15, 2024</div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-gray-900">$19.99</div>
                  <div className="text-sm text-green-600">Paid</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Learning Analytics</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Progress</h3>
                <div className="space-y-3">
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => (
                    <div key={day} className="flex items-center gap-3">
                      <div className="w-20 text-sm text-gray-600">{day}</div>
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${Math.random() * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject Performance</h3>
                <div className="space-y-4">
                  {['Math', 'Reading', 'Science', 'Art'].map((subject) => (
                    <div key={subject} className="flex items-center justify-between">
                      <span className="text-gray-700">{subject}</span>
                      <div className="flex items-center gap-2">
                        <ProgressRing
                          progress={Math.random() * 100}
                          size={32}
                          strokeWidth={3}
                          color="text-blue-600"
                        />
                        <span className="text-sm text-gray-600">
                          {Math.round(Math.random() * 100)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Insights & Recommendations</h3>
            <div className="space-y-3">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900">📈 Great Progress!</h4>
                <p className="text-blue-700 text-sm">Emma has completed 3 lessons this week. Keep up the excellent work!</p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg">
                <h4 className="font-medium text-yellow-900">💡 Suggestion</h4>
                <p className="text-yellow-700 text-sm">Alex shows strong interest in reading. Consider unlocking advanced reading modules.</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-medium text-green-900">🎯 Goal Achieved</h4>
                <p className="text-green-700 text-sm">Both children maintained their learning streak for 5 consecutive days!</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParentDashboard;