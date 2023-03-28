let Airtable = require('airtable');
let moment = require('moment');

let EMOJIS = ['🌊', '💧', '☔', '🌧', '🚢', '🛥', '🛳', '🚤', '🛶', '⛵', '🛟', '⚓', '🌎', '🦀', '🦞', '🦐', '🦑', '🦪', '🐳', '🐋', '🐬', '🦭', '🐟', '🐠', '🐡', '🦈', '🐙', '🐚', '🪸', '🤖', '🚰'];

function saveToAirtable(articles) {
  let API_KEY = process.env.AIRTABLE_API_KEY;
  let base = new Airtable({ apiKey: API_KEY }).base('appBOBEPYI0u4OtWc');

  // Group the articles into chunks of 10 for batch creation
  let chunkSize = 10;

  for (let i = 0; i < articles.length; i += chunkSize) {
    let chunk = articles.slice(i, i + chunkSize);

    // Map each article to an object with the fields and values to create in Airtable
    let records = chunk.map(article => {
      return({
        fields: {
          'Source': article.source,
          'Title': article.title,
          'URL': article.url,
          'Published': moment(article.publishedAt).format('YYYY-MM-DD'),
          'Description': article.description,
          'Status': 'Collected',
          'Emoji': EMOJIS[Math.floor(Math.random() * EMOJIS.length)]
        }
      })
    });

    // console.log(`Batch ${i} records: `,records)

    // Call create method on News table to create all records in one API call
    base('News').create(records, {typecast: true}, (error, records) => {
      if (error) {
        console.error(error);
        return;
      }
      console.log(`Created ${records.length} records.`);
    });
  }
}

module.exports = { saveToAirtable };
