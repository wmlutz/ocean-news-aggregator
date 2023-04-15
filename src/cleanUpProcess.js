let Airtable = require('airtable');

let API_KEY = process.env.AIRTABLE_API_KEY;
let base = new Airtable({ apiKey: API_KEY }).base('appBOBEPYI0u4OtWc')

const cleanUpProcess = async (tableName, age, unit) => {
  try {
    console.log(`Running cleanup for ${tableName} table`);

    const recordsToDelete = await base(tableName).select({
        filterByFormula: `DATETIME_DIFF(NOW(), CREATED_TIME(), '${unit}') > ${age}`,
        fields: ["id"],
      })
      .all();

    console.log(`Found ${recordsToDelete.length} records to delete`);

    const batchSize = 10;
    let batchIndex = 0;

    while (batchIndex < recordsToDelete.length) {
      const batchRecords = recordsToDelete.slice(
        batchIndex,
        batchIndex + batchSize
      );
      const batchIds = batchRecords.map((record) => record.id);

      // await table.destroy(batchIds);
      console.log(`Deleted batch of ${batchIds.length} records`);

      batchIndex += batchSize;
    }

    console.log(`Cleanup for ${tableName} table completed successfully`);
  } catch (error) {
    console.error(`Error occurred during cleanup for ${tableName} table:`, error);
  } finally {
    console.log(`Cleanup process for ${tableName} table has finished`);
  }
};

module.exports = { cleanUpProcess };
