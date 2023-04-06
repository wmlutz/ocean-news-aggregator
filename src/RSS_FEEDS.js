const RSS_FEEDS = [
  {
    source: 'Financial Times',
    url: 'https://www.ft.com/myft/following/5791fb46-1737-4d35-bb52-1ef89a1aab4e.rss'
  },
  {
    source: 'Canary Media',
    url: 'https://www.canarymedia.com/rss.rss'
  },
  {
    source: 'TechCrunch',
    url: 'https://techcrunch.com/feed/'
  },
  {
    source: 'BioMass Magazine',
    url: 'https://biomassmagazine.com/rss.xml'
  },
  {
    source: 'PR Newswire - Environment',
    url: 'https://www.prnewswire.com/rss/environment-latest-news/environment-latest-news-list.rss'
  },
  {
    source: 'PR Newswire - All News',
    url: 'https://www.prnewswire.com/rss/news-releases-list.rss'
  },
  {
    source: 'PR Newswire - Business',
    url: 'https://www.prnewswire.com/rss/business-technology-latest-news/business-technology-latest-news-list.rss'
  },
  {
    source: 'PR Newswire - All',
    url: 'https://www.prnewswire.com/rss/all-news-releases-from-PR-newswire-news.rss'
  },
  {
    source: 'Newswire',
    url: 'https://www.newswire.com/newsroom/rss/all'
  },
  {
    source: 'PR',
    url: 'https://www.pr.com/rss/press-releases.xml'
  },
  {
    source: 'Open PR',
    url: 'https://www.openpr.com/rss.php'
  },
  {
    source: 'MarineLink',
    url: 'https://www.marinelink.com/news/rss'
  },
  {
    source: 'Oceanbites',
    url: 'https://oceanbites.org/feed/'
  },
  {
    source: 'Inhabitat',
    url: 'https://inhabitat.com/feed/'
  },
  {
    source: 'CleanTechnica',
    url: 'https://cleantechnica.com/feed/'
  },
  {
    source: 'GreenBiz',
    url: 'https://www.greenbiz.com/rss.xml'
  },
  {
    source: 'AlleyWatch',
    url: 'https://www.alleywatch.com/category/startups/feed/'
  },
  {
    source: 'Silicon Canals',
    url: 'https://siliconcanals.com/news/startups/feed/'
  },
  {
    source: 'Grit Daily',
    url: 'https://gritdaily.com/feed/'
  },
  {
    source: 'Startup News',
    url: 'https://startupnews.com.au/feed/'
  },
  {
    source: 'Food Dive',
    url: 'https://www.fooddive.com/feeds/news/'
  },
  { 
    source: 'PV Tech',
    url: 'https://www.pv-tech.org/feed/'
  },
  { 
    source: 'Finmes',
    url: 'https://www.finsmes.com/feed'
  },
  {
    source: 'Tech.eu',
    url: 'https://tech.eu/feed'
  },
  { 
    source: 'Silicon Canals',
    url: 'https://siliconcanals.com/feed/'
  },
  {
    source: 'Pulse 2.0',
    url: 'https://pulse2.com/feed/'
  },
  { 
    source: 'The Vegconomist',
    url: 'https://vegconomist.com/feed/'
  },
  {  
    source:'Undercurrent News',
    url: 'https://www.undercurrentnews.com/feed/'
  },
  {  
    source: 'Intrafish',
    url: 'https://services.intrafish.com/api/feed/rss'
  },
  { // NEEDS TESTING
    source: 'ESG Today',
    url: 'https://www.esgtoday.com/feed/'
  },
  {
    source: 'Recycling Today',
    url: 'https://www.recyclingtoday.com/rss/'
  },
  {
    source: 'Waste Today',
    url: 'https://www.wastetodaymagazine.com/rss/'
  },
  {
    source: 'FinTech Finance News',
    url: 'https://ffnews.com/feed/'
  }, {
    source: 'Tech in Asia',
    url: 'https://feeds.feedburner.com/techinasia'
  },
  {
    source: 'FinTech Global',
    url: 'https://fintech.global/feed/'
  }, {
    source: 'WRAL Tech Wire',
    url: 'https://wraltechwire.com/feed/'
  },
  {
    source: 'Biz Journals',
    url: 'https://rss.bizjournals.com/feed/32a2e2474000a848f47148658adff5fdd24ba546/9688?market=all&selectortype=channel&selectorvalue=1,6,2,3,4,13,17,5,9,10,18,7,11,12,14,15,8,16'
  },
  {
    source: "Crunchbase News",
    url: 'https://news.crunchbase.com/feed/'
  }, {
    source: 'Ag Funder News',
    url: 'https://agfundernews.com/feed'
  }, {
    source: 'EU Startups News',
    url: 'https://feeds.feedburner.com/eu-startups'
  },{
    source: 'Reuters',
    url: 'https://www.reutersagency.com/feed/'
  },
  {
    source: 'NewsWire',
    url: 'https://www.newswire.com/newsroom/rss/custom/all-press-releases'
  },
  {
    source: 'GlobeNewsWire',
    url: 'https://www.globenewswire.com/RssFeed/industry/9000-Technology/feedTitle/GlobeNewswire%20-%20Industry%20News%20on%20Technology'
  },
  {
    source: 'GlobeNewsWire',
    url: 'https://www.globenewswire.com/RssFeed/industry/9572-Computer%20Hardware/feedTitle/GlobeNewswire%20-%20Industry%20News%20on%20Computer%20Hardware'
  },
  {
    source: 'GlobeNewsWire',
    url: 'https://www.globenewswire.com/RssFeed/industry/9537-Software/feedTitle/GlobeNewswire%20-%20Industry%20News%20on%20Software'
  },
  {
    source: 'GlobeNewsWire',
    url: 'https://www.globenewswire.com/RssFeed/industry/7537-Alternative%20Electricity/feedTitle/GlobeNewswire%20-%20Industry%20News%20on%20Alternative%20Electricity'
  },
  {
    source: 'GlobeNewsWire',
    url: 'https://www.globenewswire.com/RssFeed/industry/7577-Water/feedTitle/GlobeNewswire%20-%20Industry%20News%20on%20Water'
  },
  {
    source: 'GlobeNewsWire',
    url: 'https://www.globenewswire.com/RssFeed/country/United%20States/feedTitle/GlobeNewswire%20-%20News%20from%20United%20States'
  },
  {
    source: 'Ecommerce News',
    url: 'https://ecommercenews.eu/feed/'
  },
  {
    source: 'Venture Beat',
    url: 'https://feeds.feedburner.com/venturebeat/SZYF'
  },
  {
    source: 'gCaptain',
    url: 'https://gcaptain.com/feed/'
  }
];

exports.RSS_FEEDS = RSS_FEEDS;