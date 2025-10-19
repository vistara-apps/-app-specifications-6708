import React, { useState } from 'react';
import { Trophy, Star, Medal, Award } from 'lucide-react';

interface NFT {
  id: string;
  name: string;
  description: string;
  image: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  earnedDate: string;
  category: string;
}

const NFTGallery: React.FC = () => {
  const [selectedNFT, setSelectedNFT] = useState<NFT | null>(null);

  const nfts: NFT[] = [
    {
      id: '1',
      name: 'Math Master Badge',
      description: 'Awarded for completing all basic math lessons with perfect scores!',
      image: '🏆',
      rarity: 'Epic',
      earnedDate: '2024-01-15',
      category: 'Achievement'
    },
    {
      id: '2',
      name: 'Reading Star',
      description: 'Earned by reading 10 stories and answering all comprehension questions correctly.',
      image: '⭐',
      rarity: 'Rare',
      earnedDate: '2024-01-12',
      category: 'Achievement'
    },
    {
      id: '3',
      name: 'Little Scientist',
      description: 'Completed first science experiment successfully!',
      image: '🔬',
      rarity: 'Common',
      earnedDate: '2024-01-10',
      category: 'Achievement'
    }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Common': return 'from-gray-400 to-gray-600';
      case 'Rare': return 'from-blue-400 to-blue-600';
      case 'Epic': return 'from-purple-400 to-purple-600';
      case 'Legendary': return 'from-yellow-400 to-yellow-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'Common': return 'border-gray-300';
      case 'Rare': return 'border-blue-300';
      case 'Epic': return 'border-purple-300';
      case 'Legendary': return 'border-yellow-300';
      default: return 'border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">My NFT Collection</h2>
        <p className="text-gray-600 mb-6">Your amazing achievements turned into unique digital collectibles!</p>

        {nfts.length === 0 ? (
          <div className="text-center py-12">
            <Trophy className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No NFTs yet</h3>
            <p className="mt-1 text-sm text-gray-500">Complete lessons to earn your first NFT!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {nfts.map((nft) => (
              <div
                key={nft.id}
                onClick={() => setSelectedNFT(nft)}
                className={`bg-white rounded-xl shadow-md overflow-hidden cursor-pointer card-hover border-2 ${getRarityBorder(nft.rarity)}`}
              >
                <div className={`h-48 bg-gradient-to-r ${getRarityColor(nft.rarity)} flex items-center justify-center`}>
                  <span className="text-6xl">{nft.image}</span>
                </div>
                
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-gray-900 truncate">{nft.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getRarityColor(nft.rarity)} text-white`}>
                      {nft.rarity}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{nft.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{nft.category}</span>
                    <span>{new Date(nft.earnedDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* NFT Detail Modal */}
      {selectedNFT && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className={`h-64 bg-gradient-to-r ${getRarityColor(selectedNFT.rarity)} rounded-lg flex items-center justify-center mb-4`}>
              <span className="text-8xl">{selectedNFT.image}</span>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedNFT.name}</h3>
            <p className="text-gray-600 mb-4">{selectedNFT.description}</p>
            
            <div className="space-y-2 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-500">Rarity:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getRarityColor(selectedNFT.rarity)} text-white`}>
                  {selectedNFT.rarity}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Category:</span>
                <span className="font-medium">{selectedNFT.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Earned:</span>
                <span className="font-medium">{new Date(selectedNFT.earnedDate).toLocaleDateString()}</span>
              </div>
            </div>
            
            <button
              onClick={() => setSelectedNFT(null)}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Coming Soon Section */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">🎯 Upcoming NFTs</h3>
        <p className="text-gray-600 mb-4">Keep learning to unlock these amazing rewards!</p>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-white/50 rounded-lg">
            <div className="text-2xl mb-1">🎨</div>
            <div className="text-xs font-medium">Art Master</div>
          </div>
          <div className="text-center p-3 bg-white/50 rounded-lg">
            <div className="text-2xl mb-1">🎵</div>
            <div className="text-xs font-medium">Music Wizard</div>
          </div>
          <div className="text-center p-3 bg-white/50 rounded-lg">
            <div className="text-2xl mb-1">🏛️</div>
            <div className="text-xs font-medium">History Explorer</div>
          </div>
          <div className="text-center p-3 bg-white/50 rounded-lg">
            <div className="text-2xl mb-1">🌟</div>
            <div className="text-xs font-medium">Ultimate Scholar</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NFTGallery;