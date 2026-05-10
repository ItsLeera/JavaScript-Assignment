function sum28(nums){
  let sum = 0;
  for(let num of nums){
    if(num === 2) sum += num;
  }
  return sum === 8;
}