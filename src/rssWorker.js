const { parentPort, workerData } = require('worker_threads');
const getRSSArticles = require('./getRSSArticles');

async function rssWorker(feed) {
  try {
    const articles = await getRSSArticles(feed.url, feed.source);
    console.log(`Fetched ${articles.length} articles from ${feed.source} at ${feed.url}`);
    return articles;
  } catch (error) {
    console.log(`Error processing feed ${feed.url}`, error);
  }
}

module.exports = rssWorker;