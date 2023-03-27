const { saveToAirtable } = require("./src/saveToAirtable");
const { searchGNews } = require("./src/searchGNews");

module.exports.run = async (event, context) => {
  searchGNews('ocean tech startup investment announcements').then((data) => {
    console.log(data);
    saveToAirtable(data);
  });
  const time = new Date();
  console.log(`Your cron function "${context.functionName}" ran at ${time}`);
};