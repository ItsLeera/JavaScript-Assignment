function withoutTen(nums){
  let result = [];
  for (let num of nums) {
    if (num !== 10) result.push(num);
  }
  while (result.length < nums.length) {
    result.push(0);
  }
  return result;
}