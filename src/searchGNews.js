import fetch from 'node-fetch';
import moment from 'moment';

/**
 * Searches the GNews API for news articles that match a query and were published within the past week
 * @param {string} query - The search query to use for the GNews API
 * @returns {Promise<Object>} - A promise that resolves to the news data returned by the GNews API
 */

async function searchGNews(query) {
  // Get the GNews API key from the environment variables
  const API_KEY = process.env.GNEWS_API_KEY;

  // Set the maximum number of articles to retrieve and the date range for the search
  const maxArticles = 50;
  const pastWeekDate = moment().subtract(7, 'days').format('YYYY-MM-DD');

  // Construct the API endpoint URL with the encoded search query, max articles, date range, and API key
  const endpoint = `https://gnews.io/api/v4/search?q=${encodeURIComponent(query)}&max=${maxArticles}&mindate=${pastWeekDate}&apikey=${API_KEY}`;

  try {
    // Fetch the news data from the GNews API and parse the response as JSON
    const response = await fetch(endpoint);
    const newsData = await response.json();
    return newsData;
  } catch (error) {
    console.error(error);
  }
}

export { searchGNews };
