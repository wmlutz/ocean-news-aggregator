function getRandomSubarray(arr, size) {
    // make a copy of the original array so we don't modify it
    const shuffled = arr.slice();
  
    // shuffle the copied array randomly
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
  
    // return a subarray of the first 'size' elements from the shuffled array
    return shuffled.slice(0, size);
  }

  exports.getRandomSubarray = getRandomSubarray;
