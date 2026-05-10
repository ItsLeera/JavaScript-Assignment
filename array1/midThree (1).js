function midThree(nums) {
  let mid = Math.floor(nums.length / 2);
  return [nums[mid - 1], nums[mid], nums[mid + 1]];
}