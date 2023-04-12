const Airtable = require('airtable');
const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base('appBOBEPYI0u4OtWc');

const savePullRun = async (data) => {
  const table = base('Pull Runs');
  try {
    const record = await table.create([
      {
        fields: data,
      },
    ]);
    console.log(`Created PullRun record with ID: ${record[0].id}`);
  } catch (error) {
    console.error('Error creating record:', error);
  }
};

module.exports = savePullRun;
