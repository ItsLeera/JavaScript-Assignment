function shiftLeft(nums){
  if (nums.length === 0) return nums;
  let first = nums.shift();
  nums.push(first);
  return nums;
}