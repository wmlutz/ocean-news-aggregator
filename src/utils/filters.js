const { keywordArray } = require("../maps/keywordArray");

function filterJobsBy(jobs, type = "venture") {
  try {
    const filteredJobs = jobs.filter(job => {
      const jobTitle = job.title.toLowerCase();
      const description = job.description.toLowerCase();
      return keywordArray[type].some(keyword => jobTitle.includes(keyword) || description.includes(keyword));
    });
  
    return filteredJobs
  } catch (error) {
    console.log('filterjobs error', error)
    return [];
  }
  
}

module.exports = { filterJobsBy };