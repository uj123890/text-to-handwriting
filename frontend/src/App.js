import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Toaster } from "./components/ui/toaster";
import SwipeInterface from "./components/SwipeInterface";
import NewsSection from "./components/NewsSection";
import StockAnalysis from "./components/StockAnalysis";
import SocialSentiment from "./components/SocialSentiment";
import CommoditiesSection from "./components/CommoditiesSection";
import Watchlist from "./components/Watchlist";
import UpcomingEvents from "./components/UpcomingEvents";
import { 
  TrendingUp, 
  Heart, 
  BarChart3, 
  MessageSquare, 
  Newspaper, 
  Zap,
  Calendar,
  Search
} from "lucide-react";

const Home = () => {
  const [watchlist, setWatchlist] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);
  const [activeTab, setActiveTab] = useState("discover");

  const handleStockSaved = (stock) => {
    setWatchlist(prev => {
      const exists = prev.find(item => item.id === stock.id);
      if (exists) return prev;
      return [...prev, stock];
    });
  };

  const handleStockPassed = (stock) => {
    // Could implement analytics here
    console.log('Stock passed:', stock.symbol);
  };

  const handleRemoveFromWatchlist = (stockId) => {
    setWatchlist(prev => prev.filter(item => item.id !== stockId));
  };

  const handleViewAnalysis = (stock) => {
    setSelectedStock(stock);
    setActiveTab("analysis");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  StockSwipe India
                </h1>
                <p className="text-xs text-gray-600">Discover • Analyze • Invest</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="hidden md:flex items-center space-x-4 text-sm text-gray-600">
                <span>NSE/BSE</span>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Live</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-7 mb-8 bg-white shadow-lg rounded-2xl p-1">
            <TabsTrigger 
              value="discover" 
              className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Discover</span>
            </TabsTrigger>
            <TabsTrigger 
              value="watchlist"
              className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white"
            >
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">Watchlist</span>
            </TabsTrigger>
            <TabsTrigger 
              value="news"
              className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white"
            >
              <Newspaper className="w-4 h-4" />
              <span className="hidden sm:inline">News</span>
            </TabsTrigger>
            <TabsTrigger 
              value="analysis"
              className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white"
            >
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Analysis</span>
            </TabsTrigger>
            <TabsTrigger 
              value="sentiment"
              className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">Social</span>
            </TabsTrigger>
            <TabsTrigger 
              value="commodities"
              className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white"
            >
              <Zap className="w-4 h-4" />
              <span className="hidden sm:inline">Commodities</span>
            </TabsTrigger>
            <TabsTrigger 
              value="events"
              className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white"
            >
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Events</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="discover" className="mt-6">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Discover Indian Stocks</h2>
              <p className="text-gray-600">Swipe right to add to watchlist, left to pass</p>
            </div>
            <SwipeInterface 
              onStockSaved={handleStockSaved}
              onStockPassed={handleStockPassed}
            />
          </TabsContent>

          <TabsContent value="watchlist" className="mt-6">
            <Watchlist 
              watchlist={watchlist}
              onRemoveFromWatchlist={handleRemoveFromWatchlist}
              onViewAnalysis={handleViewAnalysis}
            />
          </TabsContent>

          <TabsContent value="news" className="mt-6">
            <NewsSection />
          </TabsContent>

          <TabsContent value="analysis" className="mt-6">
            <StockAnalysis stock={selectedStock} />
          </TabsContent>

          <TabsContent value="sentiment" className="mt-6">
            <SocialSentiment selectedStock={selectedStock?.symbol} />
          </TabsContent>

          <TabsContent value="commodities" className="mt-6">
            <CommoditiesSection />
          </TabsContent>

          <TabsContent value="events" className="mt-6">
            <UpcomingEvents />
          </TabsContent>
        </Tabs>
      </main>

      <Toaster />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;