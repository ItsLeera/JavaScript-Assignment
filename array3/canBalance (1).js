function canBalance(nums){
  let total = nums.reduce((a, b) => a + b, 0);
  let leftSum = 0;
  
  for (let i = 0; i < nums.length - 1; i++) {  // no need to check after last element
    leftSum += nums[i];
    if (leftSum === total - leftSum) {
      return true;
    }
  }
  return false;
}