const { getRSSArticles } = require('./getRSSArticles');

const fetchRSSArticles = async (feed) => {
  try {
    const articles = await getRSSArticles(feed.url, feed.source);
    console.log(`Fetched ${articles.length} articles from ${feed.source} at ${feed.url}`);
    return articles;
  } catch (error) {
    console.log(`Error with ${feed.source} at ${feed.url}`, error);
    return [];
  }
};

module.exports = fetchRSSArticles;
