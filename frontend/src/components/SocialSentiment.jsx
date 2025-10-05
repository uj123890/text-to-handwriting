import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  MessageCircle, 
  TrendingUp, 
  TrendingDown, 
  Hash,
  Users2
} from 'lucide-react';
import { socialSentiment } from '../data/mockData';

const SocialSentiment = ({ selectedStock }) => {
  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'Positive': return 'bg-green-100 text-green-800';
      case 'Negative': return 'bg-red-100 text-red-800';
      case 'Neutral': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'Positive': return <TrendingUp className="w-4 h-4" />;
      case 'Negative': return <TrendingDown className="w-4 h-4" />;
      default: return <MessageCircle className="w-4 h-4" />;
    }
  };

  const filteredSentiment = selectedStock 
    ? socialSentiment.filter(item => item.stock === selectedStock)
    : socialSentiment;

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 mb-6">
        <Users2 className="w-6 h-6 text-purple-600" />
        <h2 className="text-2xl font-bold text-gray-900">Social Sentiment</h2>
      </div>

      <div className="grid gap-4">
        {filteredSentiment.map((item) => (
          <Card key={item.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="font-semibold text-xl text-gray-900">{item.stock}</div>
                  {item.trending && (
                    <Badge variant="outline" className="bg-orange-100 text-orange-800">
                      🔥 Trending
                    </Badge>
                  )}
                </div>
                <Badge variant="outline" className="bg-blue-100 text-blue-800">
                  {item.platform}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Sentiment Score */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {getSentimentIcon(item.sentiment)}
                    <Badge 
                      variant="outline"
                      className={getSentimentColor(item.sentiment)}
                    >
                      {item.sentiment}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Sentiment Score</div>
                    <div className="flex items-center space-x-2">
                      <Progress value={item.score} className="w-20 h-2" />
                      <span className="font-bold text-lg">{item.score}/100</span>
                    </div>
                  </div>
                </div>

                {/* Mentions */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Mentions</span>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="w-4 h-4 text-gray-500" />
                    <span className="font-semibold">{item.mentions.toLocaleString()}</span>
                  </div>
                </div>

                {/* Key Words */}
                <div>
                  <div className="text-sm text-gray-600 mb-2">Trending Keywords</div>
                  <div className="flex flex-wrap gap-2">
                    {item.keyWords.map((word, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        <Hash className="w-3 h-3 mr-1" />
                        {word}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSentiment.length === 0 && (
        <div className="text-center py-8">
          <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500">No social sentiment data available for this stock.</p>
        </div>
      )}
    </div>
  );
};

export default SocialSentiment;