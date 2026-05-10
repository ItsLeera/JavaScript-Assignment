function maxSpan(nums){
  if (nums.length === 0) return 0;
  
  let max = 1;
  for (let i = 0; i < nums.length; i++) {
    for (let j = nums.length - 1; j > i; j--) {
      if (nums[i] === nums[j]) {
        max = Math.max(max, j - i + 1);
        break;
      }
    }
  }
  return max;
}