const { Worker } = require('worker_threads');
const { getRSSArticles } = require('./getRSSArticles');
const { oceanInvestmentFilter, oceanNewsFilter } = require('./filters');
const { saveToAirtable } = require('./saveToAirtable');
const RSS_FEEDS = require('./RSS_FEEDS.js');

const processArticles = async () => {
  const concatArt = [];

  const workers = [];
  for (const feed of RSS_FEEDS) {
    const worker = new Worker('./src/rssWorker.js', {
      workerData: {
        url: feed.url,
        source: feed.source,
      },
    });
    workers.push(worker);
    worker.on('message', (articles) => {
      if (!!articles) concatArt.push(...articles);
    });
    worker.on('error', (error) => {
      console.log(`Error with ${feed.source} at ${feed.url}`, error);
    });
  }

  const promises = workers.map((worker) => {
    return new Promise((resolve) => {
      worker.on('exit', () => {
        resolve();
      });
    });
  });

  await Promise.all(promises);

  const oceanStartupFilteredData = concatArt.filter(oceanInvestmentFilter);
  const oceanFilteredData = concatArt.filter(oceanNewsFilter);
  const rejectedlength = concatArt.filter(
    (x) =>
      !oceanStartupFilteredData.includes(x) || !oceanFilteredData.includes(x)
  ).length;

  saveToAirtable(oceanStartupFilteredData, 'News');
  saveToAirtable(oceanFilteredData, 'Industry News');

  let time = new Date();
  console.log(
    `OceanTech News Aggregator function ran at ${time}.
    Total articles processed: ${concatArt.length}
    OceanTech Investment approved articles: ${
      oceanStartupFilteredData.length
    }
    General Ocean news approved articles: ${oceanFilteredData.length}
    Rejected articles: ${rejectedlength}`
  );
  
  // Terminate all worker threads
  for (const worker of workers) {
    worker.terminate();
  }
};

module.exports = { processArticles };
