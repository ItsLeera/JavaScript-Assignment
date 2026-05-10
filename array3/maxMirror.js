function maxMirror(nums){
  let maxLen = 0;
  
  for (let i = 0; i < nums.length; i++) {
    for (let j = nums.length - 1; j >= i; j--) {
      let len = 0;
      let start = i;
      let end = j;
      
      while (start < nums.length && end >= 0 && nums[start] === nums[end]) {
        len++;
        start++;
        end--;
      }
      maxLen = Math.max(maxLen, len);
    }
  }
  return maxLen;
}