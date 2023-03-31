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

async function removeExistingTitles(records, base, table_name) {
  try {
    let titleString = records.map(record => {
      return `Title="${record.title}"`
    }).join(',')

    console.log('TitleString', titleString)

    let existingRecords = await base(table_name).select({
      filterByFormula: `OR(${titleString})`
    }).all();
  
    let existingTitles = existingRecords.map(record => record.get('Title'));
  
    // Filter out the records with titles that already exist
    let newRecords = records.filter(record => !existingTitles.includes(record.title));
  
    return newRecords;
  } catch (error) {
    console.log('remove dupe error', error)
  }
}

async function saveToAirtable(articles, table_name) {
  let API_KEY = process.env.AIRTABLE_API_KEY;
  let base = new Airtable({ apiKey: API_KEY }).base('appBOBEPYI0u4OtWc');

  // Group the articles into chunks of 10 for batch creation
  let chunkSize = 10;

  for (let i = 0; i < articles.length; i += chunkSize) {
    let chunk = articles.slice(i, i + chunkSize);

    let tenRecs = await removeExistingTitles(chunk, base, table_name)

    // Map each article to an object with the fields and values to create in Airtable
    let records = tenRecs.map(({ source, title, url, publishedAt, description }) => {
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

    if (records.length === 0) {
      console.log(`All of this chunk's ${chunk.length} records already exist in table ${table_name}.`);
      continue;
    }

    // Call create method on News table to create all new records in one API call
    
    base(table_name).create(records, {typecast: true}, (error, records) => {
      if (error) {
        console.error('AIRTABLE ERROR\n', error);
        return;
      }
      console.log(`Created ${records.length} new records in table ${table_name}.`);
    });
  }
}


module.exports = { saveToAirtable };
