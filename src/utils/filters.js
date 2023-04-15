const { keywordArray } = require("../maps/keywordArray");

function filterArticlesBy(articles, type = "venture") {
  try {
    const filteredArticles = articles.filter(article => {
      const articleTitle = article.title.toLowerCase();
      const description = article.description.toLowerCase();
      const keywords = keywordArray[type].map(keyword => new RegExp(`\\b${keyword}\\b`, 'gi'));
      return keywords.some(keyword => articleTitle.match(keyword) || description.match(keyword));
    });

    return filteredArticles
  } catch (error) {
    console.log('filterarticles error', error)
    return [];
  }
}

module.exports = { filterArticlesBy };
