const sift = require('sift');
const { INVEST_REGEX, INDUSTRY_REGEX } = require("../maps/regexFilters.js");

const oceanInvestmentFilter = sift({
  $and: [
    {
      title: INVEST_REGEX,
      $or: [
        { title: INDUSTRY_REGEX },
        { description: INDUSTRY_REGEX }
      ]
    }
  ]
});

const oceanNewsFilter = sift({
  $or: [
    { title: INDUSTRY_REGEX },
    { description: INDUSTRY_REGEX }
  ]
});

module.exports = { oceanNewsFilter, oceanInvestmentFilter };