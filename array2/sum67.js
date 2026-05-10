function sum67(nums){
  let sum = 0
  let inSection = false
  for (let num of nums) {
    if (num === 6) inSection = true;
    if (!inSection) sum += num;
    if (num === 7) inSection = false;
  }
  return sum;
}
}