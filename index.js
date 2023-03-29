let { saveToAirtable } = require("./src/saveToAirtable");
const Parser = require('rss-parser');
const parser = new Parser();
const sift = require('sift');
const { RSS_FEEDS } = require("./src/RSS_FEEDS");

const INVEST_REGEX = /(venture|raise|raised|investment|startup|series a|series b|series c|seed|pre-seed|post-seed|series d|ipo|series e|series f|funding|vc|round|investor|oversubscribed|capital)/i
const INDUSTRY_REGEX = /\b(ocean|maritime|fishing|fishery|aquaculture|wind turbine|algae|marine|water|sea|river|offshore wind|wave|microalgae|coastline|shipping|shipbuilding|ship|ships|boat|sailing|container ship|bluetech|oceantech|marinetech|maritimetech|submarine|port|ports)\b/i;

const filterFunction = sift({ 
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

async function getRSSArticles(feedUrl, source) {
  try {
    const feed = await parser.parseURL(feedUrl);
    const articles = feed.items.filter(x => (x?.language == 'en-US' || !x?.language)).map((item) => {
      return {
        'source': source,
        'title': item.title,
        'url': item.link,
        'publishedAt': item.isoDate || item.pubDate,
        'description': item.contentSnippet || item.description,
      };
  });
    return articles;
  } catch (error) {
    console.error(error);
  }
}

module.exports.run = async (event, context) => {
  // const concatArt = [];
  // for (const feed of RSS_FEEDS) {
  //   const articles = await getRSSArticles(feed.url, feed.source);
  //   concatArt.push(...articles);
  // }

  const concatArt = require('./seed_data.json')

  const filteredData = concatArt.filter(filterFunction);
  const rejectedData = concatArt.filter(x => !filteredData.includes(x))

  saveToAirtable(filteredData, 'News');
  saveToAirtable(rejectedData, 'Rejected');

  // console.log('approved data: \n', filteredData)

  let time = new Date();
  console.log(
    `OceanTech News Aggregator function ran at ${time}.
    Total articles processed: ${concatArt.length}
    Approved articles: ${filteredData.length}
    Rejected articles: ${rejectedData.length}
    `);
};

// const articles = [
//   {
//     'source': 'source1',
//     'title': 'Ocean waves',
//     'url': 'url1',
//     'publishedAt': '2022-01-01',
//     'description': 'description1',
//   },
//   {
//     'source': 'source2',
//     'title': 'Mountain trekking',
//     'url': 'url2',
//     'publishedAt': '2022-01-02',
//     'description': 'description2',
//   },
//   {
//     'source': 'source3',
//     'title': 'Exploring the sea',
//     'url': 'url3',
//     'publishedAt': '2022-01-03',
//     'description': 'description3',
//   },
// ];