function tenRun(nums){
  let currentTen = -1;
  let result = [];
  
  for (let num of nums) {
    if (num % 10 === 0) {
      currentTen = num;
    }
    result.push(currentTen === -1 ? num : currentTen);
  }
  return result;
}