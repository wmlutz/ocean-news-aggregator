const fetch = import('node-fetch');
const moment = require('moment');

/**
 * Searches the GNews API for news articles that match a query and were published within the past week
 * @param {string} query - The search query to use for the GNews API
 * @returns {Promise<Object>} - A promise that resolves to the news data returned by the GNews API
 */

async function searchGNews(query) {
  // Get the GNews API key from the environment variables
  let API_KEY = process.env.GNEWS_API_KEY;

  // Set the maximum number of articles to retrieve and the date range for the search
  let maxArticles = 50;
  let pastWeekDate = moment().subtract(7, 'days').format('YYYY-MM-DD');

  // Construct the API endpoint URL with the encoded search query, max articles, date range, and API key
  let endpoint = `https://gnews.io/api/v4/search?q=${encodeURIComponent(query)}&max=${maxArticles}&mindate=${pastWeekDate}&apikey=${API_KEY}`;

  try {
    // Fetch the news data from the GNews API and parse the response as JSON
    let response = await fetch(endpoint);
    let newsData = await response.json();
    return newsData;
  } catch (error) {
    console.error(error);
  }
}

module.exports = { searchGNews };
