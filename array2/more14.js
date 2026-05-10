function more14(nums){
  let count1 = 0;
  let count4 = 0;
  for (let num of nums) {
    if (num === 1) count1++;
    if (num === 4) count4++;
  }
  return count1 > count4;
}
}