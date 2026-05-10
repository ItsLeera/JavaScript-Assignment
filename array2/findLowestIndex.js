function findLowestIndex(nums){
  let minIndex = 0;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < nums[minIndex]) {
      minIndex = i;
    }
  }
  return minIndex;
}