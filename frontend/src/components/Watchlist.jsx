import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Heart, 
  TrendingUp, 
  TrendingDown, 
  IndianRupee, 
  Eye,
  Trash2
} from 'lucide-react';

const Watchlist = ({ watchlist, onRemoveFromWatchlist, onViewAnalysis }) => {
  if (!watchlist || watchlist.length === 0) {
    return (
      <div className="text-center py-12">
        <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-600 mb-2">Your Watchlist is Empty</h3>
        <p className="text-gray-500 mb-6">
          Start swiping through stocks to build your watchlist!
        </p>
        <div className="text-sm text-gray-400">
          💡 Tip: Swipe right on interesting stocks to add them here
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Heart className="w-6 h-6 text-red-500" />
          <h2 className="text-2xl font-bold text-gray-900">My Watchlist</h2>
          <Badge variant="secondary">{watchlist.length}</Badge>
        </div>
      </div>

      <div className="grid gap-4">
        {watchlist.map((stock) => {
          const isPositive = stock.change > 0;
          
          return (
            <Card key={stock.id} className="hover:shadow-lg transition-all duration-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                      {stock.symbol.substring(0, 2)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{stock.symbol}</h3>
                      <p className="text-sm text-gray-600 max-w-xs truncate">
                        {stock.name}
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {stock.exchange}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {stock.sector}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center space-x-1 mb-1">
                      <IndianRupee className="w-4 h-4 text-gray-600" />
                      <span className="text-lg font-bold text-gray-900">
                        {stock.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className={`flex items-center space-x-1 text-sm ${
                      isPositive ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {isPositive ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span>
                        {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t">
                  <div className="grid grid-cols-3 gap-4 text-center flex-1">
                    <div>
                      <div className="text-xs text-gray-500">Market Cap</div>
                      <div className="text-sm font-semibold">{stock.marketCap}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">P/E</div>
                      <div className="text-sm font-semibold">{stock.pe}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Rating</div>
                      <div className="text-sm font-semibold">{stock.analystRating}</div>
                    </div>
                  </div>

                  <div className="flex space-x-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onViewAnalysis(stock)}
                      className="flex items-center space-x-1"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Analyze</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onRemoveFromWatchlist(stock.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Watchlist;