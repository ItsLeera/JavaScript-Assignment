function unlucky1(nums) {
  let len = nums.length;
  return (
    (len >= 2 && nums[0] === 1 && nums[1] === 3) ||
    (len >= 3 && nums[1] === 1 && nums[2] === 3) ||
    (len >= 2 && nums[len - 2] === 1 && nums[len - 1] === 3)
  );
}