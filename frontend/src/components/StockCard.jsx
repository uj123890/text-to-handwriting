import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingUp, TrendingDown, Building2, IndianRupee } from 'lucide-react';

const StockCard = ({ stock, onSwipe }) => {
  const isPositive = stock.change > 0;

  return (
    <div className="stock-card-container w-full max-w-sm mx-auto">
      <Card className="relative h-96 bg-gradient-to-br from-white via-gray-50 to-gray-100 border-2 border-gray-200 shadow-xl rounded-3xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
        {/* Header with company logo and exchange */}
        <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <Building2 className="w-6 h-6 text-gray-700" />
              </div>
              <div>
                <h3 className="font-bold text-lg">{stock.symbol}</h3>
                <Badge variant="secondary" className="text-xs bg-white/20 text-white">
                  {stock.exchange}
                </Badge>
              </div>
            </div>
            <Badge variant="outline" className="bg-white/20 text-white border-white/30">
              {stock.sector}
            </Badge>
          </div>
        </div>

        {/* Main content */}
        <div className="pt-24 p-6 h-full flex flex-col justify-between">
          {/* Company name */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2 leading-tight">
              {stock.name}
            </h2>
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">
              {stock.description}
            </p>
          </div>

          {/* Price section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1">
                <IndianRupee className="w-6 h-6 text-gray-700" />
                <span className="text-3xl font-bold text-gray-900">
                  {stock.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className={`flex items-center space-x-1 px-3 py-1 rounded-full ${
                isPositive 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {isPositive ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span className="font-semibold">
                  {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                </span>
              </div>
            </div>

            {/* Key metrics */}
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-white/60 rounded-xl p-3">
                <div className="text-xs text-gray-500 uppercase tracking-wide">Market Cap</div>
                <div className="font-semibold text-gray-800">{stock.marketCap}</div>
              </div>
              <div className="bg-white/60 rounded-xl p-3">
                <div className="text-xs text-gray-500 uppercase tracking-wide">P/E Ratio</div>
                <div className="font-semibold text-gray-800">{stock.pe}</div>
              </div>
            </div>

            {/* Swipe hint */}
            <div className="flex justify-center items-center space-x-4 pt-2">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 text-sm">←</span>
              </div>
              <span className="text-xs text-gray-500">Swipe to decide</span>
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-sm">→</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default StockCard;