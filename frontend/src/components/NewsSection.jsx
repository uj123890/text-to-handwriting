import React from 'react';
import { Card, CardHeader, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Clock, TrendingUp } from 'lucide-react';
import { marketNews } from '../data/mockData';

const NewsSection = () => {
  const getImpactColor = (impact) => {
    switch (impact) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Policy': return 'bg-blue-100 text-blue-800';
      case 'Regulation': return 'bg-purple-100 text-purple-800';
      case 'Economy': return 'bg-green-100 text-green-800';
      case 'Commodities': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 mb-6">
        <TrendingUp className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900">Market News & Updates</h2>
      </div>

      <div className="grid gap-4">
        {marketNews.map((news) => (
          <Card key={news.id} className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between space-x-3">
                <h3 className="font-semibold text-gray-900 leading-snug flex-1">
                  {news.title}
                </h3>
                <div className="flex flex-col space-y-1 flex-shrink-0">
                  <Badge 
                    variant="outline" 
                    className={getCategoryColor(news.category)}
                  >
                    {news.category}
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className={getImpactColor(news.impact)}
                  >
                    {news.impact} Impact
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-gray-600 mb-3">{news.summary}</p>
              <div className="flex items-center text-sm text-gray-500">
                <Clock className="w-4 h-4 mr-1" />
                {news.time}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default NewsSection;