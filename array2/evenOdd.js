function evenOdd(nums){
  let result = [];
  for (let num of nums) {
    if (num % 2 === 0) result.push(num);
  }
  for (let num of nums) {
    if (num % 2 !== 0) result.push(num);
  }
  return result;
}
