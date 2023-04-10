const { wordEmojiMap } = require('../maps/emojis');

function findKeyword(str) {
  let keywords = Object.keys(wordEmojiMap);
  const words = str.split(" ");
  for (let i = 0; i < words.length; i++) {
    if (keywords.includes(words[i])) {
      return words[i];
    }
  }
  return "NONE";
}
exports.findKeyword = findKeyword;
