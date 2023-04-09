const { processArticles } = require("./src/processArticles");

module.exports.run = async (event, context) => {
  await processArticles();
};