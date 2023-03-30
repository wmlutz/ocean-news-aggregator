let Airtable = require('airtable');
let moment = require('moment');
const { wordEmojiMap } = require('./emojiMap');

function findKeyword(str) {
  let keywords = Object.keys(wordEmojiMap)
  const words = str.split(" ");
  for (let i = 0; i < words.length; i++) {
    if (keywords.includes(words[i])) {
      return words[i];
    }
  }
  return "NONE";
}

// EMOJIS[Math.floor(Math.random() * EMOJIS.length)]

async function removeExistingTitles(records, base, base_name) {
  let existingRecords = await base(base_name).select({
    filterByFormula: `OR(${records.map(record => `Title='${record.fields.Title}'`).join(',')})`
  }).all();

  let existingTitles = existingRecords.map(record => record.get('Title'));

  // Filter out the records with titles that already exist
  let newRecords = records.filter(record => !existingTitles.includes(record.fields.Title));

  return newRecords;
}

async function saveToAirtable(articles, base_name) {
  let API_KEY = process.env.AIRTABLE_API_KEY;
  let base = new Airtable({ apiKey: API_KEY }).base('appBOBEPYI0u4OtWc');

  // Group the articles into chunks of 10 for batch creation
  let chunkSize = 10;

  for (let i = 0; i < articles.length; i += chunkSize) {
    let chunk = articles.slice(i, i + chunkSize);

    // Map each article to an object with the fields and values to create in Airtable
    let records = chunk.map(({ source, title, url, publishedAt, description }) => {
      let keyword = findKeyword(title + " " + description)
      let emojis = wordEmojiMap[keyword] || ["💧"]
      return {
        fields: {
          'Source': source,
          'Title': title,
          'URL': url,
          'Published': moment(publishedAt).format('YYYY-MM-DD'),
          'Description': description,
          'Status': 'Collected',
          'Emoji': emojis[Math.floor(Math.random() * emojis.length)]
        }
      };
    });

    // Remove existing titles from the records
    let newRecords = await removeExistingTitles(records, base, base_name);

    if (newRecords.length === 0) {
      console.log(`All ${chunk.length} records already exist in base ${base_name}.`);
      continue;
    }

    // Call create method on News table to create all new records in one API call
    base(base_name).create(newRecords, {typecast: true}, (error, records) => {
      if (error) {
        console.error(error);
        return;
      }
      console.log(`Created ${records.length} new records in base ${base_name}.`);
    });
  }
}


module.exports = { saveToAirtable };
