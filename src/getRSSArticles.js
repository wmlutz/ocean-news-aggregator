const Parser = require('rss-parser');
const moment = require('moment');
const parser = new Parser();

async function getRSSArticles(feedUrl, source) {
  try {
    console.log('Getting rss', feedUrl, source)
    const feed = await parser.parseURL(feedUrl);
    const cutoffDate = moment().subtract(40, 'days');
    const articles = feed.items.filter(item => {
      const language = item.language || 'en-US';
      const publishedAt = moment(item.isoDate || item.pubDate);
      return language.startsWith('en') && publishedAt.isSameOrAfter(cutoffDate);
    }).map((item) => {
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
    console.error(error, feedUrl, source);
  }
}

module.exports = { getRSSArticles };
