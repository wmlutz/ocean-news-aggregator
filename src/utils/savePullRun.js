const Airtable = require('airtable');
const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base('appBOBEPYI0u4OtWc');

const savePullRun = async (data) => {
  const table = base('Pull Runs');
  await table.create([
    {
      fields: data,
    },
  ]);
};

module.exports = savePullRun;
