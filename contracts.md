# StockSwipe India - API Contracts & Integration Plan

## Overview
This document outlines the API contracts, mock data integration points, and backend implementation plan for the Indian stock discovery app.

## Current Mock Data Sources
The following data is currently mocked in `/frontend/src/data/mockData.js`:

### 1. Indian Stocks Data (`indianStocks`)
- **Mock Location**: `mockData.js`
- **Fields**: symbol, name, price, change, changePercent, marketCap, exchange, sector, fundamentals, technicals, analystRating, news
- **Real Data Source**: Yahoo Finance API / Indian stock broker APIs (NSE/BSE)

### 2. Market News (`marketNews`)
- **Mock Location**: `mockData.js`
- **Fields**: title, summary, time, category, impact
- **Real Data Source**: Financial news APIs (Economic Times, MoneyControl, etc.)

### 3. Social Sentiment (`socialSentiment`)
- **Mock Location**: `mockData.js`
- **Fields**: stock, platform, sentiment, mentions, score, keywords
- **Real Data Source**: Twitter API, Reddit API, LinkedIn scraping

### 4. Commodities (`commodities`)
- **Mock Location**: `mockData.js`
- **Fields**: name, price, change, unit, impact
- **Real Data Source**: Commodity price APIs

### 5. Upcoming Events (`upcomingEvents`)
- **Mock Location**: `mockData.js`
- **Fields**: date, event, impact, stocks
- **Real Data Source**: Financial calendar APIs

## API Endpoints to Implement

### Stock Discovery & Management
```
GET /api/stocks/discover
- Returns paginated list of Indian stocks for discovery
- Query params: sector, exchange, limit, offset

GET /api/stocks/:symbol
- Returns detailed stock information
- Includes fundamentals, technicals, news, sentiment

POST /api/watchlist
- Adds stock to user's watchlist
- Body: { stockId, userId }

DELETE /api/watchlist/:stockId
- Removes stock from watchlist

GET /api/watchlist/:userId
- Returns user's watchlist with latest prices
```

### News & Market Data
```
GET /api/news
- Returns latest market news
- Query params: category, impact, limit

GET /api/commodities
- Returns latest commodity prices and market impact

GET /api/events/upcoming
- Returns upcoming market events and earnings
```

### Social Sentiment
```
GET /api/sentiment/:symbol
- Returns social sentiment analysis for a stock
- Aggregates data from Twitter, Reddit, LinkedIn

GET /api/sentiment/trending
- Returns currently trending stocks on social media
```

### Stock Analysis
```
GET /api/analysis/:symbol
- Returns comprehensive stock analysis
- Includes fundamentals, technicals, analyst ratings
- Target price and recommendations
```

## Database Schema

### Collections needed in MongoDB:

#### stocks
```javascript
{
  _id: ObjectId,
  symbol: "RELIANCE",
  name: "Reliance Industries Ltd",
  exchange: "NSE",
  sector: "Oil & Gas",
  currentPrice: 2456.75,
  marketCap: "16,60,234 Cr",
  fundamentals: {
    pe: 24.5,
    pb: 1.8,
    roe: 12.4,
    eps: 91.2,
    revenue: "7,92,000 Cr",
    netProfit: "60,705 Cr"
  },
  technicals: {
    rsi: 68.5,
    macd: "Bullish",
    support: 2400,
    resistance: 2500
  },
  lastUpdated: Date,
  createdAt: Date
}
```

#### news
```javascript
{
  _id: ObjectId,
  title: "News title",
  summary: "News summary",
  category: "Policy|Regulation|Economy|Commodities",
  impact: "High|Medium|Low",
  publishedAt: Date,
  source: "Economic Times",
  affectedStocks: ["RELIANCE", "TCS"]
}
```

#### watchlists
```javascript
{
  _id: ObjectId,
  userId: "user_session_id",
  stocks: [
    {
      stockId: ObjectId,
      addedAt: Date
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

#### sentiment
```javascript
{
  _id: ObjectId,
  symbol: "RELIANCE",
  platform: "Twitter|Reddit|LinkedIn",
  sentiment: "Positive|Negative|Neutral",
  score: 78,
  mentions: 1250,
  keywords: ["green energy", "expansion"],
  analyzedAt: Date
}
```

## Frontend-Backend Integration Plan

### 1. Replace Mock Data Import
Current:
```javascript
import { indianStocks } from '../data/mockData';
```

Replace with:
```javascript
const fetchStocks = async () => {
  const response = await axios.get(`${API}/stocks/discover`);
  return response.data;
};
```

### 2. Component Updates Required

#### SwipeInterface.jsx
- Replace `indianStocks` with API call to `/api/stocks/discover`
- Implement pagination for infinite scroll
- Add loading states and error handling

#### StockAnalysis.jsx
- Fetch detailed stock data from `/api/analysis/:symbol`
- Real-time price updates via WebSocket (future enhancement)

#### NewsSection.jsx
- Replace `marketNews` with `/api/news`
- Add real-time news updates

#### SocialSentiment.jsx
- Replace `socialSentiment` with `/api/sentiment/:symbol`
- Add trending stocks section

#### CommoditiesSection.jsx
- Replace `commodities` with `/api/commodities`
- Real-time commodity price updates

#### Watchlist.jsx
- Implement user session management
- CRUD operations for watchlist management

### 3. State Management
- Implement React Context for global state management
- User session handling (localStorage/cookies)
- Real-time data updates with periodic API calls

### 4. Error Handling & Loading States
- Add skeleton loaders for all components
- Implement retry logic for failed API calls
- User-friendly error messages
- Offline mode support

## Integration Priority

### Phase 1: Core Stock Discovery
1. Implement stock discovery API
2. Replace mock stock data
3. Basic watchlist functionality

### Phase 2: Market Data Integration
1. News API integration
2. Commodities data
3. Upcoming events

### Phase 3: Advanced Features
1. Social sentiment analysis
2. Real-time price updates
3. Advanced analytics

### Phase 4: Performance & Enhancement
1. Caching strategies
2. WebSocket implementation
3. Push notifications
4. Mobile app considerations

## Notes
- All mock data is realistic and represents actual Indian market scenarios
- Currency is in INR (Indian Rupees)
- Stock symbols follow NSE/BSE naming conventions
- Market timings should consider IST (Indian Standard Time)
- Consider market holidays and trading hours for real-time data