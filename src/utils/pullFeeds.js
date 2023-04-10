const Airtable = require('airtable');

const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base('appBOBEPYI0u4OtWc');

const pullFeeds = async (numFeeds = 15) => {
  const records = await base('Feeds').select({
    sort: [{field: 'Last Pulled', direction: 'asc'}],
    maxRecords: numFeeds
  }).all();
  return records.map((record) => record.fields);
};

module.exports = pullFeeds;
