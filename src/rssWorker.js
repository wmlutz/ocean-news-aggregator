// console.log("rssWorker loaded");
// const getRSSArticles = require('./getRSSArticles');

// on = async (event) => {
//     console.log('rssWorker');
//     const { url, source } = event.data;
//     console.log('rssworker on message', url);
//     try {
//       const articles = await getRSSArticles(url, source);
//       console.log(`Fetched ${articles.length} articles from ${source} at ${url}`);
//       postMessage({ status: 'success', data: articles });
//     } catch (error) {
//       console.log(`Error processing feed ${url}`, error);
//       postMessage({ status: 'error', message: error.message });
//     }
//   };
  
//   module.exports = on;