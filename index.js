let { saveToAirtable } = require("./src/saveToAirtable");
const Parser = require('rss-parser');
const parser = new Parser();
const sift = require('sift');
const { RSS_FEEDS } = require("./src/RSS_FEEDS");

const INVEST_REGEX = /(venture|raise|raised|investment|startup|series a|series b|series c|seed|pre-seed|post-seed|series d|ipo|series e|series f|funding|vc|round|investor|oversubscribed|capital)\b/i
const INDUSTRY_REGEX = /\b(ocean|seafood|maritime|waterborne|hydrofoil|vessel|vessels|ferry|ferries|fishing|fishery|aquaculture|wind turbine|algae|marine|sail|sails|water|sea|river|offshore wind|wave|microalgae|coastline|shipping|shipbuilding|ship|ships|boat|sailing|container ship|bluetech|oceantech|marinetech|maritimetech|submarine|port|ports)\b/i;
// const NONO_REGEX = /\b(trucking|)\b/i

const oceanInvestmentFilter = sift({ 
  $and: [
    {
      title: INVEST_REGEX,
      $or: [
        { title: INDUSTRY_REGEX },
        { description: INDUSTRY_REGEX }
      ]
    }
  ]
});

const oceanNewsFilter = sift({ 
  $or: [
    { title: INDUSTRY_REGEX },
    { description: INDUSTRY_REGEX }
  ]
});

async function getRSSArticles(feedUrl, source) {
  try {
    const feed = await parser.parseURL(feedUrl);
    const articles = feed.items.filter(x => (x?.language == 'en-US' || !x?.language)).map((item) => {
      const title = item.title || "";
      const url = item.link || "";
      const description = item.contentSnippet || item.description || "";
      const publishedAt = item.isoDate || item.pubDate || "";

      return {
        'source': source,
        'title': title.trim(),
        'url': url.trim(),
        'publishedAt': publishedAt.trim(),
        'description': description.trim(),
      };
    });
    return articles;
  } catch (error) {
    console.error(error);
  }
}


module.exports.run = async (event, context) => {
  const concatArt = [];  // const concatArt = require('./seed_data.json')
  for (const feed of RSS_FEEDS) {
    const articles = await getRSSArticles(feed.url, feed.source);
    if(!!articles) concatArt.push(...articles);
  }

  const oceanStartupFilteredData = concatArt.filter(oceanInvestmentFilter);
  const oceanFilteredData = concatArt.filter(oceanNewsFilter);
  const rejectedlength = concatArt.filter(x => !oceanStartupFilteredData.includes(x) || !oceanFilteredData.includes(x)).length

  saveToAirtable(oceanStartupFilteredData, 'News');
  saveToAirtable(oceanFilteredData, 'Industry News');

  let time = new Date();
  console.log(
    `OceanTech News Aggregator function ran at ${time}.
    Total articles processed: ${concatArt.length}
    OceanTech Investment approved articles: ${oceanStartupFilteredData.length}
    General Ocean news approved articles: ${oceanFilteredData.length}
    Rejected articles: ${rejectedlength}
    `);
};