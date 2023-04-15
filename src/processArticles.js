const { ventureSift, industrySift  } = require('./utils/filters');
const { saveToAirtable } = require('./utils/saveToAirtable');
const pullFeeds = require('./utils/pullFeeds');
const { markFeedsUpdated } = require('./utils/markFeedsUpdated');
const savePullRun = require('./utils/savePullRun');
const { getRSSArticles } = require('./getRSSArticles');
const { filterJobsBy } = require('./utils/filters');
const { testArticles } = require('./temparticles');

const processArticles = async () => {
  const rss_feeds = await pullFeeds(25);
  const recordIds = rss_feeds.map((record) => record.uid);
  
  let ventureDataFiltered = []
  let industryDataFiltered = []
  let rejected = [];
  let concatArt = [];

  console.log('test articles loaded: ', concatArt.length)

  try {
    for (const feed of rss_feeds) {
      let resp = await getRSSArticles(feed.Url, feed.Source)
      resp && concatArt.push(...resp)
    }

    industryDataFiltered = filterJobsBy(concatArt, "industry")
    ventureDataFiltered = filterJobsBy(industryDataFiltered, "venture")

    rejected = concatArt.filter(
      (x) =>
        !ventureDataFiltered.includes(x) || !industryDataFiltered.includes(x)
    );
    
    await saveToAirtable(ventureDataFiltered, 'Venture News');
    await saveToAirtable(industryDataFiltered, 'Industry News');
    await saveToAirtable(rejected.slice(0, 10), "Rejected");
    
  } catch (error) {
    console.log('Error', error)
    const time = new Date();
    const pullRunData = {
      "DateTime Pull": time.toISOString(),
      "Status": "Completed",
      "Feeds": recordIds,
      "Articles Processed": concatArt.length,
      "Investment Articles": ventureDataFiltered.length,
      "Gen News Articles": industryDataFiltered.length,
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
      "Investment Articles": ventureDataFiltered.length,
      "Gen News Articles": industryDataFiltered.length,
      "Rejected Articles": rejected.length,
      "Messages": "None"
    };

    console.log('Saving pullRunData\n', pullRunData)
  
    await savePullRun(pullRunData);
  }
  console.log(`OceanTech News Aggregator function ran at ${new Date()}.`)
};

module.exports = { processArticles };
