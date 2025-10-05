import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Target, 
  IndianRupee,
  Building2,
  Calendar,
  Users
} from 'lucide-react';

const StockAnalysis = ({ stock }) => {
  if (!stock) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Select a stock to view detailed analysis</p>
      </div>
    );
  }

  const isPositive = stock.change > 0;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                <Building2 className="w-8 h-8 text-gray-700" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">{stock.name}</h1>
                <div className="flex items-center space-x-3 mt-1">
                  <span className="text-lg">{stock.symbol}</span>
                  <Badge variant="secondary" className="bg-white/20 text-white">
                    {stock.exchange}
                  </Badge>
                  <Badge variant="outline" className="bg-white/20 text-white border-white/30">
                    {stock.sector}
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="flex items-center space-x-2">
                <IndianRupee className="w-6 h-6" />
                <span className="text-3xl font-bold">
                  {stock.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className={`flex items-center space-x-1 mt-1 ${
                isPositive ? 'text-green-200' : 'text-red-200'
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
        </CardContent>
      </Card>

      {/* Analyst Rating & Target */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center space-y-0 pb-2">
            <Target className="w-5 h-5 mr-2 text-blue-600" />
            <CardTitle className="text-lg">Analyst Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Current Rating</span>
                <Badge 
                  variant="outline"
                  className={
                    stock.analystRating === 'Strong Buy' ? 'bg-green-100 text-green-800' :
                    stock.analystRating === 'Buy' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }
                >
                  {stock.analystRating}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Target Price</span>
                <div className="flex items-center space-x-1">
                  <IndianRupee className="w-4 h-4 text-gray-600" />
                  <span className="font-semibold">{stock.targetPrice}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Upside Potential</span>
                <span className="font-semibold text-green-600">
                  {((stock.targetPrice - stock.price) / stock.price * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center space-y-0 pb-2">
            <BarChart3 className="w-5 h-5 mr-2 text-purple-600" />
            <CardTitle className="text-lg">Technical Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">RSI (14)</span>
                <div className="flex items-center space-x-2">
                  <Progress value={stock.technicals.rsi} className="w-16 h-2" />
                  <span className="text-sm font-semibold">{stock.technicals.rsi}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">MACD</span>
                <Badge 
                  variant="outline"
                  className={
                    stock.technicals.macd === 'Bullish' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }
                >
                  {stock.technicals.macd}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Trend</span>
                <span className="font-semibold">{stock.technicals.trend}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fundamentals */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-green-600" />
            <span>Key Fundamentals</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600">Revenue</div>
              <div className="font-bold text-lg">{stock.fundamentals.revenue}</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600">Net Profit</div>
              <div className="font-bold text-lg">{stock.fundamentals.netProfit}</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600">EPS</div>
              <div className="font-bold text-lg">₹{stock.fundamentals.eps}</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600">P/E Ratio</div>
              <div className="font-bold text-lg">{stock.pe}</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600">Dividend</div>
              <div className="font-bold text-lg">₹{stock.fundamentals.dividend}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent News */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-orange-600" />
            <span>Recent News & Updates</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {stock.news.map((item, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <p className="text-gray-700 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex space-x-4 justify-center">
        <Button className="flex items-center space-x-2" size="lg">
          <TrendingUp className="w-4 h-4" />
          <span>Add to Watchlist</span>
        </Button>
        <Button variant="outline" className="flex items-center space-x-2" size="lg">
          <Users className="w-4 h-4" />
          <span>View Social Sentiment</span>
        </Button>
      </div>
    </div>
  );
};

export default StockAnalysis;