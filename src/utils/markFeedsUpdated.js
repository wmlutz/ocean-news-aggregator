const Airtable = require('airtable');

// create an instance of the Airtable API with your API key and base ID
const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base('appBOBEPYI0u4OtWc');

const markFeedsUpdated = async (recordIdOrig, lastPulledDate) => {
  const recordIds = [...recordIdOrig];

  try {
    const groups = []; // array to store groups of 10 record IDs

    // split the recordIds array into groups of 10
    while (recordIds.length > 0) {
      groups.push(recordIds.splice(0, 10));
    }

    // loop through each group of record IDs and perform a batch update to Airtable
    for (const group of groups) {
      // update the "Last Pulled" field for each record in the group
      const updateRecords = group.map((id) => {
        return {
          id: id,
          fields: {
            'Last Pulled': lastPulledDate.toISOString(),
          },
        };
      });

      // perform a batch update to Airtable with the updated records in the group
      await base('Feeds').update(updateRecords);
    }
  } catch (error) {
    console.error('Error marking feeds as updated:', error);
  }
};


exports.markFeedsUpdated = markFeedsUpdated;
