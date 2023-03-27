let { saveToAirtable } = require("./src/saveToAirtable");

const SEARCH_QUERY = 'ocean tech startup investment announcements';

async function searchGNews(query) {
  const API_KEY = process.env.GNEWS_API_KEY;
  const maxArticles = 50;
  const pastWeekDate = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().substr(0, 10);
  const endpoint = `https://gnews.io/api/v4/search?q=${encodeURIComponent(query)}&max=${maxArticles}&from=${pastWeekDate}&apikey=${API_KEY}`;
  const https = require('https');
  
  return new Promise((resolve, reject) => {
    const req = https.get(endpoint, res => {
      let data = '';
      res.on('data', chunk => {
        data += chunk;
      });
      res.on('end', () => {
        const newsData = JSON.parse(data);
        resolve(newsData);
      });
    });
    req.on('error', error => {
      reject(error);
    });
  });
}


module.exports.run = async (event, context) => {
  let newsData = await searchGNews(SEARCH_QUERY);
  console.log('newsData', newsData)
  saveToAirtable(newsData);

  let time = new Date();
  console.log(`Your cron function "${context.functionName}" ran at ${time}`);
};

