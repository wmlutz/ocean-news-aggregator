const Parser = require('rss-parser');
const parser = new Parser();

async function getRSSArticles(feedUrl, source) {
  try {
    console.log('Getting rss', feedUrl, source)
    const feed = await parser.parseURL(feedUrl);
    const articles = feed.items.filter(x => (x?.language == 'en-US' || !x?.language)).map((item) => {
      const title = item.title || "";
      const url = item.link || "";
      const description = item.contentSnippet || item.description || "";
      const publishedAt = item.isoDate || item.pubDate || "";

      return {
        'source': source,
        'title': title.trim(),
        'url': url.trim(),
        'publishedAt': publishedAt.trim(),
        'description': description.trim(),
      };
    });
    return articles;
  } catch (error) {
    console.error(error, feedUrl, source);
  }
}

module.exports = { getRSSArticles };