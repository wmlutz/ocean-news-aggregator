const Airtable = require('airtable');

const EMOJIS = ["🌊", "💧", "☔", "🌧", "🚢", "🛥", "🛳", "🚤", "🛶", "⛵", "🛟", "⚓", "🌎", "🦀", "🦞", "🦐", "🦑", "🦪", "🐳", "🐋", "🐬", "🦭", "🐟", "🐠", "🐡", "🦈", "🐙", "🐚", "🪸", "🤖", "🚰"];

/**
 * Saves news articles to an Airtable base called "Ocean News"
 * @param {Object} newsData - The news data returned by the searchNews function
 */
function saveToAirtable(newsData) {
  const API_KEY = process.env.AIRTABLE_API_KEY;
  const base = new Airtable({ apiKey: API_KEY }).base('appBOBEPYI0u4OtWc');

  // Group the articles into chunks of 10 for batch creation
  const articles = newsData.articles;
  const chunkSize = 10;

  for (let i = 0; i < articles.length; i += chunkSize) {
    const chunk = articles.slice(i, i + chunkSize);
    const randomIndex = Math.floor(Math.random() * EMOJIS.length);

    // Map each article to an object with the fields and values to create in Airtable
    const records = chunk.map(article => ({
      'Source': article.source.name, // ok
      'Title': article.title, // ok
      'URL': article.url, // ok
      'Published': article.publishedAt, // ok
      'Description': article.description,
      'Status': 'Collected', // ok
      'Emoji': EMOJIS[randomIndex]
    }));

    // Call create method on News table to create all records in one API call
    base('News').create(records, (error, records) => {
      if (error) {
        console.error(error);
        return;
      }
      console.log(`Created ${records.length} records.`);
    });
  }
}

module.exports = { saveToAirtable };
