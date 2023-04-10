const { processArticles } = require("./src/processArticles");

module.exports.run = async (event, context) => {
  console.time('process')
  await processArticles();
  console.timeEnd('process')
};