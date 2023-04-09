const { getRSSArticles } = require('./getRSSArticles');

const fetchRSSArticles = async (feed) => {
  try {
    const articles = await getRSSArticles(feed.url, feed.source);
    return articles;
  } catch (error) {
    console.log(`Error with ${feed.source} at ${feed.url}`, error);
    return [];
  }
};

module.exports = fetchRSSArticles;
