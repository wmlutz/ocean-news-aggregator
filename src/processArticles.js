const { oceanInvestmentFilter, oceanNewsFilter } = require('./utils/filters');
const { saveToAirtable } = require('./utils/saveToAirtable');
const pullFeeds = require('./utils/pullFeeds');
const { markFeedsUpdated } = require('./utils/markFeedsUpdated');
const savePullRun = require('./utils/savePullRun');
const { getRSSArticles } = require('./getRSSArticles');
// const { getRandomSubarray } = require('./utils/getRandomSubarray');

const processArticles = async () => {
  const rss_feeds = await pullFeeds(25);
  const recordIds = rss_feeds.map((record) => record.uid); // THIS IS BROKEN AND I DON'T KNOW WHY WHEN UPDATING PULLRUN DATA
  
  let oceanStartupFilteredData = []
  let oceanFilteredData = []
  let rejected = [];
  let concatArt = [];

  try {
    for (const feed of rss_feeds) {
      let resp = await getRSSArticles(feed.Url, feed.Source)
      resp && concatArt.push(...resp)
    }

    oceanStartupFilteredData = concatArt.filter(oceanInvestmentFilter);
    oceanFilteredData = concatArt.filter(oceanNewsFilter);
    rejected = concatArt.filter(
      (x) =>
        !oceanStartupFilteredData.includes(x) || !oceanFilteredData.includes(x)
    );

    console.log("Industry news", oceanFilteredData.slice(0,10))
  
    await saveToAirtable(oceanStartupFilteredData, 'Venture News');
    await saveToAirtable(oceanFilteredData, 'Industry News');
    await saveToAirtable(rejected.slice(0, 10), "Rejected");
    
  } catch (error) {
    console.log('Error', error)
    const time = new Date();
    const pullRunData = {
      "DateTime Pull": time.toISOString(),
      "Status": "Completed",
      "Feeds": recordIds,
      "Articles Processed": concatArt.length,
      "Investment Articles": oceanStartupFilteredData.length,
      "Gen News Articles": oceanFilteredData.length,
      "Rejected Articles": rejected.length,
      "Messages": error.toString()
    };
  
    await savePullRun(pullRunData);
    
  } finally {
    markFeedsUpdated(recordIds, new Date());
    const time = new Date();
    const pullRunData = {
      "DateTime Pull": time.toISOString(),
      "Status": "Completed",
      "Feeds": recordIds,
      "Articles Processed": concatArt.length,
      "Investment Articles": oceanStartupFilteredData.length,
      "Gen News Articles": oceanFilteredData.length,
      "Rejected Articles": rejected.length,
      "Messages": "None"
    };

    console.log('\n\nsaving pullRunData', pullRunData)
  
    await savePullRun(pullRunData);
  }
  console.log(`OceanTech News Aggregator function ran at ${new Date()}.`)
};

module.exports = { processArticles };
