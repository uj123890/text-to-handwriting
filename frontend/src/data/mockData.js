// Mock data for Indian stock discovery app

export const indianStocks = [
  {
    id: 1,
    symbol: "RELIANCE",
    name: "Reliance Industries Ltd",
    price: 2456.75,
    change: 45.30,
    changePercent: 1.88,
    marketCap: "16,60,234 Cr",
    exchange: "NSE",
    sector: "Oil & Gas",
    logo: "https://img.icons8.com/color/96/oil-industry.png",
    pe: 24.5,
    pb: 1.8,
    roe: 12.4,
    debt: 2.1,
    revenue: "7,92,000 Cr",
    profit: "60,705 Cr",
    description: "India's largest private sector company with interests in petrochemicals, oil & gas, telecom, and retail.",
    fundamentals: {
      revenue: "7,92,000 Cr",
      netProfit: "60,705 Cr",
      eps: 91.2,
      bookValue: 1356,
      dividend: 8.0
    },
    technicals: {
      rsi: 68.5,
      macd: "Bullish",
      support: 2400,
      resistance: 2500,
      trend: "Uptrend"
    },
    analystRating: "Strong Buy",
    targetPrice: 2650,
    news: [
      "Reliance announces new green energy projects worth ₹75,000 crores",
      "Jio Platforms revenue grows 12% YoY in Q4"
    ]
  },
  {
    id: 2,
    symbol: "TCS",
    name: "Tata Consultancy Services",
    price: 3542.80,
    change: -28.45,
    changePercent: -0.80,
    marketCap: "12,85,456 Cr",
    exchange: "NSE",
    sector: "IT Services",
    logo: "https://img.icons8.com/color/96/computer.png",
    pe: 28.2,
    pb: 12.5,
    roe: 44.1,
    debt: 0.1,
    revenue: "2,25,458 Cr",
    profit: "42,867 Cr",
    description: "India's largest IT services company providing business solutions and technology services globally.",
    fundamentals: {
      revenue: "2,25,458 Cr",
      netProfit: "42,867 Cr",
      eps: 118.7,
      bookValue: 284,
      dividend: 25.0
    },
    technicals: {
      rsi: 45.2,
      macd: "Bearish",
      support: 3450,
      resistance: 3600,
      trend: "Sideways"
    },
    analystRating: "Buy",
    targetPrice: 3800,
    news: [
      "TCS wins $2.25 billion deal from Phoenix Group",
      "Strong demand for cloud and digital transformation services"
    ]
  },
  {
    id: 3,
    symbol: "HDFCBANK",
    name: "HDFC Bank Ltd",
    price: 1689.25,
    change: 12.40,
    changePercent: 0.74,
    marketCap: "12,78,965 Cr",
    exchange: "NSE",
    sector: "Banking",
    logo: "https://img.icons8.com/color/96/bank.png",
    pe: 18.5,
    pb: 2.8,
    roe: 17.2,
    debt: 0.0,
    revenue: "1,85,467 Cr",
    profit: "48,976 Cr",
    description: "India's largest private sector bank by assets, known for strong digital banking services.",
    fundamentals: {
      revenue: "1,85,467 Cr",
      netProfit: "48,976 Cr",
      eps: 91.5,
      bookValue: 605,
      dividend: 19.5
    },
    technicals: {
      rsi: 72.1,
      macd: "Bullish",
      support: 1650,
      resistance: 1720,
      trend: "Uptrend"
    },
    analystRating: "Strong Buy",
    targetPrice: 1850,
    news: [
      "HDFC Bank reports 20% growth in advances for Q4",
      "Digital banking adoption increases by 35%"
    ]
  },
  {
    id: 4,
    symbol: "INFY",
    name: "Infosys Ltd",
    price: 1456.90,
    change: 23.15,
    changePercent: 1.61,
    marketCap: "6,05,234 Cr",
    exchange: "NSE",
    sector: "IT Services",
    logo: "https://img.icons8.com/color/96/software.png",
    pe: 24.8,
    pb: 7.2,
    roe: 29.5,
    debt: 0.0,
    revenue: "1,82,458 Cr",
    profit: "25,867 Cr",
    description: "Leading global IT services and consulting company with strong AI and automation capabilities.",
    fundamentals: {
      revenue: "1,82,458 Cr",
      netProfit: "25,867 Cr",
      eps: 62.1,
      bookValue: 205,
      dividend: 38.0
    },
    technicals: {
      rsi: 65.8,
      macd: "Bullish",
      support: 1420,
      resistance: 1500,
      trend: "Uptrend"
    },
    analystRating: "Buy",
    targetPrice: 1600,
    news: [
      "Infosys partners with Microsoft for AI solutions",
      "Strong Q4 results driven by digital transformation deals"
    ]
  },
  {
    id: 5,
    symbol: "ICICIBANK",
    name: "ICICI Bank Ltd",
    price: 1145.60,
    change: -8.25,
    changePercent: -0.71,
    marketCap: "8,01,234 Cr",
    exchange: "NSE",
    sector: "Banking",
    logo: "https://img.icons8.com/color/96/bank-building.png",
    pe: 16.2,
    pb: 2.1,
    roe: 15.8,
    debt: 0.0,
    revenue: "1,72,458 Cr",
    profit: "37,867 Cr",
    description: "India's second-largest private sector bank with strong retail and corporate banking services.",
    fundamentals: {
      revenue: "1,72,458 Cr",
      netProfit: "37,867 Cr",
      eps: 81.2,
      bookValue: 545,
      dividend: 10.0
    },
    technicals: {
      rsi: 42.5,
      macd: "Bearish",
      support: 1120,
      resistance: 1180,
      trend: "Sideways"
    },
    analystRating: "Hold",
    targetPrice: 1200,
    news: [
      "ICICI Bank's NPA ratio improves to 2.8%",
      "Strong growth in home loan portfolio"
    ]
  }
];

export const marketNews = [
  {
    id: 1,
    title: "RBI keeps repo rate unchanged at 6.5% in latest policy meet",
    summary: "Central bank maintains accommodative stance amid inflation concerns",
    time: "2 hours ago",
    category: "Policy",
    impact: "High"
  },
  {
    id: 2,
    title: "Budget 2024: Capital gains tax restructured for equity investments",
    summary: "New tax structure aims to boost long-term investments in equity markets",
    time: "4 hours ago",
    category: "Policy",
    impact: "High"
  },
  {
    id: 3,
    title: "Crude oil prices surge 3% on Middle East tensions",
    summary: "Rising oil prices could impact Indian OMCs and inflation outlook",
    time: "6 hours ago",
    category: "Commodities",
    impact: "Medium"
  },
  {
    id: 4,
    title: "Monsoon forecast: IMD predicts normal rainfall for 2024",
    summary: "Good monsoon prospects boost agriculture and FMCG sector outlook",
    time: "8 hours ago",
    category: "Economy",
    impact: "Medium"
  },
  {
    id: 5,
    title: "SEBI introduces new regulations for F&O trading",
    summary: "Enhanced risk management measures for derivative trading",
    time: "1 day ago",
    category: "Regulation",
    impact: "Medium"
  }
];

export const commodities = [
  {
    name: "Crude Oil",
    price: "₹6,845",
    change: 2.8,
    unit: "per barrel",
    impact: "Negative for OMCs, Airlines | Positive for Oil Exploration"
  },
  {
    name: "Gold",
    price: "₹65,420",
    change: -1.2,
    unit: "per 10g",
    impact: "Safe haven demand affects jewellery stocks"
  },
  {
    name: "Silver",
    price: "₹78,560",
    change: 1.8,
    unit: "per kg",
    impact: "Industrial demand affects metal stocks"
  },
  {
    name: "Natural Gas",
    price: "₹285",
    change: -0.5,
    unit: "per mmbtu",
    impact: "Input cost for power, fertilizer companies"
  }
];

export const socialSentiment = [
  {
    id: 1,
    stock: "RELIANCE",
    platform: "Twitter",
    sentiment: "Positive",
    mentions: 1250,
    score: 78,
    trending: true,
    keyWords: ["green energy", "expansion", "digital"]
  },
  {
    id: 2,
    stock: "TCS",
    platform: "LinkedIn",
    sentiment: "Neutral",
    mentions: 890,
    score: 65,
    trending: false,
    keyWords: ["AI", "automation", "growth"]
  },
  {
    id: 3,
    stock: "HDFCBANK",
    platform: "Reddit",
    sentiment: "Positive",
    mentions: 567,
    score: 82,
    trending: true,
    keyWords: ["digital banking", "results", "dividend"]
  }
];

export const upcomingEvents = [
  {
    date: "2024-01-15",
    event: "Reliance Q3 Results",
    impact: "High",
    stocks: ["RELIANCE"]
  },
  {
    date: "2024-01-18",
    event: "RBI MPC Meeting",
    impact: "High",
    stocks: ["HDFCBANK", "ICICIBANK", "SBIN"]
  },
  {
    date: "2024-01-22",
    event: "TCS Q3 Results",
    impact: "Medium",
    stocks: ["TCS", "INFY", "WIPRO"]
  },
  {
    date: "2024-01-25",
    event: "Budget 2024 Announcement",
    impact: "Very High",
    stocks: ["All Sectors"]
  }
];

export const watchlist = [];