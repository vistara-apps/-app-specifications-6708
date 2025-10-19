import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import ParentDashboard from './components/ParentDashboard';
import { User, UserCog } from 'lucide-react';

function App() {
  const { isConnected } = useAccount();
  const [userType, setUserType] = useState<'child' | 'parent' | null>(null);
  const [showTypeSelection, setShowTypeSelection] = useState(false);

  useEffect(() => {
    if (isConnected && !userType) {
      setShowTypeSelection(true);
    }
  }, [isConnected, userType]);

  const handleUserTypeSelect = (type: 'child' | 'parent') => {
    setUserType(type);
    setShowTypeSelection(false);
  };

  if (!isConnected) {
    return <LandingPage />;
  }

  if (showTypeSelection) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
        <div className="bg-white rounded-xl p-8 max-w-md w-full shadow-card">
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
            Welcome to EduQuest X!
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Are you a child ready to learn or a parent managing your child's progress?
          </p>
          
          <div className="space-y-4">
            <button
              onClick={() => handleUserTypeSelect('child')}
              className="w-full flex items-center justify-center gap-3 bg-blue-500 hover:bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold transition-colors"
            >
              <User size={24} />
              I'm a Child (5-10 years)
            </button>
            
            <button
              onClick={() => handleUserTypeSelect('parent')}
              className="w-full flex items-center justify-center gap-3 bg-purple-500 hover:bg-purple-600 text-white py-4 px-6 rounded-lg font-semibold transition-colors"
            >
              <UserCog size={24} />
              I'm a Parent
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg"></div>
              <h1 className="text-xl font-bold text-gray-900">EduQuest X</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => setUserType(userType === 'child' ? 'parent' : 'child')}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                Switch to {userType === 'child' ? 'Parent' : 'Child'} View
              </button>
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {userType === 'child' ? <Dashboard /> : <ParentDashboard />}
    </div>
  );
}

export default App;