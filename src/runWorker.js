const { Worker } = require('worker_threads');

const runWorker = async ({ url, source }) => {
    console.log('runWorker', source)
    const worker = new Worker('./src/rssWorker.js', { workerData: { url, source } });

    let articles;
    let articlesSet = false;

    const timeout = setTimeout(() => {
        console.error(`Worker timed out with ${source} at ${url}`);
        resolve([]);
    }, 5000); // set a timeout of 5 seconds

    worker.on('message', (msg) => {
        if (msg.status === 'success') {
            articles = msg.data;
            articlesSet = true;
            clearTimeout(timeout);
        }
    });

    worker.on('error', (err) => {
        console.error(`Worker error with ${source} at ${url}:`, err);
        resolve([]);
    });

    worker.on('exit', () => {
        if (articlesSet) {
            console.log(`terminate ${source}`);
            resolve(articles);
        } else {
            console.error(`Worker failed to fetch articles with ${source} at ${url}`);
            resolve([]);
        }
    });
};


exports.runWorker = runWorker;
