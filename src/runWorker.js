// const { Worker } = require('worker_threads');

// const runWorker = async ({ url, source }) => {
//   return new Promise((resolve, reject) => {
//     const worker = new Worker('./src/rssWorker.js', { workerData: { url, source } });

//     let articles;
//     let articlesSet = false;

//     const timeout = setTimeout(() => {
//         console.error(`Worker timed out with ${source} at ${url}`);
//         reject(new Error(`Worker timed out with ${source} at ${url}`));
//     }, 60000); // set a timeout of 60 seconds

//     worker.on('message', (msg) => {
//         if (msg.status === 'success') {
//             articles = msg.data;
//             articlesSet = true;
//             clearTimeout(timeout);
//         }
//     });

//     worker.on('error', (err) => {
//         console.error(`Worker error with ${source} at ${url}:`, err);
//         reject(err);
//     });

//     worker.on('exit', () => {
//         if (articlesSet) {
//             console.log(`terminate ${source}`);
//             resolve(articles);
//         } else {
//             console.error(`Worker failed to fetch articles with ${source} at ${url}`);
//             reject(new Error(`Worker failed to fetch articles with ${source} at ${url}`));
//         }
//     });
//   });
// };

// exports.runWorker = runWorker;
