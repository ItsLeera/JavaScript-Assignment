function centeredAverage(nums){
  let min = nums[0];
  let max = nums[0];
  let sum = 0;
  
  for (let num of nums) {
    sum += num;
    if (num < min) min = num;
    if (num > max) max = num;
  }
  
  return (sum - min - max) / (nums.length - 2);

}