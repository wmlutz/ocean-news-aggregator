const Airtable = require('airtable');

const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base('appBOBEPYI0u4OtWc');

const pullFeeds = async (numFeeds = 15) => {
  const records = await base('Feeds').select({
    filterByFormula: '{Status} = "Live"',
    sort: [{field: 'Last Pulled', direction: 'asc'}],
    maxRecords: numFeeds
  }).all();
  console.log("Feeds being pulled", records.map((record) => record.fields.Source) )
  return records.map((record) => record.fields);
};

module.exports = pullFeeds;
