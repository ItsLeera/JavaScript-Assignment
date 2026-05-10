function countClumps(nums){
  if (nums.length === 0) return 0;
  
  let count = 0;
  let i = 0;
  
  while (i < nums.length) {
    let j = i + 1;
    while (j < nums.length && nums[j] === nums[i]) {
      j++;
    }
    if (j - i >= 2) {
      count++;
    }
    i = j;
  }
  return count;
}