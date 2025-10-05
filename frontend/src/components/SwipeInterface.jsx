import React, { useState, useEffect } from 'react';
import { indianStocks } from '../data/mockData';
import StockCard from './StockCard';
import { Button } from './ui/button';
import { X, Heart, RotateCcw } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const SwipeInterface = ({ onStockSaved, onStockPassed }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cards, setCards] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setCards(indianStocks);
  }, []);

  const handleSwipe = (direction) => {
    if (isAnimating || currentIndex >= cards.length) return;
    
    setIsAnimating(true);
    const currentStock = cards[currentIndex];

    if (direction === 'right') {
      onStockSaved(currentStock);
      toast({
        title: "Stock Added to Watchlist! 💝",
        description: `${currentStock.symbol} has been saved to your watchlist.`,
      });
    } else {
      onStockPassed(currentStock);
    }

    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
      setIsAnimating(false);
    }, 300);
  };

  const reset = () => {
    setCurrentIndex(0);
    setCards([...indianStocks]);
  };

  const currentStock = cards[currentIndex];

  if (currentIndex >= cards.length) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-6">
        <div className="text-center space-y-3">
          <div className="text-6xl">🎉</div>
          <h2 className="text-2xl font-bold text-gray-800">All caught up!</h2>
          <p className="text-gray-600">You've reviewed all available stocks.</p>
        </div>
        <Button onClick={reset} className="flex items-center space-x-2">
          <RotateCcw className="w-4 h-4" />
          <span>Discover More</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center space-y-6">
      {/* Stock Card */}
      <div className="relative">
        {currentStock && (
          <div 
            className={`transform transition-all duration-300 ${
              isAnimating ? 'scale-95 opacity-50' : 'scale-100 opacity-100'
            }`}
          >
            <StockCard stock={currentStock} />
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex items-center space-x-6">
        <Button
          variant="outline"
          size="lg"
          onClick={() => handleSwipe('left')}
          disabled={isAnimating}
          className="w-16 h-16 rounded-full border-2 border-red-200 hover:border-red-400 hover:bg-red-50 group"
        >
          <X className="w-6 h-6 text-red-500 group-hover:text-red-600" />
        </Button>
        
        <Button
          variant="outline"
          size="lg"
          onClick={() => handleSwipe('right')}
          disabled={isAnimating}
          className="w-16 h-16 rounded-full border-2 border-green-200 hover:border-green-400 hover:bg-green-50 group"
        >
          <Heart className="w-6 h-6 text-green-500 group-hover:text-green-600" />
        </Button>
      </div>

      {/* Progress indicator */}
      <div className="flex space-x-1">
        {cards.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-colors ${
              index <= currentIndex ? 'bg-blue-500' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
      
      <p className="text-sm text-gray-500 text-center">
        {currentIndex + 1} of {cards.length} stocks
      </p>
    </div>
  );
};

export default SwipeInterface;