const { oceanInvestmentFilter, oceanNewsFilter } = require('./utils/filters');
const { saveToAirtable } = require('./utils/saveToAirtable');
const RSS_FEEDS = require('./maps/feeds.js');
const { runWorker } = require("./runWorker");

const processArticles = async () => {
    console.time("workerTimer");

  const workers = RSS_FEEDS.map((feed) => runWorker(feed));

  const concatArt = (await Promise.all(workers)).flat();
  console.timeEnd("workerTimer");

  const oceanStartupFilteredData = concatArt.filter(oceanInvestmentFilter);
  const oceanFilteredData = concatArt.filter(oceanNewsFilter);
  const rejectedlength = concatArt.filter(
    (x) =>
      !oceanStartupFilteredData.includes(x) || !oceanFilteredData.includes(x)
  ).length;

  saveToAirtable(oceanStartupFilteredData, 'News');
  saveToAirtable(oceanFilteredData, 'Industry News');

  const time = new Date();
  console.log(
    `OceanTech News Aggregator function ran at ${time}.
    Total articles processed: ${concatArt.length}
    OceanTech Investment approved articles: ${
      oceanStartupFilteredData.length
    }
    General Ocean news approved articles: ${oceanFilteredData.length}
    Rejected articles: ${rejectedlength}`
  );
};

module.exports = { processArticles };