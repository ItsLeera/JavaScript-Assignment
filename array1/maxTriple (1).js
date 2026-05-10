function maxTriple(nums) {
  let mid = Math.floor(nums.length / 2);
  return Math.max(nums[0], nums[mid], nums[nums.length - 1]);
}