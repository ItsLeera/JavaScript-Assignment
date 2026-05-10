function pre4(nums){
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 4) {
      return nums.slice(0, i);
    }
  }
  return nums;
}