let { saveToAirtable } = require("./src/saveToAirtable");
const Parser = require('rss-parser');
const parser = new Parser();
const sift = require('sift');

const FT_RSS = "https://www.ft.com/myft/following/5791fb46-1737-4d35-bb52-1ef89a1aab4e.rss";
const CANARY_RSS = "https://www.canarymedia.com/rss.rss";
const TC_RSS = "https://techcrunch.com/feed/";
const BIOMASS_MAG_RSS = "https://biomassmagazine.com/rss.xml";
const PRN_ENVIRO = "https://www.prnewswire.com/rss/environment-latest-news/environment-latest-news-list.rss"
const PRN_ALL = "https://www.prnewswire.com/rss/news-releases-list.rss"
const PRN_BIZ = "https://www.prnewswire.com/rss/business-technology-latest-news/business-technology-latest-news-list.rss";

const INDUSTRIES = /ocean|maritime|fishing|fishery|aquaculture|algae|marine|water|sea|river|offshore wind|wave|microalgae|coastline|shipping|shipbuilding|boat|sailing|container ship|bluetech|oceantech|marinetech|maritimetech|submarine/i;
const INVESTMENTS = /venture|investment|startup|series a|series b|series c|seed|pre-seed|post-seed|series d|ipo|series e|series f|funding|vc|round|investor|oversubscribed|capital/i
const NONOWORDS = /earnings|webinar|class action/i;

const regexPattern = /(ocean|sea|water|marine)/i;

function filterArticles(articles) {
  const filteredArr = sift({ title: regexPattern }, articles);
  return filteredArr;
}

async function getFTArticles() {
  try {
    const feed = await parser.parseURL(FT_RSS);
    const articles = feed.items.map((article) => {
      return {
        'source': 'Financial Times',
        'title': article.title,
        'url': article.link,
        'publishedAt': article.isoDate,
        'description': article.contentSnippet,
      };
    });
    return articles;
  } catch (error) {
    console.error(error);
  }
}



async function getPRNArticles(feedUrl) {
  try {
    const feed = await parser.parseURL(feedUrl);
    const articles = feed.items.map((article) => {
      return {
        'source': 'PR Newswire',
        'title': article.title,
        'url': article.link,
        'publishedAt': article.pubDate,
        'description': article.contentSnippet,
      };
    });
    return articles;
  } catch (error) {
    console.error(error);
  }
}

module.exports.run = async (event, context) => {
  // let newsData = await searchGNews(SEARCH_QUERY);
  const ftData = []//await getFTArticles();
  const enviroPRNArticles = await getPRNArticles(PRN_ENVIRO);
  const allPRNArticles = await getPRNArticles(PRN_ALL);
  const bizPRNArticles = await getPRNArticles(PRN_BIZ);
  
  const concatArt =[...ftData, ...enviroPRNArticles, ...allPRNArticles, ...bizPRNArticles]

  const filteredData = filterArticles(concatArt);

  console.log('fitleredData', typeof filteredData, filteredData)

  // saveToAirtable(filteredData);

  let time = new Date();
  console.log(`OceanTech News Aggregator cron function ran at ${time}`);
};