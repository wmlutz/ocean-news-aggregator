const { processArticles } = require('./src/processArticles');
const { cleanUpProcess } = require('./src/cleanUpProcess');

module.exports.run = async (event, context) => {
  console.time('RSS Pull');
  await processArticles();
  console.timeEnd('RSS Pull');
};

module.exports.cleanUp = async (event, context) => {
  await cleanUpProcess('Rejected', 2, 'days');
  await cleanUpProcess('Pull Runs', 8, 'weeks');
  await cleanUpProcess('Industry News', 8, 'weeks');
  await cleanUpProcess('Venture News', 8, 'weeks');
};