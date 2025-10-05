import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingUp, TrendingDown, Zap } from 'lucide-react';
import { commodities } from '../data/mockData';

const CommoditiesSection = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 mb-6">
        <Zap className="w-6 h-6 text-orange-600" />
        <h2 className="text-2xl font-bold text-gray-900">Commodities & Market Impact</h2>
      </div>

      <div className="grid gap-4">
        {commodities.map((commodity, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">{commodity.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xl font-bold text-gray-800">{commodity.price}</span>
                    <span className="text-sm text-gray-600">{commodity.unit}</span>
                  </div>
                </div>
                <div className={`flex items-center space-x-1 px-3 py-1 rounded-full ${
                  commodity.change > 0 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {commodity.change > 0 ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span className="font-semibold">
                    {commodity.change > 0 ? '+' : ''}{commodity.change.toFixed(1)}%
                  </span>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-3">
                <div className="text-sm text-gray-600 mb-1">Market Impact</div>
                <p className="text-sm text-gray-800 leading-relaxed">
                  {commodity.impact}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Market Impact Summary */}
      <Card className="bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-orange-800">
            <Zap className="w-5 h-5" />
            <span>Key Market Insights</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-1.5"></div>
              <p className="text-gray-700">
                <strong>Oil Price Surge:</strong> Rising crude oil prices may negatively impact airline and transportation stocks while benefiting oil exploration companies.
              </p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-1.5"></div>
              <p className="text-gray-700">
                <strong>Gold Volatility:</strong> Gold price movements often indicate market uncertainty and can affect jewellery and precious metal stocks.
              </p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-1.5"></div>
              <p className="text-gray-700">
                <strong>Natural Gas Impact:</strong> Changes in natural gas prices directly affect power generation and fertilizer company costs.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommoditiesSection;